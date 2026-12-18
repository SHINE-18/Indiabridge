import React from 'react';
import Link from 'next/link';

export function EngagementSection() {
  return (
    <section className="relative bg-white border-b border-black/25 overflow-hidden" id="engagement">
      {/* Clamped container for text content */}
      <div className="w-full max-w-page-frame mx-auto px-page relative pt-[110px] pb-[100px]">
        {/* Content Container */}
        <div className="relative z-10">
          {/* Header Split */}
          <div className="grid grid-cols-1 lg:grid-cols-[520px_1fr] gap-5 md:gap-16">
            <div>
              <div className="inline-flex items-center text-[15px] md:text-[20px] font-sans md:font-mono uppercase tracking-normal md:tracking-[0.16em] text-ink-secondary">
                <span className="indicator-dot"></span> ENGAGEMENT MODELS
              </div>
            </div>
            <div>
              <h2 className="max-w-[280px] md:max-w-none text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-medium tracking-tight text-ink-primary leading-[1.12] mb-10 md:mb-6">
                Built for boards. Flexible for reality.
              </h2>
              <ul className="space-y-0.5 sm:space-y-1 text-[17px] sm:text-[19px] md:text-[20px] font-sans md:font-outfit text-[#52525b] font-normal list-none leading-snug">
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#52525b] shrink-0" />
                  Phase-based consulting (strategy → feasibility → execution)
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#52525b] shrink-0" />
                  End-to-end program management
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#52525b] shrink-0" />
                  Build, Operate and Transfer mandates
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#52525b] shrink-0" />
                  Interim / fractional India leadership
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#52525b] shrink-0" />
                  JV, M&A and brownfield advisory
                </li>
              </ul>
              <p className="font-sans md:font-outfit text-[17px] sm:text-[19px] md:text-[20px] text-[#52525b] mt-5 max-w-[270px] md:max-w-xl leading-snug">
                Each engagement is aligned to your governance, risk appetite, and investment horizon.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= FULL SCREEN-WIDTH IMAGE BANNER (Edge-to-edge, unconstrained by container clamp) ================= */}
      <div id="engagement-team" className="relative w-full scroll-mt-24 overflow-hidden reveal-on-scroll">
        <div className="w-full h-[320px] sm:h-[400px] md:h-[460px] lg:h-[600px] bg-surface-subtle">
          <img
            src="/images/engagement-team.webp"
            srcSet="/images/engagement-team-mobile.webp 1080w, /images/engagement-team.webp 2560w"
            sizes="100vw"
            alt="Business professionals reviewing documents and a tablet together"
            width={2560}
            height={1600}
            loading="lazy"
            className="w-full h-full object-cover object-[72%_5%]"
          />
        </div>

        {/* Keep the contact link over the open floor on the left. */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="w-full h-full max-w-page-frame mx-auto relative">
            <Link
              href="/contact"
              className="absolute bottom-6 left-page md:bottom-10 pointer-events-auto inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-ink-primary font-medium text-sm md:text-base shadow-elevated hover:bg-surface-subtle hover:scale-105 transition-all duration-200 cursor-pointer"
            >
              <span>Discuss Engagement Models</span>
              <span className="text-lg leading-none">↳</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
