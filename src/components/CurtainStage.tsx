import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ASSETS, IMAGE_DIMENSIONS, INVITATION_COPY } from '../constants/invitation';
import { OpeningPetalBreeze } from './OpeningPetalBreeze';

export type CurtainState = 'closed' | 'opening' | 'open';
export type CurtainPhase = 'closed' | 'parting' | 'open';

interface CurtainStageProps {
  initialMode: 'auto' | 'open' | 'stay-closed';
  onStateChange?: (state: CurtainState) => void;
  children: React.ReactNode;
}

/* Very light pale blush-pink, almost ivory glossy satin folds with silky highlights */
const LEFT_SILK_BACKDROP =
  'linear-gradient(90deg, #e5d1d6 0%, #f9eef1 12%, #fffcfd 24%, #ecd9de 38%, #fbf2f4 52%, #fffdfe 66%, #e7d4d9 82%, #f9edf0 94%, #f2e2e6 100%)';

const RIGHT_SILK_BACKDROP =
  'linear-gradient(270deg, #e5d1d6 0%, #f9eef1 12%, #fffcfd 24%, #ecd9de 38%, #fbf2f4 52%, #fffdfe 66%, #e7d4d9 82%, #f9edf0 94%, #f2e2e6 100%)';

/* Pale blush-ivory glossy silk filter preserving realistic folds and silky reflections */
const BLUSH_SATIN_PHOTO_FILTER =
  'saturate(0.84) hue-rotate(-24deg) brightness(1.06) contrast(0.97)';

/**
 * Full-viewport photorealistic pale blush-pink glossy satin curtain stage split into two
 * independent left & right panels. Displays the closed curtain with unified antique-gold serif
 * title, then parts both panels smoothly in opposite directions while unleashing a gentle
 * outward-scattering breeze of blush petals & blossoms around Gulzhan's 40th birthday portrait.
 */
export function CurtainStage({
  initialMode,
  onStateChange,
  children,
}: CurtainStageProps) {
  const [curtainState, setCurtainState] = useState<CurtainState>(
    initialMode === 'open' ? 'open' : 'closed'
  );
  const [curtainPhase, setCurtainPhase] = useState<CurtainPhase>(
    initialMode === 'open' ? 'open' : 'closed'
  );

  const curtainLayerRef = useRef<HTMLDivElement | null>(null);
  const leftPanelRef = useRef<HTMLDivElement | null>(null);
  const rightPanelRef = useRef<HTMLDivElement | null>(null);
  const leftSheerRef = useRef<HTMLDivElement | null>(null);
  const rightSheerRef = useRef<HTMLDivElement | null>(null);
  const curtainTitleRef = useRef<HTMLDivElement | null>(null);
  const heroDepthRef = useRef<HTMLDivElement | null>(null);
  const tapOverlayRef = useRef<HTMLButtonElement | null>(null);
  const hasTriggeredRef = useRef(initialMode === 'open');
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const safetyUnlockTimerRef = useRef<number | null>(null);

  const finalizeOpenState = () => {
    if (safetyUnlockTimerRef.current !== null) {
      window.clearTimeout(safetyUnlockTimerRef.current);
      safetyUnlockTimerRef.current = null;
    }
    if (curtainTitleRef.current) {
      gsap.set(curtainTitleRef.current, { opacity: 0, visibility: 'hidden' });
    }
    if (curtainLayerRef.current) {
      gsap.set(curtainLayerRef.current, { opacity: 0, visibility: 'hidden' });
    }
    setCurtainPhase('open');
    setCurtainState('open');
    onStateChange?.('open');
  };

  const openCurtains = (instant = false) => {
    if (hasTriggeredRef.current && !instant) return;
    hasTriggeredRef.current = true;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (instant || prefersReduced) {
      gsap.set(tapOverlayRef.current, { pointerEvents: 'none' });
      if (curtainTitleRef.current) {
        gsap.set(curtainTitleRef.current, { opacity: 0, visibility: 'hidden' });
      }
      gsap.set(leftPanelRef.current, { xPercent: -108, scaleX: 0.66, skewX: 0, rotateY: 0 });
      gsap.set(rightPanelRef.current, { xPercent: 108, scaleX: 0.66, skewX: 0, rotateY: 0 });
      gsap.set(leftSheerRef.current, { xPercent: -110, scaleX: 0.66 });
      gsap.set(rightSheerRef.current, { xPercent: 110, scaleX: 0.66 });
      gsap.set(curtainLayerRef.current, { opacity: 0, visibility: 'hidden' });
      gsap.set(heroDepthRef.current, { scale: 1, y: 0, opacity: 1 });
      finalizeOpenState();
      return;
    }

    setCurtainPhase('parting');
    setCurtainState('opening');
    onStateChange?.('opening');

    const tl = gsap.timeline({
      onComplete: finalizeOpenState,
    });
    tlRef.current = tl;

    // Safeguard: guarantee scroll unlock even if browser throttles rAF in a backgrounded tab
    safetyUnlockTimerRef.current = window.setTimeout(() => {
      if (tlRef.current && tlRef.current.progress() < 1) {
        tlRef.current.progress(1);
      } else {
        finalizeOpenState();
      }
    }, 4200);

    tl.addLabel('curtainsPart', 0);

    // Smoothly fade the closed-curtain gold title opacity down to 0 as curtains begin parting
    if (curtainTitleRef.current) {
      tl.to(
        curtainTitleRef.current,
        {
          opacity: 0,
          scale: 0.97,
          duration: 1.05,
          ease: 'power2.out',
          onComplete: () => {
            if (curtainTitleRef.current) {
              gsap.set(curtainTitleRef.current, { visibility: 'hidden' });
            }
          },
        },
        'curtainsPart'
      );
    }

    // Left & right independent photorealistic curtain panels glide completely off-screen
    tl.to(
      leftPanelRef.current,
      {
        xPercent: -108,
        scaleX: 0.66,
        duration: 2.45,
        ease: 'power3.inOut',
      },
      'curtainsPart'
    );
    tl.to(
      rightPanelRef.current,
      {
        xPercent: 108,
        scaleX: 0.66,
        duration: 2.45,
        ease: 'power3.inOut',
      },
      'curtainsPart'
    );

    // Subtle 3D drape curvature & silk inertia sway attached to each panel
    tl.to(
      leftPanelRef.current,
      { skewX: -2.4, rotateY: 8, duration: 0.9, ease: 'sine.out' },
      'curtainsPart'
    )
      .to(
        leftPanelRef.current,
        { skewX: 0.5, rotateY: 2, duration: 0.85, ease: 'sine.inOut' },
        'curtainsPart+=0.9'
      )
      .to(
        leftPanelRef.current,
        { skewX: 0, rotateY: 0, duration: 0.7, ease: 'sine.out' },
        'curtainsPart+=1.75'
      );

    tl.to(
      rightPanelRef.current,
      { skewX: 2.4, rotateY: -8, duration: 0.9, ease: 'sine.out' },
      'curtainsPart'
    )
      .to(
        rightPanelRef.current,
        { skewX: -0.5, rotateY: -2, duration: 0.85, ease: 'sine.inOut' },
        'curtainsPart+=0.9'
      )
      .to(
        rightPanelRef.current,
        { skewX: 0, rotateY: 0, duration: 0.7, ease: 'sine.out' },
        'curtainsPart+=1.75'
      );

    // Secondary sheer silk lining trails gracefully off-screen behind the primary drapes
    tl.to(
      leftSheerRef.current,
      {
        xPercent: -110,
        scaleX: 0.66,
        duration: 2.55,
        ease: 'power2.inOut',
      },
      'curtainsPart+=0.12'
    );
    tl.to(
      rightSheerRef.current,
      {
        xPercent: 110,
        scaleX: 0.66,
        duration: 2.55,
        ease: 'power2.inOut',
      },
      'curtainsPart+=0.12'
    );

    // Synchronized 3D cinematic depth push-in on Gulzhan's portrait behind curtains
    tl.to(
      heroDepthRef.current,
      {
        scale: 1,
        y: 0,
        opacity: 1,
        duration: 2.5,
        ease: 'power2.out',
      },
      'curtainsPart+=0.15'
    );
  };

  useEffect(() => {
    if (heroDepthRef.current) {
      if (initialMode === 'open') {
        gsap.set(heroDepthRef.current, { scale: 1, y: 0, opacity: 1 });
      } else {
        gsap.set(heroDepthRef.current, { scale: 0.89, y: 18, opacity: 0.92 });
      }
    }

    if (initialMode === 'open') {
      openCurtains(true);
      return;
    }

    if (initialMode === 'stay-closed') {
      setCurtainPhase('closed');
      onStateChange?.('closed');
      return;
    }

    setCurtainPhase('closed');
    onStateChange?.('closed');
    // Hold closed photorealistic curtain gracefully so guests admire the title, then fade title & part
    const timer = window.setTimeout(() => {
      openCurtains(false);
    }, 1750);

    return () => {
      window.clearTimeout(timer);
      if (safetyUnlockTimerRef.current !== null) {
        window.clearTimeout(safetyUnlockTimerRef.current);
        safetyUnlockTimerRef.current = null;
      }
      tlRef.current?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode]);

  const panelWillChange = curtainState === 'opening' ? 'will-change-transform' : '';

  return (
    <section
      aria-label="Мерейтой пердесі және басты бөлім"
      data-testid="curtain-stage"
      data-curtain-state={curtainState}
      data-curtain-phase={curtainPhase}
      className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-x-clip"
    >
      {/* Revealed Frameless Hero Content behind the curtains with synchronized 3D depth push-in */}
      <div
        className="relative z-10 flex-1 flex flex-col"
        style={{ perspective: '1200px' }}
      >
        <div
          ref={heroDepthRef}
          data-testid="hero-depth-stage"
          style={{ transformOrigin: 'center 38%' }}
          className={`flex-1 flex flex-col ${panelWillChange}`}
        >
          {children}
        </div>
      </div>

      {/* Continuous curved outward-scattering blush petals & mini blossoms active once curtains open */}
      <OpeningPetalBreeze isActive={curtainState !== 'closed'} />

      {/* Physical Independent Left & Right Photorealistic Curtain Panels (Text-Free Attached Photo) */}
      <div
        ref={curtainLayerRef}
        data-testid="curtain-panels-layer"
        className={`pointer-events-none ${
          curtainState === 'open' ? 'absolute' : 'fixed'
        } inset-0 z-30 overflow-hidden`}
        style={{ perspective: '1400px' }}
        aria-hidden={curtainState === 'open'}
      >
        {/* Inner sheer silk lining trailing gently behind the heavy photorealistic drapes */}
        <div
          ref={leftSheerRef}
          style={{ transformOrigin: 'left top' }}
          className={`satin-sheer-left absolute top-0 bottom-0 left-0 w-[51%] ${panelWillChange}`}
        />
        <div
          ref={rightSheerRef}
          style={{ transformOrigin: 'right top' }}
          className={`satin-sheer-right absolute top-0 bottom-0 right-0 w-[51%] ${panelWillChange}`}
        />

        {/* Left Independent Pale Blush-Pink Glossy Satin Curtain Half */}
        <div
          ref={leftPanelRef}
          data-testid="curtain-left"
          style={{
            transformOrigin: 'left top',
            backgroundColor: '#f7eaee',
            backgroundImage: LEFT_SILK_BACKDROP,
            boxShadow: '12px 0 38px rgba(108, 66, 78, 0.18)',
          }}
          className={`absolute top-0 bottom-0 left-0 w-1/2 overflow-hidden ${panelWillChange}`}
        >
          {/* Mobile: full-bleed left 50% of photorealistic satin curtain graded to pale blush-ivory */}
          <img
            src={ASSETS.curtainPhoto}
            alt=""
            width={IMAGE_DIMENSIONS.curtainPhoto.width}
            height={IMAGE_DIMENSIONS.curtainPhoto.height}
            data-testid="curtain-photo-left-img"
            referrerPolicy="no-referrer"
            style={{ filter: BLUSH_SATIN_PHOTO_FILTER }}
            className="md:hidden absolute top-0 left-0 w-[200%] max-w-none h-full object-cover object-top select-none"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          {/* Desktop: aspect-preserved left half flush with exact center seam, feathered into pale blush satin */}
          <div className="hidden md:block absolute top-0 right-0 h-full aspect-[425/1850] overflow-hidden">
            <img
              src={ASSETS.curtainPhoto}
              alt=""
              width={IMAGE_DIMENSIONS.curtainPhoto.width}
              height={IMAGE_DIMENSIONS.curtainPhoto.height}
              referrerPolicy="no-referrer"
              style={{ filter: BLUSH_SATIN_PHOTO_FILTER }}
              className="absolute top-0 left-0 w-[200%] max-w-none h-full object-cover object-top select-none"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div
              className="absolute inset-y-0 left-0 w-16"
              style={{
                background:
                  'linear-gradient(90deg, rgba(249, 237, 240, 0.95) 0%, rgba(249, 237, 240, 0) 100%)',
              }}
            />
          </div>
          {/* Delicate pale blush-pink glossy satin sheen & silky reflection veil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(255, 230, 238, 0.28) 0%, rgba(255, 250, 252, 0.34) 30%, rgba(248, 218, 228, 0.22) 64%, rgba(255, 246, 249, 0.3) 100%)',
              mixBlendMode: 'soft-light',
            }}
          />
          {/* Soft blush-ivory silk specular highlight along folds */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(255, 245, 248, 0.12) 0%, rgba(255, 234, 241, 0.18) 52%, rgba(252, 236, 241, 0.22) 100%)',
            }}
          />
          {/* Soft shadow depth along parting edge */}
          <div
            className="absolute inset-y-0 right-0 w-6"
            style={{
              background:
                'linear-gradient(270deg, rgba(120, 74, 88, 0.14) 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Right Independent Pale Blush-Pink Glossy Satin Curtain Half */}
        <div
          ref={rightPanelRef}
          data-testid="curtain-right"
          style={{
            transformOrigin: 'right top',
            backgroundColor: '#f7eaee',
            backgroundImage: RIGHT_SILK_BACKDROP,
            boxShadow: '-12px 0 38px rgba(108, 66, 78, 0.18)',
          }}
          className={`absolute top-0 bottom-0 right-0 w-1/2 overflow-hidden ${panelWillChange}`}
        >
          {/* Mobile: full-bleed right 50% of photorealistic satin curtain graded to pale blush-ivory */}
          <img
            src={ASSETS.curtainPhoto}
            alt=""
            width={IMAGE_DIMENSIONS.curtainPhoto.width}
            height={IMAGE_DIMENSIONS.curtainPhoto.height}
            data-testid="curtain-photo-right-img"
            referrerPolicy="no-referrer"
            style={{ filter: BLUSH_SATIN_PHOTO_FILTER }}
            className="md:hidden absolute top-0 right-0 w-[200%] max-w-none h-full object-cover object-top select-none"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          {/* Desktop: aspect-preserved right half flush with exact center seam, feathered into pale blush satin */}
          <div className="hidden md:block absolute top-0 left-0 h-full aspect-[425/1850] overflow-hidden">
            <img
              src={ASSETS.curtainPhoto}
              alt=""
              width={IMAGE_DIMENSIONS.curtainPhoto.width}
              height={IMAGE_DIMENSIONS.curtainPhoto.height}
              referrerPolicy="no-referrer"
              style={{ filter: BLUSH_SATIN_PHOTO_FILTER }}
              className="absolute top-0 right-0 w-[200%] max-w-none h-full object-cover object-top select-none"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div
              className="absolute inset-y-0 right-0 w-16"
              style={{
                background:
                  'linear-gradient(270deg, rgba(249, 237, 240, 0.95) 0%, rgba(249, 237, 240, 0) 100%)',
              }}
            />
          </div>
          {/* Delicate pale blush-pink glossy satin sheen & silky reflection veil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(270deg, rgba(255, 230, 238, 0.28) 0%, rgba(255, 250, 252, 0.34) 30%, rgba(248, 218, 228, 0.22) 64%, rgba(255, 246, 249, 0.3) 100%)',
              mixBlendMode: 'soft-light',
            }}
          />
          {/* Soft blush-ivory silk specular highlight along folds */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(255, 245, 248, 0.12) 0%, rgba(255, 234, 241, 0.18) 52%, rgba(252, 236, 241, 0.22) 100%)',
            }}
          />
          <div
            className="absolute inset-y-0 left-0 w-6"
            style={{
              background:
                'linear-gradient(90deg, rgba(120, 74, 88, 0.14) 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Centered Unified Antique-Gold Serif Title strictly on the closed curtain surface; fades to opacity 0 as curtains part */}
        {curtainState !== 'open' && (
          <div
            ref={curtainTitleRef}
            data-testid="curtain-center-title"
            className={`pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-5 sm:px-10 pt-[12svh] sm:pt-[14svh] ${panelWillChange}`}
          >
            <div className="relative text-center max-w-[92vw] sm:max-w-[780px] px-4 py-5 sm:px-10 sm:py-7">
              {/* Seamless unclipped pearl-blush silk glow so antique gold foil floats naturally on satin */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-16 -inset-y-12 -z-10"
                style={{
                  background:
                    'radial-gradient(ellipse 56% 52% at 50% 50%, rgba(255, 250, 251, 0.78) 0%, rgba(252, 238, 242, 0.38) 44%, rgba(252, 238, 242, 0) 76%)',
                }}
              />
              {/* Delicate symmetrical gold top accent rule */}
              <div
                aria-hidden="true"
                className="mx-auto mb-5 sm:mb-6 h-[1px] w-28 sm:w-44"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, #B88B44 35%, #E3C17F 50%, #B88B44 65%, transparent 100%)',
                }}
              />
              <h1
                className="font-serif uppercase lining-nums text-center select-none text-[clamp(30px,8vw,40px)] sm:text-[50px] md:text-[56px] leading-[1.24] font-semibold tracking-[0.07em] sm:tracking-[0.09em] text-hero-champagne-title drop-shadow-[0_2px_12px_rgba(255,250,251,0.96)] drop-shadow-[0_1px_2px_rgba(74,45,16,0.3)]"
                style={{ textWrap: 'balance', fontFeatureSettings: '"lnum" 1' }}
              >
                {INVITATION_COPY.mainTitle}
              </h1>
              {/* Delicate symmetrical gold bottom accent rule */}
              <div
                aria-hidden="true"
                className="mx-auto mt-5 sm:mt-6 h-[1px] w-28 sm:w-44"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, #B88B44 35%, #E3C17F 50%, #B88B44 65%, transparent 100%)',
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Accessible Interactive Tap Layer over Closed Curtain */}
      <button
        ref={tapOverlayRef}
        type="button"
        onClick={() => openCurtains(false)}
        disabled={curtainState !== 'closed'}
        aria-label="Пердені ашу"
        className={`${
          curtainState === 'closed'
            ? 'fixed inset-0 z-40 pointer-events-auto cursor-pointer'
            : 'absolute inset-0 z-40 pointer-events-none'
        } w-full h-full bg-transparent focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C9A46B]`}
      />
    </section>
  );
}
