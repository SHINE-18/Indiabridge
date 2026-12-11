'use client';

import React from 'react';
import Image from 'next/image';

export function HeroFullscreen() {
  return (
    <section className="sticky top-0 left-0 w-full h-[75dvh] [@media(min-width:810px)]:h-[100dvh] flex flex-col justify-between bg-[#0b1419] z-[1] overflow-hidden animate-hero-curtain">
      {/* Background Media */}
      <div className="absolute inset-0 z-[1] overflow-hidden bg-[#a9cbed]">
        <Image
          src="/images/hero-curved-facade.jpg"
          alt="Indiabridge Capital Partners Architecture"
          width={1920}
          height={1080}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          quality={90}
          sizes="(max-width: 809px) max(100vw, 134dvh), 100vw"
          className="w-full h-full object-cover object-top translate-y-[12%] [@media(min-width:810px)]:translate-y-0"
        />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[25%] bg-gradient-to-b from-[#a9cbed] via-[#a9cbed]/90 to-transparent [@media(min-width:810px)]:hidden" />
        {/* Dark Gradient Overlay around bottom */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black/80 via-black/40 to-transparent"
          aria-hidden="true"
        />
      </div>



      {/* Subtle Vertical Architectural Guide Lines (2 clean vertical dividing lines) */}
      <div className="pointer-events-none absolute inset-0 z-[2] flex justify-center" aria-hidden="true">
        <div className="w-full max-w-page-frame mx-auto px-page grid grid-cols-3 h-full">
          <div className="border-r border-white/15 h-full" />
          <div className="border-r border-white/15 h-full" />
          <div className="h-full" />
        </div>
      </div>

      {/* Main Container: Split into 2 clear flex rows (Top and Bottom) for rock-solid stability */}
      <div className="relative z-[3] flex flex-col justify-between h-full flex-1 w-full max-w-page-frame mx-auto px-page">
        {/* Top Headline - Emerges smoothly from the middle/sky */}
        <div className="pt-[21dvh] [@media(min-width:810px)]:pt-32 lg:pt-36 w-full flex justify-center animate-hero-headline">
          <h1
            className="text-white font-semibold [text-shadow:0_1px_8px_rgba(0,0,0,0.5)] [@media(min-width:810px)]:font-medium [@media(min-width:810px)]:[text-shadow:none] text-center uppercase whitespace-nowrap select-none text-[clamp(1.25rem,6vw,105px)] [@media(min-width:810px)]:text-[clamp(1.25rem,5.6vw,105px)] tracking-[-0.035em] sm:tracking-[-0.04em] leading-none [backface-visibility:hidden]"
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              fontFeatureSettings: "'cv05' on, 'cv11' on",
            }}
          >
            INDIABRIDGE CAPITAL PARTNERS
          </h1>
        </div>

        {/* Bottom Hero Pitch Content - Emerges gracefully after the headline */}
        <div className="pb-8 sm:pb-12 md:pb-16 flex justify-end w-full animate-hero-pitch">
          <div className="w-[min(100%,235px)] [@media(min-width:810px)]:w-auto max-w-md sm:max-w-lg lg:max-w-xl text-left">
            <h2 className="hidden [@media(min-width:810px)]:block text-[22px] sm:text-3xl md:text-[38px] lg:text-[46px] font-medium tracking-tight text-white leading-[1.1] sm:leading-[1.08] mb-3 sm:mb-4 md:mb-5">
              Your manufacturing<br />
              base in India<br />
              designed, delivered,<br />
              and built to reduce risk.
            </h2>
            <h2 className="[@media(min-width:810px)]:hidden text-[20px] font-medium tracking-tight text-white leading-[1.1] mb-2">
              Your manufacturing base in India, designed and delivered to reduce risk.
            </h2>
            <p className="hidden [@media(min-width:810px)]:block text-white/85 text-xs sm:text-sm md:text-[15px] lg:text-[16px] leading-relaxed max-w-sm sm:max-w-md">
              We help global manufacturers enter India with confidence,
              build world-class industrial operations, and scale
              sustainably while significantly reducing execution risk.
            </p>
            <p className="[@media(min-width:810px)]:hidden text-white/85 text-[12px] leading-[1.4]">
              We help global manufacturers enter India with confidence, build world class industrial operations, and scale sustainably while reducing execution risk.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
