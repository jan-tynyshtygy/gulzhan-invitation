import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLUSTER_FLOWERS,
  HERO_SIDE_FLOWERS,
  PAGE_SIDE_FLOWERS,
  computeClusterFlowerTransform,
  computeSideFrameFlowerTransform,
  computeScatteredSideFlowerTransform,
  computeWindingFlowerViewportState,
} from './floralChoreography';

test('lower-hero floral garden has >= 32 varied-size blossoms arranged across continuous organic heights (not horizontal rows)', () => {
  assert.ok(CLUSTER_FLOWERS.length >= 32, 'Floral field must be dense and abundant');

  const large = CLUSTER_FLOWERS.filter((f) => f.size >= 120);
  const medium = CLUSTER_FLOWERS.filter((f) => f.size >= 85 && f.size < 120);
  const small = CLUSTER_FLOWERS.filter((f) => f.size < 85);

  assert.ok(large.length >= 14, 'Should include abundant large blossoms');
  assert.ok(medium.length >= 8, 'Should include medium blossoms');
  assert.ok(small.length >= 4, 'Should include small blossoms for natural depth');

  // Verify genuine continuous multi-layer vertical spread (no wide horizontal gaps)
  const sortedYs = CLUSTER_FLOWERS.map((f) => computeClusterFlowerTransform(f, 0, 390, 348).centerY).sort(
    (a, b) => a - b
  );
  const verticalSpan = sortedYs[sortedYs.length - 1] - sortedYs[0];
  assert.ok(verticalSpan >= 200, `Expected multi-layered vertical spread >= 200px, got ${verticalSpan}`);

  let maxVerticalGap = 0;
  for (let i = 1; i < sortedYs.length; i += 1) {
    maxVerticalGap = Math.max(maxVerticalGap, sortedYs[i] - sortedYs[i - 1]);
  }
  assert.ok(maxVerticalGap <= 30, `Expected continuous organic vertical density without row gaps, got ${maxVerticalGap}px`);

  // Verify full edge-to-edge horizontal coverage on iPhone width
  const visualLefts = CLUSTER_FLOWERS.map((f) => {
    const tf = computeClusterFlowerTransform(f, 0, 390, 348);
    return tf.centerX - (f.size * tf.scale) / 2;
  });
  const visualRights = CLUSTER_FLOWERS.map((f) => {
    const tf = computeClusterFlowerTransform(f, 0, 390, 348);
    return tf.centerX + (f.size * tf.scale) / 2;
  });
  assert.ok(Math.min(...visualLefts) <= 12, 'Flowers must extend to the left edge');
  assert.ok(Math.max(...visualRights) >= 378, 'Flowers must extend to the right edge');
});

test('all 36 floral-field blossoms stay 100% uncropped inside viewport across mobile and desktop at all progress values', () => {
  const viewports = [360, 390, 430, 768, 1440];
  const depths = [0, 0.15, 0.35, 0.65, 1];

  for (const vw of viewports) {
    for (const p of depths) {
      for (const flower of CLUSTER_FLOWERS) {
        const tf = computeClusterFlowerTransform(flower, p, vw, 348);
        const effSize = flower.size * tf.scale;
        const visualLeft = tf.centerX - effSize / 2;
        const visualRight = tf.centerX + effSize / 2;
        assert.ok(visualLeft >= 0, `${flower.id} visualLeft=${visualLeft} clipped left at vw=${vw}, p=${p}`);
        assert.ok(
          visualRight <= vw + 0.001,
          `${flower.id} visualRight=${visualRight} clipped right at vw=${vw}, p=${p}`
        );
      }
    }
  }
});

test('fast staggered dispersal bursts blossoms diagonally to clear the entire headline zone without vanishing, and reverses identically on scroll UP', () => {
  const vw = 390;
  const fieldH = 348;

  for (const flower of CLUSTER_FLOWERS) {
    const startA = computeClusterFlowerTransform(flower, 0, vw, fieldH);
    const dispersed = computeClusterFlowerTransform(flower, 1, vw, fieldH);
    const startB = computeClusterFlowerTransform(flower, 0, vw, fieldH);

    // Every flower physically remains visible (does not fade to 0)
    assert.equal(startA.opacity, 1);
    assert.ok(dispersed.opacity >= 0.56, `${flower.id} must stay visible after dispersing`);

    // Every flower moves clearly to the outer edges (far from central headline)
    assert.ok(
      dispersed.centerX < 70 || dispersed.centerX > vw - 70,
      `${flower.id} dispersed centerX=${dispersed.centerX} must rest near outer edge`
    );

    // Dispersed blossoms part cleanly ABOVE (<= 145px) or BELOW (>= 240px) the central headline band (180..235px)
    assert.ok(
      dispersed.centerY <= 145 || dispersed.centerY >= 240,
      `${flower.id} dispersed centerY=${dispersed.centerY} must clear the headline vertical band`
    );

    // 100% reversible back to original garden on scroll UP
    assert.deepEqual(startA, startB, `${flower.id} must restore identically on scroll up`);
  }
});

test('scattered side flowers disperse gently sideways toward screen edges, stay local, and soften slightly behind content', () => {
  const leftStart = computeScatteredSideFlowerTransform('left', 0, 26, 18, 16, -15, 12);
  const leftMid = computeScatteredSideFlowerTransform('left', 0.4, 26, 18, 16, -15, 12);
  const rightMid = computeScatteredSideFlowerTransform('right', 0.4, 26, 18, 16, 15, -12);

  assert.equal(leftStart.xOffset, 0);
  assert.ok(leftMid.xOffset < 0);
  assert.ok(rightMid.xOffset > 0);
  assert.ok(Math.abs(leftMid.xOffset) <= 20);
  assert.ok(Math.abs(leftMid.yOffset) <= 20);
  assert.ok(leftMid.opacity < leftStart.opacity && leftMid.opacity >= 0.45);
});

test('winding S-path flower stays centered in viewport throughout story scroll and reverses smoothly', () => {
  const vh = 844;
  const pathHeight = 1400;

  const before = computeWindingFlowerViewportState(600, pathHeight, vh);
  assert.equal(before.progress, 0);
  assert.equal(before.isCenteredInViewport, false);

  const mid = computeWindingFlowerViewportState(-278, pathHeight, vh);
  assert.equal(mid.progress, 0.5);
  assert.equal(mid.isCenteredInViewport, true);
  assert.equal(mid.viewportY, vh * 0.5);
  assert.ok(mid.opacity > 0.55);

  const end = computeWindingFlowerViewportState(-978, pathHeight, vh);
  assert.equal(end.progress, 1);
  assert.equal(end.isCenteredInViewport, true);

  const midReversed = computeWindingFlowerViewportState(-278, pathHeight, vh);
  assert.deepEqual(mid, midReversed);
});

test('abundant left & right vertical side flowers stay uncropped across mobile and desktop, disperse outward on scroll, and reverse cleanly', () => {
  assert.ok(HERO_SIDE_FLOWERS.length >= 16, 'Hero sides must be abundantly framed');
  assert.ok(PAGE_SIDE_FLOWERS.length >= 30, 'Full page sides must be abundantly framed');

  const allSides = [...HERO_SIDE_FLOWERS, ...PAGE_SIDE_FLOWERS];
  const viewports = [360, 390, 430, 768, 1440];

  for (const vw of viewports) {
    for (const p of [0, 0.4, 1]) {
      for (const spec of allSides) {
        const tf = computeSideFrameFlowerTransform(spec, p, vw);
        if (!tf.visible) continue;
        const leftEdge = tf.centerX - tf.renderedSize / 2;
        const rightEdge = tf.centerX + tf.renderedSize / 2;
        assert.ok(leftEdge >= 0, `${spec.id} clipped left (${leftEdge}) at vw=${vw}, p=${p}`);
        assert.ok(rightEdge <= vw + 0.001, `${spec.id} clipped right (${rightEdge}) at vw=${vw}, p=${p}`);
      }
    }
  }

  // Verify outward scroll drift and exact reversibility on scroll UP
  for (const spec of PAGE_SIDE_FLOWERS) {
    const atStart = computeSideFrameFlowerTransform(spec, 0, 1440);
    const atScrolled = computeSideFrameFlowerTransform(spec, 0.6, 1440);
    const reversed = computeSideFrameFlowerTransform(spec, 0, 1440);
    if (spec.side === 'left') {
      assert.ok(atScrolled.centerX <= atStart.centerX, `${spec.id} left flower must drift outward left`);
    } else {
      assert.ok(atScrolled.centerX >= atStart.centerX, `${spec.id} right flower must drift outward right`);
    }
    assert.deepEqual(atStart, reversed, `${spec.id} must restore identically on upward scroll`);
  }
});
