"use client";

import React from "react";

interface MarqueeTickerProps {
  className?: string;
  items?: string[];
}

export const DEFAULT_MARQUEE_ITEMS = [
  "SINCE 2010",
  "15+ YEARS OF POWER EXCELLENCE",
  "1,500+ DIESEL GENERATORS DEPLOYED",
  "GENUINE UK & USA ENGINES",
  "24/7 SUPPORT ACROSS BANGLADESH",
  "ISO 9001:2015 CERTIFIED",
];

export default function MarqueeTicker({
  className = "",
  items = DEFAULT_MARQUEE_ITEMS,
}: MarqueeTickerProps) {
  return (
    <section
      aria-label="Key highlights ticker"
      className={`h-[43px] bg-gradient-to-r from-primary via-[#D00401] to-primary-dark overflow-hidden flex items-center select-none relative z-10 group shadow-inner ${className}`}
    >
      <div className="animate-marquee flex items-center shrink-0">
        {/* Track 1 */}
        <div className="flex items-center shrink-0">
          {items.map((item, idx) => (
            <div key={`track1-${idx}`} className="flex items-center">
              <span className="font-heading font-bold text-xs sm:text-[12.5px] tracking-[0.12em] uppercase text-white leading-none whitespace-nowrap">
                {item}
              </span>
              <span
                className="w-[5px] h-[5px] rounded-full bg-white mx-6 sm:mx-7 shrink-0"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>

        {/* Track 2 (Seamless loop duplicate) */}
        <div className="flex items-center shrink-0" aria-hidden="true">
          {items.map((item, idx) => (
            <div key={`track2-${idx}`} className="flex items-center">
              <span className="font-heading font-bold text-xs sm:text-[12.5px] tracking-[0.12em] uppercase text-white leading-none whitespace-nowrap">
                {item}
              </span>
              <span
                className="w-[5px] h-[5px] rounded-full bg-white mx-6 sm:mx-7 shrink-0"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

