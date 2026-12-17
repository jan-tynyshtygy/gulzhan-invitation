import React, { useEffect, useRef } from 'react';
import { ASSETS, IMAGE_DIMENSIONS } from '../constants/invitation';
import { computeHummingbirdFlightState } from '../utils/hummingbirdFlight';

interface HummingbirdFlightProps {
  /** Smoothly fades the hummingbird in once the opening curtains begin to part */
  isVisible: boolean;
}

/**
 * Single persistent global hummingbird component mounted ONCE at the root of App.tsx.
 *
 * - Never restarts or unmounts as the guest scrolls through sections.
 * - Uses 3 aligned transparent WebP layers extracted from the uploaded hummingbird artwork
 *   (far wing, body, near wing) with rapid GPU-accelerated wingbeat animations.
 * - Flies naturally Right -> Left, hovers, banks & turns smoothly, flies Left -> Right,
 *   hovers in place, and responds with soft buoyant inertia to page scroll.
 * - Strictly `pointer-events-none` so interactive controls remain 100% unobstructed.
 * - Respects `prefers-reduced-motion: reduce`.
 */
export function HummingbirdFlight({ isVisible }: HummingbirdFlightProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const orientRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const outerEl = outerRef.current;
    const orientEl = orientRef.current;
    if (!outerEl || !orientEl || !isVisible) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lastWidth = -1;
    let lastHeight = -1;
    let lastPhase = '';
    let lastFacing = '';

    const applyState = (elapsedSec: number, scrollInertiaPx: number) => {
      const vw = window.innerWidth || 390;
      const vh = window.innerHeight || 844;
      const state = computeHummingbirdFlightState(elapsedSec, vw, vh, scrollInertiaPx);

      if (state.width !== lastWidth || state.height !== lastHeight) {
        lastWidth = state.width;
        lastHeight = state.height;
        outerEl.style.width = `${state.width}px`;
        outerEl.style.height = `${state.height}px`;
      }

      outerEl.style.transform = `translate3d(${state.x.toFixed(1)}px, ${state.y.toFixed(1)}px, 0)`;
      orientEl.style.transform = `scaleX(${state.scaleX.toFixed(3)})`;
      orientEl.style.opacity = state.opacity.toFixed(3);

      if (state.phase !== lastPhase) {
        lastPhase = state.phase;
        outerEl.setAttribute('data-flight-phase', state.phase);
      }
      if (state.facing !== lastFacing) {
        lastFacing = state.facing;
        outerEl.setAttribute('data-facing', state.facing);
      }
    };

    if (prefersReduced) {
      // Calm static perch near upper-right floral margin when reduced motion is preferred
      applyState(15.6, 0);
      const onResize = () => applyState(15.6, 0);
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    let rafId = 0;
    const startTime = performance.now();
    let lastScrollY = window.scrollY;
    let scrollInertia = 0;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      // Soft opposite buoyant wake so the bird feels suspended in real air while scrolling
      scrollInertia = Math.max(-26, Math.min(26, scrollInertia - delta * 0.08));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const tick = (now: number) => {
      const elapsedSec = (now - startTime) / 1000;
      // Exponentially damp scroll inertia back toward 0
      scrollInertia *= 0.93;
      if (Math.abs(scrollInertia) < 0.05) scrollInertia = 0;

      applyState(elapsedSec, scrollInertia);
      rafId = window.requestAnimationFrame(tick);
    };

    applyState(0, 0);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isVisible]);

  return (
    <div
      ref={outerRef}
      aria-hidden="true"
      data-testid="persistent-hummingbird"
      data-flight-phase="fly-left"
      data-facing="left"
      className={`pointer-events-none fixed top-0 left-0 z-[28] select-none will-change-transform transition-opacity duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        width: '72px',
        height: '108px',
      }}
    >
      <div
        ref={orientRef}
        className="relative w-full h-full will-change-transform"
        style={{ transformOrigin: '50% 48%' }}
      >
        {/* Far wing (behind body) */}
        <img
          src={ASSETS.hummingbirdWingFar}
          alt=""
          width={IMAGE_DIMENSIONS.hummingbird.width}
          height={IMAGE_DIMENSIONS.hummingbird.height}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`${isVisible ? 'hb-wing-far' : ''} absolute inset-0 w-full h-full object-contain will-change-transform`}
        />

        {/* Crisp hummingbird body & tail */}
        <img
          src={ASSETS.hummingbirdBody}
          alt=""
          width={IMAGE_DIMENSIONS.hummingbird.width}
          height={IMAGE_DIMENSIONS.hummingbird.height}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-contain"
        />

        {/* Near wing (in front of body) */}
        <img
          src={ASSETS.hummingbirdWingNear}
          alt=""
          width={IMAGE_DIMENSIONS.hummingbird.width}
          height={IMAGE_DIMENSIONS.hummingbird.height}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`${isVisible ? 'hb-wing-near' : ''} absolute inset-0 w-full h-full object-contain will-change-transform`}
        />
      </div>
    </div>
  );
}
