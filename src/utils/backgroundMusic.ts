import { MUSIC_START_TIME_SEC } from '../constants/invitation';

export type MusicPlaybackStatus = 'idle' | 'primed' | 'playing' | 'blocked' | 'ended';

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
   * Unlocks mobile (iOS Safari / Android) audio playback while keeping sound strictly muted
   * until the curtain-opening animation completes.
   */
  primeOnCurtainTap: () => void;
  /**
   * Called strictly when BOTH opening curtains finish their opening animation (`onComplete`).
   * Seeks to exact 00:21 (21s), unmutes, and starts continuous playback until the track ends.
   */
  startAfterCurtainOpen: () => void;
  /**
   * Fallback trigger used only if the browser blocked automatic playback.
   */
  playFromUserFallback: () => void;
  /**
   * Cleans up event listeners when the root app unmounts.
   */
  destroy: () => void;
}

/**
 * Coordinates a single persistent global audio element so that:
 * 1. The curtain tap unlocks mobile Safari/Chrome playback silently (muted).
 * 2. Audible playback begins strictly once curtains finish opening, at exact 00:21.
 * 3. The first 21 seconds are never heard.
 * 4. Playback never duplicates or restarts during scrolling, and stops naturally when ended.
 */
export function createBackgroundMusicController(
  audio: AudioElementLike,
  options?: {
    startTimeSec?: number;
    onStatusChange?: (status: MusicPlaybackStatus) => void;
  }
): BackgroundMusicController {
  const startTimeSec = options?.startTimeSec ?? MUSIC_START_TIME_SEC;
  let status: MusicPlaybackStatus = 'idle';
  let pendingStartAfterMetadata = false;
  let destroyed = false;

  const setStatus = (next: MusicPlaybackStatus) => {
    if (status === next) return;
    status = next;
    options?.onStatusChange?.(next);
  };

  // Ensure silent initial state so pre-21s audio can never leak
  audio.muted = true;
  audio.volume = 0;

  const seekToStartTime = (): number => {
    const target = resolveMusicStartTime(audio.duration, startTimeSec);
    try {
      audio.currentTime = target;
    } catch {
      // Ignore seek errors before metadata is ready; handled on loadedmetadata
    }
    return target;
  };

  const revealAudioAtExactStart = () => {
    if (destroyed || status === 'playing' || status === 'ended') return;

    const target = seekToStartTime();

    const finishUnmuteAndPlay = () => {
      if (destroyed || status === 'playing' || status === 'ended') return;

      // Guard against any browser reverting currentTime to 0 before playback starts
      if (audio.currentTime < target - 0.25) {
        seekToStartTime();
      }

      audio.muted = false;
      audio.volume = 1;

      if (!audio.paused && !audio.ended) {
        setStatus('playing');
        return;
      }

      try {
        const result = audio.play();
        if (result && typeof (result as Promise<void>).then === 'function') {
          (result as Promise<void>).then(
            () => {
              if (!destroyed && status !== 'ended') {
                setStatus('playing');
              }
            },
            () => {
              if (!destroyed && status !== 'ended') {
                audio.muted = true;
                audio.volume = 0;
                setStatus('blocked');
              }
            }
          );
        } else {
          setStatus('playing');
        }
      } catch {
        audio.muted = true;
        audio.volume = 0;
        setStatus('blocked');
      }
    };

    if (audio.seeking) {
      let settled = false;
      let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
      const onSeeked = () => {
        if (settled) return;
        settled = true;
        if (fallbackTimer !== null) {
          clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }
        audio.removeEventListener('seeked', onSeeked);
        finishUnmuteAndPlay();
      };
      audio.addEventListener('seeked', onSeeked, { once: true });
      fallbackTimer = setTimeout(onSeeked, 180);
    } else {
      finishUnmuteAndPlay();
    }
  };

  const handleLoadedMetadata = () => {
    if (destroyed) return;
    if (status === 'primed' || pendingStartAfterMetadata) {
      seekToStartTime();
    }
    if (pendingStartAfterMetadata) {
      pendingStartAfterMetadata = false;
      revealAudioAtExactStart();
    }
  };

  const handleEnded = () => {
    if (destroyed) return;
    pendingStartAfterMetadata = false;
    setStatus('ended');
  };

  audio.addEventListener('loadedmetadata', handleLoadedMetadata);
  audio.addEventListener('ended', handleEnded);

  return {
    getStatus: () => status,

    primeOnCurtainTap: () => {
      if (destroyed || status === 'playing' || status === 'ended' || status === 'primed') {
        return;
      }

      setStatus('primed');
      audio.muted = true;
      audio.volume = 0;

      if (audio.readyState >= 1) {
        seekToStartTime();
      } else if (typeof audio.load === 'function') {
        audio.load();
      }

      // Invoke play() synchronously inside the tap gesture so iOS Safari blesses playback.
      // Because audio is muted with volume=0, nothing is heard while curtains open.
      try {
        const result = audio.play();
        if (result && typeof (result as Promise<void>).catch === 'function') {
          (result as Promise<void>).catch(() => {
            // Will be retried cleanly in startAfterCurtainOpen() or fall back to 'blocked'
          });
        }
      } catch {
        // Handled cleanly in startAfterCurtainOpen()
      }
    },

    startAfterCurtainOpen: () => {
      if (destroyed || status === 'playing' || status === 'ended') {
        return;
      }

      if (audio.readyState < 1) {
        pendingStartAfterMetadata = true;
        if (typeof audio.load === 'function') {
          audio.load();
        }
        return;
      }

      pendingStartAfterMetadata = false;
      revealAudioAtExactStart();
    },

    playFromUserFallback: () => {
      if (destroyed || status === 'playing' || status === 'ended') {
        return;
      }

      if (audio.readyState < 1) {
        pendingStartAfterMetadata = true;
        audio.muted = true;
        audio.volume = 0;
        try {
          const result = audio.play();
          if (result && typeof (result as Promise<void>).catch === 'function') {
            (result as Promise<void>).catch(() => {
              setStatus('blocked');
            });
          }
        } catch {
          setStatus('blocked');
        }
        return;
      }

      pendingStartAfterMetadata = false;
      revealAudioAtExactStart();
    },

    destroy: () => {
      if (destroyed) return;
      destroyed = true;
      pendingStartAfterMetadata = false;
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    },
  };
}
