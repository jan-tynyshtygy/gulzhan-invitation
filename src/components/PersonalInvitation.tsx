import React from 'react';
import { ASSETS, INVITATION_COPY } from '../constants/invitation';
import { KazakhCrestDivider } from './KazakhOrnaments';

/**
 * Personal Invitation Section immediately following the Main Hero,
 * paired directly with the untouched full-body portrait of the little girl
 * walking toward the viewer with her traditional black-and-white ala zhip.
 */
export function PersonalInvitation() {
  return (
    <section
      aria-labelledby="personal-invitation-heading"
      className="relative z-20 w-full px-6 sm:px-10 pt-10 sm:pt-14 pb-8 sm:pb-12"
    >
      <div className="max-w-[540px] mx-auto text-center">
        <KazakhCrestDivider className="mb-8 sm:mb-10" />

        <h2
          id="personal-invitation-heading"
          className="font-serif text-[34px] sm:text-[44px] leading-[1.15] font-semibold italic text-[#7A5634] mb-5 sm:mb-6"
        >
          {INVITATION_COPY.personalGreeting}
        </h2>

        <p
          className="font-serif text-[21px] sm:text-[25px] leading-[1.68] font-medium text-[#463126] max-w-[480px] mx-auto"
          style={{ textWrap: 'balance' }}
        >
          {INVITATION_COPY.personalBody}
        </p>
      </div>

      {/* Full-body portrait of the little girl walking toward the viewer — 100% uncropped (object-contain),
          filling the mobile screen generously and seamlessly feathered into the warm ivory-champagne background */}
      <figure
        data-testid="little-girl-portrait-figure"
        className="relative mt-8 sm:mt-12 -mx-6 sm:mx-auto sm:max-w-[520px] overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 82% 76% at 50% 48%, #FFFDF8 0%, #FAF1E3 48%, #FBF7F0 86%, rgba(251, 247, 240, 0) 100%)',
        }}
      >
        <div className="relative w-full flex items-center justify-center py-3 sm:py-4 px-2 sm:px-4">
          <img
            src={ASSETS.littleGirlFullBody}
            alt="Ақ кестелі көйлек пен ала жіп таққан кішкентай қыздың қадам басқан сәті"
            data-testid="little-girl-portrait-img"
            referrerPolicy="no-referrer"
            className="w-full h-auto max-h-[80svh] sm:max-h-[720px] object-contain object-center mx-auto block select-none"
            loading="eager"
            decoding="async"
          />

          {/* Subtle feathered top, bottom, left, and right champagne-ivory edge fades — never crops the girl */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-10 sm:h-12"
            style={{
              background:
                'linear-gradient(180deg, #FBF7F0 0%, rgba(251, 247, 240, 0.55) 45%, rgba(251, 247, 240, 0) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-16"
            style={{
              background:
                'linear-gradient(0deg, #FBF7F0 0%, rgba(251, 247, 240, 0.72) 42%, rgba(251, 247, 240, 0) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-12"
            style={{
              background:
                'linear-gradient(90deg, #FBF7F0 0%, rgba(251, 247, 240, 0.55) 45%, rgba(251, 247, 240, 0) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-12"
            style={{
              background:
                'linear-gradient(270deg, #FBF7F0 0%, rgba(251, 247, 240, 0.55) 45%, rgba(251, 247, 240, 0) 100%)',
            }}
          />
        </div>
      </figure>
    </section>
  );
}
