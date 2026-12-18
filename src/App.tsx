import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Volume2 } from 'lucide-react';
import { CurtainStage, type CurtainState } from './components/CurtainStage';
import { HeroPortrait } from './components/HeroPortrait';
import { PersonalInvitation } from './components/PersonalInvitation';
import { WindingFlowerPath } from './components/WindingFlowerPath';
import { MainMessage } from './components/MainMessage';
import { FloralChoreography } from './components/FloralChoreography';
import { EventDetails } from './components/EventDetails';
import { CountdownTimer } from './components/CountdownTimer';
import { RsvpSection } from './components/RsvpSection';
import { FinalSection } from './components/FinalSection';
import { HummingbirdFlight } from './components/HummingbirdFlight';
import { ASSETS, MUSIC_START_TIME_SEC } from './constants/invitation';
import {
  createBackgroundMusicController,
  getBackgroundMusicSrc,
  type BackgroundMusicController,
  type MusicPlaybackStatus,
} from './utils/backgroundMusic';
import {
  lockPageScroll,
  shouldLockScrollForCurtainState,
} from './utils/scrollLock';

export default function App() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const clusterAnchorRef = useRef<HTMLDivElement | null>(null);
  const storyRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicControllerRef = useRef<BackgroundMusicController | null>(null);

  const initialCurtainMode = useMemo<'auto' | 'open' | 'stay-closed'>(() => {
    if (typeof window === 'undefined') return 'auto';
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return 'open';
    if (params.get('curtain') === 'closed') return 'stay-closed';
    return 'auto';
  }, []);

  const [curtainState, setCurtainState] = useState<CurtainState>(
    initialCurtainMode === 'open' ? 'open' : 'closed'
  );
  const [musicStatus, setMusicStatus] = useState<MusicPlaybackStatus>('idle');
  const isScrollLocked = shouldLockScrollForCurtainState(curtainState);

  const getOrCreateMusicController = useCallback(() => {
    if (musicControllerRef.current) {
      return musicControllerRef.current;
    }
    const audioEl = audioRef.current;
    if (!audioEl) {
      return null;
    }
    const controller = createBackgroundMusicController(audioEl, {
      startTimeSec: MUSIC_START_TIME_SEC,
      onStatusChange: setMusicStatus,
    });
    musicControllerRef.current = controller;
    return controller;
  }, []);

  useEffect(() => {
    getOrCreateMusicController();
    return () => {
      musicControllerRef.current?.destroy();
      musicControllerRef.current = null;
    };
  }, [getOrCreateMusicController]);

  const handleCurtainTap = useCallback(() => {
    getOrCreateMusicController()?.primeOnCurtainTap();
  }, [getOrCreateMusicController]);

  const handleCurtainOpenComplete = useCallback(() => {
    getOrCreateMusicController()?.startAfterCurtainOpen();
  }, [getOrCreateMusicController]);

  const handleFallbackMusicPlay = useCallback(() => {
    getOrCreateMusicController()?.playFromUserFallback();
  }, [getOrCreateMusicController]);

  useEffect(() => {
    if (isScrollLocked) {
      return lockPageScroll();
    }

    document.documentElement.dataset.scrollLocked = 'false';
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isScrollLocked]);

  return (
    <div
      ref={pageRef}
      data-app-curtain-state={curtainState}
      data-scroll-locked={isScrollLocked ? 'true' : 'false'}
      data-music-status={musicStatus}
      className="relative min-h-screen w-full bg-[#FBF7F0] text-[#3B2A22] overflow-x-clip"
    >
      {/* Single persistent global audio element: starts at exact 00:21 once curtains finish opening */}
      <audio
        ref={audioRef}
        src={getBackgroundMusicSrc(ASSETS.backgroundMusic, MUSIC_START_TIME_SEC)}
        preload="auto"
        playsInline
        data-testid="invitation-background-music"
      />

      {/* Subtle full-page warm ivory-pearl & soft blush satin ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20"
        style={{
          background:
            'linear-gradient(180deg, #FBF7F2 0%, #FAF2EE 35%, #FBF7F2 68%, #F5EAE4 100%)',
        }}
      />

      {/* Signature Blush-Pink Floral System (Hero Garden Cluster + Side Blossoms + Floating Petals) */}
      <FloralChoreography
        pageRef={pageRef}
        clusterAnchorRef={clusterAnchorRef}
        isRevealed={curtainState !== 'closed'}
      />

      {/* Single Persistent Animated Hummingbird gliding continuously across every section */}
      <HummingbirdFlight isVisible={curtainState !== 'closed'} />

      <main className="relative w-full">
        {/* 1 & 2. Closed Curved Curtains -> Physical Parting -> Gulzhan 40th Birthday Portrait Hero */}
        <CurtainStage
          initialMode={initialCurtainMode}
          onStateChange={setCurtainState}
          onCurtainTap={handleCurtainTap}
          onCurtainOpenComplete={handleCurtainOpenComplete}
        >
          <HeroPortrait clusterAnchorRef={clusterAnchorRef} />
        </CurtainStage>

        {/* 3 & 4. Story Container: Personal Invitation & Jubilee Message linked by a vertical
            S-shaped champagne-gold winding path with ONE viewport-centered moving blossom */}
        <div ref={storyRef} className="relative w-full">
          <WindingFlowerPath storyRef={storyRef} />
          <PersonalInvitation />
          <MainMessage />
        </div>

        {/* 5. Event Information & Gold-Bordered 2GIS Address Card */}
        <EventDetails />

        {/* 6. Live Asia/Almaty Countdown Timer to January 1, 2027 */}
        <CountdownTimer />

        {/* 7. Interactive Attendance Confirmation (WhatsApp RSVP) */}
        <RsvpSection />
      </main>

      {/* 8. Emotional Final Section */}
      <FinalSection />

      {/* Discreet fallback control shown ONLY if a browser restricts automatic playback */}
      {curtainState === 'open' && musicStatus === 'blocked' && (
        <button
          type="button"
          onClick={handleFallbackMusicPlay}
          aria-label="Музыканы қосу"
          data-testid="music-fallback-play"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-[#D8B986]/75 bg-[#FFFBF7]/92 px-4 py-2.5 text-sm font-serif italic text-[#6D4829] shadow-[0_8px_24px_rgba(109,72,41,0.14)] backdrop-blur-md transition hover:bg-[#FDF3EB] active:scale-[0.98]"
        >
          <Volume2 className="h-4 w-4 text-[#B68D4A]" aria-hidden="true" />
          <span>Әуенді қосу</span>
        </button>
      )}
    </div>
  );
}
