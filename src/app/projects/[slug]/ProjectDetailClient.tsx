'use client';

import React from 'react';
import { ProjectCardLink } from '../ProjectCardLink';
import { Footer } from '@/components/layout/Footer';

export interface ProjectDetail {
  slug: string;
  title: string;
  category: string;
  date: string;
  client: string;
  completed: string;
  location: string;
  contributors: string;
  previewImage: string;
  overviewParagraphs: string[];
  gallery: {
    url: string;
    caption: string;
    aspect?: string;
  }[];
}

export interface ProjectSummary {
  slug: string;
  title: string;
  category: string;
  location: string;
  image: string;
}

interface ProjectDetailClientProps {
  project: ProjectDetail;
  relatedProjects: ProjectSummary[];
}

export default function ProjectDetailClient({ project, relatedProjects }: ProjectDetailClientProps) {
  return (
    <>
      <main className="relative bg-white overflow-x-clip text-[#101012]">
        {/* ========================================================= */}
        {/* 1. PROJECT HERO: FULL-WIDTH ~90VH WITH CMS PREVIEW IMAGE  */}
        {/* ========================================================= */}
        <section className="sticky top-0 left-0 flex h-[90svh] min-h-[360px] w-full items-end overflow-hidden bg-[#0b1419] text-white z-[1] animate-project-curtain motion-reduce:!animate-none">
          <div className="absolute inset-0 z-[1] overflow-hidden">
            <img
              src={project.previewImage}
              alt={project.title}
              width={1920}
              height={1080}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/35 to-black/80" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[34.5%] right-[34.5%] z-[2] border-x border-white/20" />
          <div className="relative z-[3] mx-auto w-full max-w-[1700px] px-page pb-[clamp(32px,5vw,80px)]">
            <p className="mb-4 flex items-center gap-5 text-[clamp(16px,1.8vw,26px)] text-white/90 select-none animate-project-detail-headline motion-reduce:!animate-none">
              {project.date && <span className="border-r border-white/40 pr-5">{project.date}</span>}
              {project.category}
            </p>
            <h1
              className="text-[clamp(40px,7.2vw,112px)] font-medium leading-[1.04] tracking-[-0.06em] select-none [backface-visibility:hidden] animate-project-detail-headline motion-reduce:!animate-none"
              style={{
                fontFamily: 'var(--font-inter), sans-serif',
                fontFeatureSettings: "'cv05' on, 'cv11' on",
              }}
            >
              {project.title}
            </h1>
          </div>
        </section>
        <div id="project-details" className="content-curtain relative z-10 !bg-[#f5f5f5]">
          <div className="mx-auto max-w-[1700px] px-page pb-20">
            <div className="grid gap-10 pt-[110px] pb-24 [@media(min-width:810px)]:grid-cols-[1fr_2fr]">
              <section className="reveal-on-scroll motion-reduce:!opacity-100 motion-reduce:!transform-none">
                <h2 className="mb-3 text-2xl tracking-tight">Details</h2>
                <dl className="grid grid-cols-[auto_1fr] gap-x-6 text-[clamp(16px,1.55vw,23px)] leading-relaxed tracking-tight">
                  {Object.entries({ Client: project.client, Completed: project.completed, Location: project.location, Contributors: project.contributors }).map(([label, value]) => (
                    <React.Fragment key={label}><dt className="text-neutral-600">{label}:</dt><dd>{value}</dd></React.Fragment>
                  ))}
                </dl>
              </section>
              <section className="max-w-[60ch] text-[clamp(16px,1.6vw,24px)] leading-relaxed tracking-tight reveal-on-scroll motion-reduce:!opacity-100 motion-reduce:!transform-none">
                <h2 className="mb-3 text-2xl">Overview</h2>
                {project.overviewParagraphs.map(paragraph => <p key={paragraph} className="mb-5 text-neutral-600 last:mb-0">{paragraph}</p>)}
              </section>
            </div>
            <div className="grid gap-5 [@media(min-width:810px)]:grid-cols-2">
              {project.gallery.map(image => (
                <img
                  key={image.url}
                  src={image.url}
                  alt={image.caption}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover reveal-on-scroll motion-reduce:!opacity-100 motion-reduce:!transform-none"
                />
              ))}
            </div>
          </div>
          <section className="relative bg-[#f5f5f5] pt-[110px] pb-24">
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[34.5%] right-[34.5%] border-x border-black/[0.045]" />
            <div className="relative mx-auto max-w-[1700px] px-page">
              <h2 className="mb-12 text-center text-[clamp(40px,5.6vw,88px)] font-medium leading-none tracking-[-0.06em] reveal-on-scroll motion-reduce:!opacity-100 motion-reduce:!transform-none [@media(min-width:810px)]:mb-20">
                More projects
              </h2>
              <div className="grid gap-10 [@media(min-width:810px)]:grid-cols-2">
                {relatedProjects.map(project => (
                  <ProjectCardLink key={project.slug} href={`/projects/${project.slug}`}>
                    <div className="aspect-[1.485] overflow-hidden rounded-[8px]">
                      <img src={project.image} alt="" loading="lazy" className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02]" />
                    </div>
                    <h3 className="mt-5 text-[clamp(26px,3vw,46px)] font-medium leading-tight tracking-[-0.05em]">{project.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-sm text-neutral-600">
                      {[project.category, project.location].map(label => (
                        <span key={label} className="rounded-full border border-black/10 bg-white px-4 py-1">{label}</span>
                      ))}
                    </div>
                  </ProjectCardLink>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}
