'use client';

import { useLayoutEffect } from 'react';

export function ProjectsScrollReset() {
  useLayoutEffect(() => {
    if (performance.getEntriesByType('navigation').some(entry => (entry as PerformanceNavigationTiming).type === 'reload')) {
      window.scrollTo(0, 0);
    }
  }, []);

  return null;
}
