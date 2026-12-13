import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ASSETS, IMAGE_DIMENSIONS } from '../constants/invitation';
import { computeWindingFlowerViewportState } from '../utils/floralChoreography';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

/**
 * Long vertical S-shaped champagne-gold winding curve in normalized 400x1200 viewBox.
 * Starts softly near «Құрметтім!», sweeps gently right -> left -> right -> left
 * behind the invitation copy and around the full-body little girl portrait, and
 * ends centered near «Қуанышымызға ортақтасып, ақ тілегіңізді арнауыңызды асыға күтеміз!».
 */
const S_WINDING_PATH_D =
  'M 200 18 ' +
  'C 328 110, 336 235, 200 320 ' +
  'C 64 405, 58 535, 200 620 ' +
  'C 340 705, 340 835, 200 920 ' +
  'C 82 994, 118 1104, 200 1182';

const VIEWBOX_WIDTH = 400;
const VIEWBOX_HEIGHT = 1200;
const FLOWER_SIZE_PX = 66;

/**
 * Binary-searches the SVG path length to find the exact point on the S-curve
 * whose SVG Y matches `targetSvgY`. Because our S-curve is strictly monotonic in Y,
 * 12 iterations converge to < 0.25 SVG units (< 0.1px on screen).
 */
function getPointAtSvgY(pathEl: SVGPathElement, totalLen: number, targetSvgY: number): DOMPoint {
  let lo = 0;
  let hi = totalLen;
  for (let i = 0; i < 12; i++) {
    const mid = (lo + hi) * 0.5;
    const pt = pathEl.getPointAtLength(mid);
    if (pt.y < targetSvgY) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return pathEl.getPointAtLength((lo + hi) * 0.5);
}

interface WindingFlowerPathProps {
  storyRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Replaces the straight vertical flower line with a long vertical S-shaped
 * champagne-gold winding curve spanning the personal invitation, little girl portrait,
 * and main message.
 *
 * ONE pure white silk flower (no pearls, beads, stems, or extra flowers) glides along
 * the S-curve staying visually centered near the middle of the visitor's screen as
 * content scrolls upward, finishing gently near the final message sentence and
 * reversing smoothly on upward scroll.
 */
export function WindingFlowerPath({ storyRef }: WindingFlowerPathProps) {
  const trackWrapperRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const flowerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const storyEl = storyRef.current;
    const trackEl = trackWrapperRef.current;
    const svgEl = svgRef.current;
    const pathEl = pathRef.current;
    const flowerEl = flowerRef.current;
    if (!storyEl || !trackEl || !svgEl || !pathEl || !flowerEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalLength = pathEl.getTotalLength();

    const syncFlowerPosition = () => {
      const svgRect = svgEl.getBoundingClientRect();
      const vh = window.innerHeight || 844;
      const vw = window.innerWidth || 390;

      // Compute exact viewport-centered progress along the S-curve
      const state = computeWindingFlowerViewportState(svgRect.top, svgRect.height, vh);

      // Map normalized progress [0..1] to the exact SVG Y coordinate [18..1182]
      const targetSvgY = 18 + (prefersReduced ? 0.5 : state.progress) * (1182 - 18);
      const pt = getPointAtSvgY(pathEl, totalLength, targetSvgY);

      // Convert SVG coordinates into exact viewport screen coordinates
      const scaleX = svgRect.width / VIEWBOX_WIDTH;
      const scaleY = svgRect.height / VIEWBOX_HEIGHT;

      const rawCenterX = svgRect.left + pt.x * scaleX;
      const halfFlower = FLOWER_SIZE_PX / 2;
      const clampedX = Math.min(Math.max(rawCenterX - halfFlower, 8), vw - FLOWER_SIZE_PX - 8);
      const exactY = svgRect.top + pt.y * scaleY - halfFlower;

      flowerEl.setAttribute('data-winding-progress', state.progress.toFixed(3));
      flowerEl.setAttribute('data-viewport-centered', String(state.isCenteredInViewport));

      gsap.set(flowerEl, {
        x: clampedX,
        y: exactY,
        rotation: prefersReduced ? 0 : state.rotation,
        scale: prefersReduced ? 1 : state.scale,
        opacity: state.opacity,
        force3D: true,
      });
    };

    syncFlowerPosition();

    const st = ScrollTrigger.create({
      trigger: storyEl,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: syncFlowerPosition,
      onRefresh: syncFlowerPosition,
    });

    const handleScrollOrResize = () => {
      syncFlowerPosition();
    };

    const resizeObserver = new ResizeObserver(syncFlowerPosition);
    resizeObserver.observe(storyEl);
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });

    return () => {
      st.kill();
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize);
    };
  }, [storyRef]);

  return (
    <>
      {/* Subtle long S-shaped champagne-gold decorative winding path behind invitation story */}
      <div
        ref={trackWrapperRef}
        aria-hidden="true"
        data-testid="winding-s-path"
        className="pointer-events-none absolute inset-x-0 top-[76px] bottom-[34px] z-[10] flex justify-center overflow-visible"
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full max-w-[540px] h-full overflow-visible"
        >
          <defs>
            <linearGradient id="windingGoldPathGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C9A46B" stopOpacity="0" />
              <stop offset="7%" stopColor="#C9A46B" stopOpacity="0.46" />
              <stop offset="50%" stopColor="#D6B57E" stopOpacity="0.52" />
              <stop offset="93%" stopColor="#C9A46B" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#C9A46B" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            ref={pathRef}
            d={S_WINDING_PATH_D}
            stroke="url(#windingGoldPathGrad)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* ONE pure white silk flower fixed in viewport space, riding the S-curve near screen center */}
      <div
        ref={flowerRef}
        aria-hidden="true"
        data-testid="winding-path-flower"
        data-winding-progress="0.000"
        data-viewport-centered="false"
        style={{
          width: `${FLOWER_SIZE_PX}px`,
          height: `${FLOWER_SIZE_PX}px`,
          transformOrigin: 'center center',
        }}
        className="pointer-events-none fixed top-0 left-0 z-[12] opacity-0 will-change-transform"
      >
        <img
          src={ASSETS.silkFlower}
          alt=""
          width={IMAGE_DIMENSIONS.silkFlower.width}
          height={IMAGE_DIMENSIONS.silkFlower.height}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain object-center drop-shadow-[0_8px_18px_rgba(122,86,52,0.18)]"
        />
      </div>
    </>
  );
}
