import React, { useMemo, useRef, useState } from 'react';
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
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const clusterAnchorRef = useRef<HTMLDivElement | null>(null);
  const storyRef = useRef<HTMLDivElement | null>(null);
  const [curtainState, setCurtainState] = useState<CurtainState>('closed');

  const initialCurtainMode = useMemo<'auto' | 'open' | 'stay-closed'>(() => {
    if (typeof window === 'undefined') return 'auto';
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return 'open';
    if (params.get('curtain') === 'closed') return 'stay-closed';
    return 'auto';
  }, []);

  return (
    <div
      ref={pageRef}
      data-app-curtain-state={curtainState}
      className="relative min-h-screen w-full bg-[#FBF7F0] text-[#3B2A22] overflow-x-clip"
    >
      {/* Subtle full-page warm ivory-to-beige satin ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20"
        style={{
          background:
            'linear-gradient(180deg, #FBF7F0 0%, #FAF3E8 35%, #FBF7F0 68%, #F4E9D8 100%)',
        }}
      />

      {/* Three-Group Signature Floral System (15-Flower Hero Cluster + Side Flowers + Floating Petals) */}
      <FloralChoreography
        pageRef={pageRef}
        clusterAnchorRef={clusterAnchorRef}
        isRevealed={curtainState !== 'closed'}
      />

      <main className="relative w-full">
        {/* 1 & 2. Closed Curved Curtains -> Physical Parting -> 3D Depth Frameless Composite Hero */}
        <CurtainStage
          initialMode={initialCurtainMode}
          onStateChange={setCurtainState}
        >
          <HeroPortrait clusterAnchorRef={clusterAnchorRef} />
        </CurtainStage>

        {/* 3, 4 & 5. Story Container: Personal Invitation + Little Girl + Main Message
            linked by a long vertical S-shaped champagne-gold winding path with ONE
            viewport-centered moving white silk flower */}
        <div ref={storyRef} className="relative w-full">
          <WindingFlowerPath storyRef={storyRef} />
          <PersonalInvitation />
          <MainMessage />
        </div>

        {/* 6. Event Information & Gold-Bordered 2GIS Address Card */}
        <EventDetails />

        {/* 7. Live Asia/Almaty Countdown Timer to January 2, 2027 */}
        <CountdownTimer />

        {/* 8. Interactive Attendance Confirmation (RSVP) */}
        <RsvpSection />
      </main>

      {/* 9. Emotional Final Section */}
      <FinalSection />

      {/* 10. Real Uploaded MP3 Background Music Circular Champagne-Gold Toggle */}
      <MusicPlayer />
    </div>
  );
}
