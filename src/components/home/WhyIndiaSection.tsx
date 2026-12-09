import React from 'react';
import { WHY_INDIA_PHOTOS } from '@/lib/data';

export function WhyIndiaSection() {
  return (
    <section className="relative bg-white border-b border-black/25 overflow-hidden" id="why-india">
      <div className="w-full max-w-page-frame mx-auto px-page relative">
        {/* ================= BACKGROUND VERTICAL HAIRLINE DIVIDERS (Full Height Connecting from Top to the Bottom Horizontal Line) ================= */}
        <div aria-hidden="true" className="absolute inset-0 px-page pointer-events-none z-0">
          <div className="w-full h-full grid grid-cols-1 md:grid-cols-3">
            <div className="border-r-0 md:border-r border-black/10 h-full" />
            <div className="border-r-0 md:border-r border-black/10 h-full" />
            <div className="h-full" />
          </div>
        </div>

        {/* ================= CONTENT CONTAINER (Relative, z-10 over the vertical lines) ================= */}
        <div className="relative z-10 flex flex-col pt-[110px] pb-16 md:pb-24">
          {/* ================= TOP ROW: 3-COLUMN HEADER SECTION ================= */}
          <div className="grid grid-cols-1 md:grid-cols-3 reveal-on-scroll">
            {/* Column 1 (Left): Eyebrow */}
            <div className="pb-5 [@media(min-width:810px)]:px-8 [@media(min-width:810px)]:pb-14 flex flex-col justify-start">
              <div className="inline-flex items-center gap-2.5 text-[14px] sm:text-[15px] text-ink-primary font-normal">
                <span className="w-2.5 h-2.5 rounded-full bg-[#f9452c] shrink-0 inline-block" />
                <span className="uppercase text-[15px] [@media(min-width:810px)]:tracking-[0.14em] [@media(min-width:810px)]:text-[20px] font-normal [@media(min-width:810px)]:font-medium text-ink-secondary">
                  WHY INDIA / WHY NOW
                </span>
              </div>
            </div>

            {/* Column 2 (Center): Prominent "Why India. Why Now." */}
            <div className="pb-6 [@media(min-width:810px)]:px-8 [@media(min-width:810px)]:pb-14 flex flex-col justify-start">
              <h2 className="max-w-[310px] text-[40px] [@media(min-width:810px)]:max-w-none [@media(min-width:810px)]:text-[80px] lg:text-[90px] xl:text-[88px] font-medium tracking-tight text-ink-primary leading-[0.94]">
                Why India. Why Now.
              </h2>
            </div>

            {/* Column 3 (Right): Subtitle Text */}
            <div className="pb-0 [@media(min-width:810px)]:px-8 [@media(min-width:810px)]:pb-14 lg:px-10 flex flex-col justify-start">
              <p className="text-[16px] sm:text-[18px] md:text-[18px] text-ink-secondary leading-snug font-normal whitespace-normal sm:whitespace-nowrap pt-1 sm:pt-2">
               Global manufacturing is being re-written.
              </p>
            </div>
          </div>

          {/* ================= MIDDLE ROW: SUPPLY CHAIN DESCRIPTION (BELOW THE LINE) ================= */}
          {/* TODO(client): add sourced data points for macroeconomic and industrial indicators */}
          <div className="pt-9 [@media(min-width:810px)]:px-2 [@media(min-width:810px)]:pt-12 pb-4 max-w-3xl reveal-on-scroll">
            <div className="text-[20px] sm:text-[23px] md:text-[26px] text-black font-medium leading-[1.2] font-inter space-y-1 tracking-tight">
              <p>Supply chains are diversifying.</p>
              <p>China+1 and friend-shoring are board-level mandates.</p>
              <p>Engineering talent, cost efficiency, and scale matter more than ever.</p>
            </div>
          </div>

          {/* ================= BOTTOM SECTION: 2 IMAGES PER ROW (2 ROWS TOTAL) ================= */}
          {/* Matches desktop 2x2 grid layout directly on mobile view */}
          <div className="pt-5 md:pt-8 reveal-on-scroll">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5">
              {WHY_INDIA_PHOTOS.map((item, idx) => (
                <div key={item.id || idx} className="group flex flex-col gap-2 sm:gap-3">
                  <div className="relative aspect-[16/10] sm:aspect-[16/9.5] rounded-sm overflow-hidden bg-surface-subtle shadow-sm border border-black/5">
                    <img
                      src={item.image}
                      alt={item.title}
                      width={800}
                      height={500}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />
                  </div>
                  {item.title && (
                    <div className="pt-1 sm:pt-2">
                      <div className="text-[20px] md:text-[28px] lg:text-[32px] font-medium text-ink-primary tracking-tight leading-[1.2] sm:leading-snug">
                        {item.title}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


