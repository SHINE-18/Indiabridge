'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';

interface PageTransitionContextType {
  navigateTo: (href: string) => void;
  isTransitioning: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextType>({
  navigateTo: () => {},
  isTransitioning: false,
});

export const usePageTransition = () => useContext(PageTransitionContext);

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<'idle' | 'rising' | 'covered' | 'entering'>('idle');
  const [pageKey, setPageKey] = useState(0);
  const originPathnameRef = useRef<string | null>(null);
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);

  const clearScheduled = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const revealEnteredPage = () => {
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      setPhase('entering');
      const endId = window.setTimeout(() => {
        setPhase('idle');
        originPathnameRef.current = null;
      }, 800);
      timersRef.current.push(endId);
    });
  };

  useEffect(() => clearScheduled, []);

  const navigateTo = (href: string) => {
    if (phase !== 'idle') return;
    clearScheduled();
    originPathnameRef.current = pathname;
    setPhase('rising');

    const cleanHref = href.split('#')[0] || '/';
    const isSamePath = cleanHref === pathname;

    // Start prefetching target route immediately while the curtain rises
    if (!isSamePath) {
      router.prefetch(href);
    }

    // 1. White screen rises from bottom to cover the viewport in 280ms
    const riseId = window.setTimeout(() => {
      setPhase('covered');
      window.scrollTo(0, 0);

      if (isSamePath) {
        setPageKey((k) => k + 1);
        revealEnteredPage();
      } else {
        router.push(href);
        // Safety fallback so an aborted/unchanged route never leaves the curtain stuck
        const fallbackId = window.setTimeout(() => {
          setPhase('idle');
          originPathnameRef.current = null;
        }, 5000);
        timersRef.current.push(fallbackId);
      }
    }, 280);
    timersRef.current.push(riseId);
  };

  // 2. Only reveal AFTER pathname actually switches away from the origin route
  useEffect(() => {
    if (
      phase === 'covered' &&
      originPathnameRef.current !== null &&
      pathname !== originPathnameRef.current
    ) {
      clearScheduled();
      window.scrollTo(0, 0);
      setPageKey((k) => k + 1);
      revealEnteredPage();
    }
  }, [pathname, phase]);

  // 3. Lock scroll during transition phases to ensure rock-solid landing at top
  useEffect(() => {
    if (phase !== 'idle') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [phase]);

  return (
    <PageTransitionContext.Provider value={{ navigateTo, isTransitioning: phase !== 'idle' }}>
      <div key={pageKey} className="relative z-[1] contents">
        {children}
      </div>

      {/* The White Screen Curtain that sweeps up from downside */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 pointer-events-none will-change-transform bg-white ${
          phase === 'rising'
            ? 'z-[250] translate-y-0 transition-transform duration-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
            : phase === 'covered'
            ? 'z-[250] translate-y-0'
            : phase === 'entering'
            ? 'z-[0] translate-y-0'
            : 'z-[250] translate-y-full pointer-events-none'
        }`}
      />
    </PageTransitionContext.Provider>
  );
}
