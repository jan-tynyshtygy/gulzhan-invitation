import React from 'react';

/**
 * Traditional Kazakh Koshkar-Muyiz (ram's horn) horizontal ornamental crest
 * rendered in refined champagne gold.
 */
export function KazakhCrestDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 select-none ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C9A46B]/80" />
      <svg
        width="64"
        height="22"
        viewBox="0 0 64 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M32 3L36.5 11L32 19L27.5 11L32 3Z"
          stroke="#C9A46B"
          strokeWidth="1.2"
          fill="#F5E6CB"
          fillOpacity="0.45"
        />
        <path
          d="M27.5 11C23 11 21 5 15.5 5C11.5 5 10 8 12.5 9.8C14.5 11.2 16.8 9.2 15.5 7.5"
          stroke="#C9A46B"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M27.5 11C23 11 21 17 15.5 17C11.5 17 10 14 12.5 12.2C14.5 10.8 16.8 12.8 15.5 14.5"
          stroke="#C9A46B"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M36.5 11C41 11 43 5 48.5 5C52.5 5 54 8 51.5 9.8C49.5 11.2 47.2 9.2 48.5 7.5"
          stroke="#C9A46B"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M36.5 11C41 11 43 17 48.5 17C52.5 17 54 14 51.5 12.2C49.5 10.8 47.2 12.8 48.5 14.5"
          stroke="#C9A46B"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="11" r="2" fill="#B1884C" />
        <circle cx="5" cy="11" r="1.4" fill="#C9A46B" />
        <circle cx="59" cy="11" r="1.4" fill="#C9A46B" />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C9A46B]/80" />
    </div>
  );
}

/**
 * Curved organic draped burgundy & champagne-gold Kazakh embroidered border
 * following the natural hanging contour of real satin curtains (no sharp corners).
 */
export function CurvedKazakhCurtainBorder({
  side,
  className = '',
}: {
  side: 'left' | 'right';
  className?: string;
}) {
  const isLeft = side === 'left';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 900"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none absolute top-0 bottom-0 h-full w-[58px] sm:w-[76px] z-10 ${
        isLeft ? 'right-0' : 'left-0 -scale-x-100'
      } ${className}`}
    >
      <defs>
        <linearGradient id={`burgundyEdge-${side}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4B121E" />
          <stop offset="32%" stopColor="#6E1C2D" />
          <stop offset="68%" stopColor="#521422" />
          <stop offset="100%" stopColor="#651929" />
        </linearGradient>
        <linearGradient id={`satinFoldGlow-${side}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FBF6EE" stopOpacity="0" />
          <stop offset="62%" stopColor="#E6D2B7" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#D1B796" stopOpacity="0.72" />
        </linearGradient>
      </defs>

      {/* Soft curved shadow fold behind the embroidered edge */}
      <path
        d="M52 0 C74 150, 96 290, 92 470 C88 650, 74 790, 56 900 L110 900 L110 0 Z"
        fill={`url(#satinFoldGlow-${side})`}
      />

      {/* Organic curved burgundy embroidered velvet border */}
      <path
        d="M84 0 C102 155, 108 300, 102 475 C97 645, 86 792, 68 900 L86 900 C104 792, 110 645, 110 475 C110 300, 110 155, 104 0 Z"
        fill={`url(#burgundyEdge-${side})`}
      />

      {/* Delicate woven champagne-gold Kazakh stitch lines following the organic curve */}
      <path
        d="M91 0 C107 155, 109 300, 105 475 C101 645, 92 792, 74 900"
        stroke="#E9D2A6"
        strokeWidth="1.5"
        strokeDasharray="7 5"
        strokeLinecap="round"
        opacity="0.92"
      />
      <path
        d="M84 0 C102 155, 108 300, 102 475 C97 645, 86 792, 68 900"
        stroke="#DFC18D"
        strokeWidth="1.1"
        opacity="0.82"
      />

      {/* Subtle embossed tonal Kazakh Koshkar-Muyiz embroidery on the ivory satin beside the border */}
      <g opacity="0.28" stroke="#A6875D" strokeWidth="1.2" fill="none">
        {[140, 290, 440, 590, 740].map((cy) => (
          <g key={cy} transform={`translate(56, ${cy})`}>
            <path d="M12 -24 C2 -24, 0 -12, 8 -6 C16 0, 16 12, 8 18 C0 24, 2 34, 12 34" />
            <circle cx="10" cy="5" r="2.2" fill="#B9996C" stroke="none" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/**
 * Golden Kazakh Shanyrak arch & layered curved satin valance canopy inspired directly
 * by IMG_4190. Every hanging tassel is visibly attached to the exact Shanyrak rim point
 * with a metallic mounting ring — zero floating or detached pieces.
 */
export function ShanyrakCanopy({
  className = '',
  centerTasselRef,
  leftRimTasselRef,
  rightRimTasselRef,
}: {
  className?: string;
  centerTasselRef?: React.RefObject<SVGGElement | null>;
  leftRimTasselRef?: React.RefObject<SVGGElement | null>;
  rightRimTasselRef?: React.RefObject<SVGGElement | null>;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative w-full overflow-visible ${className}`}
    >
      {/* Seamless warm satin top bar across ultra-wide desktop screens */}
      <div
        className="absolute inset-x-0 top-0 h-8 sm:h-12"
        style={{
          background:
            'linear-gradient(180deg, #DFCBB0 0%, #F9F2E6 56%, rgba(251, 247, 240, 0) 100%)',
        }}
      />
      <svg
        viewBox="0 0 1200 156"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-[108px] sm:h-[144px] drop-shadow-[0_8px_18px_rgba(88,26,38,0.16)]"
      >
        <defs>
          <linearGradient id="shanyrakGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F8E7C7" />
            <stop offset="50%" stopColor="#C9A46B" />
            <stop offset="100%" stopColor="#8E6835" />
          </linearGradient>
          <linearGradient id="swagIvory" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E4D0B5" />
            <stop offset="46%" stopColor="#FFFDF9" />
            <stop offset="100%" stopColor="#DAC3A5" />
          </linearGradient>
          <linearGradient id="swagSecondary" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D6BEA0" />
            <stop offset="55%" stopColor="#F4EBE0" />
            <stop offset="100%" stopColor="#CAB08E" />
          </linearGradient>
          <linearGradient id="burgundyBand" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4A121E" />
            <stop offset="50%" stopColor="#752032" />
            <stop offset="100%" stopColor="#4A121E" />
          </linearGradient>
          <linearGradient id="tasselSilk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#DFD2C0" />
            <stop offset="45%" stopColor="#FFFDF9" />
            <stop offset="100%" stopColor="#D5C4AD" />
          </linearGradient>
        </defs>

        {/* Secondary soft scalloped satin drapes */}
        <path
          d="M0 0 H522 C416 62 214 90 0 82 Z"
          fill="url(#swagSecondary)"
          opacity="0.92"
        />
        <path
          d="M1200 0 H678 C784 62 986 90 1200 82 Z"
          fill="url(#swagSecondary)"
          opacity="0.92"
        />

        {/* Primary left & right curved ivory satin valances */}
        <path
          d="M0 0 H508 C422 50 248 76 0 68 Z"
          fill="url(#swagIvory)"
          stroke="#D7BF9D"
          strokeWidth="1"
        />
        <path
          d="M1200 0 H692 C778 50 952 76 1200 68 Z"
          fill="url(#swagIvory)"
          stroke="#D7BF9D"
          strokeWidth="1"
        />

        {/* Deep burgundy Kazakh embroidered valance trim */}
        <path
          d="M0 59 C244 69 418 44 497 0 H516 C434 51 254 78 0 70 Z"
          fill="url(#burgundyBand)"
        />
        <path
          d="M1200 59 C956 69 782 44 703 0 H684 C766 51 946 78 1200 70 Z"
          fill="url(#burgundyBand)"
        />
        {/* Embroidered gold diamond stitch on burgundy valance */}
        <path
          d="M0 64 C246 73 422 47 506 0"
          stroke="#EBD4A8"
          strokeWidth="1.2"
          strokeDasharray="6 4"
          fill="none"
          opacity="0.9"
        />
        <path
          d="M1200 64 C954 73 778 47 694 0"
          stroke="#EBD4A8"
          strokeWidth="1.2"
          strokeDasharray="6 4"
          fill="none"
          opacity="0.9"
        />

        {/* Central golden Shanyrak dome arch */}
        <path
          d="M504 0 C522 40 558 58 600 58 C642 58 678 40 696 0"
          stroke="url(#shanyrakGold)"
          strokeWidth="6"
          fill="rgba(255,253,249,0.58)"
        />
        <path
          d="M518 0 C535 29 564 43 600 43 C636 43 665 29 682 0"
          stroke="#C9A46B"
          strokeWidth="1.4"
          fill="none"
        />
        {/* Shanyrak radial uyk wooden struts */}
        <line x1="546" y1="0" x2="572" y2="52" stroke="url(#shanyrakGold)" strokeWidth="2.3" />
        <line x1="575" y1="0" x2="588" y2="57" stroke="url(#shanyrakGold)" strokeWidth="2.3" />
        <line x1="600" y1="0" x2="600" y2="58" stroke="url(#shanyrakGold)" strokeWidth="2.8" />
        <line x1="625" y1="0" x2="612" y2="57" stroke="url(#shanyrakGold)" strokeWidth="2.3" />
        <line x1="654" y1="0" x2="628" y2="52" stroke="url(#shanyrakGold)" strokeWidth="2.3" />

        {/* Center hanging Kazakh medallion & ivory tassel — visibly mounted on rim (600, 58) */}
        <g ref={centerTasselRef} style={{ transformOrigin: '600px 58px' }}>
          <circle cx="600" cy="58" r="3" fill="#B58E52" stroke="#FFFDF9" strokeWidth="0.9" />
          <line x1="600" y1="60" x2="600" y2="76" stroke="#9E8A74" strokeWidth="1.2" />
          <path
            d="M600 75 L611 88 L600 101 L589 88 Z"
            fill="#F9F5EE"
            stroke="#8F8275"
            strokeWidth="1.4"
          />
          <path
            d="M600 81 L605 88 L600 95 L595 88 Z"
            fill="none"
            stroke="#5C1826"
            strokeWidth="1"
          />
          <circle cx="600" cy="88" r="2.2" fill="#C9A46B" />
          <line x1="600" y1="101" x2="600" y2="108" stroke="#9E8A74" strokeWidth="1.1" />
          <circle cx="600" cy="111" r="3.4" fill="#5C1826" />
          <path
            d="M595.5 114 L604.5 114 L608 144 C604 146 596 146 592 144 Z"
            fill="url(#tasselSilk)"
            stroke="#CBB494"
            strokeWidth="0.7"
          />
        </g>

        {/* Left Shanyrak rim tassel — visibly anchored at rim (528, 32) */}
        <g ref={leftRimTasselRef} style={{ transformOrigin: '528px 32px' }}>
          <circle cx="528" cy="32" r="2.6" fill="#B58E52" stroke="#FFFDF9" strokeWidth="0.8" />
          <line x1="528" y1="34" x2="528" y2="74" stroke="#9E8A74" strokeWidth="1.1" />
          <circle cx="528" cy="78" r="3.4" fill="#5C1826" />
          <path
            d="M524 81 L532 81 L535 110 C531 112 525 112 521 110 Z"
            fill="url(#tasselSilk)"
            stroke="#CBB494"
            strokeWidth="0.7"
          />
        </g>

        {/* Right Shanyrak rim tassel — visibly anchored at rim (672, 32) */}
        <g ref={rightRimTasselRef} style={{ transformOrigin: '672px 32px' }}>
          <circle cx="672" cy="32" r="2.6" fill="#B58E52" stroke="#FFFDF9" strokeWidth="0.8" />
          <line x1="672" y1="34" x2="672" y2="74" stroke="#9E8A74" strokeWidth="1.1" />
          <circle cx="672" cy="78" r="3.4" fill="#5C1826" />
          <path
            d="M668 81 L676 81 L679 110 C675 112 669 112 665 110 Z"
            fill="url(#tasselSilk)"
            stroke="#CBB494"
            strokeWidth="0.7"
          />
        </g>

        {/* Delicate inner metallic Kazakh pendant drops attached to Shanyrak rim */}
        <g opacity="0.85">
          <circle cx="564" cy="50" r="2" fill="#B58E52" />
          <line x1="564" y1="52" x2="564" y2="82" stroke="#A18F7A" strokeWidth="0.9" />
          <path d="M564 81 L568 87 L564 93 L560 87 Z" fill="#FBF7F0" stroke="#8F7E6A" strokeWidth="1" />
          <circle cx="636" cy="50" r="2" fill="#B58E52" />
          <line x1="636" y1="52" x2="636" y2="82" stroke="#A18F7A" strokeWidth="0.9" />
          <path d="M636 81 L640 87 L636 93 L632 87 Z" fill="#FBF7F0" stroke="#8F7E6A" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Attached Kazakh silver-and-burgundy paired tassel suspended directly from the upper
 * curved curtain border. Mounts inside each moving curtain panel so it travels and
 * swings naturally with the satin fabric — never floating disconnected.
 */
export function CurtainTassel({
  side,
  tasselRef,
}: {
  side: 'left' | 'right';
  tasselRef?: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={tasselRef}
      aria-hidden="true"
      data-testid={`curtain-tassel-${side}`}
      style={{ transformOrigin: '50% 0%' }}
      className={`pointer-events-none absolute top-[54px] sm:top-[72px] z-20 will-change-transform ${
        side === 'left' ? 'right-[44px] sm:right-[74px]' : 'left-[44px] sm:left-[74px]'
      }`}
    >
      <svg
        width="38"
        height="168"
        viewBox="0 0 38 168"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_4px_10px_rgba(74,28,36,0.2)]"
      >
        <defs>
          <linearGradient id={`ivoryDrop-${side}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#DDD0BE" />
            <stop offset="45%" stopColor="#FFFDF9" />
            <stop offset="100%" stopColor="#D4C2AB" />
          </linearGradient>
          <linearGradient id={`burgundyDrop-${side}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4A111D" />
            <stop offset="45%" stopColor="#7E2336" />
            <stop offset="100%" stopColor="#4D1320" />
          </linearGradient>
        </defs>

        {/* Visible metallic attachment clasp pinned directly to the upper curtain fold */}
        <circle cx="19" cy="4" r="3.6" fill="#C9A46B" stroke="#5C1826" strokeWidth="1.1" />
        <line x1="19" y1="7" x2="19" y2="28" stroke="#9B8974" strokeWidth="1.2" />

        {/* Silver-and-champagne circular Kazakh rosette medallion */}
        <circle cx="19" cy="40" r="12" fill="#F8F4EC" stroke="#8C7B68" strokeWidth="1.6" />
        <circle cx="19" cy="40" r="8.2" fill="none" stroke="#5C1826" strokeWidth="1" />
        <path
          d="M19 33 L21.5 37.5 L26 40 L21.5 42.5 L19 47 L16.5 42.5 L12 40 L16.5 37.5 Z"
          fill="#C9A46B"
          fillOpacity="0.85"
        />
        <circle cx="19" cy="40" r="2.1" fill="#5C1826" />

        {/* Paired silk tassels (ivory + deep burgundy) matching IMG_4190 */}
        <line x1="14" y1="52" x2="12.5" y2="70" stroke="#9B8974" strokeWidth="1.1" />
        <line x1="24" y1="52" x2="25.5" y2="70" stroke="#9B8974" strokeWidth="1.1" />
        <circle cx="12.5" cy="73" r="3" fill="#5C1826" />
        <circle cx="25.5" cy="73" r="3" fill="#5C1826" />

        <path
          d="M8.8 76 L16.2 76 L18 115 C14.5 117 10.5 117 7 115 Z"
          fill={`url(#ivoryDrop-${side})`}
          stroke="#CDB696"
          strokeWidth="0.7"
        />
        <path
          d="M21.8 76 L29.2 76 L31 111 C27.5 113 23.5 113 20 111 Z"
          fill={`url(#burgundyDrop-${side})`}
          stroke="#8E2B40"
          strokeWidth="0.7"
        />

        {/* Delicate lower metallic Kazakh ornament chain below the tassels */}
        <line x1="19" y1="115" x2="19" y2="132" stroke="#A6947F" strokeWidth="0.9" />
        <path d="M19 131 L23 138 L19 145 L15 138 Z" fill="#FBF7F0" stroke="#8C7B68" strokeWidth="1" />
        <line x1="19" y1="145" x2="19" y2="154" stroke="#A6947F" strokeWidth="0.9" />
        <circle cx="19" cy="157" r="2.6" fill="#5C1826" />
      </svg>
    </div>
  );
}

/**
 * Delicate blush-pink pearl floating petal SVG used to enrich the floral choreography.
 */
export function SilkPetal({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id="silkPetalGrad" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFF8FA" />
          <stop offset="62%" stopColor="#F7D1DC" />
          <stop offset="100%" stopColor="#E6A6BA" stopOpacity="0.85" />
        </radialGradient>
      </defs>
      <path
        d="M2 14 C7 2 22 -1 34 8 C28 21 12 24 2 14 Z"
        fill="url(#silkPetalGrad)"
        stroke="#DF9DB3"
        strokeWidth="0.6"
        strokeOpacity="0.6"
      />
    </svg>
  );
}
