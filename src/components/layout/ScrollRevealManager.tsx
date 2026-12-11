'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollRevealManager() {
  const pathname = usePathname();

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    if ('IntersectionObserver' in window && revealElements.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
      );

      const rafIds: number[] = [];

      revealElements.forEach((el) => {
        // If already in viewport on load, schedule on the next painted frame so CSS transitions animate smoothly
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          const outerId = requestAnimationFrame(() => {
            const innerId = requestAnimationFrame(() => {
              el.classList.add('is-revealed');
            });
            rafIds.push(innerId);
          });
          rafIds.push(outerId);
        } else {
          observer.observe(el);
        }
      });

      return () => {
        rafIds.forEach((id) => cancelAnimationFrame(id));
        observer.disconnect();
      };
    } else {
      revealElements.forEach((el) => el.classList.add('is-revealed'));
    }
  }, [pathname]);

  return null;
}
