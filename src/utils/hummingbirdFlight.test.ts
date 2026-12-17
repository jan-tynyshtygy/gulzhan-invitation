import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HUMMINGBIRD_CYCLE_SEC,
  computeHummingbirdFlightState,
} from './hummingbirdFlight';

test('hummingbird flies smoothly from right to left and left to right across a full cycle', () => {
  const start = computeHummingbirdFlightState(0, 1440, 900);
  const midLeft = computeHummingbirdFlightState(4.2, 1440, 900);
  const midRight = computeHummingbirdFlightState(10.6, 1440, 900);
  const endRight = computeHummingbirdFlightState(15.2, 1440, 900);

  assert.equal(start.phase, 'fly-left');
  assert.equal(start.facing, 'left');
  assert.ok(start.nx > 0.78, `expected start near right edge, got nx=${start.nx}`);

  assert.equal(midLeft.phase, 'hover-left');
  assert.equal(midLeft.facing, 'left');
  assert.ok(midLeft.nx < 0.25, `expected left hover near left edge, got nx=${midLeft.nx}`);
  assert.ok(midLeft.centerX < start.centerX, 'hummingbird must travel right -> left');

  assert.equal(midRight.phase, 'hover-mid');
  assert.equal(midRight.facing, 'right');
  assert.ok(midRight.centerX > midLeft.centerX, 'hummingbird must travel left -> right');

  assert.equal(endRight.phase, 'hover-right');
  assert.equal(endRight.facing, 'right');
  assert.ok(endRight.nx > 0.78, `expected arrival near right edge, got nx=${endRight.nx}`);
});

test('hummingbird stays 100% anatomically upright (rotationDeg=0, scaleY=1) and mirrors horizontally only when turning', () => {
  const beforeTurn = computeHummingbirdFlightState(6.7, 1440, 900);
  const midTurn = computeHummingbirdFlightState(6.88, 1440, 900);
  const afterTurn = computeHummingbirdFlightState(7.05, 1440, 900);

  assert.equal(beforeTurn.scaleX, 1);
  assert.equal(midTurn.phase, 'turn-to-right');
  assert.ok(Math.abs(midTurn.scaleX) < 0.6, `expected crisp horizontal mirror transition, got ${midTurn.scaleX}`);
  assert.equal(afterTurn.scaleX, -1);
  assert.equal(afterTurn.facing, 'right');

  // Verify EVERY sample across the full cycle has zero body rotation and zero vertical flip
  for (let t = 0; t <= HUMMINGBIRD_CYCLE_SEC; t += 0.1) {
    const s = computeHummingbirdFlightState(t, 1440, 900);
    assert.equal(s.rotationDeg, 0, `body must never rotate/tilt at t=${t}`);
    assert.equal(s.scaleY, 1, `body must never flip or distort vertically at t=${t}`);
  }
});

test('hummingbird stays strictly inside viewport bounds across mobile and desktop screens', () => {
  const viewports: Array<[number, number]> = [
    [360, 740],
    [390, 844],
    [768, 1024],
    [1440, 900],
  ];

  for (const [vw, vh] of viewports) {
    for (let t = 0; t <= HUMMINGBIRD_CYCLE_SEC; t += 0.35) {
      for (const inertia of [-40, 0, 40]) {
        const s = computeHummingbirdFlightState(t, vw, vh, inertia);
        assert.ok(s.x >= 0, `clipped left at vw=${vw}, t=${t}: x=${s.x}`);
        assert.ok(s.x + s.width <= vw + 0.5, `clipped right at vw=${vw}, t=${t}: right=${s.x + s.width}`);
        assert.ok(s.y >= 0, `clipped top at vh=${vh}, t=${t}: y=${s.y}`);
        assert.ok(s.y + s.height <= vh + 0.5, `clipped bottom at vh=${vh}, t=${t}: bottom=${s.y + s.height}`);
        assert.ok(s.opacity >= 0.8 && s.opacity <= 1, `unexpected opacity ${s.opacity}`);
      }
    }
  }
});

test('hummingbird cycle wraps seamlessly at HUMMINGBIRD_CYCLE_SEC boundary', () => {
  const atZero = computeHummingbirdFlightState(0, 390, 844);
  const atWrap = computeHummingbirdFlightState(HUMMINGBIRD_CYCLE_SEC, 390, 844);
  const justBeforeWrap = computeHummingbirdFlightState(HUMMINGBIRD_CYCLE_SEC - 0.02, 390, 844);

  assert.ok(Math.abs(atZero.centerX - atWrap.centerX) < 0.01);
  assert.ok(Math.abs(atZero.centerY - atWrap.centerY) < 0.01);
  assert.ok(Math.abs(atZero.centerX - justBeforeWrap.centerX) < 3);
  assert.ok(Math.abs(atZero.centerY - justBeforeWrap.centerY) < 4);
});
