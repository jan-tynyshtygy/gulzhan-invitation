import test from 'node:test';
import assert from 'node:assert/strict';
import {
  RSVP_STORAGE_KEY,
  WHATSAPP_NUMBER,
  buildWhatsAppRsvpUrl,
  getWhatsAppRsvpMessage,
  isWhatsAppNumberConfigured,
  normalizeWhatsAppNumber,
  readRsvpConfirmation,
  saveRsvpConfirmation,
} from './rsvp';

const EXPECTED_CONFIRMATION_MSG =
  'Ассаламу алейкум! Гүлжан бауырымның ақ дастарханына қуана баратынымды растаймын. Шақырғаныңызға рахмет💐';
const EXPECTED_DECLINE_MSG =
  'Ассаламу алейкум! Өкінішке орай, Гүлжан бауырымның 40 жас мерейтойына қатыса алмаймын. Мерейтойыңыз құтты болсын, ақ тілекпен! 💐';

test('buildWhatsAppRsvpUrl formats official wa.me URL for both attending and declining responses', () => {
  const attendingUrl = buildWhatsAppRsvpUrl('attending', '+7 (701) 555-12-34');
  const decliningUrl = buildWhatsAppRsvpUrl('declining', '+7 (701) 555-12-34');

  assert.equal(getWhatsAppRsvpMessage('attending'), EXPECTED_CONFIRMATION_MSG);
  assert.equal(getWhatsAppRsvpMessage('declining'), EXPECTED_DECLINE_MSG);
  assert.equal(
    attendingUrl,
    `https://wa.me/77015551234?text=${encodeURIComponent(EXPECTED_CONFIRMATION_MSG)}`
  );
  assert.equal(
    decliningUrl,
    `https://wa.me/77015551234?text=${encodeURIComponent(EXPECTED_DECLINE_MSG)}`
  );
});

test('configured host WHATSAPP_NUMBER (77021552222) builds official wa.me links for both buttons', () => {
  assert.equal(WHATSAPP_NUMBER, '77021552222');
  assert.equal(isWhatsAppNumberConfigured(WHATSAPP_NUMBER), true);
  assert.equal(normalizeWhatsAppNumber(WHATSAPP_NUMBER), '77021552222');

  assert.equal(
    buildWhatsAppRsvpUrl('attending'),
    `https://wa.me/77021552222?text=${encodeURIComponent(EXPECTED_CONFIRMATION_MSG)}`
  );
  assert.equal(
    buildWhatsAppRsvpUrl('declining'),
    `https://wa.me/77021552222?text=${encodeURIComponent(EXPECTED_DECLINE_MSG)}`
  );
});

test('saveRsvpConfirmation and readRsvpConfirmation persist and restore both attendance choices cleanly', () => {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };

  assert.equal(readRsvpConfirmation(mockStorage), null);

  const savedAttending = saveRsvpConfirmation(
    'attending',
    mockStorage,
    new Date('2026-12-18T10:00:00.000Z')
  );
  assert.equal(savedAttending.confirmed, true);
  assert.equal(savedAttending.choice, 'attending');
  assert.equal(savedAttending.message, EXPECTED_CONFIRMATION_MSG);
  assert.ok(store.has(RSVP_STORAGE_KEY));
  assert.deepEqual(readRsvpConfirmation(mockStorage), savedAttending);

  const savedDeclining = saveRsvpConfirmation(
    'declining',
    mockStorage,
    new Date('2026-12-18T10:05:00.000Z')
  );
  assert.equal(savedDeclining.choice, 'declining');
  assert.equal(savedDeclining.message, EXPECTED_DECLINE_MSG);
  assert.deepEqual(readRsvpConfirmation(mockStorage), savedDeclining);
});

test('non-numeric placeholder gracefully falls back to official wa.me/?text= link', () => {
  assert.equal(isWhatsAppNumberConfigured('PLACEHOLDER'), false);
  const url = buildWhatsAppRsvpUrl('attending', 'PLACEHOLDER');
  assert.ok(url.startsWith('https://wa.me/?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), EXPECTED_CONFIRMATION_MSG);
});
