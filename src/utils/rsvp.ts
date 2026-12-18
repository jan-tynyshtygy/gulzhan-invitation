import { INVITATION_COPY, WHATSAPP_NUMBER } from '../constants/invitation';

export { WHATSAPP_NUMBER };

export type AttendanceChoice = 'attending' | 'declining';

export const RSVP_STORAGE_KEY = 'gulzhan40_rsvp_confirmation_v1';

export interface RsvpConfirmationRecord {
  confirmed: true;
  choice: AttendanceChoice;
  confirmedAt: string;
  message: string;
}

interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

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
 * Returns the exact Kazakh pre-filled WhatsApp RSVP message for the chosen response.
 */
export function getWhatsAppRsvpMessage(choice: AttendanceChoice = 'attending'): string {
  return choice === 'declining'
    ? INVITATION_COPY.rsvpDeclineMessage
    : INVITATION_COPY.rsvpConfirmationText;
}

/**
 * Builds the official WhatsApp click-to-chat URL:
 *   https://wa.me/PHONE_NUMBER?text=ENCODED_MESSAGE
 */
export function buildWhatsAppRsvpUrl(
  choice: AttendanceChoice = 'attending',
  phoneNumber: string = WHATSAPP_NUMBER
): string {
  const digits = normalizeWhatsAppNumber(phoneNumber);
  const encodedMessage = encodeURIComponent(getWhatsAppRsvpMessage(choice));
  return digits.length >= 7
    ? `https://wa.me/${digits}?text=${encodedMessage}`
    : `https://wa.me/?text=${encodedMessage}`;
}

/**
 * Persists the guest's RSVP choice in localStorage (gracefully ignored if unavailable).
 */
export function saveRsvpConfirmation(
  choice: AttendanceChoice = 'attending',
  storage: StorageLike | null = typeof window !== 'undefined' ? window.localStorage : null,
  now: Date = new Date()
): RsvpConfirmationRecord {
  const record: RsvpConfirmationRecord = {
    confirmed: true,
    choice,
    confirmedAt: now.toISOString(),
    message: getWhatsAppRsvpMessage(choice),
  };
  try {
    storage?.setItem(RSVP_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota or private-browsing restrictions
  }
  return record;
}

/**
 * Reads any previously saved RSVP response from localStorage.
 */
export function readRsvpConfirmation(
  storage: StorageLike | null = typeof window !== 'undefined' ? window.localStorage : null
): RsvpConfirmationRecord | null {
  try {
    const raw = storage?.getItem(RSVP_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<RsvpConfirmationRecord>;
    if (parsed && parsed.confirmed === true && typeof parsed.confirmedAt === 'string') {
      const choice: AttendanceChoice =
        parsed.choice === 'declining' ? 'declining' : 'attending';
      return {
        confirmed: true,
        choice,
        confirmedAt: parsed.confirmedAt,
        message:
          typeof parsed.message === 'string'
            ? parsed.message
            : getWhatsAppRsvpMessage(choice),
      };
    }
    return null;
  } catch {
    return null;
  }
}
