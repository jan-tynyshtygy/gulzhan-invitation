import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { EVENT_INFO } from '../constants/invitation';
import { KazakhCrestDivider } from './KazakhOrnaments';

/**
 * Premium Event Information Section displaying exact ceremony date,
 * hosts, gold-bordered address card, and exact 2GIS navigation button.
 */
export function EventDetails() {
  return (
    <section
      aria-labelledby="event-details-heading"
      className="relative z-20 w-full px-6 sm:px-10 py-10 sm:py-14"
    >
      <div className="max-w-[520px] mx-auto text-center">
        <KazakhCrestDivider className="mb-8" />

        <h2
          id="event-details-heading"
          className="font-serif text-[46px] sm:text-[60px] leading-none font-semibold tracking-[0.04em] tabular-nums lining-nums text-champagne-dark"
        >
          {EVENT_INFO.dateNumeric}
        </h2>
        <p
          data-testid="event-time-display"
          className="mt-2.5 font-serif text-[34px] sm:text-[42px] leading-none font-semibold tracking-[0.08em] tabular-nums lining-nums text-champagne-dark"
        >
          {EVENT_INFO.time}
        </p>
        <p className="mt-3 font-serif text-[23px] sm:text-[28px] font-medium text-[#3B2A22]">
          {EVENT_INFO.dateFormatted}
        </p>

        {/* Host Signature */}
        <div className="mt-7 mb-9">
          <p
            className="font-serif text-[25px] sm:text-[31px] leading-[1.3] font-semibold italic text-[#5C1826] max-w-[440px] mx-auto"
            style={{ textWrap: 'balance' }}
          >
            {EVENT_INFO.hostSignature}
          </p>
        </div>

        {/* Gold-Bordered Address Card (single elevation, warm pearl ivory) */}
        <div
          className="relative rounded-[24px] border border-[#C9A46B]/75 bg-[#FFFDF9]/92 px-6 py-8 sm:px-9 sm:py-10"
          style={{
            boxShadow: '0 18px 44px -20px rgba(84, 52, 32, 0.2)',
          }}
        >
          {/* Delicate inner corner accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t border-l border-[#C9A46B]/70 rounded-tl-md"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t border-r border-[#C9A46B]/70 rounded-tr-md"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#C9A46B]/70 rounded-bl-md"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#C9A46B]/70 rounded-br-md"
          />

          <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#8B6A45] mb-3">
            Мекенжайымыз
          </p>

          <address className="not-italic">
            <p className="font-serif text-[25px] sm:text-[30px] leading-[1.3] font-semibold text-[#3B2A22]">
              {EVENT_INFO.street}
            </p>
            <p className="mt-1 font-serif text-[20px] sm:text-[23px] font-medium text-[#6E5646]">
              {EVENT_INFO.city}
            </p>
          </address>

          <div className="mt-7">
            <a
              href={EVENT_INFO.twoGisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[50px] px-4 sm:px-7 py-3.5 rounded-xl bg-[#5C1826] text-[#FFFDF9] border border-[#C9A46B]/60 font-sans text-[13.5px] sm:text-[15px] font-medium tracking-[0.01em] whitespace-nowrap transition-all duration-200 hover:bg-[#742031] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C9A46B] shadow-[0_10px_24px_-10px_rgba(92,24,38,0.55)]"
            >
              <MapPin className="w-4 h-4 text-[#E7CFA3] shrink-0" aria-hidden="true" />
              <span>{EVENT_INFO.twoGisLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#E7CFA3]/85 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
