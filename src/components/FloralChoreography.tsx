import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ASSETS, IMAGE_DIMENSIONS } from '../constants/invitation';
import {
  CLUSTER_FLOWERS,
  HERO_SIDE_FLOWERS,
  PAGE_SIDE_FLOWERS,
  computeClusterFlowerTransform,
  computeSideFrameFlowerTransform,
} from '../utils/floralChoreography';
import { SilkPetal } from './KazakhOrnaments';

gsap.registerPlugin(ScrollTrigger);

interface FloatingPetalSpec {
  id: string;
  side: 'left' | 'right';
  topPercent: number;
  insetPercent: number;
  width: number;
  rotate: number;
  delay: string;
}

const SIDE_PETALS: readonly FloatingPetalSpec[] = [
  { id: 'p1',  side: 'left',  topPercent: 18, insetPercent: 5, width: 20, rotate: 24,  delay: '0s' },
  { id: 'p2',  side: 'right', topPercent: 22, insetPercent: 6, width: 18, rotate: -32, delay: '1.1s' },
  { id: 'p3',  side: 'left',  topPercent: 34, insetPercent: 7, width: 22, rotate: -18, delay: '2.2s' },
  { id: 'p4',  side: 'right', topPercent: 43, insetPercent: 5, width: 24, rotate: 42,  delay: '0.6s' },
  { id: 'p5',  side: 'left',  topPercent: 51, insetPercent: 6, width: 19, rotate: 15,  delay: '1.8s' },
  { id: 'p6',  side: 'right', topPercent: 62, insetPercent: 7, width: 22, rotate: -28, delay: '2.7s' },
  { id: 'p7',  side: 'left',  topPercent: 69, insetPercent: 5, width: 20, rotate: 36,  delay: '0.9s' },
  { id: 'p8',  side: 'right', topPercent: 78, insetPercent: 6, width: 21, rotate: -14, delay: '1.5s' },
  { id: 'p9',  side: 'left',  topPercent: 86, insetPercent: 7, width: 18, rotate: 22,  delay: '2.1s' },
  { id: 'p10', side: 'right', topPercent: 95, insetPercent: 8, width: 22, rotate: -35, delay: '0.4s' },
];

interface FloralChoreographyProps {
  pageRef: React.RefObject<HTMLDivElement | null>;
  clusterAnchorRef: React.RefObject<HTMLDivElement | null>;
  isRevealed?: boolean;
}

/**
 * Complete Luxury Couture Floral System:
 * - System A (z-[14], behind central z-20 text):
 *   1) Hero Vertical Side Framing (20 varied-size blush-pink blossoms framing upper-to-lower left/right hero edges,
 *      keeping portrait faces 100% clear while gracefully framing desktop & mobile side margins).
 *   2) Full-Page Vertical Side Framing (36 irregular blush-pink blossoms distributed along BOTH vertical edges
 *      from PersonalInvitation down to FinalSection — gently drifting outward on scroll
 *      and smoothly reversing on upward scroll).
 *   3) Delicate Floating Blush-Pink Silk Petals along both flanks.
 * - System B (z-[25], in front of hero headline z-10, behind closed z-30 curtains):
 *   36-blossom multi-layered lower-hero floral garden that swiftly bursts diagonally outward on early scroll
 *   to fully reveal the uppercase champagne-gold headline before the next section arrives.
 */
export function FloralChoreography({
  pageRef,
  clusterAnchorRef,
  isRevealed = true,
}: FloralChoreographyProps) {
  const clusterLayerRef = useRef<HTMLDivElement | null>(null);
  const heroSideLayerRef = useRef<HTMLDivElement | null>(null);
  const clusterFlowerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const heroSideFlowerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pageSideFlowerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const openingScatterRef = useRef({ progress: isRevealed ? 1 : 0 });
  const scrollHeroProgressRef = useRef(0);
  const applyHeroFlowersRef = useRef<((p: number) => void) | null>(null);

  useEffect(() => {
    const pageEl = pageRef.current;
    const anchorEl = clusterAnchorRef.current;
    const layerEl = clusterLayerRef.current;
    const heroSideEl = heroSideLayerRef.current;
    if (!pageEl || !anchorEl || !layerEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let currentHeroProgress = Math.max(openingScatterRef.current.progress, scrollHeroProgressRef.current);
    let currentPageProgress = 0;

    const applyHeroFlowers = (heroProgress: number) => {
      currentHeroProgress = heroProgress;
      const vw = pageEl.clientWidth || window.innerWidth;
      const pageRect = pageEl.getBoundingClientRect();
      const anchorRect = anchorEl.getBoundingClientRect();
      const anchorTopInDoc = anchorRect.top - pageRect.top;
      const fieldHeight = Math.max(230, anchorRect.height || 310);

      // Sync hero side frame height with the actual hero container height
      const heroHeightPx = Math.max(680, Math.round(anchorTopInDoc + fieldHeight));
      if (heroSideEl) {
        heroSideEl.style.height = `${heroHeightPx}px`;
      }

      layerEl.style.top = `${Math.round(anchorTopInDoc)}px`;
      layerEl.setAttribute('data-dispersal-progress', heroProgress.toFixed(3));

      // 1. Central lower-hero 36-blossom garden burst
      CLUSTER_FLOWERS.forEach((spec, index) => {
        const el = clusterFlowerRefs.current[index];
        if (!el) return;
        const tf = computeClusterFlowerTransform(
          spec,
          prefersReduced ? 1 : heroProgress,
          vw,
          fieldHeight
        );
        gsap.set(el, {
          x: tf.x,
          y: tf.y,
          rotation: tf.rotation,
          scale: tf.scale,
          opacity: tf.opacity,
          force3D: true,
        });
      });

      // 2. Hero Left & Right Vertical Framing Flowers (upper-to-lower hero edges)
      HERO_SIDE_FLOWERS.forEach((spec, index) => {
        const el = heroSideFlowerRefs.current[index];
        if (!el) return;
        const htf = computeSideFrameFlowerTransform(
          spec,
          prefersReduced ? 0 : heroProgress,
          vw
        );
        el.style.width = `${htf.renderedSize}px`;
        el.style.height = `${htf.renderedSize}px`;
        el.style.display = htf.visible ? 'block' : 'none';
        gsap.set(el, {
          x: htf.x,
          y: htf.yOffset,
          rotation: htf.rotation,
          opacity: htf.opacity,
          force3D: true,
        });
      });
    };

    const applyPageSideFlowers = (pageProgress: number) => {
      currentPageProgress = pageProgress;
      const vw = pageEl.clientWidth || window.innerWidth;

      PAGE_SIDE_FLOWERS.forEach((sideSpec, index) => {
        const el = pageSideFlowerRefs.current[index];
        if (!el) return;
        const stf = computeSideFrameFlowerTransform(
          sideSpec,
          prefersReduced ? 0 : pageProgress,
          vw
        );
        el.style.width = `${stf.renderedSize}px`;
        el.style.height = `${stf.renderedSize}px`;
        el.style.display = stf.visible ? 'block' : 'none';
        gsap.set(el, {
          x: stf.x,
          y: stf.yOffset,
          rotation: stf.rotation,
          opacity: stf.opacity,
          force3D: true,
        });
      });
    };

    applyHeroFlowersRef.current = applyHeroFlowers;
    applyHeroFlowers(currentHeroProgress);
    applyPageSideFlowers(0);

    // Fast dedicated hero ScrollTrigger: combines smoothly with opening scatter so flowers stay gracefully parted
    const heroTrigger = ScrollTrigger.create({
      trigger: pageEl,
      start: 'top top',
      end: () => `+=${Math.min(340, Math.max(250, Math.round((window.innerHeight || 844) * 0.36)))}`,
      scrub: true,
      onUpdate: (self) => {
        scrollHeroProgressRef.current = self.progress;
        applyHeroFlowers(Math.max(openingScatterRef.current.progress, self.progress));
      },
      onRefresh: (self) => {
        scrollHeroProgressRef.current = self.progress;
        applyHeroFlowers(Math.max(openingScatterRef.current.progress, self.progress));
      },
    });

    // Independent page-wide ScrollTrigger for Full-Page Left & Right Vertical Framing Flowers
    const pageTrigger = ScrollTrigger.create({
      trigger: pageEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        applyPageSideFlowers(self.progress);
      },
      onRefresh: (self) => {
        applyPageSideFlowers(self.progress);
      },
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
      applyHeroFlowers(Math.max(openingScatterRef.current.progress, heroTrigger.progress));
      applyPageSideFlowers(pageTrigger.progress);
    };

    const resizeObserver = new ResizeObserver(() => {
      applyHeroFlowers(currentHeroProgress);
      applyPageSideFlowers(currentPageProgress);
    });
    resizeObserver.observe(pageEl);
    window.addEventListener('resize', handleResize);

    return () => {
      applyHeroFlowersRef.current = null;
      heroTrigger.kill();
      pageTrigger.kill();
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [pageRef, clusterAnchorRef]);

  // Smoothly scatter lower-hero blossoms outward toward both sides as the curtains part
  useEffect(() => {
    if (!isRevealed) {
      openingScatterRef.current.progress = 0;
      applyHeroFlowersRef.current?.(0);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || openingScatterRef.current.progress >= 0.99) {
      openingScatterRef.current.progress = 1;
      applyHeroFlowersRef.current?.(1);
      return;
    }

    const tween = gsap.to(openingScatterRef.current, {
      progress: 1,
      duration: 2.35,
      delay: 0.18,
      ease: 'power2.inOut',
      onUpdate: () => {
        applyHeroFlowersRef.current?.(
          Math.max(openingScatterRef.current.progress, scrollHeroProgressRef.current)
        );
      },
    });

    return () => {
      tween.kill();
    };
  }, [isRevealed]);

  return (
    <>
      {/* System A: Abundant Left & Right Vertical Framing Flowers + Floating Petals
          (z-[14] — richly frames the entire vertical invitation behind central z-20 text & cards) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[14] overflow-visible transition-opacity duration-700 ${
          isRevealed ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Upper-to-Lower Hero Left & Right Vertical Framing Blossoms */}
        <div
          ref={heroSideLayerRef}
          data-testid="hero-side-flowers-group"
          className="absolute top-0 left-0 right-0 overflow-visible opacity-[0.88]"
        >
          {HERO_SIDE_FLOWERS.map((spec, idx) => (
            <div
              key={spec.id}
              ref={(el) => {
                heroSideFlowerRefs.current[idx] = el;
              }}
              data-testid={`hero-side-flower-${spec.side}`}
              className="absolute left-0"
              style={{
                top: `${spec.topPercent}%`,
                width: `${spec.mobileSize}px`,
                height: `${spec.mobileSize}px`,
                zIndex: spec.zIndex,
                transformOrigin: 'center center',
              }}
            >
              <img
                src={ASSETS.silkFlower}
                alt=""
                width={IMAGE_DIMENSIONS.silkFlower.width}
                height={IMAGE_DIMENSIONS.silkFlower.height}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                style={{ animationDelay: `${(idx % 6) * -1.1}s` }}
                className={`w-full h-full object-contain object-center drop-shadow-[0_10px_20px_rgba(140,72,90,0.16)] ${
                  idx % 3 === 0
                    ? 'animate-blossom-breeze-a'
                    : idx % 3 === 1
                    ? 'animate-blossom-breeze-b'
                    : 'animate-blossom-breeze-c'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Full-Page Left & Right Vertical Framing Blossoms (36 irregular blooms across all sections) */}
        <div data-testid="side-flowers-group" className="absolute inset-0 overflow-visible opacity-[0.82]">
          {PAGE_SIDE_FLOWERS.map((spec, idx) => (
            <div
              key={spec.id}
              ref={(el) => {
                pageSideFlowerRefs.current[idx] = el;
              }}
              data-testid={`side-flower-${spec.side}`}
              className="absolute left-0"
              style={{
                top: `${spec.topPercent}%`,
                width: `${spec.mobileSize}px`,
                height: `${spec.mobileSize}px`,
                zIndex: spec.zIndex,
                transformOrigin: 'center center',
              }}
            >
              <img
                src={ASSETS.silkFlower}
                alt=""
                width={IMAGE_DIMENSIONS.silkFlower.width}
                height={IMAGE_DIMENSIONS.silkFlower.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain object-center drop-shadow-[0_8px_18px_rgba(140,72,90,0.15)]"
              />
            </div>
          ))}
        </div>

        {/* Subtle Floating Silk Petals along both vertical flanks */}
        <div data-testid="floating-petals-group" className="absolute inset-0 overflow-visible">
          {SIDE_PETALS.map((petal) => (
            <div
              key={petal.id}
              className="absolute animate-petal-gentle opacity-60"
              style={{
                top: `${petal.topPercent}%`,
                left: petal.side === 'left' ? `${petal.insetPercent}%` : undefined,
                right: petal.side === 'right' ? `${petal.insetPercent}%` : undefined,
                width: `${petal.width}px`,
                animationDelay: petal.delay,
              }}
            >
              <SilkPetal className="w-full h-auto" />
            </div>
          ))}
        </div>
      </div>

      {/* System B: Abundant 36-Blossom Lower-Hero Floral Field (z-[25], sits IN FRONT of hero headline
          at scroll 0, cleanly BEHIND closed z-30 curtains, and swiftly bursts diagonally outward on scroll) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[25] overflow-visible transition-opacity duration-700 ${
          isRevealed ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          ref={clusterLayerRef}
          data-testid="main-flower-cluster"
          data-dispersal-progress="0.000"
          className="absolute left-0 right-0 top-0 overflow-visible"
        >
          {CLUSTER_FLOWERS.map((spec, idx) => (
            <div
              key={spec.id}
              ref={(el) => {
                clusterFlowerRefs.current[idx] = el;
              }}
              data-testid="cluster-flower"
              data-flower-role={spec.role}
              className="absolute top-0 left-0"
              style={{
                width: `${spec.size}px`,
                height: `${spec.size}px`,
                zIndex: spec.zIndex,
                transformOrigin: 'center center',
              }}
            >
              <img
                src={ASSETS.silkFlower}
                alt=""
                width={IMAGE_DIMENSIONS.silkFlower.width}
                height={IMAGE_DIMENSIONS.silkFlower.height}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                style={{ animationDelay: `${(idx % 7) * -0.95}s` }}
                className={`w-full h-full object-contain object-center drop-shadow-[0_12px_22px_rgba(140,72,90,0.18)] ${
                  idx % 3 === 0
                    ? 'animate-blossom-breeze-a'
                    : idx % 3 === 1
                    ? 'animate-blossom-breeze-b'
                    : 'animate-blossom-breeze-c'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
