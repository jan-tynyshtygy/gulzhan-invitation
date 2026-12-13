import { INVITATION_COPY, WHATSAPP_NUMBER } from '../constants/invitation';

export { WHATSAPP_NUMBER };

export type AttendanceChoice = 'attending' | 'declining';

/**
 * Strips any formatting characters (spaces, +, -, parentheses) from a phone number string.
 * Returns only numeric digits for WhatsApp click-to-chat URLs.
 */
export function normalizeWhatsAppNumber(rawNumber: string): string {
  return rawNumber.replace(/\D/g, '');
}

/**
 * Returns true when WHATSAPP_NUMBER has been replaced with a real international phone number
 * (at least 7 digits).
 */
export function isWhatsAppNumberConfigured(rawNumber: string = WHATSAPP_NUMBER): boolean {
  return normalizeWhatsAppNumber(rawNumber).length >= 7;
}

/**
 * Returns the exact Kazakh pre-filled WhatsApp confirmation message for the guest's choice.
 */
export function getWhatsAppRsvpMessage(choice: AttendanceChoice): string {
  return choice === 'attending'
    ? INVITATION_COPY.rsvpWhatsappYesMessage
    : INVITATION_COPY.rsvpWhatsappNoMessage;
}

/**
 * Builds the official WhatsApp click-to-chat URL:
 *   https://wa.me/PHONE_NUMBER?text=ENCODED_MESSAGE
 * When WHATSAPP_NUMBER still holds its placeholder, falls back to the valid official
 * `https://wa.me/?text=ENCODED_MESSAGE` URL so tapping still launches WhatsApp cleanly
 * with the exact pre-filled message until the hosts insert their phone number.
 */
export function buildWhatsAppRsvpUrl(
  choice: AttendanceChoice,
  phoneNumber: string = WHATSAPP_NUMBER
): string {
  const digits = normalizeWhatsAppNumber(phoneNumber);
  const encodedMessage = encodeURIComponent(getWhatsAppRsvpMessage(choice));
  return digits.length >= 7
    ? `https://wa.me/${digits}?text=${encodedMessage}`
    : `https://wa.me/?text=${encodedMessage}`;
}
