import React from 'react';
import { INVITATION_COPY } from '../constants/invitation';

/**
 * Main Invitation Message placed directly below the Vertical Flower Line,
 * featuring one thin minimal champagne-gold horizontal line immediately above
 * the final celebratory sentence.
 */
export function MainMessage() {
  return (
    <section
      aria-label="Негізгі шақыру сөзі"
      className="relative z-20 w-full px-9 sm:px-10 pt-10 sm:pt-14 pb-14 sm:pb-20"
    >
      <div className="max-w-[460px] sm:max-w-[520px] mx-auto text-center">
        <p
          data-testid="main-message-reflection"
          className="font-serif text-[21px] sm:text-[26px] leading-[1.6] font-semibold italic tracking-[0.005em] text-[#6D4829]"
          style={{ textWrap: 'balance' }}
        >
          {INVITATION_COPY.mainMessageFirst}
        </p>

        {/* Minimal thin champagne-gold horizontal line directly above the final sentence */}
        <div
          aria-hidden="true"
          data-testid="main-message-gold-divider"
          className="mx-auto my-7 sm:my-8 h-px w-28 sm:w-36"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, #C9A46B 30%, #D9BC89 50%, #C9A46B 70%, transparent 100%)',
          }}
        />

        <p
          className="font-serif text-[22px] sm:text-[27px] leading-[1.58] font-semibold italic text-[#6D4829]"
          style={{ textWrap: 'balance' }}
        >
          {INVITATION_COPY.mainMessageFinal}
        </p>
      </div>
    </section>
  );
}
