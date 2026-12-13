import React from 'react';
import { MessageCircle } from 'lucide-react';
import { INVITATION_COPY } from '../constants/invitation';
import { buildWhatsAppRsvpUrl } from '../utils/rsvp';
import { KazakhCrestDivider } from './KazakhOrnaments';

/**
 * Direct WhatsApp RSVP Confirmation Section.
 * - Zero Firebase, zero Firestore, zero local database or simulated submissions.
 * - Two luxury interactive links open official WhatsApp click-to-chat directly
 *   with pre-filled Kazakh confirmation messages using the single editable WHATSAPP_NUMBER.
 */
export function RsvpSection() {
  const attendingUrl = buildWhatsAppRsvpUrl('attending');
  const decliningUrl = buildWhatsAppRsvpUrl('declining');

  return (
    <section
      aria-labelledby="rsvp-heading"
      data-testid="rsvp-section"
      className="relative z-20 w-full px-6 sm:px-10 py-12 sm:py-16"
    >
      <div className="max-w-[520px] mx-auto text-center">
        <KazakhCrestDivider className="mb-8" />

        <h2
          id="rsvp-heading"
          className="font-serif text-[32px] sm:text-[42px] leading-[1.18] font-semibold text-[#3B2A22]"
          style={{ textWrap: 'balance' }}
        >
          {INVITATION_COPY.rsvpHeading}
        </h2>

        <p className="mt-3 font-serif text-[19px] sm:text-[22px] text-[#6E5646]">
          {INVITATION_COPY.rsvpSubtitle}
        </p>

        <div
          className="mt-8 rounded-[24px] border border-[#C9A46B]/65 bg-[#FFFDF9]/92 p-6 sm:p-8"
          style={{
            boxShadow: '0 18px 44px -20px rgba(84, 52, 32, 0.18)',
          }}
        >
          <div className="flex flex-col gap-3.5">
            <a
              href={attendingUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="rsvp-whatsapp-yes"
              className="w-full min-h-[54px] px-5 py-3.5 rounded-xl font-sans text-[15px] font-medium transition-all duration-200 flex items-center justify-center gap-2.5 bg-[#5C1826] text-[#FFFDF9] border border-[#C9A46B]/65 hover:bg-[#742031] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C9A46B] shadow-[0_10px_24px_-10px_rgba(92,24,38,0.48)]"
            >
              <MessageCircle className="w-4 h-4 text-[#E7CFA3] shrink-0" aria-hidden="true" />
              <span>{INVITATION_COPY.rsvpYes}</span>
            </a>

            <a
              href={decliningUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="rsvp-whatsapp-no"
              className="w-full min-h-[54px] px-5 py-3.5 rounded-xl font-sans text-[15px] font-medium transition-all duration-200 flex items-center justify-center gap-2.5 bg-[#FBF7F0] text-[#4A3327] border border-[#C9A46B]/75 hover:bg-[#F4EAD9] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C9A46B]"
            >
              <MessageCircle className="w-4 h-4 text-[#8C6430] shrink-0" aria-hidden="true" />
              <span>{INVITATION_COPY.rsvpNo}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
