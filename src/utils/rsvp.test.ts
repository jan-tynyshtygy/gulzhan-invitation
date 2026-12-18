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

test('buildWhatsAppRsvpUrl formats official wa.me URL with phone number and exact new confirmation message', () => {
  const url = buildWhatsAppRsvpUrl('attending', '+7 (701) 555-12-34');

  assert.equal(getWhatsAppRsvpMessage('attending'), EXPECTED_CONFIRMATION_MSG);
  assert.equal(
    url,
    `https://wa.me/77015551234?text=${encodeURIComponent(EXPECTED_CONFIRMATION_MSG)}`
  );
});

test('configured host WHATSAPP_NUMBER (77021552222) builds official wa.me confirmation link with exact prefilled text', () => {
  assert.equal(WHATSAPP_NUMBER, '77021552222');
  assert.equal(isWhatsAppNumberConfigured(WHATSAPP_NUMBER), true);
  assert.equal(normalizeWhatsAppNumber(WHATSAPP_NUMBER), '77021552222');

  const url = buildWhatsAppRsvpUrl('attending');
  assert.equal(
    url,
    `https://wa.me/77021552222?text=${encodeURIComponent(EXPECTED_CONFIRMATION_MSG)}`
  );
});

test('saveRsvpConfirmation and readRsvpConfirmation persist and restore attendance cleanly', () => {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };

  assert.equal(readRsvpConfirmation(mockStorage), null);

  const saved = saveRsvpConfirmation(mockStorage, new Date('2026-12-18T10:00:00.000Z'));
  assert.equal(saved.confirmed, true);
  assert.equal(saved.confirmedAt, '2026-12-18T10:00:00.000Z');
  assert.equal(saved.message, EXPECTED_CONFIRMATION_MSG);
  assert.ok(store.has(RSVP_STORAGE_KEY));

  const restored = readRsvpConfirmation(mockStorage);
  assert.deepEqual(restored, saved);
});

test('non-numeric placeholder gracefully falls back to official wa.me/?text= link', () => {
  assert.equal(isWhatsAppNumberConfigured('PLACEHOLDER'), false);
  const url = buildWhatsAppRsvpUrl('attending', 'PLACEHOLDER');
  assert.ok(url.startsWith('https://wa.me/?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), EXPECTED_CONFIRMATION_MSG);
});
