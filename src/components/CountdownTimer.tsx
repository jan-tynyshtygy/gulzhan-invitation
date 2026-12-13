import React, { useEffect, useState } from 'react';
import { INVITATION_COPY } from '../constants/invitation';
import {
  calculateCountdown,
  formatCountdownUnit,
  getEventTargetTimestamp,
  type CountdownSnapshot,
} from '../utils/countdown';

const UNIT_LABELS = [
  { key: 'days', label: 'КҮН' },
  { key: 'hours', label: 'САҒАТ' },
  { key: 'minutes', label: 'МИНУТ' },
  { key: 'seconds', label: 'СЕКУНД' },
] as const;

/**
 * Live Countdown Timer for January 2, 2027 (visitor local time).
 * Updates every second with champagne-gold tabular numerals.
 */
export function CountdownTimer() {
  const [targetMs] = useState<number>(() => getEventTargetTimestamp());
  const [snapshot, setSnapshot] = useState<CountdownSnapshot>(() =>
    calculateCountdown(Date.now(), targetMs)
  );

  useEffect(() => {
    const tick = () => {
      setSnapshot(calculateCountdown(Date.now(), targetMs));
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  return (
    <section
      aria-labelledby="countdown-heading"
      data-testid="countdown-section"
      className="relative z-20 w-full px-6 sm:px-10 py-8 sm:py-12"
    >
      <div className="max-w-[520px] mx-auto text-center">
        <h2
          id="countdown-heading"
          className="font-serif text-[26px] sm:text-[32px] font-medium text-[#3B2A22] mb-6 sm:mb-8"
        >
          Тойға дейін қалған уақыт
        </h2>

        {snapshot.hasStarted ? (
          <div className="rounded-[22px] border border-[#C9A46B]/70 bg-[#FFFDF9]/92 px-6 py-8">
            <p className="font-serif text-[28px] sm:text-[36px] font-semibold italic text-[#5C1826]">
              {INVITATION_COPY.countdownStarted}
            </p>
          </div>
        ) : (
          <div
            role="timer"
            aria-live="off"
            aria-label={`Қалған уақыт: ${snapshot.days} күн, ${snapshot.hours} сағат, ${snapshot.minutes} минут, ${snapshot.seconds} секунд`}
            className="grid grid-cols-4 gap-2.5 sm:gap-4"
          >
            {UNIT_LABELS.map(({ key, label }) => {
              const rawValue = snapshot[key];
              const display =
                key === 'days'
                  ? formatCountdownUnit(rawValue, rawValue >= 100 ? 3 : 2)
                  : formatCountdownUnit(rawValue, 2);

              return (
                <div
                  key={key}
                  data-testid={`countdown-${key}`}
                  className="flex flex-col items-center justify-center rounded-2xl border border-[#C9A46B]/60 bg-[#FFFDF9]/92 py-4 sm:py-5 px-1.5 sm:px-3"
                  style={{
                    boxShadow: '0 10px 26px -16px rgba(84, 52, 32, 0.2)',
                  }}
                >
                  <span className="font-serif text-[32px] sm:text-[44px] leading-none font-semibold tabular-nums text-champagne-dark">
                    {display}
                  </span>
                  <span className="mt-2 font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-[#6E5646]">
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
