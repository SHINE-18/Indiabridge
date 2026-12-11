'use client';

import React, { useEffect, useRef, useState } from 'react';
import { siteFacts } from '@/lib/constants';
import Image from 'next/image';

export function ProblemSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState({
    stat1: siteFacts.stats.yearsExperience || 25,
    stat2: siteFacts.stats.projectsDone || 86,
    stat3: 95,
  });
  const hasAnimated = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    const groups = track.querySelectorAll('.carousel-marquee-group');
    if (groups.length === 0) return;

    let currentX = 0;
    const defaultSpeed = -0.85;
    let speed = defaultSpeed;
    let targetSpeed = defaultSpeed;
    let isDragging = false;
    let startX = 0;
    let dragStartX = 0;
    let lastDragX = 0;
    let lastDragTime = 0;
    let velocity = 0;
    let groupWidth = (groups[0] as HTMLElement).getBoundingClientRect().width;

    const updateGroupWidth = () => {
      if (groups[0]) {
        const w = (groups[0] as HTMLElement).getBoundingClientRect().width;
        if (w > 100) groupWidth = w;
      }
    };

    window.addEventListener('resize', updateGroupWidth, { passive: true });
    const images = track.querySelectorAll('img');
    images.forEach((img) => {
      if (img.complete) {
        updateGroupWidth();
      } else {
        img.addEventListener('load', updateGroupWidth);
      }
    });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      targetSpeed = 0;
      speed = 0;
    }

    let isIntersecting = true;
    let rafId: number | null = null;

    function tick() {
      if (!isIntersecting) {
        rafId = null;
        return;
      }

      if (!isDragging) {
        speed += (targetSpeed - speed) * 0.08;

        if (Math.abs(velocity) > 0.05) {
          currentX += velocity;
          velocity *= 0.94;
        } else {
          currentX += speed;
        }

        if (groupWidth > 0) {
          if (currentX <= -groupWidth) {
            currentX += groupWidth;
          } else if (currentX > 0) {
            currentX -= groupWidth;
          }
        }
      }

      if (track) {
        track.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
        if (isIntersecting && !rafId) {
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(viewport);

    // Pointer event handlers for drag
    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      startX = e.clientX;
      dragStartX = currentX;
      lastDragX = e.clientX;
      lastDragTime = performance.now();
      velocity = 0;
      viewport.classList.add('is-dragging');
      viewport.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      currentX = dragStartX + dx;

      if (groupWidth > 0) {
        if (currentX <= -groupWidth) {
          currentX += groupWidth;
          dragStartX += groupWidth;
        } else if (currentX > 0) {
          currentX -= groupWidth;
          dragStartX -= groupWidth;
        }
      }

      if (track) {
        track.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;
      }

      const now = performance.now();
      const dt = now - lastDragTime;
      if (dt > 10) {
        velocity = ((e.clientX - lastDragX) / dt) * 16;
        lastDragX = e.clientX;
        lastDragTime = now;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove('is-dragging');
      try {
        viewport.releasePointerCapture(e.pointerId);
      } catch (_) {}
    };

    const onMouseEnter = () => {
      if (!prefersReducedMotion) targetSpeed = defaultSpeed * 0.5;
    };

    const onMouseLeave = () => {
      if (!prefersReducedMotion) targetSpeed = defaultSpeed;
      if (isDragging) isDragging = false;
      viewport.classList.remove('is-dragging');
    };

    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointermove', onPointerMove);
    viewport.addEventListener('pointerup', onPointerUp);
    viewport.addEventListener('pointercancel', onPointerUp);
    viewport.addEventListener('mouseenter', onMouseEnter);
    viewport.addEventListener('mouseleave', onMouseLeave);

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', updateGroupWidth);
      viewport.removeEventListener('pointerdown', onPointerDown);
      viewport.removeEventListener('pointermove', onPointerMove);
      viewport.removeEventListener('pointerup', onPointerUp);
      viewport.removeEventListener('pointercancel', onPointerUp);
      viewport.removeEventListener('mouseenter', onMouseEnter);
      viewport.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  // Stats number counting animation
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCounts({
        stat1: siteFacts.stats.yearsExperience || 25,
        stat2: siteFacts.stats.projectsDone || 86,
        stat3: 95,
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const duration = 1400;
            let start: number | null = null;
            setCounts({ stat1: 0, stat2: 0, stat3: 0 });

            const target1 = siteFacts.stats.yearsExperience || 25;
            const target2 = siteFacts.stats.projectsDone || 86;
            const target3 = 95;

            const animate = (now: number) => {
              if (start === null) start = now;
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              const ease = 1 - Math.pow(1 - progress, 3);

              setCounts({
                stat1: Math.round(target1 * ease),
                stat2: Math.round(target2 * ease),
                stat3: Math.round(target3 * ease),
              });

              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                setCounts({ stat1: target1, stat2: target2, stat3: target3 });
              }
            };

            requestAnimationFrame(animate);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="pt-[110px] pb-12 relative bg-surface-primary border-b border-black/25 overflow-hidden" id="problem">
      <div className="w-full max-w-page-frame mx-auto px-page relative">
        {/* Architectural Wireframe Sketch Background */}
        <div
          aria-hidden="true"
          className="absolute -top-6 sm:-top-10 md:-top-24 -left-[40px] sm:-left-[70px] md:-left-[100px] lg:-left-[240px] w-[522px] sm:w-[648px] md:w-[774px] lg:w-[882px] pointer-events-none select-none opacity-20 mix-blend-multiply z-0"
        >
          <img
            src="/images/wireframe-building-sketch.webp"
            loading="lazy"
            decoding="async"
            alt=""
            width={882}
            height={629}
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Content Container */}
        <div className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-12 items-start">
            {/* Left Column: Eyebrow */}
            <div className="md:col-span-1 reveal-on-scroll">
              <div className="inline-flex items-center gap-2.5 text-[15px] md:text-[20px] font-sans uppercase text-ink-secondary tracking-normal md:tracking-[0.14em] font-normal md:font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-[#f9452c] shrink-0 inline-block" />
                <span>THE PROBLEM</span>
              </div>
            </div>

            {/* Right Column: Problem Statement & Narrative */}
            <div className="md:col-span-2 flex flex-col pt-1 reveal-on-scroll">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-medium tracking-tight text-ink-primary leading-[1.12] mb-6">
                India doesn’t fail strategies.<br />
                It exposes assumptions.
              </h2>
              <p className="text-[16px] sm:text-[18px] md:text-[20px] text-ink-secondary leading-relaxed mb-8 sm:mb-10 max-w-2xl">
                Most companies entering India don’t struggle because of ambition or capital. They struggle
                because execution is underestimated. Factories get built, but operations don’t stabilize. Teams
                get hired, but systems don’t integrate. Plans look good on slides, but reality unfolds
                differently on the ground. India rewards those who plan for complexity and punishes those who
                don’t.
              </p>

              {/* Stats Counter Row: 2 columns on mobile matching mobile reference, 3 columns on desktop */}
              <div
                className="grid grid-cols-2 md:grid-cols-3 max-w-2xl gap-x-6 sm:gap-x-12 gap-y-8 sm:gap-y-10 pt-4 sm:pt-6"
                ref={statsRef}
              >
                <div className="flex flex-col">
                  <span className="text-[44px] sm:text-[56px] md:text-6xl lg:text-[76px] font-sans font-medium text-[#f9452c] tracking-tight leading-none">
                    {counts.stat1}+
                  </span>
                  <span className="text-[15px] sm:text-[16px] md:text-[17px] font-sans font-normal text-ink-secondary mt-2">
                    Years Experience
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[44px] sm:text-[56px] md:text-6xl lg:text-[76px] font-sans font-medium text-[#f9452c] tracking-tight leading-none">
                    {counts.stat2}+
                  </span>
                  <span className="text-[15px] sm:text-[16px] md:text-[17px] font-sans font-normal text-ink-secondary mt-2">
                    Projects Done
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[44px] sm:text-[56px] md:text-6xl lg:text-[76px] font-sans font-medium text-[#f9452c] tracking-tight leading-none">
                    {counts.stat3}%
                  </span>
                  <span className="text-[15px] sm:text-[16px] md:text-[17px] font-sans font-normal text-ink-secondary mt-2">
                    Client Satisfaction
                  </span>
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>

      {/* ================= LOWER AREA (QUOTE & CAROUSEL) WITH VERTICAL HAIRLINE DIVIDERS ================= */}
      <div className="w-full max-w-page-frame mx-auto px-0 framer-tablet:px-page framer-desktop:px-page framer-ultrawide:px-page relative mt-16 md:mt-24">
        {/* Manifesto Divider & Centered Quote (Maintains side gutters on mobile) */}
        <div className="px-4 sm:px-6 md:px-0">
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-full h-px bg-borderLine-subtle" aria-hidden="true" />
            <div className="w-full py-[22px] px-4 sm:px-8 md:px-[40px] text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium tracking-tight text-ink-primary sm:whitespace-nowrap leading-snug reveal-on-scroll">
              Design with intent. Build with discipline. Operate with ownership.
            </div>
          </div>
        </div>

        {/* Sliding image carousel */}
        <div
          className="relative left-1/2 z-10 w-screen -translate-x-1/2 overflow-hidden mt-6 mb-4 py-2"
          id="problemCarousel"
          role="region"
          aria-label="Industrial projects sliding gallery"
        >
          {/* Background Vertical Hairline Dividers (Begins after quote text) */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-0">
            <div className="w-full h-full grid grid-cols-1 md:grid-cols-3">
              <div className="border-r-0 md:border-r border-black/10 h-full" />
              <div className="border-r-0 md:border-r border-black/10 h-full" />
              <div className="h-full" />
            </div>
          </div>
        <div
          className="relative z-10 w-full overflow-hidden cursor-grab active:cursor-grabbing select-none"
          id="carouselViewport"
          ref={viewportRef}
        >
          <div className="flex w-max items-center will-change-transform" id="carouselTrack" ref={trackRef}>
            {/* Set 1 */}
            <div className="carousel-marquee-group flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 shrink-0">
              <div className="relative rounded-lg overflow-hidden shrink-0 h-[310px] sm:h-[350px] md:h-[380px] w-[280px] sm:w-[320px] md:w-[340px]">
                <Image
                  src="/images/marquee-industrial-logistics.webp"
                  quality={85}
                  alt="Industrial Logistics and Factory Campus"
                  width={340}
                  height={380}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
              <div className="relative rounded-lg overflow-hidden shrink-0 h-[310px] sm:h-[350px] md:h-[380px] w-[300px] sm:w-[340px] md:w-[360px]">
                <Image
                  src="/images/marquee-heavy-manufacturing.webp"
                  quality={85}
                  alt="Heavy Industrial Manufacturing Infrastructure"
                  width={360}
                  height={380}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
              <div className="relative rounded-lg overflow-hidden shrink-0 h-[310px] sm:h-[350px] md:h-[380px] w-[290px] sm:w-[330px] md:w-[350px]">
                <Image
                  src="/images/marquee-precision-foundry.webp"
                  quality={85}
                  alt="Precision Foundry and High-Performance Plant"
                  width={350}
                  height={380}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
              <div className="relative rounded-lg overflow-hidden shrink-0 h-[310px] sm:h-[350px] md:h-[380px] w-[330px] sm:w-[370px] md:w-[400px]">
                <Image
                  src="/images/marquee-structural-framework.webp"
                  quality={85}
                  alt="Structural Steel Factory Framework"
                  width={400}
                  height={380}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
              <div className="relative rounded-lg overflow-hidden shrink-0 h-[310px] sm:h-[350px] md:h-[380px] w-[280px] sm:w-[320px] md:w-[340px]">
                <Image
                  src="/images/marquee-advanced-facility.webp"
                  quality={85}
                  alt="Grade-A Industrial Facility and Advanced Complex"
                  width={340}
                  height={380}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
              <div className="relative rounded-lg overflow-hidden shrink-0 h-[310px] sm:h-[350px] md:h-[380px] w-[300px] sm:w-[340px] md:w-[360px]">
                <Image
                  src="/images/marquee-precision-assembly.webp"
                  quality={85}
                  alt="High-Precision Manufacturing Assembly"
                  width={360}
                  height={380}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
            </div>

            {/* Set 2 (Exact Duplicate for Infinite Loop) */}
            <div className="carousel-marquee-group flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 shrink-0" aria-hidden="true">
              <div className="relative rounded-lg overflow-hidden shrink-0 h-[310px] sm:h-[350px] md:h-[380px] w-[280px] sm:w-[320px] md:w-[340px]">
                <Image
                  src="/images/marquee-industrial-logistics.webp"
                  quality={85}
                  alt="Industrial Logistics and Factory Campus"
                  width={340}
                  height={380}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
              <div className="relative rounded-lg overflow-hidden shrink-0 h-[310px] sm:h-[350px] md:h-[380px] w-[300px] sm:w-[340px] md:w-[360px]">
                <Image
                  src="/images/marquee-heavy-manufacturing.webp"
                  quality={85}
                  alt="Heavy Industrial Manufacturing Infrastructure"
                  width={360}
                  height={380}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
              <div className="relative rounded-lg overflow-hidden shrink-0 h-[310px] sm:h-[350px] md:h-[380px] w-[290px] sm:w-[330px] md:w-[350px]">
                <Image
                  src="/images/marquee-precision-foundry.webp"
                  quality={85}
                  alt="Precision Foundry and High-Performance Plant"
                  width={350}
                  height={380}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
              <div className="relative rounded-lg overflow-hidden shrink-0 h-[310px] sm:h-[350px] md:h-[380px] w-[330px] sm:w-[370px] md:w-[400px]">
                <Image
                  src="/images/marquee-structural-framework.webp"
                  quality={85}
                  alt="Structural Steel Factory Framework"
                  width={400}
                  height={380}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
              <div className="relative rounded-lg overflow-hidden shrink-0 h-[310px] sm:h-[350px] md:h-[380px] w-[280px] sm:w-[320px] md:w-[340px]">
                <Image
                  src="/images/marquee-advanced-facility.webp"
                  quality={85}
                  alt="Grade-A Industrial Facility and Advanced Complex"
                  width={340}
                  height={380}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
              <div className="relative rounded-lg overflow-hidden shrink-0 h-[310px] sm:h-[350px] md:h-[380px] w-[300px] sm:w-[340px] md:w-[360px]">
                <Image
                  src="/images/marquee-precision-assembly.webp"
                  quality={85}
                  alt="High-Precision Manufacturing Assembly"
                  width={360}
                  height={380}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
