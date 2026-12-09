'use client';

import React, { useState } from 'react';
import { TESTIMONIALS } from '@/lib/data';
import { siteFacts } from '@/lib/constants';

// TODO(client): confirm real person, company and written permission for Michael Thornton / Global Precision Engineering
export function TestimonialSection() {
  if (!siteFacts.features.showTestimonials) {
    return null;
  }

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative bg-white overflow-hidden border-b border-black/25" id="testimonials">
      <div className="w-full max-w-page-frame mx-auto px-page relative">
        {/* ================= BACKGROUND VERTICAL HAIRLINE DIVIDERS (Full Height Touching Top & Bottom Seams) ================= */}
        <div aria-hidden="true" className="absolute inset-0 px-page pointer-events-none z-0">
          <div className="w-full h-full grid grid-cols-1 md:grid-cols-3">
            <div className="border-r-0 md:border-r border-black/5 h-full" />
            <div className="border-r-0 md:border-r border-black/5 h-full" />
            <div className="h-full" />
          </div>
        </div>

        {/* ================= CONTENT CONTAINER (Relative, z-10 over the vertical lines) ================= */}
        <div className="relative z-10 pt-[110px] pb-20 md:pb-32 grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-0 lg:gap-20 items-start reveal-on-scroll">
          {/* Left Column - Fixed spacing and self-start so buttons NEVER jump or shift position */}
          <div className="contents lg:flex lg:flex-col lg:items-start lg:self-start">
            <div className="inline-flex items-center gap-2.5 text-[15px] sm:text-[16px] text-ink-primary font-normal mb-3 lg:mb-8">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f9452c] shrink-0 inline-block" />
              <span>Testimonials</span>
            </div>
            <div className="text-[19px] md:text-[20px] text-ink-secondary leading-[1.35] max-w-sm font-normal mb-10 sm:mb-14">
              Here’s what clients say about our work. True impressions, built from real projects, real partnerships,
              and results.
            </div>

            {/* Dark Sharp Square Arrow Controls - Rock-Solid Position & Shifted Down */}
            <div className="order-last lg:order-none flex items-center gap-2 mt-10 md:mt-16">
              <button
                className="w-[60px] h-[60px] rounded-sm bg-[#111112] hover:bg-black text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer select-none"
                aria-label="Previous Testimonial"
                onClick={prevSlide}
              >
                <svg
                  className="w-7 h-7 stroke-[2.5]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                className="w-[60px] h-[60px] rounded-sm bg-[#111112] hover:bg-black text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer select-none"
                aria-label="Next Testimonial"
                onClick={nextSlide}
              >
                <svg
                  className="w-7 h-7 stroke-[2.5]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="bg-white lg:rounded-3xl lg:border lg:border-borderLine-subtle lg:p-14 lg:shadow-card">
            {TESTIMONIALS.map((t, idx) => {
              const isActive = idx === currentIndex;
              if (!isActive) return null;
              return (
                <div key={t.id} className="transition-opacity duration-300">
                  <div className="text-7xl font-serif text-black/10 lg:text-accent leading-none mb-4 select-none">”</div>
                  <blockquote className="text-2xl sm:text-3xl md:text-[34px] font-normal leading-[1.2] lg:leading-relaxed text-ink-primary mb-8 tracking-tight">
                    {t.quote}
                  </blockquote>

                  <div className="flex flex-col items-start gap-3 lg:flex-row lg:items-center lg:gap-4 lg:pt-6 lg:border-t lg:border-black/25">
                    <div className="w-[162px] h-[118px] rounded-sm lg:w-12 lg:h-12 lg:rounded-full overflow-hidden bg-surface-subtle shrink-0">
                      <img src={t.avatar} alt={t.author} width={48} height={48} loading="lazy" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="text-base font-medium text-ink-primary">{t.author}</div>
                      <div className="text-sm text-ink-muted">
                        {t.role}
                        <span className="hidden lg:inline">{t.company ? `, ${t.company}` : ''}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
