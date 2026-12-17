export type HummingbirdPhase =
  | 'fly-left'
  | 'hover-left'
  | 'turn-to-right'
  | 'fly-right'
  | 'hover-mid'
  | 'fly-right-finish'
  | 'hover-right'
  | 'turn-to-left';

export type HummingbirdFacing = 'left' | 'right';

export interface HummingbirdFlightState {
  /** Top-left CSS translate X in viewport px */
  x: number;
  /** Top-left CSS translate Y in viewport px */
  y: number;
  /** Visual center X in viewport px */
  centerX: number;
  /** Visual center Y in viewport px */
  centerY: number;
  /** Normalized horizontal center [0..1] */
  nx: number;
  /** Normalized vertical center [0..1] */
  ny: number;
  /** Rendered sprite box width in px */
  width: number;
  /** Rendered sprite box height in px (matches 384x576 = 2:3 ratio) */
  height: number;
  /**
   * Horizontal directional mirror ONLY: +1 faces left (native sprite), -1 faces right.
   * Transitions swiftly and smoothly (~0.24s) during upright hover turns.
   */
  scaleX: number;
  /** Always 1 — preserves exact natural proportions, never flips vertically */
  scaleY: 1;
  /** Always 0 — bird remains 100% anatomically upright (never rotates, spins, tilts, or rolls) */
  rotationDeg: 0;
  /** Softened opacity when crossing central reading corridor */
  opacity: number;
  /** Current semantic phase of flight */
  phase: HummingbirdPhase;
  /** Current horizontal facing direction */
  facing: HummingbirdFacing;
}

/** Total seamless flight loop duration in seconds */
export const HUMMINGBIRD_CYCLE_SEC = 18.0;

const SPRITE_ASPECT = 576 / 384; // 1.5 (exact 384x576 WebP canvas)

function clamp(v: number, min: number, max: number): number {
  return Math.min(Math.max(v, min), max);
}

/** Smooth cubic ease-in-out for realistic bird acceleration and deceleration */
function easeInOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/** Quintic smoothstep for crisp, natural horizontal directional turns */
function smootherstep(t: number): number {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

/**
 * Pure, deterministic flight kinematics for ONE persistent living hummingbird.
 *
 * Strictly anatomically upright throughout the entire cycle:
 * - rotationDeg is ALWAYS 0 (never rotates, tilts, spins, or rolls).
 * - scaleY is ALWAYS 1 (never flips vertically or distorts proportions).
 * - Uses horizontal directional mirroring (scaleX: +1 left <-> -1 right) ONLY
 *   during brief (~0.24s) natural upright hover turns.
 * - Combines smooth ease-in-out acceleration/deceleration, gentle vertical bird-like
 *   undulations, and buoyant airborne hovering across a seamless 18s cycle:
 *     1. Right -> Left natural darting flight (0.00s - 4.10s)
 *     2. Left blossom airborne hover (4.10s - 6.76s)
 *     3. Crisp natural horizontal turn Left -> Right (6.76s - 7.00s)
 *     4. Left -> Mid-Right undulating flight (7.00s - 10.30s)
 *     5. Brief mid-air hover (10.30s - 12.10s)
 *     6. Mid-Right -> Upper-Right graceful glide (12.10s - 14.90s)
 *     7. Right blossom airborne hover (14.90s - 17.76s)
 *     8. Crisp natural horizontal turn Right -> Left (17.76s - 18.00s)
 */
export function computeHummingbirdFlightState(
  elapsedSec: number,
  viewportWidth: number,
  viewportHeight: number,
  scrollInertiaPx = 0
): HummingbirdFlightState {
  const vw = Math.max(320, viewportWidth);
  const vh = Math.max(480, viewportHeight);

  // Proportional sprite sizing: delicate on mobile (~64px), graceful on desktop (~90px)
  const widthT = clamp((vw - 390) / (1440 - 390), 0, 1);
  const width = Math.round(64 + 26 * widthT);
  const height = Math.round(width * SPRITE_ASPECT);

  // Wrap elapsed time into [0, HUMMINGBIRD_CYCLE_SEC)
  const rawMod = elapsedSec % HUMMINGBIRD_CYCLE_SEC;
  const t = rawMod < 0 ? rawMod + HUMMINGBIRD_CYCLE_SEC : rawMod;

  // Responsive horizontal & vertical flight anchors
  const rightNx = vw < 640 ? 0.84 : 0.87;
  const leftNx = vw < 640 ? 0.16 : 0.13;
  const midNx = vw < 640 ? 0.62 : 0.64;

  const upperRightNy = 0.24;
  const midLeftNy = 0.36;
  const lowerMidNy = 0.6;

  let nx = rightNx;
  let ny = upperRightNy;
  let scaleX = 1; // +1 = facing left (native sprite orientation)
  let phase: HummingbirdPhase = 'fly-left';

  // Subtle buoyant airborne micro-bobbing (strictly C-infinity periodic over HUMMINGBIRD_CYCLE_SEC)
  const cycleAngle = (t / HUMMINGBIRD_CYCLE_SEC) * Math.PI * 2;
  const subtleHoverBobNy = Math.sin(cycleAngle * 14) * 0.0042 + Math.sin(cycleAngle * 8) * 0.0022;

  if (t < 4.1) {
    // Phase 1: Natural Right -> Left flight with organic swoop & deceleration
    phase = 'fly-left';
    const u = t / 4.1;
    const e = easeInOutCubic(u);
    nx = rightNx + (leftNx - rightNx) * e;
    const naturalArc = Math.sin(u * Math.PI) * 0.055;
    ny = upperRightNy + (midLeftNy - upperRightNy) * e + naturalArc + subtleHoverBobNy;
    scaleX = 1;
  } else if (t < 6.76) {
    // Phase 2: Natural airborne hover near left blossoms (subtle vertical & station-keeping drift)
    phase = 'hover-left';
    const localT = t - 4.1;
    const env = Math.sin((localT / 2.66) * Math.PI);
    nx = leftNx + Math.sin(localT * 2.8) * 0.007 * env;
    ny = midLeftNy + Math.sin(localT * 4.8) * 0.009 * env + subtleHoverBobNy;
    scaleX = 1;
  } else if (t < 7.0) {
    // Phase 3: Swift, natural horizontal directional turn Left -> Right (upright, zero rotation)
    phase = 'turn-to-right';
    const u = (t - 6.76) / 0.24;
    const e = smootherstep(u);
    const lift = Math.sin(u * Math.PI) * 0.005;
    nx = leftNx;
    ny = midLeftNy - lift + subtleHoverBobNy;
    const rawMirror = 1 - 2 * e;
    scaleX = Math.abs(rawMirror) < 0.12 ? (rawMirror >= 0 ? 0.12 : -0.12) : rawMirror;
  } else if (t < 10.3) {
    // Phase 4: Natural Left -> Mid-Right darting flight with smooth acceleration & deceleration
    phase = 'fly-right';
    const u = (t - 7.0) / 3.3;
    const e = easeInOutCubic(u);
    nx = leftNx + (midNx - leftNx) * e;
    const naturalArc = -Math.sin(u * Math.PI) * 0.048;
    ny = midLeftNy + (lowerMidNy - midLeftNy) * e + naturalArc + subtleHoverBobNy;
    scaleX = -1;
  } else if (t < 12.1) {
    // Phase 5: Brief natural mid-air hover
    phase = 'hover-mid';
    const localT = t - 10.3;
    const env = Math.sin((localT / 1.8) * Math.PI);
    nx = midNx + Math.cos(localT * 3.1) * 0.006 * env;
    ny = lowerMidNy + Math.sin(localT * 5.0) * 0.0085 * env + subtleHoverBobNy;
    scaleX = -1;
  } else if (t < 14.9) {
    // Phase 6: Graceful ascending flight to Upper-Right blossoms
    phase = 'fly-right-finish';
    const u = (t - 12.1) / 2.8;
    const e = easeInOutCubic(u);
    nx = midNx + (rightNx - midNx) * e;
    const naturalArc = -Math.sin(u * Math.PI) * 0.042;
    ny = lowerMidNy + (upperRightNy - lowerMidNy) * e + naturalArc + subtleHoverBobNy;
    scaleX = -1;
  } else if (t < 17.76) {
    // Phase 7: Natural airborne hover near right blossoms
    phase = 'hover-right';
    const localT = t - 14.9;
    const env = Math.sin((localT / 2.86) * Math.PI);
    nx = rightNx - Math.sin(localT * 2.9) * 0.007 * env;
    ny = upperRightNy + Math.sin(localT * 4.6) * 0.009 * env + subtleHoverBobNy;
    scaleX = -1;
  } else {
    // Phase 8: Swift, natural horizontal directional turn Right -> Left (upright, zero rotation)
    phase = 'turn-to-left';
    const u = (t - 17.76) / 0.24;
    const e = smootherstep(u);
    const lift = Math.sin(u * Math.PI) * 0.005;
    nx = rightNx;
    ny = upperRightNy - lift + subtleHoverBobNy;
    const rawMirror = -1 + 2 * e;
    scaleX = Math.abs(rawMirror) < 0.12 ? (rawMirror >= 0 ? 0.12 : -0.12) : rawMirror;
  }

  // Clamp strictly inside safe viewport margins so the bird never clips off-screen
  const marginX = Math.max(10, Math.round(width * 0.56));
  const marginTop = Math.max(54, Math.round(height * 0.54));
  const marginBottom = Math.max(76, Math.round(height * 0.58));

  const rawCenterX = nx * vw;
  const rawCenterY = ny * vh + clamp(scrollInertiaPx, -24, 24);

  const centerX = clamp(rawCenterX, marginX, vw - marginX);
  const centerY = clamp(rawCenterY, marginTop, vh - marginBottom);

  // Subtle translucency when gliding across central reading corridor so typography stays effortless to read
  const distFromCenter = Math.abs(centerX / vw - 0.5);
  const corridorFactor = clamp((distFromCenter - 0.14) / 0.2, 0, 1);
  const opacity = 0.84 + 0.14 * corridorFactor;

  const facing: HummingbirdFacing = scaleX >= 0 ? 'left' : 'right';

  return {
    x: centerX - width / 2,
    y: centerY - height / 2,
    centerX,
    centerY,
    nx: centerX / vw,
    ny: centerY / vh,
    width,
    height,
    scaleX,
    scaleY: 1,
    rotationDeg: 0,
    opacity,
    phase,
    facing,
  };
}
