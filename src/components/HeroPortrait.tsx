import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ASSETS, IMAGE_DIMENSIONS, INVITATION_COPY } from '../constants/invitation';

gsap.registerPlugin(ScrollTrigger);

interface HeroPortraitProps {
  clusterAnchorRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Full-Screen Frameless Main Hero revealed behind the parting photorealistic curtains.
 * - Preserves the untouched composite mother-and-daughter portrait (1086x1448) with
 *   subtle scroll-linked cinematic parallax & depth zoom (zero face overlap).
 * - Positions the LARGE ALL-UPPERCASE champagne-gold editorial serif headline cleanly
 *   in the lower hero zone, layered UNDERNEATH the dense multi-layered ivory floral field
 *   so that scrolling swiftly bursts the flowers outward and unveils the gleaming headline
 *   completely before the next section arrives.
 */
export function HeroPortrait({ clusterAnchorRef }: HeroPortraitProps) {
  const heroContainerRef = useRef<HTMLDivElement | null>(null);
  const portraitParallaxRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const containerEl = heroContainerRef.current;
    const parallaxEl = portraitParallaxRef.current;
    const headlineEl = headlineRef.current;
    if (!containerEl || !parallaxEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const parallaxTween = gsap.to(parallaxEl, {
      yPercent: 5,
      scale: 1.04,
      ease: 'none',
      scrollTrigger: {
        trigger: containerEl,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // Smooth metallic dark champagne-gold headline unveil as the dense lower-hero floral garden bursts open
    const headlineTween = headlineEl
      ? gsap.fromTo(
          headlineEl,
          { scale: 0.95, y: 10, opacity: 0.14 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerEl,
              start: 'top top',
              end: '+=180',
              scrub: true,
            },
          }
        )
      : null;

    return () => {
      parallaxTween.scrollTrigger?.kill();
      parallaxTween.kill();
      headlineTween?.scrollTrigger?.kill();
      headlineTween?.kill();
    };
  }, []);

  return (
    <div
      ref={heroContainerRef}
      data-testid="hero-section-root"
      className="relative w-full min-h-[100svh] flex flex-col justify-start overflow-visible"
    >
      {/* Seamless warm ambient ivory wash for wide landscape viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 85% 70% at 50% 38%, #FBF5EA 0%, #F7EFE2 56%, #FBF7F0 100%)',
        }}
      />

      {/* Full-Screen Frameless Composite Portrait — exact 1:1 square aspect ratio (1254x1254) with object-contain object-top
          so zero pixels, faces, or details are cropped or stretched on mobile or desktop */}
      <div className="relative w-full h-[94svh] sm:h-[98svh] min-h-[680px] max-h-[960px] flex items-start justify-center overflow-hidden bg-[#FBF7F0]">
        <div
          ref={portraitParallaxRef}
          style={{ transformOrigin: 'center 28%' }}
          className="relative w-full aspect-square md:w-auto md:h-[74svh] md:max-h-[660px] md:aspect-square shrink-0 bg-[#F7EFE2]"
        >
          <img
            src={ASSETS.heroCompositePortrait}
            alt="Анасы мен қызының мерекелік портреті"
            width={IMAGE_DIMENSIONS.heroCompositePortrait.width}
            height={IMAGE_DIMENSIONS.heroCompositePortrait.height}
            data-testid="hero-composite-portrait"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain object-top block select-none"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />

          {/* Seamless bottom dissolve anchored to the lower skirt edge so portrait melts into the champagne floral canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%]"
            style={{
              background:
                'linear-gradient(180deg, rgba(251, 247, 240, 0) 0%, rgba(251, 247, 240, 0.72) 62%, #FBF7F0 100%)',
            }}
          />

          {/* Soft horizontal ivory feathering on wide desktop viewports */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-24"
            style={{
              background:
                'linear-gradient(90deg, #FBF7F0 0%, rgba(251, 247, 240, 0.72) 45%, rgba(251, 247, 240, 0) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-24"
            style={{
              background:
                'linear-gradient(270deg, #FBF7F0 0%, rgba(251, 247, 240, 0.72) 45%, rgba(251, 247, 240, 0) 100%)',
            }}
          />
        </div>

        {/* Smooth champagne-cream lower stage wash safely below both faces */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] sm:h-[40%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(251, 247, 240, 0) 0%, rgba(248, 240, 226, 0.52) 26%, rgba(251, 247, 240, 0.96) 58%, #FBF7F0 100%)',
          }}
        />

        {/* Anchor positioned safely BELOW mother's & daughter's faces where the
            abundant multi-layered 3D ivory floral field blankets the entire lower hero area */}
        <div
          ref={clusterAnchorRef}
          data-testid="flower-cluster-anchor"
          className="pointer-events-none absolute inset-x-0 top-[46%] sm:top-[58%] bottom-0"
          aria-hidden="true"
        />

        {/* LARGE UPPERCASE Warm Dark Champagne-Gold Editorial Headline — layered UNDER the floral field
            (z-10 vs floral layer z-25), unveiled in sharp luxury contrast as flowers burst outward */}
        <header className="absolute inset-x-0 bottom-[11.5%] sm:bottom-[11%] z-10 px-3 sm:px-8 text-center">
          <div className="relative inline-block px-4 py-2 sm:px-8 sm:py-3">
            {/* Soft warm ivory-pearl halo behind letters so title never blends into background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-5 -inset-y-2 -z-10 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse 88% 82% at 50% 50%, rgba(255, 253, 249, 0.96) 0%, rgba(251, 246, 236, 0.8) 58%, rgba(251, 247, 240, 0) 100%)',
              }}
            />
            <h2
              ref={headlineRef}
              data-testid="hero-main-title"
              className="font-serif uppercase text-[clamp(22px,6vw,26px)] sm:text-[48px] leading-[1.24] font-bold tracking-[0.02em] sm:tracking-[0.035em] text-hero-champagne-title mx-auto drop-shadow-[0_2px_10px_rgba(255,253,249,0.98)] drop-shadow-[0_1px_2px_rgba(74,45,16,0.28)]"
            >
              <span className="block whitespace-nowrap">{INVITATION_COPY.heroHeadingLine1}</span>
              <span className="block whitespace-nowrap mt-1.5">{INVITATION_COPY.heroHeadingLine2}</span>
            </h2>
          </div>
        </header>
      </div>
    </div>
  );
}
