import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { ProjectCardLink } from './ProjectCardLink';
import { ProjectsScrollReset } from './ProjectsScrollReset';
import { Footer } from '@/components/layout/Footer';
import { studies } from '@/lib/architecture';
import { siteFacts } from '@/lib/constants';

const ProjectsClient = dynamic(() => import('./ProjectsClient'));

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore architectural studies in form, structure and space.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  if (siteFacts.features.showProjects) return <ProjectsClient />;
  return (
    <div className="animate-project-page-rise motion-reduce:!animate-none">
      <ProjectsScrollReset />
      <main className="relative isolate mx-auto max-w-[1700px] bg-white px-5 pb-24 text-[#111112] [@media(min-width:810px)]:px-8 [@media(min-width:1200px)]:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 -z-10 h-[min(90svh,880px)] w-full [@media(min-width:810px)]:w-2/3">
          <img
            src="/images/wireframe-building-sketch.webp"
            alt=""
            width={1040}
            height={600}
            loading="eager"
            decoding="async"
            className="h-full w-full object-contain object-left-bottom opacity-[0.08]"
          />
        </div>
        <section className="relative grid justify-items-center pt-[110px] text-center">
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/4 right-1/4 -z-10 border-x border-black/[0.045]" />
          <div className="animate-project-headline motion-reduce:!animate-none">
            <p className="mb-6 inline-flex items-center gap-2 text-sm"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#f44332]" />Recent</p>
            <h1 className="mx-auto max-w-[15ch] text-balance text-[clamp(2.65rem,6.6vw,6.25rem)] font-semibold leading-[1.04] tracking-[-0.055em]">Architecture shaped with intention.</h1>
          </div>
          <p className="animate-project-pitch mx-auto mt-6 max-w-[37ch] text-balance text-base leading-snug tracking-tight text-neutral-600 motion-reduce:!animate-none [@media(min-width:810px)]:text-[22px]">We create contemporary architecture rooted in precision, proportion &amp; clarity.</p>
        </section>
        <section aria-label="Featured projects" className="animate-project-grid motion-reduce:!animate-none grid grid-cols-1 gap-x-10 gap-y-14 pt-[110px] [@media(min-width:810px)]:grid-cols-2 [@media(min-width:810px)]:gap-y-16">
          {studies.map((project, idx) => (
            <ProjectCardLink key={project.slug} href={`/projects/${project.slug}`} reveal={idx >= 2}>
              <div className="relative aspect-[1.485] overflow-hidden rounded-lg bg-[#f0f0f2]">
                <img
                  src={project.previewImage}
                  alt=""
                  width={1200}
                  height={808}
                  loading={idx < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02]"
                />
              </div>
              <h2 className="mt-5 text-[clamp(1.65rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.05em]">{project.title}</h2>
              <div className="mt-2 flex flex-wrap gap-1.5 text-sm text-neutral-600">
                {[project.category, project.location].map(label => (
                  <span key={label} className="rounded-full border border-black/10 bg-white px-4 py-1">{label}</span>
                ))}
              </div>
            </ProjectCardLink>
          ))}
        </section>
      </main>
      <Footer projectsIndex />
    </div>
  );
}
