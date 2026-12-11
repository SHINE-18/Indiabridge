'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePageTransition } from './PageTransitionProvider';
import { siteFacts } from '@/lib/constants';

function RollingText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`relative overflow-hidden inline-flex flex-col h-[1.3em] leading-[1.3em] ${className}`}>
      <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full will-change-transform">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-full group-hover:translate-y-0 will-change-transform"
      >
        {children}
      </span>
    </span>
  );
}

const FOOTER_CONTACT_CHANNELS = [
  { label: 'General & Advisory', email: siteFacts.contact.generalEmail },
  { label: 'Mandates & Partnerships', email: siteFacts.contact.partnersEmail },
] as const;

const FOOTER_SOCIAL_LINKS = [
  { label: 'LinkedIn', href: siteFacts.socials.linkedin },
  { label: 'Twitter (X)', href: siteFacts.socials.twitter },
] as const;

export function Footer({ projectsIndex = false }: { projectsIndex?: boolean }) {
  const { navigateTo } = usePageTransition();

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <footer
      className="w-full bg-[#111112] text-white pt-10 sm:pt-12 md:pt-14 pb-2.5 border-t border-white/10 overflow-hidden min-h-[80vh] flex flex-col justify-between relative z-10"
      style={{
        fontFamily: 'Inter, "Inter Fallback", var(--font-inter), sans-serif',
        backgroundImage: "url('/images/footer-grid-pattern.png')",
        backgroundRepeat: 'repeat',
        backgroundPosition: 'top left',
      }}
    >
      <div className="w-full max-w-page-frame mx-auto px-page flex flex-col justify-between flex-1 relative z-10">
        {/* Top 3-Column Grid with Full-Height Connecting Vertical Hairline Dividers */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[33%_35.5%_1fr] border-b border-white/10 flex-1 ${projectsIndex ? 'max-[1199px]:!flex max-[1199px]:flex-col max-[1199px]:[&>div]:!border-r-0 max-[1199px]:[&>div]:!px-0 max-[1199px]:[&>div+div]:border-t' : ''}`}>
          {/* Part 1: Bio & Vision */}
          <div className="flex flex-col justify-start gap-6 sm:gap-8 pr-6 md:pr-10 lg:pr-14 pt-5 sm:pt-6 md:pt-7 lg:pt-8 pb-7 sm:pb-9 md:pb-11 lg:pb-12 border-b md:border-b-0 md:col-span-2 lg:col-span-1 md:border-b lg:border-b-0 md:border-r-0 lg:border-r border-white/10">
            <p className="text-white/60 text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] font-normal max-w-md">
              We partner with global manufacturers to execute India entry with precision, bridging strategy,
              engineering, and operations to deliver stable, scalable industrial outcomes.
            </p>
            <div className="text-[17px] sm:text-[19px] lg:text-[21px] font-normal tracking-[-0.02em] text-white leading-[1.35]">
              Let&apos;s build something<br />great. Get in touch today!
            </div>

            {/* Legal Registration Information Placeholder */}
            <div className="pt-4 border-t border-white/10 text-[11px] text-white/40 font-mono leading-relaxed">
              <div>{siteFacts.brand.legalName}</div>
              <div>Entity Status: Advisory & Industrial Governance</div>
              {/* TODO(client): confirm corporate identification number (CIN / LLPIN) */}
              <div className="text-white/30 text-[10px] mt-0.5">
                CIN / Registration: {siteFacts.legal.indiaRegistrationNumber}
              </div>
            </div>
          </div>

          {/* Part 2: Direct Contact, Operations HQ & Conditional Socials */}
          <div className="flex flex-col justify-start gap-6 sm:gap-8 px-0 md:pl-0 lg:pl-6 md:pr-6 lg:pr-8 pt-6 sm:pt-6 md:pt-7 lg:pt-8 pb-7 sm:pb-9 md:pb-11 lg:pb-12 border-b md:border-b-0 md:col-span-1 md:border-r border-white/10">
            <div>
              <div className="text-[13px] sm:text-[14px] lg:text-[15px] font-normal tracking-[-0.01em] text-white/50 mb-2.5 sm:mb-3">
                Let&apos;s talk
              </div>
              <div className="flex flex-col gap-2.5 text-[16px] sm:text-[17px] lg:text-[18px] xl:text-[19px] font-normal tracking-[-0.02em] text-white break-words">
                {FOOTER_CONTACT_CHANNELS.map(({ label, email }) => (
                  <div key={email} className="flex flex-col gap-0.5">
                    <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-white/40">
                      {label}
                    </span>
                    <a
                      href={`mailto:${email}`}
                      className="group w-fit max-w-full inline-block hover:text-white/80 transition-colors"
                    >
                      <RollingText>{email}</RollingText>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {siteFacts.addresses.indiaHq.isConfirmed && (
              <div>
                <div className="text-[13px] sm:text-[14px] lg:text-[15px] font-normal tracking-[-0.01em] text-white/50 mb-2.5 sm:mb-3">
                  {siteFacts.addresses.indiaHq.title}
                </div>
                <address className="not-italic text-[15px] sm:text-[16px] lg:text-[17px] font-normal tracking-[-0.01em] text-white/85 leading-[1.55]">
                  {siteFacts.addresses.indiaHq.street},<br />
                  {[
                    siteFacts.addresses.indiaHq.city,
                    siteFacts.addresses.indiaHq.region,
                    siteFacts.addresses.indiaHq.postalCode,
                    siteFacts.addresses.indiaHq.country,
                  ]
                    .filter(Boolean)
                    .join(', ')}
                </address>
              </div>
            )}

            {(projectsIndex || siteFacts.features.showSocials) && (
              <div>
                <div className="text-[13px] sm:text-[14px] lg:text-[15px] font-normal tracking-[-0.01em] text-white/50 mb-2.5 sm:mb-3">
                  Follow our socials
                </div>
                <div className="flex flex-col gap-1.5 text-[16px] sm:text-[17px] lg:text-[18px] xl:text-[19px] font-normal tracking-[-0.02em] text-white">
                  {FOOTER_SOCIAL_LINKS.map(({ label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group w-fit inline-block hover:text-white/80 transition-colors"
                    >
                      <RollingText>{label}</RollingText>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Part 3: Navigation Menu */}
          <div className="flex flex-col justify-start pl-0 md:pl-8 lg:pl-5 pt-6 sm:pt-6 md:pt-7 lg:pt-8 pb-7 sm:pb-9 md:pb-11 lg:pb-12 md:col-span-1">
            <div>
              <div className="text-[13px] sm:text-[14px] lg:text-[15px] font-normal tracking-[-0.01em] text-white/50 mb-2.5 sm:mb-3">
                Nav menu
              </div>
              <nav aria-label="Footer Navigation" className="flex flex-col gap-2 text-[16px] sm:text-[17px] lg:text-[18px] xl:text-[19px] font-normal tracking-[-0.02em] text-white">
                <Link
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="group w-fit inline-block hover:text-white/80 transition-colors"
                >
                  <RollingText>Home</RollingText>
                </Link>
                <Link
                  href="/projects"
                  onClick={(e) => handleLinkClick(e, '/projects')}
                  className="group w-fit inline-block hover:text-white/80 transition-colors"
                >
                  <RollingText>Projects</RollingText>
                </Link>
                <Link
                  href="/values"
                  onClick={(e) => handleLinkClick(e, '/values')}
                  className="group w-fit inline-block hover:text-white/80 transition-colors"
                >
                  <RollingText>Values</RollingText>
                </Link>
                <Link
                  href="/blog"
                  onClick={(e) => handleLinkClick(e, '/blog')}
                  className="group w-fit inline-block hover:text-white/80 transition-colors"
                >
                  <RollingText>Blog</RollingText>
                </Link>
                <Link
                  href="/about"
                  onClick={(e) => handleLinkClick(e, '/about')}
                  className="group w-fit inline-block hover:text-white/80 transition-colors"
                >
                  <RollingText>About us</RollingText>
                </Link>
                <Link
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="group w-fit inline-block hover:text-white/80 transition-colors"
                >
                  <RollingText>Contact</RollingText>
                </Link>
              </nav>

              {/* Legal & Compliance Links */}
              <div className="mt-6 pt-4 border-t border-white/10 flex flex-col gap-1.5 text-[11px] font-mono uppercase tracking-[0.1em] text-white/45">
                <Link href="/privacy" className="hover:text-white transition-colors w-fit">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-white transition-colors w-fit">
                  Terms of Engagement
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Brand Row: Colossal Wordmark Perfectly Aligned with Footer */}
        <div className="w-full pt-6 sm:pt-8 md:pt-10 pb-5 md:pb-7 grid grid-cols-1 [@media(min-width:1200px)]:grid-cols-[16.5%_minmax(0,1fr)] items-center gap-[2%]">
          <Image
            src="/images/service-03-bot-stabilization.webp"
            alt=""
            width={1200}
            height={800}
            sizes="(min-width: 1680px) 264px, 16.5vw"
            loading="lazy"
            className="hidden [@media(min-width:1200px)]:block w-full h-auto rounded-sm"
          />
          <div className="min-w-0 [container-type:inline-size]">
            <p
              className="framer-text w-full text-center text-[clamp(1.5rem,15.5cqi,232px)] [@media(min-width:1200px)]:text-[clamp(1.5rem,16.8cqi,270px)] font-semibold text-white select-none whitespace-nowrap !leading-[0.84] tracking-[-0.055em] pb-[0.02em] [backface-visibility:hidden]"
              style={{
                fontFamily: 'Inter, "Inter Fallback", var(--font-inter), sans-serif',
                fontFeatureSettings: "'cv05' on, 'cv11' on",
              }}
              aria-label={siteFacts.brand.shortName.toUpperCase()}
            >
              {siteFacts.brand.shortName.toUpperCase()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
