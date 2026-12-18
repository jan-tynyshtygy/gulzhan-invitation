import { ASSETS, MUSIC_START_TIME_SEC } from '../constants/invitation';

export type MusicPlaybackStatus = 'idle' | 'primed' | 'playing' | 'blocked' | 'ended';

/**
 * Returns the local MP3 asset URL with a W3C Media Fragment offset (#t=21)
 * so browsers (including iOS Safari and Chrome) initialize at 00:21 natively.
 */
export function getBackgroundMusicSrc(
  assetUrl: string = ASSETS.backgroundMusic,
  startTimeSec: number = MUSIC_START_TIME_SEC
): string {
  const safeStart = Number.isFinite(startTimeSec) && startTimeSec > 0 ? Math.floor(startTimeSec) : 0;
  return safeStart > 0 ? `${assetUrl}#t=${safeStart}` : assetUrl;
}

/**
 * Minimal HTMLAudioElement-compatible interface so the synchronization state machine
 * can be rigorously unit-tested without a browser DOM.
 */
export interface AudioElementLike {
  currentTime: number;
  readonly duration: number;
  readonly paused: boolean;
  readonly ended: boolean;
  readonly readyState: number;
  readonly seeking?: boolean;
  muted: boolean;
  volume: number;
  play: () => Promise<void> | void;
  pause: () => void;
  load?: () => void;
  addEventListener: (
    type: string,
    listener: () => void,
    options?: { once?: boolean } | boolean
  ) => void;
  removeEventListener: (type: string, listener: () => void) => void;
}

/**
 * Resolves a safe seek timestamp for starting playback at the configured offset (default 00:21).
 * Never returns a negative value, and clamps safely if a finite track duration is shorter.
 */
export function resolveMusicStartTime(
  duration: number,
  startTimeSec: number = MUSIC_START_TIME_SEC
): number {
  const safeStart = Number.isFinite(startTimeSec) && startTimeSec > 0 ? startTimeSec : 0;
  if (!Number.isFinite(duration) || duration <= 0) {
    return safeStart;
  }
  if (duration <= safeStart) {
    return Math.max(0, duration - 0.1);
  }
  return safeStart;
}

export interface BackgroundMusicController {
  getStatus: () => MusicPlaybackStatus;
  /**
   * Called synchronously inside the visitor's curtain-opening tap gesture.
   * Unlocks unmuted HTMLAudioElement playback for iOS Safari & Chrome, then immediately
   * parks silently at 00:21 until the curtain-opening animation completes.
   */
  primeOnCurtainTap: () => void;
  /**
   * Called strictly when BOTH opening curtains finish their opening animation (`onComplete`).
   * Ensures unmuted audible playback starting at exact 00:21 and continuing until ended.
   */
  startAfterCurtainOpen: () => void;
  /**
   * Fallback trigger used only if a browser restricts automatic playback.
   */
  playFromUserFallback: () => void;
  /**
   * Cleans up event listeners and timers when the root app unmounts.
   */
  destroy: () => void;
}

/**
 * Coordinates a single persistent global HTMLAudioElement so that:
 * 1. The curtain tap unlocks audible playback in iOS Safari & Chrome (unmuted play() in gesture,
 *    never muted-autoplay which iOS Safari pauses when unmuted later).
 * 2. Audio stays paused & parked at 00:21 while the curtains part, then begins audible playback
 *    strictly once BOTH curtains have completely opened.
 * 3. Playback always starts at exact 00:21 (never 00:00), never duplicates or restarts on scroll,
 *    and continues naturally until the track ends.
 * 4. If a browser blocks or pauses playback, status reliably transitions to 'blocked' so the
 *    discreet fallback play button is displayed.
 */
export function createBackgroundMusicController(
  audio: AudioElementLike,
  options?: {
    startTimeSec?: number;
    watchdogMs?: number;
    onStatusChange?: (status: MusicPlaybackStatus) => void;
  }
): BackgroundMusicController {
  const startTimeSec = options?.startTimeSec ?? MUSIC_START_TIME_SEC;
  const watchdogMs = options?.watchdogMs ?? 900;

  let status: MusicPlaybackStatus = 'idle';
  let curtainOpenCompleted = false;
  let hasStartedAudiblePlayback = false;
  let hasConfirmedStartOffset = false;
  let isPausingAfterPrime = false;
  let pendingPlayAfterMetadata = false;
  let destroyed = false;
  let watchdogTimer: ReturnType<typeof setTimeout> | null = null;

  const setStatus = (next: MusicPlaybackStatus) => {
    if (status === next) return;
    status = next;
    options?.onStatusChange?.(next);
  };

  const clearWatchdog = () => {
    if (watchdogTimer !== null) {
      clearTimeout(watchdogTimer);
      watchdogTimer = null;
    }
  };

  // Never mute the audio element: iOS Safari treats muted play() as muted-autoplay
  // and blocks unmuting later outside a user gesture.
  audio.muted = false;
  audio.volume = 1;

  const getTargetStart = (): number => resolveMusicStartTime(audio.duration, startTimeSec);

  const seekToStartTime = (): number => {
    const target = getTargetStart();
    try {
      audio.currentTime = target;
    } catch {
      // Ignore InvalidStateError before metadata loads; retried on loadedmetadata/canplay/playing
    }
    return target;
  };

  const ensureStartOffsetApplied = () => {
    if (hasConfirmedStartOffset || status === 'ended') return;
    const target = getTargetStart();
    if (target <= 0) {
      hasConfirmedStartOffset = true;
      return;
    }
    if (audio.currentTime >= target - 0.5) {
      hasConfirmedStartOffset = true;
      return;
    }
    if (audio.readyState >= 1) {
      seekToStartTime();
      if (audio.currentTime >= target - 0.5) {
        hasConfirmedStartOffset = true;
      }
    }
  };

  const schedulePlaybackWatchdog = () => {
    clearWatchdog();
    if (watchdogMs <= 0) return;
    watchdogTimer = setTimeout(() => {
      watchdogTimer = null;
      if (destroyed || !curtainOpenCompleted || status === 'ended') return;
      if (audio.paused || audio.muted) {
        setStatus('blocked');
      }
    }, watchdogMs);
  };

  const startAudiblePlayback = (fromUserGesture: boolean) => {
    if (destroyed || status === 'ended') return;
    if (hasStartedAudiblePlayback && !audio.paused && !audio.muted) {
      setStatus('playing');
      return;
    }

    audio.muted = false;
    audio.volume = 1;

    if (audio.readyState >= 1) {
      if (!hasConfirmedStartOffset) {
        seekToStartTime();
      }
    } else {
      pendingPlayAfterMetadata = true;
    }

    hasStartedAudiblePlayback = true;

    try {
      const result = audio.play();
      if (result && typeof (result as Promise<void>).then === 'function') {
        (result as Promise<void>).then(
          () => {
            if (destroyed || status === 'ended') return;
            ensureStartOffsetApplied();
            audio.muted = false;
            audio.volume = 1;
            if (!audio.paused && !audio.muted) {
              clearWatchdog();
              setStatus('playing');
            } else {
              hasStartedAudiblePlayback = false;
              setStatus('blocked');
            }
          },
          () => {
            if (destroyed || status === 'ended') return;
            hasStartedAudiblePlayback = false;
            setStatus('blocked');
          }
        );
      } else {
        ensureStartOffsetApplied();
        if (!audio.paused && !audio.muted) {
          clearWatchdog();
          setStatus('playing');
        } else if (!fromUserGesture) {
          hasStartedAudiblePlayback = false;
          setStatus('blocked');
        }
      }
    } catch {
      hasStartedAudiblePlayback = false;
      setStatus('blocked');
    }

    schedulePlaybackWatchdog();
  };

  const handleLoadedMetadata = () => {
    if (destroyed || status === 'ended') return;
    if (!hasConfirmedStartOffset) {
      seekToStartTime();
    }
    if (pendingPlayAfterMetadata && curtainOpenCompleted) {
      pendingPlayAfterMetadata = false;
      startAudiblePlayback(false);
    }
  };

  const handleCanPlay = () => {
    if (destroyed || status === 'ended') return;
    if (!hasConfirmedStartOffset) {
      ensureStartOffsetApplied();
    }
    if (pendingPlayAfterMetadata && curtainOpenCompleted && audio.paused) {
      pendingPlayAfterMetadata = false;
      startAudiblePlayback(false);
    }
  };

  const handlePlaying = () => {
    if (destroyed || status === 'ended') return;
    if (!curtainOpenCompleted) {
      // Still parting curtains — park silently at 00:21 until curtains finish opening
      isPausingAfterPrime = true;
      audio.pause();
      isPausingAfterPrime = false;
      seekToStartTime();
      audio.volume = 1;
      return;
    }
    ensureStartOffsetApplied();
    audio.muted = false;
    audio.volume = 1;
    clearWatchdog();
    hasStartedAudiblePlayback = true;
    setStatus('playing');
  };

  const handlePause = () => {
    if (destroyed || isPausingAfterPrime || status === 'ended' || audio.ended) return;
    if (curtainOpenCompleted && status === 'playing') {
      // Browser or OS unexpectedly paused playback -> show discreet fallback control
      hasStartedAudiblePlayback = false;
      setStatus('blocked');
    }
  };

  const handleEnded = () => {
    if (destroyed) return;
    clearWatchdog();
    pendingPlayAfterMetadata = false;
    setStatus('ended');
  };

  const handleError = () => {
    if (destroyed || status === 'ended') return;
    clearWatchdog();
    if (curtainOpenCompleted) {
      hasStartedAudiblePlayback = false;
      setStatus('blocked');
    }
  };

  audio.addEventListener('loadedmetadata', handleLoadedMetadata);
  audio.addEventListener('canplay', handleCanPlay);
  audio.addEventListener('playing', handlePlaying);
  audio.addEventListener('pause', handlePause);
  audio.addEventListener('ended', handleEnded);
  audio.addEventListener('error', handleError);

  return {
    getStatus: () => status,

    primeOnCurtainTap: () => {
      if (destroyed || status === 'playing' || status === 'ended' || status === 'primed') {
        return;
      }

      setStatus('primed');
      // Keep muted = false so iOS Safari permanently blesses audible playback on this element.
      // Setting volume = 0 silences Desktop/Android during the instantaneous unlock tick.
      audio.muted = false;
      audio.volume = 0;

      if (audio.readyState >= 1) {
        seekToStartTime();
      }

      try {
        const result = audio.play();
        if (result && typeof (result as Promise<void>).then === 'function') {
          (result as Promise<void>).then(
            () => {
              if (destroyed || status === 'ended') return;
              if (!curtainOpenCompleted) {
                isPausingAfterPrime = true;
                audio.pause();
                isPausingAfterPrime = false;
                if (audio.readyState >= 1) {
                  seekToStartTime();
                }
                audio.volume = 1;
              } else {
                ensureStartOffsetApplied();
                audio.muted = false;
                audio.volume = 1;
                hasStartedAudiblePlayback = true;
                clearWatchdog();
                setStatus('playing');
              }
            },
            () => {
              // Restore volume; startAfterCurtainOpen() will retry or surface the fallback button
              audio.volume = 1;
            }
          );
        } else if (!curtainOpenCompleted) {
          isPausingAfterPrime = true;
          audio.pause();
          isPausingAfterPrime = false;
          if (audio.readyState >= 1) {
            seekToStartTime();
          }
          audio.volume = 1;
        }
      } catch {
        audio.volume = 1;
      }
    },

    startAfterCurtainOpen: () => {
      if (destroyed || status === 'ended') {
        return;
      }
      curtainOpenCompleted = true;

      if (status === 'playing' && !audio.paused && !audio.muted) {
        return;
      }

      startAudiblePlayback(false);
    },

    playFromUserFallback: () => {
      if (destroyed || status === 'ended') {
        return;
      }
      curtainOpenCompleted = true;
      hasStartedAudiblePlayback = false;
      startAudiblePlayback(true);
    },

    destroy: () => {
      if (destroyed) return;
      destroyed = true;
      clearWatchdog();
      pendingPlayAfterMetadata = false;
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    },
  };
}
