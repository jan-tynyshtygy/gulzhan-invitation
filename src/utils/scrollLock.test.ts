import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isScrollPreventedKey,
  shouldLockScrollForCurtainState,
} from './scrollLock';

test('shouldLockScrollForCurtainState locks scroll while curtains are closed or opening and unlocks when open', () => {
  assert.equal(shouldLockScrollForCurtainState('closed'), true);
  assert.equal(shouldLockScrollForCurtainState('opening'), true);
  assert.equal(shouldLockScrollForCurtainState('open'), false);
});

test('isScrollPreventedKey blocks vertical navigation keys while allowing Enter and Tab', () => {
  for (const key of ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ']) {
    assert.equal(isScrollPreventedKey(key), true, `Expected ${key} to be prevented`);
  }

  for (const key of ['Enter', 'Tab', 'Escape', 'a']) {
    assert.equal(isScrollPreventedKey(key), false, `Expected ${key} to remain allowed`);
  }
});
