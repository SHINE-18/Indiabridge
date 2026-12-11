'use client';

import Link from 'next/link';
import type { MouseEvent, ReactNode } from 'react';
import { usePageTransition } from '@/components/layout/PageTransitionProvider';

export function ProjectCardLink({
  href,
  reveal = true,
  children,
}: {
  href: string;
  reveal?: boolean;
  children: ReactNode;
}) {
  const { navigateTo } = usePageTransition();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={`block group ${
        reveal
          ? 'reveal-on-scroll motion-reduce:!opacity-100 motion-reduce:!transform-none focus-visible:!opacity-100'
          : ''
      }`}
    >
      {children}
    </Link>
  );
}
