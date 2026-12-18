'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import images from '@/lib/hero-images.json';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';

const slides = [
  [images.bridge, 'Your India Story', 'Starts here.', 'object-[10%_65%] !top-auto !h-[max(100%,39rem)] [@media(min-width:810px)]:!h-[max(100%,54rem)] [@media(min-width:1200px)]:!h-[max(100%,61rem)]'],
  [images.planning, 'From Strategy to Factory.', 'Manufacturing Entry & Industrial Execution Partners', 'object-[60%_25%]'],
  [images.facade, 'Your Vision. Our Execution.', 'Helping Global Manufacturers Establish and Scale in India', 'object-center'],
  [images.partnership, 'Making India Work for You.', 'Your On-Ground Manufacturing & Industrial Execution Partner', 'object-[42%_55%]'],
] as const;

const control = 'grid size-11 place-items-center rounded-full border border-white/50 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';

export function HeroFullscreen() {
  const hero = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [displayed, setDisplayed] = useState(0);
  const [ready, setReady] = useState<number[]>([]);
  const activeReady = ready.includes(active);
  // Cached images can finish loading before React attaches the load handler.
  const markLoaded = useCallback((img: HTMLImageElement | null) => {
    if (!img?.complete || !img.naturalWidth) return;
    const index = Number(img.dataset.slide);
    setReady(prev => prev.includes(index) ? prev : [...prev, index]);
  }, []);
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
    if (activeReady) setDisplayed(active);
  }, [active, activeReady]);

  useEffect(() => {
    if (!playing || !visible || !activeReady) return;
    const timer = window.setTimeout(() => setActive(i => (i + 1) % slides.length), 6500);
    return () => window.clearTimeout(timer);
  }, [playing, visible, active, activeReady]);

  function move(step: number) {
    setPlaying(false);
    setActive(i => (i + step + slides.length) % slides.length);
  }

  return (
    <section ref={hero} aria-label="Indiabridge Capital Partners" aria-roledescription="carousel"
      className="sticky top-0 z-[1] flex min-h-[max(75svh,30rem)] flex-col justify-end overflow-hidden bg-[#0b1419] text-white [@media(min-width:810px)]:min-h-[max(100svh,32rem)]">
      {slides.map(([image, , , position], i) => {
        const next = playing && visible && activeReady && i === (active + 1) % slides.length;
        if (i !== active && i !== displayed && !ready.includes(i) && !next) return null;
        return (
          <picture key={image.desktop}>
            <source media="(max-aspect-ratio: 3/4)" srcSet={image.mobile} />
            <source media="(min-width: 1921px), (min-width: 1200px) and (min-resolution: 1.5dppx)" srcSet={image.wide} />
            <img src={image.desktop} alt="" fetchPriority={i === active ? 'high' : 'low'}
              ref={markLoaded} data-slide={i} onLoad={event => markLoaded(event.currentTarget)}
              onError={() => { setPlaying(false); setActive(displayed); }}
              className={`absolute inset-0 size-full object-cover ${position} transition-opacity duration-1000 motion-reduce:transition-none ${displayed === i ? 'opacity-100' : 'opacity-0'}`} />
          </picture>
        );
      })}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/75 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[min(100%,32rem)] bg-[linear-gradient(to_top,rgba(5,16,26,0.8),rgba(5,16,26,0.60)_52%,transparent)] [@media(min-width:810px)]:h-[min(100%,38rem)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto grid max-w-page-frame grid-cols-3 px-page">
        <div className="col-start-2 border-x border-white/15" />
      </div>
      <div className="relative mx-auto w-full max-w-[1700px] px-page pb-8 pt-28 [@media(min-width:810px)]:pb-16">
        <h1 className="sr-only">Indiabridge Capital Partners</h1>
        <div aria-live={playing ? 'off' : 'polite'} className="grid">
          {slides.map(([image, title, subtitle], i) => (
            <div key={image.desktop} aria-hidden={displayed !== i}
              className={`col-start-1 row-start-1 self-end transition-opacity duration-500 motion-reduce:transition-none ${displayed === i ? 'opacity-100 delay-500 motion-reduce:delay-0' : 'pointer-events-none opacity-0'}`}>
              <div aria-hidden="true" className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] [@media(min-width:810px)]:text-base">
                <span className="size-2.5 rounded-full bg-accent" />Indiabridge Capital Partners
              </div>
              <h2 className="text-balance text-[clamp(2rem,9.1vw,2.75rem)] font-medium leading-none tracking-[-0.05em] [backface-visibility:hidden] [@media(min-width:810px)]:text-[clamp(2.75rem,6vw,5.875rem)]">{title}</h2>
              <p className="mt-4 max-w-3xl text-balance text-lg leading-snug [@media(min-width:810px)]:text-2xl">{subtitle}</p>
            </div>
          ))}
        </div>
        <div className="mt-9 flex items-center gap-2" onFocus={event => {
          if (event.target.matches(':focus-visible')) setPlaying(false);
        }}>
          <button type="button" className={control} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(value => !value)}>
            {playing ? <Pause size={17} /> : <Play size={17} />}
          </button>
          <span className="mx-3 text-sm tabular-nums">0{displayed + 1} / 0{slides.length}</span>
          <button type="button" className={control} aria-label="Previous slide" onClick={() => move(-1)}><ArrowLeft size={20} /></button>
          <button type="button" className={control} aria-label="Next slide" onClick={() => move(1)}><ArrowRight size={20} /></button>
        </div>
      </div>
    </section>
  );
}
