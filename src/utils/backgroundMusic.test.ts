import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createBackgroundMusicController,
  getBackgroundMusicSrc,
  resolveMusicStartTime,
  type AudioElementLike,
  type MusicPlaybackStatus,
} from './backgroundMusic';

function createMockAudio(options?: {
  duration?: number;
  readyState?: number;
  rejectPlay?: boolean;
  resetCurrentTimeOnFirstPlay?: boolean;
}) {
  const listeners = new Map<string, Set<() => void>>();
  let playCalls = 0;
  let pauseCalls = 0;
  let didFirstPlay = false;

  const audio: AudioElementLike & {
    _setPaused: (v: boolean) => void;
    _setReadyState: (v: number) => void;
    _setRejectPlay: (v: boolean) => void;
    _emit: (type: string) => void;
    _playCalls: () => number;
    _pauseCalls: () => number;
  } = {
    currentTime: 0,
    duration: options?.duration ?? 179.07,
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
      if (options?.resetCurrentTimeOnFirstPlay && !didFirstPlay) {
        didFirstPlay = true;
        audio.currentTime = 0;
      }
      (audio as { paused: boolean }).paused = false;
      return Promise.resolve();
    },
    pause() {
      pauseCalls += 1;
      (audio as { paused: boolean }).paused = true;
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
    _pauseCalls: () => pauseCalls,
  };

  let rejectPlay = options?.rejectPlay ?? false;
  return audio;
}

test('getBackgroundMusicSrc appends #t=21 media fragment to the local MP3 path', () => {
  assert.equal(
    getBackgroundMusicSrc('/assets/aistudio/orda-sen-slu_b7ef27a4.mp3', 21),
    '/assets/aistudio/orda-sen-slu_b7ef27a4.mp3#t=21'
  );
  assert.equal(
    getBackgroundMusicSrc('/assets/aistudio/orda-sen-slu_b7ef27a4.mp3', 0),
    '/assets/aistudio/orda-sen-slu_b7ef27a4.mp3'
  );
});

test('resolveMusicStartTime defaults to exact 21s and clamps safely for shorter durations', () => {
  assert.equal(resolveMusicStartTime(179.07), 21);
  assert.equal(resolveMusicStartTime(Number.NaN), 21);
  assert.equal(resolveMusicStartTime(10, 21), 9.9);
  assert.equal(resolveMusicStartTime(179.07, 0), 0);
});

test('primeOnCurtainTap unlocks unmuted audio for iOS Safari, parks at 00:21 while curtains open, then plays continuously', async () => {
  const audio = createMockAudio({ duration: 179.07, readyState: 4 });
  const statuses: MusicPlaybackStatus[] = [];
  const controller = createBackgroundMusicController(audio, {
    watchdogMs: 0,
    onStatusChange: (s) => statuses.push(s),
  });

  // Must NEVER start muted (iOS Safari blocks unmuting a muted-autoplay session later)
  assert.equal(audio.muted, false);
  assert.equal(audio.volume, 1);

  // Tap closed curtain -> unlocks unmuted playback in gesture, then immediately parks paused at 00:21
  controller.primeOnCurtainTap();
  assert.equal(controller.getStatus(), 'primed');
  assert.equal(audio.muted, false);
  assert.equal(audio.currentTime, 21);
  await Promise.resolve();
  assert.equal(audio.paused, true);
  assert.equal(audio.volume, 1);
  assert.equal(audio.currentTime, 21);

  // Curtains finish opening -> resumes audibly at exact 00:21
  controller.startAfterCurtainOpen();
  await Promise.resolve();
  assert.equal(controller.getStatus(), 'playing');
  assert.equal(audio.paused, false);
  assert.equal(audio.muted, false);
  assert.equal(audio.volume, 1);
  assert.equal(audio.currentTime, 21);

  // Scrolling / repeated calls never restart or reset currentTime
  audio.currentTime = 58.4;
  const playCallsBefore = audio._playCalls();
  controller.startAfterCurtainOpen();
  controller.primeOnCurtainTap();
  assert.equal(audio.currentTime, 58.4);
  assert.equal(audio._playCalls(), playCallsBefore);
  assert.deepEqual(statuses, ['primed', 'playing']);

  // Natural audio ending transitions cleanly to 'ended' without looping
  audio._emit('ended');
  assert.equal(controller.getStatus(), 'ended');
  controller.destroy();
});

test('enforces exact 00:21 start even if iOS Safari resets currentTime to 0 on first play or metadata loads late', async () => {
  const audio = createMockAudio({
    duration: 179.07,
    readyState: 0,
    resetCurrentTimeOnFirstPlay: true,
  });
  const controller = createBackgroundMusicController(audio, { watchdogMs: 0 });

  controller.primeOnCurtainTap();
  await Promise.resolve();

  // Curtains finish opening while metadata was still loading
  controller.startAfterCurtainOpen();
  await Promise.resolve();

  // Metadata arrives & playback starts at 0 -> guard immediately snaps to 21s
  audio._setReadyState(4);
  audio._emit('loadedmetadata');
  audio._emit('playing');
  await Promise.resolve();

  assert.equal(audio.currentTime, 21);
  assert.equal(audio.muted, false);
  assert.equal(audio.volume, 1);
  assert.equal(audio.paused, false);
  assert.equal(controller.getStatus(), 'playing');
  controller.destroy();
});

test('transitions to blocked when autoplay is rejected or OS pauses unexpectedly, and recovers on discreet button tap', async () => {
  const audio = createMockAudio({ duration: 179.07, readyState: 4, rejectPlay: true });
  const controller = createBackgroundMusicController(audio, { watchdogMs: 0 });

  // Direct open without tap -> autoplay blocked
  controller.startAfterCurtainOpen();
  await Promise.resolve();
  assert.equal(controller.getStatus(), 'blocked');

  // Visitor clicks discreet fallback play control -> starts audibly at 00:21
  audio._setRejectPlay(false);
  controller.playFromUserFallback();
  await Promise.resolve();
  assert.equal(controller.getStatus(), 'playing');
  assert.equal(audio.currentTime, 21);
  assert.equal(audio.muted, false);
  assert.equal(audio.volume, 1);
  assert.equal(audio.paused, false);

  // If browser/OS unexpectedly pauses playback, fallback control reappears
  audio._setPaused(true);
  audio._emit('pause');
  assert.equal(controller.getStatus(), 'blocked');
  controller.destroy();
});
