import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createBackgroundMusicController,
  resolveMusicStartTime,
  type AudioElementLike,
  type MusicPlaybackStatus,
} from './backgroundMusic';

function createMockAudio(options?: {
  duration?: number;
  readyState?: number;
  rejectPlay?: boolean;
}) {
  const listeners = new Map<string, Set<() => void>>();
  let playCalls = 0;
  let loadCalls = 0;

  const audio: AudioElementLike & {
    _setPaused: (v: boolean) => void;
    _setReadyState: (v: number) => void;
    _setRejectPlay: (v: boolean) => void;
    _emit: (type: string) => void;
    _playCalls: () => number;
    _loadCalls: () => number;
  } = {
    currentTime: 0,
    duration: options?.duration ?? 210,
    paused: true,
    ended: false,
    readyState: options?.readyState ?? 4,
    seeking: false,
    muted: false,
    volume: 1,
    play() {
      playCalls += 1;
      if (rejectPlay) {
        return Promise.reject(new Error('NotAllowedError'));
      }
      (audio as { paused: boolean }).paused = false;
      return Promise.resolve();
    },
    pause() {
      (audio as { paused: boolean }).paused = true;
    },
    load() {
      loadCalls += 1;
    },
    addEventListener(type: string, fn: () => void) {
      if (!listeners.has(type)) {
        listeners.set(type, new Set());
      }
      listeners.get(type)!.add(fn);
    },
    removeEventListener(type: string, fn: () => void) {
      listeners.get(type)?.delete(fn);
    },
    _setPaused(v: boolean) {
      (audio as { paused: boolean }).paused = v;
    },
    _setReadyState(v: number) {
      (audio as { readyState: number }).readyState = v;
    },
    _setRejectPlay(v: boolean) {
      rejectPlay = v;
    },
    _emit(type: string) {
      for (const fn of Array.from(listeners.get(type) ?? [])) {
        fn();
      }
    },
    _playCalls: () => playCalls,
    _loadCalls: () => loadCalls,
  };

  let rejectPlay = options?.rejectPlay ?? false;
  return audio;
}

test('resolveMusicStartTime defaults to exact 21s and clamps safely for shorter durations', () => {
  assert.equal(resolveMusicStartTime(215), 21);
  assert.equal(resolveMusicStartTime(Number.NaN), 21);
  assert.equal(resolveMusicStartTime(10, 21), 9.9);
  assert.equal(resolveMusicStartTime(215, 0), 0);
});

test('primeOnCurtainTap unlocks audio silently and startAfterCurtainOpen unmutes at exact 00:21', async () => {
  const audio = createMockAudio({ duration: 215, readyState: 4 });
  const statuses: MusicPlaybackStatus[] = [];
  const controller = createBackgroundMusicController(audio, {
    onStatusChange: (s) => statuses.push(s),
  });

  // Initial state must stay muted so pre-21s audio never plays
  assert.equal(audio.muted, true);
  assert.equal(audio.volume, 0);

  // Visitor taps closed curtain -> audio is primed silently in the gesture
  controller.primeOnCurtainTap();
  assert.equal(controller.getStatus(), 'primed');
  assert.equal(audio.muted, true);
  assert.equal(audio.volume, 0);
  assert.equal(audio.currentTime, 21);
  assert.equal(audio.paused, false);
  assert.equal(audio._playCalls(), 1);

  // Simulate time advancing silently during the ~2.6s curtain parting animation
  audio.currentTime = 23.6;

  // Curtain animation finishes -> rewind to exact 21s and unmute without restarting play()
  controller.startAfterCurtainOpen();
  assert.equal(controller.getStatus(), 'playing');
  assert.equal(audio.currentTime, 21);
  assert.equal(audio.muted, false);
  assert.equal(audio.volume, 1);
  assert.equal(audio.paused, false);
  assert.equal(audio._playCalls(), 1);

  // Subsequent triggers or scroll events must never reset currentTime or duplicate playback
  audio.currentTime = 58.4;
  controller.startAfterCurtainOpen();
  controller.primeOnCurtainTap();
  assert.equal(audio.currentTime, 58.4);
  assert.equal(audio._playCalls(), 1);
  assert.deepEqual(statuses, ['primed', 'playing']);

  // Natural audio ending transitions cleanly to 'ended' without looping
  audio._emit('ended');
  assert.equal(controller.getStatus(), 'ended');
  controller.destroy();
});

test('waits for loadedmetadata before seeking to 00:21 and unmuting when readyState is 0', async () => {
  const audio = createMockAudio({ duration: 215, readyState: 0 });
  const controller = createBackgroundMusicController(audio);

  controller.primeOnCurtainTap();
  assert.equal(audio.muted, true);
  assert.equal(audio._loadCalls(), 1);

  // Curtain opens while metadata is still loading -> remains muted until metadata arrives
  controller.startAfterCurtainOpen();
  assert.equal(audio.muted, true);
  assert.equal(controller.getStatus(), 'primed');

  // Metadata arrives -> seeks to 21 and unmutes immediately
  audio._setReadyState(1);
  audio._emit('loadedmetadata');
  assert.equal(audio.currentTime, 21);
  assert.equal(audio.muted, false);
  assert.equal(audio.volume, 1);
  assert.equal(controller.getStatus(), 'playing');
  controller.destroy();
});

test('transitions to blocked when autoplay is rejected and recovers cleanly on fallback click', async () => {
  const audio = createMockAudio({ duration: 215, readyState: 4, rejectPlay: true });
  const controller = createBackgroundMusicController(audio);

  // Direct open without tap (e.g. autoplay blocked)
  controller.startAfterCurtainOpen();
  await Promise.resolve();
  assert.equal(controller.getStatus(), 'blocked');
  assert.equal(audio.muted, true);

  // Visitor clicks discreet fallback play control
  audio._setRejectPlay(false);
  controller.playFromUserFallback();
  await Promise.resolve();
  assert.equal(controller.getStatus(), 'playing');
  assert.equal(audio.currentTime, 21);
  assert.equal(audio.muted, false);
  assert.equal(audio.volume, 1);
  assert.equal(audio.paused, false);
  controller.destroy();
});
