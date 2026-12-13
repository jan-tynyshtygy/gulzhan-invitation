import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ASSETS } from '../constants/invitation';

const MUSIC_MUTED_KEY = 'talgat-gulzhan-2027-music-muted';
const TARGET_VOLUME = 0.72;
const FADE_DURATION_MS = 1400;

function readSavedMutedPreference(): boolean {
  try {
    return window.localStorage.getItem(MUSIC_MUTED_KEY) === 'true';
  } catch {
    return false;
  }
}

function writeSavedMutedPreference(muted: boolean): void {
  try {
    window.localStorage.setItem(MUSIC_MUTED_KEY, muted ? 'true' : 'false');
  } catch {
    // Ignore restricted storage environments
  }
}

/**
 * Luxury circular champagne-gold background music player for the uploaded Kazakh song
 * («Мөлдір Әуелбекова – Балапаным»).
 * - Respects mobile autoplay rules by beginning smoothly with a volume fade-in on the
 *   visitor's first interaction (unless previously muted).
 * - Loops seamlessly and plays uninterrupted during vertical scrolling.
 * - Never interrupts or restarts the curtain opening animation.
 */
export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const isMutedByUserRef = useRef<boolean>(false);
  const hasInteractedRef = useRef<boolean>(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      window.cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (audio: HTMLAudioElement, from: number, to: number, durationMs: number, onDone?: () => void) => {
      cancelFade();
      const startTime = performance.now();
      audio.volume = Math.min(1, Math.max(0, from));

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / durationMs);
        // Smooth cubic ease-out curve for gentle fade
        const eased = 1 - Math.pow(1 - t, 3);
        audio.volume = Math.min(1, Math.max(0, from + (to - from) * eased));

        if (t < 1) {
          fadeFrameRef.current = window.requestAnimationFrame(step);
        } else {
          fadeFrameRef.current = null;
          onDone?.();
        }
      };

      fadeFrameRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const startWithFadeIn = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    try {
      audio.volume = 0;
      await audio.play();
      setIsPlaying(true);
      fadeVolume(audio, 0, TARGET_VOLUME, FADE_DURATION_MS);
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, [fadeVolume]);

  const pauseWithFadeOut = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const currentVol = audio.volume;
    setIsPlaying(false);
    fadeVolume(audio, currentVol, 0, 380, () => {
      audio.pause();
    });
  }, [fadeVolume]);

  useEffect(() => {
    isMutedByUserRef.current = readSavedMutedPreference();

    const handleFirstInteraction = (event: Event) => {
      if (hasInteractedRef.current) return;
      // Ignore clicks directly on the music button so its own toggle handler governs state
      const target = event.target as HTMLElement | null;
      if (target?.closest('[data-testid="music-toggle"]')) {
        hasInteractedRef.current = true;
        return;
      }

      hasInteractedRef.current = true;
      if (!isMutedByUserRef.current) {
        void startWithFadeIn();
      }
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });

    return () => {
      cancelFade();
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      audioRef.current?.pause();
    };
  }, [cancelFade, startWithFadeIn]);

  const handleToggle = async () => {
    hasInteractedRef.current = true;
    if (isPlaying) {
      isMutedByUserRef.current = true;
      writeSavedMutedPreference(true);
      pauseWithFadeOut();
    } else {
      isMutedByUserRef.current = false;
      writeSavedMutedPreference(false);
      await startWithFadeIn();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      <audio
        ref={audioRef}
        src={ASSETS.backgroundMusicMp3}
        loop
        preload="auto"
        playsInline
        data-testid="invitation-audio"
      />
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Әуенді өшіру' : 'Әуенді қосу'}
        data-testid="music-toggle"
        className={`relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full border transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C9A46B] ${
          isPlaying
            ? 'border-[#F2DCB0] text-[#FFFDF9] shadow-[0_12px_28px_-6px_rgba(164,121,62,0.58)]'
            : 'border-[#C9A46B]/85 text-[#5D3F22] hover:scale-[1.04] shadow-[0_10px_24px_-8px_rgba(84,52,32,0.3)]'
        }`}
        style={{
          background: isPlaying
            ? 'linear-gradient(145deg, #D9B67D 0%, #B78A4A 52%, #8F6630 100%)'
            : 'linear-gradient(145deg, #FFFDF9 0%, #F6EAD7 58%, #E6CFA9 100%)',
        }}
      >
        {/* Subtle outer champagne-gold ring when playing */}
        {isPlaying && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full border border-[#D8B67E]/65 animate-pulse"
          />
        )}
        {isPlaying ? (
          <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
        ) : (
          <VolumeX className="w-5 h-5 shrink-0" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
