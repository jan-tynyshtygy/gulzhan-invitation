import React, { useState } from 'react';
import { INVITATION_COPY } from '../constants/invitation';
import {
  buildWhatsAppRsvpUrl,
  readRsvpConfirmation,
  saveRsvpConfirmation,
} from '../utils/rsvp';
import { KazakhCrestDivider } from './KazakhOrnaments';

/**
 * Refined Attendance Confirmation Section.
 * - Displays the exact celebratory attendance message in warm ivory, champagne-gold,
 *   and soft blush-pink styling.
 * - Single confirmation button triggers the existing WhatsApp RSVP submission mechanism,
 *   persists confirmation in localStorage, and reveals the warm thank-you message.
 */
export function RsvpSection() {
  const [isConfirmed, setIsConfirmed] = useState<boolean>(
    () => readRsvpConfirmation() !== null
  );
  const attendingUrl = buildWhatsAppRsvpUrl('attending');

  const handleConfirmClick = () => {
    saveRsvpConfirmation();
    setIsConfirmed(true);
  };

  return (
    <section
      aria-label="Қатысуды растау"
      data-testid="rsvp-section"
      className="relative z-20 w-full px-6 sm:px-10 py-12 sm:py-16"
    >
      <div className="max-w-[520px] mx-auto text-center">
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
            <p
              data-testid="rsvp-confirmation-text"
              className="font-serif text-[21px] sm:text-[26px] leading-[1.6] font-semibold italic tracking-[0.005em] text-[#6D4829] max-w-[440px] mx-auto"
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

            <a
              href={attendingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleConfirmClick}
              data-testid="rsvp-confirm-button"
              className="inline-flex items-center justify-center w-full sm:w-auto min-w-[240px] min-h-[54px] px-8 py-3.5 rounded-full font-serif text-[20px] sm:text-[22px] font-semibold tracking-[0.02em] text-[#5C2430] border border-[#C9A46B]/85 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C9A46B]"
              style={{
                background:
                  'linear-gradient(135deg, #FBF2F4 0%, #F5DDE3 48%, #F8E7DF 100%)',
                boxShadow:
                  '0 12px 28px -12px rgba(142, 74, 92, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
              }}
            >
              <span>{INVITATION_COPY.rsvpConfirmButton}</span>
            </a>

            {isConfirmed && (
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
                  {INVITATION_COPY.rsvpThankYouMessage}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
