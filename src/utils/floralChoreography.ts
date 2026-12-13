export type ClusterFlowerRole = 'center' | 'flank';

export interface ClusterFlowerSpec {
  id: string;
  /** 'center' flowers sit across the middle & headline zone; 'flank' flowers anchor left/right outer garden edges */
  role: ClusterFlowerRole;
  /** Horizontal normalized placement across viewport width: -1 = far left edge, 0 = center, +1 = far right edge */
  nx: number;
  /** Vertical normalized placement inside the lower-hero floral field [0..1] (continuous organic heights, never horizontal rows) */
  ny: number;
  /** Base square dimension of the complete luxury blossom in px (varied mix of large 126-150, medium 90-118, small 62-82) */
  size: number;
  /** Initial organic rotation in degrees */
  initialRotation: number;
  /** Side this flower bursts toward when scrolling down: -1 = left outer edge, 1 = right outer edge */
  disperseSide: -1 | 1;
  /** Staggered start delay within [0..0.18] so blossoms separate naturally at slightly different moments */
  staggerDelay: number;
  /** Target vertical normalized position [0..1] once dispersed: upper flowers sweep cleanly UP (< 0.34), lower flowers sweep DOWN (> 0.80), leaving the headline band 100% clear */
  dispersedNy: number;
  /** Safe margin from outer viewport edge when resting dispersed (keeps petals 100% uncropped) */
  edgeInset: number;
  /** Rotation added during outward petal-burst motion */
  spinDegrees: number;
  /** Depth layer z-index inside the 3D floral garden */
  zIndex: number;
  /** Resting scale once dispersed along the outer corners */
  dispersedScale: number;
  /** Resting opacity once dispersed: outer flowers stay visibly lush while inner-burst flowers soften subtly (never 0!) */
  dispersedOpacity: number;
}

export interface FlowerTransform {
  /** Translate X for a `left: 0` element with `width: spec.size` and `transformOrigin: 'center center'` */
  x: number;
  /** Translate Y relative to floral field top for a `top: 0` element with `height: spec.size` and `transformOrigin: 'center center'` */
  y: number;
  /** Visual center X inside viewport (for exact bounds checks & testing) */
  centerX: number;
  /** Visual center Y relative to floral field top */
  centerY: number;
  rotation: number;
  scale: number;
  opacity: number;
}

export interface SideFrameFlowerSpec {
  id: string;
  side: 'left' | 'right';
  /** Vertical anchor in percent: for Hero Side Flowers relative to hero height [0..100]; for Page Side Flowers relative to full page height [18..98] */
  topPercent: number;
  /** Irregular inward distance from outer edge on mobile (px) — varied so flowers never form a straight vertical line */
  mobileInsetPx: number;
  /** Irregular inward distance from outer edge on wide desktop (px) — creates rich multi-layered border clusters */
  desktopInsetPx: number;
  /** Base blossom size on desktop (px) */
  size: number;
  /** Responsive blossom size on iPhone mobile (px) — keeps central reading corridor & faces completely clear */
  mobileSize: number;
  /** Initial organic rotation in degrees */
  baseRotate: number;
  /** Subtle rotation change on scroll */
  spinDelta: number;
  /** Local vertical parallax drift on scroll (px) */
  localDriftY: number;
  /** Base opacity at scroll 0 */
  baseOpacity: number;
  /** Softened opacity when dispersed toward outer edge */
  dispersedOpacity: number;
  /** Depth layer z-index among side blossoms */
  zIndex: number;
  /** If true, renders only on tablet/desktop (>= 768px) to keep narrow mobile portrait faces 100% untouched */
  desktopOnly?: boolean;
}

export interface SideFrameFlowerTransform {
  /** Translate X for a `left: 0` element with `width: renderedSize` and `transformOrigin: 'center center'` */
  x: number;
  /** Local vertical parallax offset in px */
  yOffset: number;
  /** Visual center X inside viewport (strictly uncropped) */
  centerX: number;
  /** Rendered width/height in px */
  renderedSize: number;
  rotation: number;
  opacity: number;
  visible: boolean;
}

export interface ScatteredSideFlowerTransform {
  /** Horizontal outward shift in px (negative for left side, positive for right side) */
  xOffset: number;
  /** Gentle local vertical parallax in px */
  yOffset: number;
  rotation: number;
  opacity: number;
}

export interface WindingFlowerViewportState {
  progress: number;
  viewportY: number;
  opacity: number;
  rotation: number;
  scale: number;
  isCenteredInViewport: boolean;
}

/**
 * 36 abundant, multi-layered 3D ivory-white silk blossoms (mixing large 126-150px, medium 90-118px,
 * and small 62-82px flowers at continuous, irregular organic heights across the ENTIRE lower hero
 * from left edge to right edge — zero horizontal rows and zero empty gaps).
 */
export const CLUSTER_FLOWERS: readonly ClusterFlowerSpec[] = [
  // === CONTINUOUS UPPER GARDEN CREST (ny: 0.04 .. 0.29 — irregular organic heights, bursts UP-OUTWARD) ===
  { id: 'garden-01', role: 'flank',  nx: -0.98, ny: 0.06, size: 118, initialRotation: -32, disperseSide: -1, staggerDelay: 0.00, dispersedNy: 0.04, edgeInset: 6,  spinDegrees: -46, zIndex: 18, dispersedScale: 0.62, dispersedOpacity: 0.86 },
  { id: 'garden-02', role: 'flank',  nx: -0.68, ny: 0.14, size: 136, initialRotation: -16, disperseSide: -1, staggerDelay: 0.03, dispersedNy: 0.11, edgeInset: 10, spinDegrees: -54, zIndex: 24, dispersedScale: 0.58, dispersedOpacity: 0.74 },
  { id: 'garden-03', role: 'center', nx: -0.38, ny: 0.05, size: 122, initialRotation: 14,  disperseSide: -1, staggerDelay: 0.02, dispersedNy: 0.08, edgeInset: 14, spinDegrees: -62, zIndex: 27, dispersedScale: 0.56, dispersedOpacity: 0.64 },
  { id: 'garden-04', role: 'center', nx: -0.10, ny: 0.12, size: 146, initialRotation: -8,  disperseSide: -1, staggerDelay: 0.00, dispersedNy: 0.16, edgeInset: 6,  spinDegrees: -60, zIndex: 32, dispersedScale: 0.54, dispersedOpacity: 0.62 },
  { id: 'garden-05', role: 'center', nx: 0.18,  ny: 0.04, size: 132, initialRotation: 20,  disperseSide: 1,  staggerDelay: 0.01, dispersedNy: 0.07, edgeInset: 6,  spinDegrees: 58,  zIndex: 31, dispersedScale: 0.56, dispersedOpacity: 0.64 },
  { id: 'garden-06', role: 'center', nx: 0.46,  ny: 0.15, size: 126, initialRotation: -24, disperseSide: 1,  staggerDelay: 0.04, dispersedNy: 0.14, edgeInset: 12, spinDegrees: 64,  zIndex: 26, dispersedScale: 0.58, dispersedOpacity: 0.70 },
  { id: 'garden-07', role: 'flank',  nx: 0.76,  ny: 0.07, size: 134, initialRotation: 28,  disperseSide: 1,  staggerDelay: 0.02, dispersedNy: 0.09, edgeInset: 8,  spinDegrees: 52,  zIndex: 23, dispersedScale: 0.60, dispersedOpacity: 0.78 },
  { id: 'garden-08', role: 'flank',  nx: 0.98,  ny: 0.16, size: 112, initialRotation: 36,  disperseSide: 1,  staggerDelay: 0.01, dispersedNy: 0.04, edgeInset: 6,  spinDegrees: 48,  zIndex: 19, dispersedScale: 0.62, dispersedOpacity: 0.86 },

  // === UPPER-MID ORGANIC FILL (ny: 0.21 .. 0.44 — eliminates all row lines, bursts UP-OUTWARD into upper flanks) ===
  { id: 'garden-09', role: 'flank',  nx: -0.84, ny: 0.28, size: 78,  initialRotation: 40,  disperseSide: -1, staggerDelay: 0.07, dispersedNy: 0.20, edgeInset: 12, spinDegrees: -76, zIndex: 29, dispersedScale: 0.68, dispersedOpacity: 0.78 },
  { id: 'garden-10', role: 'center', nx: -0.52, ny: 0.24, size: 110, initialRotation: -34, disperseSide: -1, staggerDelay: 0.05, dispersedNy: 0.24, edgeInset: 6,  spinDegrees: -68, zIndex: 28, dispersedScale: 0.56, dispersedOpacity: 0.66 },
  { id: 'garden-11', role: 'center', nx: -0.24, ny: 0.30, size: 138, initialRotation: 12,  disperseSide: -1, staggerDelay: 0.03, dispersedNy: 0.22, edgeInset: 10, spinDegrees: -64, zIndex: 33, dispersedScale: 0.52, dispersedOpacity: 0.60 },
  { id: 'garden-12', role: 'center', nx: 0.04,  ny: 0.26, size: 96,  initialRotation: -42, disperseSide: 1,  staggerDelay: 0.04, dispersedNy: 0.21, edgeInset: 10, spinDegrees: 72,  zIndex: 34, dispersedScale: 0.58, dispersedOpacity: 0.60 },
  { id: 'garden-13', role: 'center', nx: 0.32,  ny: 0.31, size: 140, initialRotation: 18,  disperseSide: 1,  staggerDelay: 0.02, dispersedNy: 0.25, edgeInset: 6,  spinDegrees: 66,  zIndex: 32, dispersedScale: 0.52, dispersedOpacity: 0.60 },
  { id: 'garden-14', role: 'flank',  nx: 0.62,  ny: 0.23, size: 106, initialRotation: -28, disperseSide: 1,  staggerDelay: 0.06, dispersedNy: 0.19, edgeInset: 12, spinDegrees: 60,  zIndex: 28, dispersedScale: 0.58, dispersedOpacity: 0.72 },
  { id: 'garden-15', role: 'flank',  nx: 0.88,  ny: 0.33, size: 74,  initialRotation: 34,  disperseSide: 1,  staggerDelay: 0.08, dispersedNy: 0.26, edgeInset: 12, spinDegrees: 78,  zIndex: 29, dispersedScale: 0.68, dispersedOpacity: 0.78 },

  // === MIDDLE LUSH CORE (ny: 0.38 .. 0.62 — dense cushion over headline at scroll 0, splits cleanly ABOVE/BELOW headline) ===
  { id: 'garden-16', role: 'flank',  nx: -0.96, ny: 0.38, size: 134, initialRotation: -22, disperseSide: -1, staggerDelay: 0.04, dispersedNy: 0.30, edgeInset: 6,  spinDegrees: -48, zIndex: 22, dispersedScale: 0.58, dispersedOpacity: 0.84 },
  { id: 'garden-17', role: 'flank',  nx: -0.68, ny: 0.48, size: 126, initialRotation: 24,  disperseSide: -1, staggerDelay: 0.06, dispersedNy: 0.33, edgeInset: 8,  spinDegrees: -56, zIndex: 26, dispersedScale: 0.54, dispersedOpacity: 0.72 },
  { id: 'garden-18', role: 'center', nx: -0.38, ny: 0.44, size: 142, initialRotation: -14, disperseSide: -1, staggerDelay: 0.02, dispersedNy: 0.28, edgeInset: 6,  spinDegrees: -68, zIndex: 35, dispersedScale: 0.50, dispersedOpacity: 0.58 },
  { id: 'garden-19', role: 'center', nx: -0.08, ny: 0.50, size: 150, initialRotation: 8,   disperseSide: -1, staggerDelay: 0.01, dispersedNy: 0.84, edgeInset: 6,  spinDegrees: -70, zIndex: 36, dispersedScale: 0.52, dispersedOpacity: 0.58 },
  { id: 'garden-20', role: 'center', nx: 0.20,  ny: 0.48, size: 144, initialRotation: -18, disperseSide: 1,  staggerDelay: 0.01, dispersedNy: 0.82, edgeInset: 6,  spinDegrees: 68,  zIndex: 35, dispersedScale: 0.52, dispersedOpacity: 0.58 },
  { id: 'garden-21', role: 'center', nx: 0.48,  ny: 0.41, size: 128, initialRotation: 26,  disperseSide: 1,  staggerDelay: 0.03, dispersedNy: 0.30, edgeInset: 8,  spinDegrees: 62,  zIndex: 30, dispersedScale: 0.54, dispersedOpacity: 0.66 },
  { id: 'garden-22', role: 'flank',  nx: 0.74,  ny: 0.53, size: 122, initialRotation: -30, disperseSide: 1,  staggerDelay: 0.07, dispersedNy: 0.85, edgeInset: 8,  spinDegrees: 54,  zIndex: 25, dispersedScale: 0.56, dispersedOpacity: 0.74 },
  { id: 'garden-23', role: 'flank',  nx: 0.96,  ny: 0.45, size: 132, initialRotation: 30,  disperseSide: 1,  staggerDelay: 0.05, dispersedNy: 0.31, edgeInset: 6,  spinDegrees: 46,  zIndex: 22, dispersedScale: 0.58, dispersedOpacity: 0.84 },

  // === LOWER-MID ORGANIC BLEND (ny: 0.57 .. 0.76 — continuous lush depth, sweeps DOWN-OUTWARD below headline) ===
  { id: 'garden-24', role: 'flank',  nx: -0.84, ny: 0.61, size: 92,  initialRotation: 32,  disperseSide: -1, staggerDelay: 0.09, dispersedNy: 0.88, edgeInset: 10, spinDegrees: -64, zIndex: 27, dispersedScale: 0.64, dispersedOpacity: 0.78 },
  { id: 'garden-25', role: 'center', nx: -0.54, ny: 0.57, size: 130, initialRotation: -26, disperseSide: -1, staggerDelay: 0.08, dispersedNy: 0.86, edgeInset: 6,  spinDegrees: -58, zIndex: 30, dispersedScale: 0.56, dispersedOpacity: 0.66 },
  { id: 'garden-26', role: 'center', nx: -0.22, ny: 0.67, size: 138, initialRotation: 16,  disperseSide: -1, staggerDelay: 0.06, dispersedNy: 0.92, edgeInset: 8,  spinDegrees: -66, zIndex: 33, dispersedScale: 0.54, dispersedOpacity: 0.60 },
  { id: 'garden-27', role: 'center', nx: 0.08,  ny: 0.63, size: 124, initialRotation: -12, disperseSide: 1,  staggerDelay: 0.05, dispersedNy: 0.90, edgeInset: 8,  spinDegrees: 64,  zIndex: 32, dispersedScale: 0.54, dispersedOpacity: 0.60 },
  { id: 'garden-28', role: 'center', nx: 0.38,  ny: 0.69, size: 134, initialRotation: 22,  disperseSide: 1,  staggerDelay: 0.07, dispersedNy: 0.93, edgeInset: 6,  spinDegrees: 62,  zIndex: 30, dispersedScale: 0.54, dispersedOpacity: 0.64 },
  { id: 'garden-29', role: 'flank',  nx: 0.66,  ny: 0.64, size: 112, initialRotation: -36, disperseSide: 1,  staggerDelay: 0.10, dispersedNy: 0.89, edgeInset: 10, spinDegrees: 56,  zIndex: 27, dispersedScale: 0.60, dispersedOpacity: 0.74 },
  { id: 'garden-30', role: 'flank',  nx: 0.94,  ny: 0.73, size: 122, initialRotation: 18,  disperseSide: 1,  staggerDelay: 0.11, dispersedNy: 0.91, edgeInset: 6,  spinDegrees: 48,  zIndex: 21, dispersedScale: 0.60, dispersedOpacity: 0.84 },

  // === LOWER FOREGROUND & ACCENT BLOSSOMS (ny: 0.76 .. 0.90 — rich uneven lower edge, bursts into lower corners) ===
  { id: 'garden-31', role: 'flank',  nx: -0.94, ny: 0.77, size: 114, initialRotation: -20, disperseSide: -1, staggerDelay: 0.12, dispersedNy: 0.96, edgeInset: 6,  spinDegrees: -52, zIndex: 20, dispersedScale: 0.60, dispersedOpacity: 0.82 },
  { id: 'garden-32', role: 'flank',  nx: -0.66, ny: 0.86, size: 80,  initialRotation: 44,  disperseSide: -1, staggerDelay: 0.14, dispersedNy: 1.00, edgeInset: 12, spinDegrees: -74, zIndex: 26, dispersedScale: 0.68, dispersedOpacity: 0.74 },
  { id: 'garden-33', role: 'center', nx: -0.34, ny: 0.83, size: 104, initialRotation: -30, disperseSide: -1, staggerDelay: 0.13, dispersedNy: 0.98, edgeInset: 10, spinDegrees: -72, zIndex: 29, dispersedScale: 0.58, dispersedOpacity: 0.62 },
  { id: 'garden-34', role: 'center', nx: 0.02,  ny: 0.88, size: 118, initialRotation: 14,  disperseSide: 1,  staggerDelay: 0.12, dispersedNy: 1.02, edgeInset: 8,  spinDegrees: 70,  zIndex: 31, dispersedScale: 0.56, dispersedOpacity: 0.60 },
  { id: 'garden-35', role: 'center', nx: 0.36,  ny: 0.81, size: 82,  initialRotation: -40, disperseSide: 1,  staggerDelay: 0.15, dispersedNy: 0.98, edgeInset: 12, spinDegrees: 76,  zIndex: 28, dispersedScale: 0.66, dispersedOpacity: 0.64 },
  { id: 'garden-36', role: 'flank',  nx: 0.76,  ny: 0.88, size: 96,  initialRotation: 34,  disperseSide: 1,  staggerDelay: 0.16, dispersedNy: 1.01, edgeInset: 8,  spinDegrees: 68,  zIndex: 25, dispersedScale: 0.62, dispersedOpacity: 0.78 },
];

/**
 * 20 abundant ivory-white blossoms framing the LEFT & RIGHT vertical sides of the HERO section
 * (from upper corners down into the lower hero flanks).
 * - Irregular horizontal depths, varied sizes, and organic rotations (never straight vertical rows).
 * - `desktopOnly` flowers fill the wide outer portrait flanks on desktop while staying clear of
 *   the mother's and daughter's faces & headband on narrow 390px iPhone screens!
 */
export const HERO_SIDE_FLOWERS: readonly SideFrameFlowerSpec[] = [
  // LEFT HERO FLANK (upper corner -> mid-portrait desktop flanks -> lower shoulder transition)
  { id: 'hero-side-l1',  side: 'left',  topPercent: 1.5,  mobileInsetPx: 4,  desktopInsetPx: 22,  size: 132, mobileSize: 64, baseRotate: -24, spinDelta: -22, localDriftY: -18, baseOpacity: 0.95, dispersedOpacity: 0.82, zIndex: 16 },
  { id: 'hero-side-l2',  side: 'left',  topPercent: 7.5,  mobileInsetPx: 28, desktopInsetPx: 124, size: 94,  mobileSize: 44, baseRotate: 32,  spinDelta: -28, localDriftY: -12, baseOpacity: 0.88, dispersedOpacity: 0.72, zIndex: 14 },
  { id: 'hero-side-l3',  side: 'left',  topPercent: 12.0, mobileInsetPx: 6,  desktopInsetPx: 46,  size: 112, mobileSize: 52, baseRotate: -40, spinDelta: -24, localDriftY: -10, baseOpacity: 0.90, dispersedOpacity: 0.76, zIndex: 15 },
  { id: 'hero-side-l4',  side: 'left',  topPercent: 21.0, mobileInsetPx: 4,  desktopInsetPx: 142, size: 122, mobileSize: 44, baseRotate: 18,  spinDelta: -20, localDriftY: 14,  baseOpacity: 0.92, dispersedOpacity: 0.78, zIndex: 15, desktopOnly: true },
  { id: 'hero-side-l5',  side: 'left',  topPercent: 29.0, mobileInsetPx: 4,  desktopInsetPx: 28,  size: 144, mobileSize: 48, baseRotate: -14, spinDelta: -26, localDriftY: 18,  baseOpacity: 0.96, dispersedOpacity: 0.84, zIndex: 17, desktopOnly: true },
  { id: 'hero-side-l6',  side: 'left',  topPercent: 38.0, mobileInsetPx: 4,  desktopInsetPx: 156, size: 86,  mobileSize: 42, baseRotate: 42,  spinDelta: -30, localDriftY: 12,  baseOpacity: 0.86, dispersedOpacity: 0.68, zIndex: 14, desktopOnly: true },
  { id: 'hero-side-l7',  side: 'left',  topPercent: 46.5, mobileInsetPx: 4,  desktopInsetPx: 42,  size: 136, mobileSize: 58, baseRotate: -28, spinDelta: -24, localDriftY: 16,  baseOpacity: 0.94, dispersedOpacity: 0.80, zIndex: 16 },
  { id: 'hero-side-l8',  side: 'left',  topPercent: 52.5, mobileInsetPx: 22, desktopInsetPx: 168, size: 96,  mobileSize: 46, baseRotate: 26,  spinDelta: -28, localDriftY: 20,  baseOpacity: 0.88, dispersedOpacity: 0.72, zIndex: 14 },
  { id: 'hero-side-l9',  side: 'left',  topPercent: 64.0, mobileInsetPx: 4,  desktopInsetPx: 24,  size: 138, mobileSize: 54, baseRotate: 14,  spinDelta: -22, localDriftY: 22,  baseOpacity: 0.94, dispersedOpacity: 0.82, zIndex: 16, desktopOnly: true },
  { id: 'hero-side-l10', side: 'left',  topPercent: 78.0, mobileInsetPx: 4,  desktopInsetPx: 92,  size: 114, mobileSize: 48, baseRotate: -34, spinDelta: -26, localDriftY: 24,  baseOpacity: 0.90, dispersedOpacity: 0.76, zIndex: 15, desktopOnly: true },

  // RIGHT HERO FLANK (organic asymmetrical mirror — varied heights, sizes & depths)
  { id: 'hero-side-r1',  side: 'right', topPercent: 2.0,  mobileInsetPx: 4,  desktopInsetPx: 26,  size: 128, mobileSize: 62, baseRotate: 26,  spinDelta: 22,  localDriftY: -18, baseOpacity: 0.95, dispersedOpacity: 0.82, zIndex: 16 },
  { id: 'hero-side-r2',  side: 'right', topPercent: 8.5,  mobileInsetPx: 26, desktopInsetPx: 134, size: 90,  mobileSize: 44, baseRotate: -34, spinDelta: 28,  localDriftY: -12, baseOpacity: 0.88, dispersedOpacity: 0.72, zIndex: 14 },
  { id: 'hero-side-r3',  side: 'right', topPercent: 13.0, mobileInsetPx: 5,  desktopInsetPx: 48,  size: 116, mobileSize: 50, baseRotate: 38,  spinDelta: 24,  localDriftY: -10, baseOpacity: 0.90, dispersedOpacity: 0.76, zIndex: 15 },
  { id: 'hero-side-r4',  side: 'right', topPercent: 22.5, mobileInsetPx: 4,  desktopInsetPx: 148, size: 118, mobileSize: 44, baseRotate: -20, spinDelta: 20,  localDriftY: 14,  baseOpacity: 0.92, dispersedOpacity: 0.78, zIndex: 15, desktopOnly: true },
  { id: 'hero-side-r5',  side: 'right', topPercent: 31.0, mobileInsetPx: 4,  desktopInsetPx: 24,  size: 142, mobileSize: 48, baseRotate: 16,  spinDelta: 26,  localDriftY: 18,  baseOpacity: 0.96, dispersedOpacity: 0.84, zIndex: 17, desktopOnly: true },
  { id: 'hero-side-r6',  side: 'right', topPercent: 40.0, mobileInsetPx: 4,  desktopInsetPx: 160, size: 88,  mobileSize: 42, baseRotate: -40, spinDelta: 30,  localDriftY: 12,  baseOpacity: 0.86, dispersedOpacity: 0.68, zIndex: 14, desktopOnly: true },
  { id: 'hero-side-r7',  side: 'right', topPercent: 47.5, mobileInsetPx: 4,  desktopInsetPx: 38,  size: 134, mobileSize: 56, baseRotate: 28,  spinDelta: 24,  localDriftY: 16,  baseOpacity: 0.94, dispersedOpacity: 0.80, zIndex: 16 },
  { id: 'hero-side-r8',  side: 'right', topPercent: 53.5, mobileInsetPx: 20, desktopInsetPx: 164, size: 94,  mobileSize: 44, baseRotate: -24, spinDelta: 28,  localDriftY: 20,  baseOpacity: 0.88, dispersedOpacity: 0.72, zIndex: 14 },
  { id: 'hero-side-r9',  side: 'right', topPercent: 66.0, mobileInsetPx: 4,  desktopInsetPx: 26,  size: 136, mobileSize: 54, baseRotate: -16, spinDelta: 22,  localDriftY: 22,  baseOpacity: 0.94, dispersedOpacity: 0.82, zIndex: 16, desktopOnly: true },
  { id: 'hero-side-r10', side: 'right', topPercent: 79.5, mobileInsetPx: 4,  desktopInsetPx: 96,  size: 112, mobileSize: 48, baseRotate: 34,  spinDelta: 26,  localDriftY: 24,  baseOpacity: 0.90, dispersedOpacity: 0.76, zIndex: 15, desktopOnly: true },
];

/**
 * 36 abundant, irregularly arranged ivory-white blossoms (18 LEFT + 18 RIGHT) framing
 * EVERY lower section of the invitation from PersonalInvitation down to FinalSection.
 * - Layered softly behind central text (z-[14] vs text z-20) so central reading clarity is 100% preserved.
 * - Varied sizes, irregular inward depths, and natural rotations create a lush Zhanaiym-style couture frame.
 */
export const PAGE_SIDE_FLOWERS: readonly SideFrameFlowerSpec[] = [
  // === LEFT EDGE (18 staggered blossoms from topPercent 19% -> 97%) ===
  { id: 'side-l-01', side: 'left',  topPercent: 19.5, mobileInsetPx: 5,  desktopInsetPx: 34,  size: 122, mobileSize: 66, baseRotate: -22, spinDelta: -18, localDriftY: 16,  baseOpacity: 0.92, dispersedOpacity: 0.76, zIndex: 15 },
  { id: 'side-l-02', side: 'left',  topPercent: 22.8, mobileInsetPx: 26, desktopInsetPx: 146, size: 84,  mobileSize: 46, baseRotate: 34,  spinDelta: -24, localDriftY: -12, baseOpacity: 0.80, dispersedOpacity: 0.62, zIndex: 13 },
  { id: 'side-l-03', side: 'left',  topPercent: 26.5, mobileInsetPx: 8,  desktopInsetPx: 62,  size: 108, mobileSize: 58, baseRotate: -14, spinDelta: -16, localDriftY: 18,  baseOpacity: 0.90, dispersedOpacity: 0.72, zIndex: 15 },
  { id: 'side-l-04', side: 'left',  topPercent: 31.2, mobileInsetPx: 4,  desktopInsetPx: 24,  size: 134, mobileSize: 70, baseRotate: 20,  spinDelta: -22, localDriftY: -16, baseOpacity: 0.94, dispersedOpacity: 0.78, zIndex: 16 },
  { id: 'side-l-05', side: 'left',  topPercent: 35.0, mobileInsetPx: 28, desktopInsetPx: 172, size: 78,  mobileSize: 44, baseRotate: -38, spinDelta: -26, localDriftY: 14,  baseOpacity: 0.78, dispersedOpacity: 0.58, zIndex: 12 },
  { id: 'side-l-06', side: 'left',  topPercent: 39.8, mobileInsetPx: 6,  desktopInsetPx: 44,  size: 118, mobileSize: 64, baseRotate: 14,  spinDelta: -20, localDriftY: 20,  baseOpacity: 0.90, dispersedOpacity: 0.74, zIndex: 15 },
  { id: 'side-l-07', side: 'left',  topPercent: 44.5, mobileInsetPx: 18, desktopInsetPx: 130, size: 96,  mobileSize: 50, baseRotate: -30, spinDelta: -24, localDriftY: -14, baseOpacity: 0.84, dispersedOpacity: 0.66, zIndex: 14 },
  { id: 'side-l-08', side: 'left',  topPercent: 49.2, mobileInsetPx: 4,  desktopInsetPx: 26,  size: 130, mobileSize: 68, baseRotate: 24,  spinDelta: -18, localDriftY: 16,  baseOpacity: 0.92, dispersedOpacity: 0.76, zIndex: 16 },
  { id: 'side-l-09', side: 'left',  topPercent: 54.0, mobileInsetPx: 24, desktopInsetPx: 164, size: 82,  mobileSize: 46, baseRotate: -42, spinDelta: -28, localDriftY: -18, baseOpacity: 0.80, dispersedOpacity: 0.60, zIndex: 13 },
  { id: 'side-l-10', side: 'left',  topPercent: 58.6, mobileInsetPx: 6,  desktopInsetPx: 54,  size: 114, mobileSize: 62, baseRotate: 12,  spinDelta: -20, localDriftY: 18,  baseOpacity: 0.90, dispersedOpacity: 0.74, zIndex: 15 },
  { id: 'side-l-11', side: 'left',  topPercent: 63.5, mobileInsetPx: 16, desktopInsetPx: 138, size: 94,  mobileSize: 48, baseRotate: -26, spinDelta: -22, localDriftY: -16, baseOpacity: 0.84, dispersedOpacity: 0.66, zIndex: 14 },
  { id: 'side-l-12', side: 'left',  topPercent: 68.4, mobileInsetPx: 4,  desktopInsetPx: 22,  size: 132, mobileSize: 68, baseRotate: 28,  spinDelta: -18, localDriftY: 14,  baseOpacity: 0.94, dispersedOpacity: 0.78, zIndex: 16 },
  { id: 'side-l-13', side: 'left',  topPercent: 73.2, mobileInsetPx: 24, desktopInsetPx: 168, size: 80,  mobileSize: 44, baseRotate: -36, spinDelta: -26, localDriftY: -14, baseOpacity: 0.78, dispersedOpacity: 0.58, zIndex: 13 },
  { id: 'side-l-14', side: 'left',  topPercent: 77.8, mobileInsetPx: 6,  desktopInsetPx: 48,  size: 120, mobileSize: 64, baseRotate: 18,  spinDelta: -20, localDriftY: 18,  baseOpacity: 0.90, dispersedOpacity: 0.74, zIndex: 15 },
  { id: 'side-l-15', side: 'left',  topPercent: 82.6, mobileInsetPx: 20, desktopInsetPx: 142, size: 92,  mobileSize: 48, baseRotate: -20, spinDelta: -24, localDriftY: -16, baseOpacity: 0.84, dispersedOpacity: 0.66, zIndex: 14 },
  { id: 'side-l-16', side: 'left',  topPercent: 87.5, mobileInsetPx: 4,  desktopInsetPx: 28,  size: 128, mobileSize: 68, baseRotate: 32,  spinDelta: -18, localDriftY: 14,  baseOpacity: 0.92, dispersedOpacity: 0.76, zIndex: 16 },
  { id: 'side-l-17', side: 'left',  topPercent: 92.4, mobileInsetPx: 22, desktopInsetPx: 126, size: 98,  mobileSize: 52, baseRotate: -28, spinDelta: -22, localDriftY: -12, baseOpacity: 0.88, dispersedOpacity: 0.70, zIndex: 14 },
  { id: 'side-l-18', side: 'left',  topPercent: 96.4, mobileInsetPx: 6,  desktopInsetPx: 38,  size: 118, mobileSize: 64, baseRotate: 16,  spinDelta: -16, localDriftY: 10,  baseOpacity: 0.92, dispersedOpacity: 0.78, zIndex: 15 },

  // === RIGHT EDGE (18 asymmetrical staggered blossoms from topPercent 20% -> 97%) ===
  { id: 'side-r-01', side: 'right', topPercent: 20.4, mobileInsetPx: 6,  desktopInsetPx: 38,  size: 118, mobileSize: 64, baseRotate: 24,  spinDelta: 18,  localDriftY: -16, baseOpacity: 0.92, dispersedOpacity: 0.76, zIndex: 15 },
  { id: 'side-r-02', side: 'right', topPercent: 24.0, mobileInsetPx: 24, desktopInsetPx: 154, size: 86,  mobileSize: 46, baseRotate: -32, spinDelta: 24,  localDriftY: 14,  baseOpacity: 0.80, dispersedOpacity: 0.62, zIndex: 13 },
  { id: 'side-r-03', side: 'right', topPercent: 28.2, mobileInsetPx: 5,  desktopInsetPx: 52,  size: 114, mobileSize: 60, baseRotate: 18,  spinDelta: 16,  localDriftY: -18, baseOpacity: 0.90, dispersedOpacity: 0.74, zIndex: 15 },
  { id: 'side-r-04', side: 'right', topPercent: 32.8, mobileInsetPx: 20, desktopInsetPx: 136, size: 94,  mobileSize: 48, baseRotate: -26, spinDelta: 22,  localDriftY: 16,  baseOpacity: 0.84, dispersedOpacity: 0.66, zIndex: 14 },
  { id: 'side-r-05', side: 'right', topPercent: 36.8, mobileInsetPx: 4,  desktopInsetPx: 24,  size: 132, mobileSize: 70, baseRotate: 30,  spinDelta: 20,  localDriftY: -14, baseOpacity: 0.94, dispersedOpacity: 0.78, zIndex: 16 },
  { id: 'side-r-06', side: 'right', topPercent: 41.6, mobileInsetPx: 26, desktopInsetPx: 166, size: 82,  mobileSize: 44, baseRotate: -40, spinDelta: 26,  localDriftY: 18,  baseOpacity: 0.78, dispersedOpacity: 0.58, zIndex: 13 },
  { id: 'side-r-07', side: 'right', topPercent: 46.2, mobileInsetPx: 6,  desktopInsetPx: 46,  size: 120, mobileSize: 64, baseRotate: 14,  spinDelta: 18,  localDriftY: -16, baseOpacity: 0.90, dispersedOpacity: 0.74, zIndex: 15 },
  { id: 'side-r-08', side: 'right', topPercent: 51.0, mobileInsetPx: 18, desktopInsetPx: 142, size: 92,  mobileSize: 48, baseRotate: -22, spinDelta: 24,  localDriftY: 16,  baseOpacity: 0.84, dispersedOpacity: 0.66, zIndex: 14 },
  { id: 'side-r-09', side: 'right', topPercent: 55.8, mobileInsetPx: 4,  desktopInsetPx: 28,  size: 130, mobileSize: 68, baseRotate: 26,  spinDelta: 20,  localDriftY: -18, baseOpacity: 0.94, dispersedOpacity: 0.78, zIndex: 16 },
  { id: 'side-r-10', side: 'right', topPercent: 60.4, mobileInsetPx: 24, desktopInsetPx: 160, size: 80,  mobileSize: 44, baseRotate: -36, spinDelta: 26,  localDriftY: 14,  baseOpacity: 0.80, dispersedOpacity: 0.60, zIndex: 13 },
  { id: 'side-r-11', side: 'right', topPercent: 65.2, mobileInsetPx: 6,  desktopInsetPx: 50,  size: 116, mobileSize: 62, baseRotate: 20,  spinDelta: 18,  localDriftY: -16, baseOpacity: 0.90, dispersedOpacity: 0.74, zIndex: 15 },
  { id: 'side-r-12', side: 'right', topPercent: 70.0, mobileInsetPx: 18, desktopInsetPx: 134, size: 96,  mobileSize: 50, baseRotate: -28, spinDelta: 22,  localDriftY: 18,  baseOpacity: 0.84, dispersedOpacity: 0.66, zIndex: 14 },
  { id: 'side-r-13', side: 'right', topPercent: 74.8, mobileInsetPx: 4,  desktopInsetPx: 24,  size: 134, mobileSize: 68, baseRotate: 16,  spinDelta: 18,  localDriftY: -14, baseOpacity: 0.94, dispersedOpacity: 0.78, zIndex: 16 },
  { id: 'side-r-14', side: 'right', topPercent: 79.4, mobileInsetPx: 24, desktopInsetPx: 164, size: 84,  mobileSize: 46, baseRotate: -38, spinDelta: 26,  localDriftY: 16,  baseOpacity: 0.78, dispersedOpacity: 0.58, zIndex: 13 },
  { id: 'side-r-15', side: 'right', topPercent: 84.2, mobileInsetPx: 6,  desktopInsetPx: 44,  size: 120, mobileSize: 64, baseRotate: 28,  spinDelta: 20,  localDriftY: -16, baseOpacity: 0.90, dispersedOpacity: 0.74, zIndex: 15 },
  { id: 'side-r-16', side: 'right', topPercent: 89.0, mobileInsetPx: 18, desktopInsetPx: 138, size: 92,  mobileSize: 48, baseRotate: -20, spinDelta: 24,  localDriftY: 14,  baseOpacity: 0.84, dispersedOpacity: 0.66, zIndex: 14 },
  { id: 'side-r-17', side: 'right', topPercent: 93.4, mobileInsetPx: 5,  desktopInsetPx: 30,  size: 126, mobileSize: 66, baseRotate: 22,  spinDelta: 18,  localDriftY: -12, baseOpacity: 0.92, dispersedOpacity: 0.76, zIndex: 16 },
  { id: 'side-r-18', side: 'right', topPercent: 96.8, mobileInsetPx: 20, desktopInsetPx: 118, size: 96,  mobileSize: 50, baseRotate: -30, spinDelta: 16,  localDriftY: 10,  baseOpacity: 0.88, dispersedOpacity: 0.72, zIndex: 14 },
];

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Smooth cubic ease-out for lively natural petal burst */
function easeOutCubic(t: number): number {
  const inv = 1 - t;
  return 1 - inv * inv * inv;
}

/** Smooth Hermite interpolation in [0, 1] */
function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Pure, deterministic, 100% reversible transform calculation for the 36-blossom
 * multi-layered lower-hero 3D floral garden.
 */
export function computeClusterFlowerTransform(
  spec: ClusterFlowerSpec,
  heroProgress: number,
  viewportWidth: number,
  fieldHeightPx = 330
): FlowerTransform {
  const p = clamp(heroProgress, 0, 1);

  const staggerSpan = Math.max(0.25, 0.92 - spec.staggerDelay);
  const localT = clamp((p - spec.staggerDelay) / staggerSpan, 0, 1);
  const burstT = easeOutCubic(localT);

  const sizeFactor = clamp(viewportWidth / 430, 0.82, 1.18);
  const scale = sizeFactor * (1 + (spec.dispersedScale - 1) * burstT);
  const effectiveSize = spec.size * scale;

  const safeEdge = Math.max(4, Math.round(spec.edgeInset * (viewportWidth < 480 ? 0.55 : 1)));
  const minCenterX = safeEdge + effectiveSize / 2;
  const maxCenterX = Math.max(minCenterX, viewportWidth - safeEdge - effectiveSize / 2);

  const fieldHalfSpan =
    viewportWidth < 768
      ? Math.max(120, (maxCenterX - minCenterX) / 2)
      : Math.min(viewportWidth * 0.42, 460);

  const initialCenterX = clamp(
    viewportWidth / 2 + spec.nx * fieldHalfSpan,
    minCenterX,
    maxCenterX
  );

  const edgeStagger = Math.round(((spec.zIndex % 3) * 4) * (viewportWidth < 480 ? 0.5 : 1));
  const targetCenterX =
    spec.disperseSide === -1
      ? clamp(minCenterX + edgeStagger, minCenterX, maxCenterX)
      : clamp(maxCenterX - edgeStagger, minCenterX, maxCenterX);

  const centerX = clamp(initialCenterX + (targetCenterX - initialCenterX) * burstT, minCenterX, maxCenterX);

  const usableFieldH = Math.max(180, fieldHeightPx - effectiveSize * 0.72);
  const topPad = effectiveSize * 0.36;
  const initialCenterY = topPad + spec.ny * usableFieldH;
  const targetCenterY = topPad + spec.dispersedNy * usableFieldH;
  const centerY = initialCenterY + (targetCenterY - initialCenterY) * burstT;

  const x = centerX - spec.size / 2;
  const y = centerY - spec.size / 2;
  const rotation = spec.initialRotation + spec.spinDegrees * burstT;
  const opacity = 1 - (1 - spec.dispersedOpacity) * smoothstep(0.12, 0.92, localT);

  return {
    x,
    y,
    centerX,
    centerY,
    rotation,
    scale,
    opacity,
  };
}

/**
 * Pure, deterministic, 100% reversible transform calculation for the abundant LEFT & RIGHT
 * vertical framing flowers (both Hero Side Flowers & Full-Page Side Flowers).
 *
 * - Smoothly scales between iPhone (390px) and Desktop (1440px).
 * - Guarantees EVERY visible petal stays strictly inside `[safeEdge, viewportWidth - safeEdge]`.
 * - As scroll progresses (`0 -> 1`), flowers gently disperse outward toward their respective
 *   screen edge while maintaining organic staggered depths; scrolling upward restores them smoothly.
 */
export function computeSideFrameFlowerTransform(
  spec: SideFrameFlowerSpec,
  scrollProgress: number,
  viewportWidth: number
): SideFrameFlowerTransform {
  const isDesktop = viewportWidth >= 768;
  const visible = !(spec.desktopOnly && !isDesktop);
  const p = clamp(scrollProgress, 0, 1);

  // Responsive rendered size interpolated cleanly between mobile (390px) and desktop (1280px+)
  const widthT = clamp((viewportWidth - 390) / (1280 - 390), 0, 1);
  const renderedSize = Math.round(spec.mobileSize + (spec.size - spec.mobileSize) * widthT);

  // Responsive organic inward inset (irregular depths on both mobile and desktop)
  const baseInset = Math.round(
    spec.mobileInsetPx + (spec.desktopInsetPx - spec.mobileInsetPx) * widthT
  );

  // Gentle outward drift toward screen edge during scroll, strictly clamped inside safe viewport margin
  const safeEdge = isDesktop ? 8 : 3;
  const disperseT = easeOutCubic(clamp(p / 0.55, 0, 1));
  const maxOutwardPull = isDesktop ? Math.min(46, Math.max(10, baseInset * 0.42)) : Math.min(18, Math.max(0, baseInset - safeEdge));
  const currentInset = Math.max(safeEdge, baseInset - maxOutwardPull * disperseT);

  const minCenterX = safeEdge + renderedSize / 2;
  const maxCenterX = Math.max(minCenterX, viewportWidth - safeEdge - renderedSize / 2);

  const rawCenterX =
    spec.side === 'left'
      ? currentInset + renderedSize / 2
      : viewportWidth - currentInset - renderedSize / 2;
  const centerX = clamp(rawCenterX, minCenterX, maxCenterX);

  const x = centerX - renderedSize / 2;
  const yOffset = Math.sin(p * Math.PI * 2) * spec.localDriftY;
  const rotation = spec.baseRotate + spec.spinDelta * p;
  const opacity = visible
    ? spec.baseOpacity - (spec.baseOpacity - spec.dispersedOpacity) * smoothstep(0.06, 0.52, p)
    : 0;

  return {
    x,
    yOffset,
    centerX,
    renderedSize,
    rotation,
    opacity,
    visible,
  };
}

/**
 * Legacy helper retained for backward compatibility with existing unit checks.
 */
export function computeScatteredSideFlowerTransform(
  side: 'left' | 'right',
  scrollProgress: number,
  baseInsetPx: number,
  maxSidewaysShiftPx: number,
  localDriftY: number,
  baseRotate: number,
  spinDelta: number
): ScatteredSideFlowerTransform {
  const p = clamp(scrollProgress, 0, 1);
  const spreadT = easeOutCubic(clamp(p / 0.35, 0, 1));

  const safeShiftMagnitude = Math.min(maxSidewaysShiftPx, Math.max(0, baseInsetPx - 6));
  const rawXOffset = (side === 'left' ? -1 : 1) * safeShiftMagnitude * spreadT;
  const xOffset = rawXOffset === 0 ? 0 : rawXOffset;

  const yOffset = Math.sin(p * Math.PI * 2) * localDriftY;
  const rotation = baseRotate + spinDelta * p;
  const opacity = 0.84 - 0.34 * smoothstep(0.05, 0.32, p);

  return {
    xOffset,
    yOffset,
    rotation,
    opacity,
  };
}

/**
 * Computes the fixed viewport state for the single white flower winding along
 * the long vertical S-shaped path from «Құрметтім!» down to the final message sentence.
 */
export function computeWindingFlowerViewportState(
  pathTopInViewportPx: number,
  pathHeightPx: number,
  viewportHeightPx: number
): WindingFlowerViewportState {
  const safeHeight = Math.max(1, pathHeightPx);
  const targetScreenY = viewportHeightPx * 0.5;
  const localY = targetScreenY - pathTopInViewportPx;
  const progress = clamp(localY / safeHeight, 0, 1);

  const isCenteredInViewport = localY >= 0 && localY <= safeHeight;
  const viewportY = pathTopInViewportPx + progress * safeHeight;

  const topFadeIn = smoothstep(viewportHeightPx * 0.94, viewportHeightPx * 0.62, pathTopInViewportPx);
  const pathBottomInViewport = pathTopInViewportPx + safeHeight;
  const bottomFadeOut = smoothstep(viewportHeightPx * 0.06, viewportHeightPx * 0.34, pathBottomInViewport);
  const opacity = clamp(Math.min(topFadeIn, bottomFadeOut), 0, 1) * 0.62;

  const rotation = -16 + progress * 140 + Math.sin(progress * Math.PI * 4) * 14;
  const scale = 0.94 + 0.08 * Math.sin(progress * Math.PI);

  return {
    progress,
    viewportY,
    opacity,
    rotation,
    scale,
    isCenteredInViewport,
  };
}
