import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WHATSAPP_NUMBER,
  buildWhatsAppRsvpUrl,
  getWhatsAppRsvpMessage,
  isWhatsAppNumberConfigured,
  normalizeWhatsAppNumber,
} from './rsvp';

test('buildWhatsAppRsvpUrl formats official wa.me URL with phone number and exact Kazakh attending message', () => {
  const url = buildWhatsAppRsvpUrl('attending', '+7 (701) 555-12-34');
  const expectedMsg =
    'Сәлеметсіздер ме! Талғат пен Гүлжанның қос қуанышына қуана қатысатынымды растаймын. Шақырғандарыңызға рақмет!';

  assert.equal(getWhatsAppRsvpMessage('attending'), expectedMsg);
  assert.equal(url, `https://wa.me/77015551234?text=${encodeURIComponent(expectedMsg)}`);
});

test('buildWhatsAppRsvpUrl formats official wa.me URL with phone number and exact Kazakh declining message', () => {
  const url = buildWhatsAppRsvpUrl('declining', '77071234567');
  const expectedMsg =
    'Сәлеметсіздер ме! Өкінішке қарай, Талғат пен Гүлжанның қуанышына қатыса алмаймын. Қуаныштарыңыз құтты болсын!';

  assert.equal(getWhatsAppRsvpMessage('declining'), expectedMsg);
  assert.equal(url, `https://wa.me/77071234567?text=${encodeURIComponent(expectedMsg)}`);
});

test('configured host WHATSAPP_NUMBER (77021552222) builds official wa.me links for both buttons with exact prefilled messages', () => {
  assert.equal(WHATSAPP_NUMBER, '77021552222');
  assert.equal(isWhatsAppNumberConfigured(WHATSAPP_NUMBER), true);
  assert.equal(normalizeWhatsAppNumber(WHATSAPP_NUMBER), '77021552222');

  const yesUrl = buildWhatsAppRsvpUrl('attending');
  const noUrl = buildWhatsAppRsvpUrl('declining');

  assert.equal(
    yesUrl,
    `https://wa.me/77021552222?text=${encodeURIComponent(getWhatsAppRsvpMessage('attending'))}`
  );
  assert.equal(
    noUrl,
    `https://wa.me/77021552222?text=${encodeURIComponent(getWhatsAppRsvpMessage('declining'))}`
  );
});

test('non-numeric placeholder gracefully falls back to official wa.me/?text= link', () => {
  assert.equal(isWhatsAppNumberConfigured('PLACEHOLDER'), false);
  const url = buildWhatsAppRsvpUrl('attending', 'PLACEHOLDER');
  assert.ok(url.startsWith('https://wa.me/?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), getWhatsAppRsvpMessage('attending'));
});
