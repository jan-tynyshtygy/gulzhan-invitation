import React from 'react';
import { ASSETS, IMAGE_DIMENSIONS, INVITATION_COPY } from '../constants/invitation';
import { KazakhCrestDivider } from './KazakhOrnaments';

/**
 * Personal Invitation Section immediately following the Main Hero,
 * welcoming guests warmly to Gulzhan's 40th Birthday celebration.
 */
export function PersonalInvitation() {
  return (
    <section
      aria-labelledby="personal-invitation-heading"
      className="relative z-20 w-full px-10 sm:px-10 pt-10 sm:pt-14 pb-8 sm:pb-12"
    >
      <div className="max-w-[540px] mx-auto text-center">
        <KazakhCrestDivider className="mb-8 sm:mb-10" />

        <h2
          id="personal-invitation-heading"
          className="font-serif text-[34px] sm:text-[44px] leading-[1.15] font-semibold italic tracking-[0.005em] text-[#6D4829] mb-5 sm:mb-6"
        >
          {INVITATION_COPY.personalGreeting}
        </h2>

        <p
          data-testid="personal-invitation-body"
          className="font-serif text-[21px] sm:text-[26px] leading-[1.6] font-semibold italic tracking-[0.005em] text-[#6D4829] max-w-[300px] sm:max-w-[480px] mx-auto"
          style={{ textWrap: 'balance' }}
        >
          {INVITATION_COPY.personalBody}
        </p>

        {/* Delicate blush-pink floral medallion accent connecting PersonalInvitation to MainMessage */}
        <div
          aria-hidden="true"
          className="mt-10 sm:mt-12 flex items-center justify-center gap-4"
        >
          <span className="h-px w-14 sm:w-20 bg-gradient-to-r from-transparent via-[#DFB4BD]/80 to-[#C9A46B]/75" />
          <img
            src={ASSETS.silkFlower}
            alt=""
            width={IMAGE_DIMENSIONS.silkFlower.width}
            height={IMAGE_DIMENSIONS.silkFlower.height}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-16 h-16 sm:w-20 sm:h-20 object-contain object-center drop-shadow-[0_10px_20px_rgba(148,72,92,0.18)]"
          />
          <span className="h-px w-14 sm:w-20 bg-gradient-to-l from-transparent via-[#DFB4BD]/80 to-[#C9A46B]/75" />
        </div>
      </div>
    </section>
  );
}
