import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
import {
  lockPageScroll,
  shouldLockScrollForCurtainState,
} from './utils/scrollLock';

export default function App() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const clusterAnchorRef = useRef<HTMLDivElement | null>(null);
  const storyRef = useRef<HTMLDivElement | null>(null);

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
  const isScrollLocked = shouldLockScrollForCurtainState(curtainState);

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
      className="relative min-h-screen w-full bg-[#FBF7F0] text-[#3B2A22] overflow-x-clip"
    >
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
    </div>
  );
}
