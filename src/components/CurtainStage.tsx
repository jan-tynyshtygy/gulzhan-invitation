import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ASSETS, IMAGE_DIMENSIONS, INVITATION_COPY } from '../constants/invitation';

export type CurtainState = 'closed' | 'opening' | 'open';
export type CurtainPhase = 'closed' | 'parting' | 'open';

interface CurtainStageProps {
  initialMode: 'auto' | 'open' | 'stay-closed';
  onStateChange?: (state: CurtainState) => void;
  children: React.ReactNode;
}

const LEFT_SILK_BACKDROP =
  'linear-gradient(90deg, #cfb594 0%, #f5ece0 12%, #fffcf6 24%, #d9c0a1 38%, #f7efe4 52%, #fffdf8 66%, #d5bb9b 82%, #f4eadc 94%, #e8d6be 100%)';

const RIGHT_SILK_BACKDROP =
  'linear-gradient(270deg, #cfb594 0%, #f5ece0 12%, #fffcf6 24%, #d9c0a1 38%, #f7efe4 52%, #fffdf8 66%, #d5bb9b 82%, #f4eadc 94%, #e8d6be 100%)';

/**
 * Full-viewport photorealistic silk curtain stage using the exact attached text-free
 * ivory silk curtain photograph (850x1850) split into two independent left & right panels.
 * Displays the completely text-free closed curtain, then parts both panels smoothly off-screen
 * while revealing the frameless mother-and-daughter portrait with synchronized 3D depth zoom.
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
      setCurtainPhase('open');
      setCurtainState('open');
      onStateChange?.('open');
      return;
    }

    setCurtainPhase('parting');
    setCurtainState('opening');
    onStateChange?.('opening');

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(curtainTitleRef.current, { opacity: 0, visibility: 'hidden' });
        gsap.set(curtainLayerRef.current, { opacity: 0, visibility: 'hidden' });
        setCurtainPhase('open');
        setCurtainState('open');
        onStateChange?.('open');
      },
    });
    tlRef.current = tl;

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

    // Synchronized 3D cinematic depth push-in on the mother-and-daughter portrait behind curtains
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

      {/* Physical Independent Left & Right Photorealistic Curtain Panels (Text-Free Attached Photo) */}
      <div
        ref={curtainLayerRef}
        data-testid="curtain-panels-layer"
        className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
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

        {/* Left Independent Photorealistic Silk Curtain Half */}
        <div
          ref={leftPanelRef}
          data-testid="curtain-left"
          style={{
            transformOrigin: 'left top',
            backgroundColor: '#f3e7d5',
            backgroundImage: LEFT_SILK_BACKDROP,
            boxShadow: '12px 0 38px rgba(68, 43, 28, 0.22)',
          }}
          className={`absolute top-0 bottom-0 left-0 w-1/2 overflow-hidden ${panelWillChange}`}
        >
          {/* Mobile: exact full-bleed left 50% of the attached 850x1850 text-free curtain photo */}
          <img
            src={ASSETS.curtainPhoto}
            alt=""
            width={IMAGE_DIMENSIONS.curtainPhoto.width}
            height={IMAGE_DIMENSIONS.curtainPhoto.height}
            data-testid="curtain-photo-left-img"
            referrerPolicy="no-referrer"
            className="md:hidden absolute top-0 left-0 w-[200%] max-w-none h-full object-cover object-top select-none"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          {/* Desktop: aspect-preserved left half flush with exact center seam, seamlessly feathered into silk */}
          <div className="hidden md:block absolute top-0 right-0 h-full aspect-[425/1850] overflow-hidden">
            <img
              src={ASSETS.curtainPhoto}
              alt=""
              width={IMAGE_DIMENSIONS.curtainPhoto.width}
              height={IMAGE_DIMENSIONS.curtainPhoto.height}
              referrerPolicy="no-referrer"
              className="absolute top-0 left-0 w-[200%] max-w-none h-full object-cover object-top select-none"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div
              className="absolute inset-y-0 left-0 w-16"
              style={{
                background:
                  'linear-gradient(90deg, rgba(244, 234, 220, 0.94) 0%, rgba(244, 234, 220, 0) 100%)',
              }}
            />
          </div>
          {/* Soft shadow depth along parting edge */}
          <div
            className="absolute inset-y-0 right-0 w-6"
            style={{
              background:
                'linear-gradient(270deg, rgba(84, 52, 32, 0.14) 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Right Independent Photorealistic Silk Curtain Half */}
        <div
          ref={rightPanelRef}
          data-testid="curtain-right"
          style={{
            transformOrigin: 'right top',
            backgroundColor: '#f3e7d5',
            backgroundImage: RIGHT_SILK_BACKDROP,
            boxShadow: '-12px 0 38px rgba(68, 43, 28, 0.22)',
          }}
          className={`absolute top-0 bottom-0 right-0 w-1/2 overflow-hidden ${panelWillChange}`}
        >
          {/* Mobile: exact full-bleed right 50% of the attached 850x1850 text-free curtain photo */}
          <img
            src={ASSETS.curtainPhoto}
            alt=""
            width={IMAGE_DIMENSIONS.curtainPhoto.width}
            height={IMAGE_DIMENSIONS.curtainPhoto.height}
            data-testid="curtain-photo-right-img"
            referrerPolicy="no-referrer"
            className="md:hidden absolute top-0 right-0 w-[200%] max-w-none h-full object-cover object-top select-none"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          {/* Desktop: aspect-preserved right half flush with exact center seam, seamlessly feathered into silk */}
          <div className="hidden md:block absolute top-0 left-0 h-full aspect-[425/1850] overflow-hidden">
            <img
              src={ASSETS.curtainPhoto}
              alt=""
              width={IMAGE_DIMENSIONS.curtainPhoto.width}
              height={IMAGE_DIMENSIONS.curtainPhoto.height}
              referrerPolicy="no-referrer"
              className="absolute top-0 right-0 w-[200%] max-w-none h-full object-cover object-top select-none"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div
              className="absolute inset-y-0 right-0 w-16"
              style={{
                background:
                  'linear-gradient(270deg, rgba(244, 234, 220, 0.94) 0%, rgba(244, 234, 220, 0) 100%)',
              }}
            />
          </div>
          <div
            className="absolute inset-y-0 left-0 w-6"
            style={{
              background:
                'linear-gradient(90deg, rgba(84, 52, 32, 0.14) 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Centered Luxury Gold Serif Title strictly on the closed curtain surface; fades to opacity 0 as curtains part */}
        {curtainState !== 'open' && (
          <div
            ref={curtainTitleRef}
            data-testid="curtain-center-title"
            className={`pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-5 sm:px-10 pt-[12svh] sm:pt-[14svh] ${panelWillChange}`}
          >
            <div className="relative text-center max-w-[92vw] sm:max-w-[780px] px-4 py-5 sm:px-10 sm:py-7">
              {/* Seamless unclipped sunlit silk glow (zero oval/pill outline) so gold foil floats naturally on silk */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-16 -inset-y-12 -z-10"
                style={{
                  background:
                    'radial-gradient(ellipse 52% 48% at 50% 50%, rgba(255, 250, 241, 0.72) 0%, rgba(250, 240, 224, 0.34) 42%, rgba(250, 240, 224, 0) 74%)',
                }}
              />
              {/* Delicate symmetrical gold top accent rule */}
              <div
                aria-hidden="true"
                className="mx-auto mb-4 sm:mb-5 h-[1px] w-28 sm:w-44"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, #B88B44 35%, #E3C17F 50%, #B88B44 65%, transparent 100%)',
                }}
              />
              <h1 className="font-serif uppercase lining-nums text-center select-none">
                <span className="block text-[clamp(38px,11vw,52px)] sm:text-[66px] leading-[1.06] font-bold tracking-[0.14em] text-hero-champagne-title drop-shadow-[0_2px_12px_rgba(255,250,240,0.96)] drop-shadow-[0_1px_2px_rgba(74,45,16,0.32)]">
                  {INVITATION_COPY.curtainTitleLine1}
                </span>
                <span className="block mt-3 sm:mt-4 text-[clamp(20px,5.6vw,27px)] sm:text-[40px] leading-[1.22] font-semibold tracking-[0.08em] sm:tracking-[0.1em] text-hero-champagne-title drop-shadow-[0_2px_12px_rgba(255,250,240,0.96)] drop-shadow-[0_1px_2px_rgba(74,45,16,0.3)]">
                  {INVITATION_COPY.curtainTitleLine2}
                </span>
              </h1>
              {/* Delicate symmetrical gold bottom accent rule */}
              <div
                aria-hidden="true"
                className="mx-auto mt-4 sm:mt-5 h-[1px] w-28 sm:w-44"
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
        className={`absolute inset-0 z-40 w-full h-full bg-transparent focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C9A46B] ${
          curtainState === 'closed' ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'
        }`}
      />
    </section>
  );
}
