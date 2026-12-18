'use client';

import { useEffect, useRef } from 'react';

const stages = [
  ['B', 'Business Strategy', 'Market entry, feasibility, investment planning'],
  ['A', 'Assessment', 'Location, due diligence, approvals, risk'],
  ['S', 'Setup', 'Factory design, construction, recruitment, suppliers'],
  ['E', 'Execution', 'Commissioning, operational stabilisation and handover'],
] as const;

export function BaseFramework() {
  const list = useRef<HTMLDListElement>(null);

  useEffect(() => {
    if (!list.current) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reels = list.current.querySelectorAll<HTMLElement>('[data-reel]');
    const animations = new Map<Element, Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const { target, intersectionRatio, isIntersecting } of entries) {
        if (!isIntersecting) {
          animations.get(target)?.cancel();
          animations.delete(target);
          continue;
        }
        if (motion.matches || intersectionRatio < 0.9 || animations.has(target)) continue;
        const strip = target.firstElementChild!;
        animations.set(target, strip.animate(
          [{ transform: 'translateY(0)' }, { transform: 'translateY(-80%)' }],
          {
            duration: 1250,
            delay: Number(target.getAttribute('data-reel')) * 120,
            easing: 'cubic-bezier(0.3, 0.05, 0.2, 1)',
          },
        ));
      }
    }, { threshold: [0, 0.9] });

    reels.forEach(reel => observer.observe(reel));
    return () => {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
    };
  }, []);

  return (
    <section id="base-framework" aria-labelledby="base-title" className="border-b border-black/25 bg-white pt-[110px] pb-20 text-ink-primary">
      <div className="mx-auto grid max-w-page-frame gap-10 px-page [@media(min-width:810px)]:grid-cols-[32%_1fr] [@media(min-width:1200px)]:!grid-cols-[520px_1fr] [@media(min-width:1200px)]:!gap-16">
        <header>
          <p className="flex items-center gap-2.5 text-[15px] uppercase text-ink-secondary framer-tablet:tracking-[0.06em] [@media(min-width:1200px)]:text-xl [@media(min-width:810px)]:font-medium [@media(min-width:1200px)]:tracking-[0.14em]">
            <span className="size-2.5 shrink-0 rounded-full bg-accent" />
            The BASE Framework
          </p>
          <h2 id="base-title" className="mt-5 text-3xl font-medium !leading-[1.12] tracking-tight framer-tablet:text-[clamp(1.75rem,3.4vw,2.25rem)] [@media(min-width:1200px)]:text-[40px]">
            Four stages. <span className="block">One accountable partner.</span>
          </h2>
        </header>
        <dl ref={list} className="divide-y divide-black/25 border-t border-black/25">
          {stages.map(([letter, title, description], index) => (
            <div key={letter} className="relative py-6 pl-12 last:pb-0 [@media(min-width:810px)]:py-8 [@media(min-width:810px)]:pl-16 [@media(min-width:1200px)]:!pl-24">
              <dt className="text-2xl font-medium leading-tight tracking-tight [@media(min-width:810px)]:text-3xl [@media(min-width:1200px)]:!text-4xl">
                <span data-reel={index} className="absolute left-0 h-[1lh] w-[1em] overflow-hidden text-accent" aria-hidden="true">
                  <span className="block">
                    {stages.map((_, offset) => (
                      <span key={offset} className="block">{stages[(index + offset) % stages.length][0]}</span>
                    ))}
                    <span className="block">{letter}</span>
                  </span>
                </span>
                <span>{title}</span>
              </dt>
              <dd className="mt-2 leading-relaxed text-ink-secondary [@media(min-width:810px)]:text-lg">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
