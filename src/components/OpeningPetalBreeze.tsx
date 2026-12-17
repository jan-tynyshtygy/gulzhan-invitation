import React from 'react';
import { ASSETS, IMAGE_DIMENSIONS } from '../constants/invitation';
import { SilkPetal } from './KazakhOrnaments';

interface BreezeParticleSpec {
  id: string;
  kind: 'petal' | 'flower';
  /** Horizontal starting offset from center in % (40..60) */
  startLeftPct: number;
  /** Vertical starting position in hero in % (16..76) */
  startTopPct: number;
  /** Width in px */
  sizePx: number;
  /** Curved outward trajectory animation class (pure GPU transform + opacity) */
  animClass: string;
  /** Varied breeze duration in seconds (organic, non-mechanical pacing) */
  durationSec: number;
  /** Staggered delay in seconds (negative delays pre-seed mid-flight motion seamlessly) */
  delaySec: number;
  /** Depth softness for natural atmospheric perspective */
  depthOpacity: number;
}

/**
 * 16 staggered blush-pink petals & delicate blossoms that scatter smoothly outward
 * to both left and right sides along natural curved breeze trajectories as the
 * opening curtains part, continuing in soft infinite motion without ever freezing.
 */
const BREEZE_PARTICLES: readonly BreezeParticleSpec[] = [
  // Leftward curved breeze stream (staggered speeds, heights, sizes & depths)
  { id: 'bp-l1', kind: 'flower', startLeftPct: 45, startTopPct: 58, sizePx: 44, animClass: 'petal-curve-left-a',  durationSec: 9.2,  delaySec: 0.0,  depthOpacity: 0.86 },
  { id: 'bp-l2', kind: 'petal',  startLeftPct: 47, startTopPct: 30, sizePx: 26, animClass: 'petal-curve-left-b',  durationSec: 8.4,  delaySec: 0.55, depthOpacity: 0.82 },
  { id: 'bp-l3', kind: 'flower', startLeftPct: 43, startTopPct: 70, sizePx: 34, animClass: 'petal-curve-left-c',  durationSec: 10.6, delaySec: 1.15, depthOpacity: 0.76 },
  { id: 'bp-l4', kind: 'petal',  startLeftPct: 48, startTopPct: 46, sizePx: 22, animClass: 'petal-curve-left-a',  durationSec: 11.4, delaySec: 1.9,  depthOpacity: 0.74 },
  { id: 'bp-l5', kind: 'flower', startLeftPct: 44, startTopPct: 20, sizePx: 30, animClass: 'petal-curve-left-b',  durationSec: 12.2, delaySec: 2.8,  depthOpacity: 0.68 },
  { id: 'bp-l6', kind: 'petal',  startLeftPct: 46, startTopPct: 64, sizePx: 28, animClass: 'petal-curve-left-c',  durationSec: 9.8,  delaySec: 3.7,  depthOpacity: 0.84 },
  { id: 'bp-l7', kind: 'petal',  startLeftPct: 42, startTopPct: 38, sizePx: 20, animClass: 'petal-curve-left-a',  durationSec: 10.8, delaySec: 4.9,  depthOpacity: 0.72 },
  { id: 'bp-l8', kind: 'flower', startLeftPct: 45, startTopPct: 76, sizePx: 38, animClass: 'petal-curve-left-b',  durationSec: 11.8, delaySec: 6.1,  depthOpacity: 0.78 },

  // Rightward curved breeze stream (organic asymmetrical mirror)
  { id: 'bp-r1', kind: 'flower', startLeftPct: 55, startTopPct: 60, sizePx: 46, animClass: 'petal-curve-right-a', durationSec: 9.6,  delaySec: 0.18, depthOpacity: 0.86 },
  { id: 'bp-r2', kind: 'petal',  startLeftPct: 53, startTopPct: 28, sizePx: 25, animClass: 'petal-curve-right-b', durationSec: 8.8,  delaySec: 0.72, depthOpacity: 0.82 },
  { id: 'bp-r3', kind: 'flower', startLeftPct: 56, startTopPct: 72, sizePx: 32, animClass: 'petal-curve-right-c', durationSec: 10.4, delaySec: 1.35, depthOpacity: 0.76 },
  { id: 'bp-r4', kind: 'petal',  startLeftPct: 52, startTopPct: 48, sizePx: 24, animClass: 'petal-curve-right-a', durationSec: 11.8, delaySec: 2.2,  depthOpacity: 0.74 },
  { id: 'bp-r5', kind: 'flower', startLeftPct: 57, startTopPct: 22, sizePx: 30, animClass: 'petal-curve-right-b', durationSec: 12.6, delaySec: 3.1,  depthOpacity: 0.68 },
  { id: 'bp-r6', kind: 'petal',  startLeftPct: 54, startTopPct: 66, sizePx: 27, animClass: 'petal-curve-right-c', durationSec: 9.4,  delaySec: 4.1,  depthOpacity: 0.84 },
  { id: 'bp-r7', kind: 'petal',  startLeftPct: 58, startTopPct: 40, sizePx: 21, animClass: 'petal-curve-right-a', durationSec: 11.0, delaySec: 5.3,  depthOpacity: 0.72 },
  { id: 'bp-r8', kind: 'flower', startLeftPct: 55, startTopPct: 78, sizePx: 36, animClass: 'petal-curve-right-b', durationSec: 12.0, delaySec: 6.4,  depthOpacity: 0.78 },
];

interface OpeningPetalBreezeProps {
  /** Activates smooth curved breeze scatter as soon as curtains begin parting */
  isActive: boolean;
}

/**
 * Pure GPU-accelerated CSS curved-trajectory floating petals & mini blush blossoms
 * for the opening hero screen.
 * - Never freezes in mid-air (infinite staggered smooth breeze loops).
 * - Uses transform + opacity only (zero JS rAF overhead, zero GSAP conflict).
 * - Respects prefers-reduced-motion via CSS media query.
 */
export function OpeningPetalBreeze({ isActive }: OpeningPetalBreezeProps) {
  if (!isActive) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="opening-petal-breeze"
      className="pointer-events-none absolute inset-0 z-[22] overflow-hidden select-none"
    >
      {BREEZE_PARTICLES.map((p) => (
        <div
          key={p.id}
          data-testid="opening-breeze-particle"
          className={`absolute will-change-transform ${p.animClass}`}
          style={{
            left: `${p.startLeftPct}%`,
            top: `${p.startTopPct}%`,
            width: `${p.sizePx}px`,
            height: `${p.sizePx}px`,
            animationDuration: `${p.durationSec}s`,
            animationDelay: `${p.delaySec}s`,
            ['--petal-max-opacity' as string]: p.depthOpacity,
          }}
        >
          {p.kind === 'flower' ? (
            <img
              src={ASSETS.silkFlower}
              alt=""
              width={IMAGE_DIMENSIONS.silkFlower.width}
              height={IMAGE_DIMENSIONS.silkFlower.height}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          ) : (
            <SilkPetal className="w-full h-auto" />
          )}
        </div>
      ))}
    </div>
  );
}
