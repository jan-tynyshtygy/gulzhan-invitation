import React, { useState } from 'react';
import { INVITATION_COPY } from '../constants/invitation';
import {
  buildWhatsAppRsvpUrl,
  readRsvpConfirmation,
  saveRsvpConfirmation,
  type AttendanceChoice,
} from '../utils/rsvp';
import { KazakhCrestDivider } from './KazakhOrnaments';

/**
 * Attendance Confirmation Section («Мерейтойға келесіз бе?»).
 * - Preserves the warm ivory, champagne-gold, and soft blush-pink invitation card
 *   and confirmation text.
 * - Restores the two attendance buttons («Келемін 💐» and «Келе алмаймын»)
 *   arranged side by side on desktop and neatly stacked on mobile.
 * - Keeps the existing WhatsApp RSVP submission and localStorage persistence.
 */
export function RsvpSection() {
  const [selectedChoice, setSelectedChoice] = useState<AttendanceChoice | null>(
    () => readRsvpConfirmation()?.choice ?? null
  );

  const attendingUrl = buildWhatsAppRsvpUrl('attending');
  const decliningUrl = buildWhatsAppRsvpUrl('declining');

  const handleChoiceClick = (choice: AttendanceChoice) => {
    saveRsvpConfirmation(choice);
    setSelectedChoice(choice);
  };

  return (
    <section
      aria-label="Мерейтойға келесіз бе?"
      data-testid="rsvp-section"
      className="relative z-20 w-full px-6 sm:px-10 py-12 sm:py-16"
    >
      <div className="max-w-[540px] mx-auto text-center">
        <KazakhCrestDivider className="mb-8" />

        <div
          className="relative overflow-hidden rounded-[26px] border border-[#C9A46B]/70 bg-[#FFFDF9]/94 px-6 py-8 sm:px-9 sm:py-10"
          style={{
            boxShadow:
              '0 20px 48px -22px rgba(98, 56, 46, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.92)',
          }}
        >
          {/* Soft blush-pink satin ambient glow inside ivory card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-0"
            style={{
              background:
                'radial-gradient(ellipse 80% 65% at 50% 0%, rgba(246, 222, 229, 0.42) 0%, rgba(255, 253, 249, 0) 72%)',
            }}
          />

          {/* Delicate champagne-gold inner corner hairlines */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 left-3.5 w-4 h-4 border-t border-l border-[#C9A46B]/65 rounded-tl-md"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 right-3.5 w-4 h-4 border-t border-r border-[#C9A46B]/65 rounded-tr-md"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3.5 left-3.5 w-4 h-4 border-b border-l border-[#C9A46B]/65 rounded-bl-md"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3.5 right-3.5 w-4 h-4 border-b border-r border-[#C9A46B]/65 rounded-br-md"
          />

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="font-serif text-[26px] sm:text-[32px] leading-[1.25] font-semibold tracking-[0.02em] text-[#6D4829] mb-4">
              {INVITATION_COPY.rsvpHeading}
            </h2>

            <p
              data-testid="rsvp-confirmation-text"
              className="font-serif text-[20px] sm:text-[24px] leading-[1.58] font-semibold italic tracking-[0.005em] text-[#6D4829] max-w-[440px] mx-auto"
              style={{ textWrap: 'balance' }}
            >
              {INVITATION_COPY.rsvpConfirmationText}
            </p>

            {/* Minimal champagne & blush-pink separator */}
            <div
              aria-hidden="true"
              className="my-6 sm:my-7 h-px w-24 sm:w-32"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, #DFB4BD 25%, #C9A46B 50%, #DFB4BD 75%, transparent 100%)',
              }}
            />

            {/* Two Attendance Buttons: side by side on desktop, neatly stacked on mobile */}
            <div
              data-testid="rsvp-buttons-group"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 w-full"
            >
              <a
                href={attendingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleChoiceClick('attending')}
                data-testid="rsvp-confirm-button"
                aria-pressed={selectedChoice === 'attending'}
                className={`inline-flex items-center justify-center w-full min-h-[54px] px-6 py-3.5 rounded-full font-serif text-[20px] sm:text-[21px] font-semibold tracking-[0.02em] text-[#5C2430] border transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C9A46B] ${
                  selectedChoice === 'attending'
                    ? 'border-[#B68D4A] ring-2 ring-[#C9A46B]/45'
                    : 'border-[#C9A46B]/85'
                }`}
                style={{
                  background:
                    'linear-gradient(135deg, #FBF2F4 0%, #F5DDE3 48%, #F8E7DF 100%)',
                  boxShadow:
                    '0 12px 28px -12px rgba(142, 74, 92, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
                }}
              >
                <span>{INVITATION_COPY.rsvpConfirmButton}</span>
              </a>

              <a
                href={decliningUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleChoiceClick('declining')}
                data-testid="rsvp-decline-button"
                aria-pressed={selectedChoice === 'declining'}
                className={`inline-flex items-center justify-center w-full min-h-[54px] px-6 py-3.5 rounded-full font-serif text-[20px] sm:text-[21px] font-semibold tracking-[0.02em] text-[#6D4829] bg-[#FFFDF9] hover:bg-[#FDF5F6] border transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C9A46B] ${
                  selectedChoice === 'declining'
                    ? 'border-[#B68D4A] ring-2 ring-[#C9A46B]/40'
                    : 'border-[#C9A46B]/70'
                }`}
                style={{
                  boxShadow:
                    '0 10px 24px -14px rgba(109, 72, 41, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.92)',
                }}
              >
                <span>{INVITATION_COPY.rsvpDeclineButton}</span>
              </a>
            </div>

            {selectedChoice !== null && (
              <div
                role="status"
                aria-live="polite"
                data-testid="rsvp-thank-you"
                className="mt-6 w-full rounded-2xl border border-[#DFB4BD]/75 bg-[#FDF5F7]/90 px-5 py-4"
              >
                <p
                  className="font-serif text-[19px] sm:text-[22px] leading-[1.52] font-semibold italic text-[#6D4829]"
                  style={{ textWrap: 'balance' }}
                >
                  {selectedChoice === 'declining'
                    ? INVITATION_COPY.rsvpDeclineThankYouMessage
                    : INVITATION_COPY.rsvpThankYouMessage}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
