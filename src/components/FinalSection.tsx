import React from 'react';
import { ASSETS, EVENT_INFO, IMAGE_DIMENSIONS, INVITATION_COPY } from '../constants/invitation';
import { KazakhCrestDivider, SilkPetal } from './KazakhOrnaments';

const GOLD_PARTICLES = [
  { id: 'g1', top: '14%', left: '16%', size: 5, delay: '0s' },
  { id: 'g2', top: '24%', right: '18%', size: 6, delay: '0.8s' },
  { id: 'g3', top: '38%', left: '10%', size: 4, delay: '1.6s' },
  { id: 'g4', top: '44%', right: '12%', size: 5, delay: '2.3s' },
  { id: 'g5', top: '62%', left: '22%', size: 4, delay: '0.5s' },
  { id: 'g6', top: '68%', right: '24%', size: 6, delay: '1.9s' },
  { id: 'g7', top: '80%', left: '14%', size: 5, delay: '2.8s' },
  { id: 'g8', top: '82%', right: '16%', size: 4, delay: '1.1s' },
];

/**
 * Emotional Final Composition closing the invitation with:
 * - Exact sign-off: "Құрметпен, Қуаныш иесі — Гүлжан бауырыңыз!"
 * - Complete uncropped white silk flowers, floating petals, champagne-gold particles,
 *   Kazakh ornament crest, and warm sunlit lighting echoing the reference artwork.
 */
export function FinalSection() {
  return (
    <footer
      aria-label="Қорытынды бөлім"
      className="relative z-20 w-full overflow-x-clip px-6 sm:px-10 pt-14 pb-24 sm:pt-20 sm:pb-28"
    >
      {/* Warm cinematic golden lighting echoing IMG_4190_fc2b5bdf.jpeg */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 85% 75% at 50% 62%, rgba(255, 250, 240, 0.96) 0%, rgba(238, 222, 198, 0.55) 58%, rgba(226, 206, 178, 0.28) 100%)',
        }}
      />

      {/* Subtle artistic Kazakh horizon tint from approved reference image at bottom (lazy-loaded WebP) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 -z-10 opacity-[0.18] overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
        }}
      >
        <img
          src={ASSETS.curtainReference}
          alt=""
          width={IMAGE_DIMENSIONS.curtainReference.width}
          height={IMAGE_DIMENSIONS.curtainReference.height}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-bottom select-none"
        />
      </div>

      {/* Shimmering champagne-gold micro-particles */}
      {GOLD_PARTICLES.map((p) => (
        <span
          key={p.id}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full animate-sparkle"
          style={{
            top: p.top,
            left: p.left,
            right: p.right,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            background:
              'radial-gradient(circle, #FFF8E6 0%, #D9B77B 55%, rgba(201,164,107,0) 100%)',
            boxShadow: '0 0 10px rgba(201, 164, 107, 0.65)',
          }}
        />
      ))}

      {/* Floating petals in finale */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-[14%] w-6 opacity-75 animate-petal-gentle"
      >
        <SilkPetal className="w-full h-auto" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[15%] w-5 opacity-75 animate-petal-gentle"
        style={{ animationDelay: '1.4s' }}
      >
        <SilkPetal className="w-full h-auto -scale-x-100" />
      </div>

      <div className="relative max-w-[520px] mx-auto text-center">
        <KazakhCrestDivider className="mb-9" />

        <p className="font-serif text-[23px] sm:text-[27px] italic text-[#7A5634]">
          {INVITATION_COPY.finaleLine1}
        </p>
        <p
          className="mt-3 font-serif text-[30px] sm:text-[40px] leading-[1.24] font-semibold text-champagne-dark max-w-[460px] mx-auto"
          style={{ textWrap: 'balance' }}
        >
          {INVITATION_COPY.finaleSignature}
        </p>

        {/* Complete, uncropped floral bouquet accent crowning the bottom */}
        <div
          aria-hidden="true"
          className="mt-9 flex items-center justify-center gap-3 sm:gap-5"
        >
          <img
            src={ASSETS.silkFlower}
            alt=""
            width={IMAGE_DIMENSIONS.silkFlower.width}
            height={IMAGE_DIMENSIONS.silkFlower.height}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain object-center -rotate-18 drop-shadow-[0_6px_12px_rgba(92,58,34,0.14)]"
          />
          <img
            src={ASSETS.silkFlower}
            alt=""
            width={IMAGE_DIMENSIONS.silkFlower.width}
            height={IMAGE_DIMENSIONS.silkFlower.height}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-16 h-16 sm:w-20 sm:h-20 object-contain object-center drop-shadow-[0_8px_16px_rgba(92,58,34,0.16)]"
          />
          <img
            src={ASSETS.silkFlower}
            alt=""
            width={IMAGE_DIMENSIONS.silkFlower.width}
            height={IMAGE_DIMENSIONS.silkFlower.height}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain object-center rotate-18 drop-shadow-[0_6px_12px_rgba(92,58,34,0.14)]"
          />
        </div>

        <p className="mt-7 font-sans text-[12px] tracking-[0.18em] text-[#8B6A45]">
          {EVENT_INFO.dateNumeric} · Шымкент
        </p>
      </div>
    </footer>
  );
}
