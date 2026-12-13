import React, { useEffect, useRef, useState } from 'react';
import { ASSETS, IMAGE_DIMENSIONS, INVITATION_COPY } from '../constants/invitation';
import { KazakhCrestDivider } from './KazakhOrnaments';

/**
 * Personal Invitation Section immediately following the Main Hero,
 * paired directly with the untouched full-body portrait of the little girl
 * walking toward the viewer with her traditional black-and-white ala zhip.
 */
export function PersonalInvitation() {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, []);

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

      {/* Full-body portrait of the little girl walking toward the viewer:
          - Exact 3:4 aspect-ratio container matching 1086x1448 natural dimensions (0 layout shift)
          - object-contain object-center guarantees 100% uncropped head-to-toe visibility
            (headband, embroidered dress hem, ala zhip ribbons, and both shoes completely intact)
          - Lazy-loaded WebP with warm champagne backdrop so there is never a white flash */}
      <figure
        data-testid="little-girl-portrait-figure"
        className="relative mt-8 sm:mt-12 -mx-4 sm:mx-auto sm:max-w-[500px] overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 84% 78% at 50% 48%, #FFFDF8 0%, #FAF1E3 50%, #FBF7F0 88%, rgba(251, 247, 240, 0) 100%)',
        }}
      >
        <div className="relative w-full aspect-[3/4] flex items-center justify-center bg-[#FBF7F0]">
          <img
            ref={imgRef}
            src={ASSETS.littleGirlFullBody}
            alt="Ақ кестелі көйлек пен ала жіп таққан кішкентай қыздың қадам басқан сәті"
            width={IMAGE_DIMENSIONS.littleGirlFullBody.width}
            height={IMAGE_DIMENSIONS.littleGirlFullBody.height}
            data-testid="little-girl-portrait-img"
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full object-contain object-center block select-none transition-opacity duration-500 ease-out ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />

          {/* Ultra-delicate edge feathering strictly along the outermost perimeter — never touches or veils her shoes or dress */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-5"
            style={{
              background:
                'linear-gradient(180deg, #FBF7F0 0%, rgba(251, 247, 240, 0) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-4"
            style={{
              background:
                'linear-gradient(0deg, #FBF7F0 0%, rgba(251, 247, 240, 0) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-4 sm:w-6"
            style={{
              background:
                'linear-gradient(90deg, #FBF7F0 0%, rgba(251, 247, 240, 0) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-4 sm:w-6"
            style={{
              background:
                'linear-gradient(270deg, #FBF7F0 0%, rgba(251, 247, 240, 0) 100%)',
            }}
          />
        </div>
      </figure>
    </section>
  );
}
