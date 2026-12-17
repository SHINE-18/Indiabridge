'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import facade from '../../../design-system/hero-images/01-glass-facade.png';
import campus from '../../../design-system/hero-images/02-manufacturing-campus.png';
import automation from '../../../design-system/hero-images/03-automation-gallery.png';
import skybridge from '../../../design-system/hero-images/04-skybridge.png';

const slides = [
  [facade, 'Your India Story', 'Starts here.', 'object-[55%_center]'],
  [campus, 'From Strategy to Factory.', 'Manufacturing Entry & Industrial Execution Partners', 'object-[64%_center]'],
  [automation, 'Your Vision. Our Execution.', 'Helping Global Manufacturers Establish and Scale in India', 'object-right'],
  [skybridge, 'Making India Work for You.', 'Your On-Ground Manufacturing & Industrial Execution Partner', 'object-[46%_center]'],
] as const;

const control = 'grid size-11 place-items-center rounded-full border border-white/50 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';

export function HeroFullscreen() {
  const hero = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener('change', sync);
    // The next section covers the sticky hero as it scrolls into view.
    const curtain = hero.current?.nextElementSibling;
    let observer: IntersectionObserver;
    function observeCurtain() {
      observer?.disconnect();
      observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
        rootMargin: `0px 0px -${window.innerHeight / 2}px 0px`,
      });
      if (curtain) observer.observe(curtain);
      else setVisible(true);
    }
    observeCurtain();
    window.addEventListener('resize', observeCurtain);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', observeCurtain);
      motion.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const timer = window.setInterval(() => setActive(i => (i + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [playing, visible]);

  function move(step: number) {
    setPlaying(false);
    setActive(i => (i + step + slides.length) % slides.length);
  }

  return (
    <section ref={hero} aria-label="Indiabridge Capital Partners" aria-roledescription="carousel"
      className="sticky top-0 z-[1] flex min-h-[max(75svh,30rem)] flex-col justify-end overflow-hidden bg-[#0b1419] text-white [@media(min-width:810px)]:min-h-[max(100svh,32rem)]">
      {slides.map(([image, , , position], i) => (
        <Image key={image.src} src={image} fill alt="" quality={90}
          sizes="(max-width: 809px) max(100vw, 150svh, 60rem), max(100vw, 200svh, 64rem)"
          loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'low'}
          className={`object-cover ${position} transition-opacity duration-1000 motion-reduce:transition-none ${active === i ? 'opacity-100' : 'opacity-0'}`} />
      ))}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[min(100%,30rem)] bg-[linear-gradient(to_top,rgba(0,0,0,0.78),rgba(0,0,0,0.52)_45%,transparent)] [@media(min-width:810px)]:h-[32rem] [@media(min-width:810px)]:bg-[radial-gradient(ellipse_95%_100%_at_20%_100%,rgba(0,0,0,0.8),rgba(0,0,0,0.48)_55%,transparent)]" />
      <div className="relative mx-auto w-full max-w-[1700px] px-page pb-7 pt-28 [@media(min-width:810px)]:pb-14">
        <h1 className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] [@media(min-width:810px)]:text-base">
          <span className="size-2.5 rounded-full bg-accent" />Indiabridge Capital Partners
        </h1>
        <div aria-live={playing ? 'off' : 'polite'} className="grid">
          {slides.map(([image, title, subtitle], i) => (
            <div key={image.src} aria-hidden={active !== i}
              className={`col-start-1 row-start-1 self-end transition-opacity duration-500 motion-reduce:transition-none ${active === i ? 'opacity-100 delay-500 motion-reduce:delay-0' : 'pointer-events-none opacity-0'}`}>
              <h2 className="text-balance text-[clamp(2.25rem,10vw,3rem)] font-medium leading-[1.03] tracking-[-0.05em] [backface-visibility:hidden] [@media(min-width:810px)]:text-[clamp(3rem,6.6vw,6.5rem)]">{title}</h2>
              <p className="mt-4 max-w-3xl text-balance text-lg leading-snug [@media(min-width:810px)]:text-2xl">{subtitle}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-center gap-2 [@media(min-width:810px)]:mt-12" onFocus={event => {
          if (event.target.matches(':focus-visible')) setPlaying(false);
        }}>
          <button type="button" className={control} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(value => !value)}>
            {playing ? <Pause size={17} /> : <Play size={17} />}
          </button>
          <span className="mx-3 text-sm tabular-nums">0{active + 1} / 0{slides.length}</span>
          <button type="button" className={control} aria-label="Previous slide" onClick={() => move(-1)}><ArrowLeft size={20} /></button>
          <button type="button" className={control} aria-label="Next slide" onClick={() => move(1)}><ArrowRight size={20} /></button>
        </div>
      </div>
    </section>
  );
}
