import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  ProjectCategory,
  getProjectBySlug,
} from '../data/projects';
import { getServiceBySlug } from '../data/services';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';
import { EngineeringPhoto } from '../components/EngineeringPhoto';
import { FinalConversionBanner } from '../components/FinalConversionBanner';
import { NotFoundPage } from './UtilityPages';

export function ProjectsIndexPage() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  usePageSEO({
    title: 'Project Portfolio | Crane Lifting Operations — Kronvex',
    description:
      'Review representative heavy lifting, machinery movement, structural installation, and infrastructure crane support project dossiers.',
  });

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <main>
      <section className="bg-black py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                PROJECT PORTFOLIO · WORK IN MOTION
              </span>
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.02] text-white sm:text-6xl">
              SEE THE OPERATIONS BEHIND THE OUTCOME.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A6A9A1]">
              Each entry below documents operational scope across our six core lifting categories.
              Client-approved project names and site addresses are published strictly upon
              authorisation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 text-black lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          {/* Category Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2 border-b border-[#E9EBE5] pb-8"
          >
            <button
              type="button"
              onClick={() => setFilter('All')}
              aria-pressed={filter === 'All'}
              className={`min-h-[40px] border px-4 py-2 font-mono text-xs transition-colors ${
                filter === 'All'
                  ? 'border-[#202E07] bg-[#202E07] text-[#D6F1A7]'
                  : 'border-[#E9EBE5] bg-[#F8F9F6] text-[#404040] hover:border-black'
              }`}
            >
              All Entries ({PROJECTS.length})
            </button>
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`min-h-[40px] border px-4 py-2 font-mono text-xs transition-colors ${
                  filter === cat
                    ? 'border-[#202E07] bg-[#202E07] text-[#D6F1A7]'
                    : 'border-[#E9EBE5] bg-[#F8F9F6] text-[#404040] hover:border-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleProjects.map((project, idx) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className={`group flex flex-col border border-[#E9EBE5] bg-[#F8F9F6] transition-colors hover:border-black ${
                  idx === 0 && visibleProjects.length > 2 ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                <div className={idx === 0 && visibleProjects.length > 2 ? 'lg:col-span-7' : ''}>
                  <EngineeringPhoto
                    src={project.primaryImage}
                    alt={project.primaryAlt}
                    indexNumber={`PROJ ${project.number}`}
                    datumCode={project.category.toUpperCase()}
                    overlayStyle={idx % 2 === 0 ? 'vector' : 'datum'}
                    className="aspect-[16/10] h-full w-full"
                  />
                </div>
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    idx === 0 && visibleProjects.length > 2 ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#404040]">
                      <span className="font-semibold text-[#202E07]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-bold text-black group-hover:text-[#202E07]">
                      {project.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#404040]">
                      {project.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#E9EBE5] pt-4">
                    <span className="font-mono text-[10px] text-[#404040]">
                      {project.statusNotice}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#202E07]" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalConversionBanner />
    </main>
  );
}

export function ProjectDetailPage({ slug }: { slug: string }) {
  const project = getProjectBySlug(slug);

  usePageSEO({
    title: project ? `${project.title} | Project Portfolio — Kronvex` : 'Project Not Found',
    description: project ? project.shortDescription : 'Project dossier could not be located.',
  });

  if (!project) return <NotFoundPage />;

  const relatedService = getServiceBySlug(project.relatedServiceSlug);

  return (
    <main>
      <section className="bg-black py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#D6F1A7] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ALL PROJECT ENTRIES</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-block bg-[#202E07] px-3 py-1 font-mono text-xs text-[#D6F1A7]">
                PROJ {project.number} · {project.category.toUpperCase()}
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.03] text-white sm:text-5xl">
                {project.title}
              </h1>
            </div>
            <div className="border border-[#404040] bg-[#191919] p-5 lg:col-span-4">
              <p className="font-mono text-[10px] tracking-wider text-[#D6F1A7]">
                PUBLICATION STATUS
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#E9EBE5]">{project.statusNotice}</p>
              <p className="mt-2 font-mono text-[11px] text-[#A6A9A1]">{project.location}</p>
            </div>
          </div>

          <div className="mt-10">
            <EngineeringPhoto
              src={project.primaryImage}
              alt={project.primaryAlt}
              indexNumber={`PROJ ${project.number}`}
              datumCode={project.category.toUpperCase()}
              overlayStyle="frame"
              priority
              className="aspect-[16/9] w-full border border-[#404040]"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-black lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                OPERATIONAL SCOPE OVERVIEW
              </span>
              <p className="mt-4 text-lg leading-relaxed text-black">{project.shortDescription}</p>

              <div className="mt-10 border-t border-black pt-8">
                <h2 className="font-display text-2xl font-extrabold text-black">
                  Execution Sequence &amp; Lift Scope
                </h2>
                <ul className="mt-5 divide-y divide-[#E9EBE5] border-y border-[#E9EBE5]">
                  {project.operationalScope.map((stepText, idx) => (
                    <li key={stepText} className="flex items-start gap-4 py-4 text-sm text-[#404040] sm:text-base">
                      <span className="font-mono text-xs font-semibold text-[#202E07]">0{idx + 1}</span>
                      <span>{stepText}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Additional Project Photographs */}
              {project.galleryImages.length > 0 && (
                <div className="mt-12">
                  <h2 className="font-display text-2xl font-extrabold text-black">
                    Additional Operational Perspectives
                  </h2>
                  <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {project.galleryImages.map((img, idx) => (
                      <figure key={idx} className="border border-[#E9EBE5] bg-[#F8F9F6]">
                        <EngineeringPhoto
                          src={img.src}
                          alt={img.alt}
                          overlayStyle="minimal"
                          className="aspect-[4/3] w-full"
                        />
                        <figcaption className="p-4 font-mono text-[11px] text-[#404040]">
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="space-y-8 lg:col-span-5">
              <div className="border border-black bg-[#F8F9F6] p-6 sm:p-8">
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                  PLANNING &amp; COORDINATION HIGHLIGHTS
                </span>
                <ul className="mt-5 space-y-4">
                  {project.planningHighlights.map((item) => (
                    <li key={item} className="border-b border-[#E9EBE5] pb-3 text-sm text-black">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {relatedService && (
                <div className="border border-[#202E07] bg-[#202E07] p-6 text-white sm:p-8">
                  <span className="font-mono text-xs tracking-[0.14em] text-[#D6F1A7]">
                    ASSOCIATED CRANE SERVICE
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    {relatedService.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#EDF3E4]/85">{relatedService.shortExplanation}</p>
                  <div className="mt-6 flex flex-col gap-3">
                    <Link
                      to={`/services/${relatedService.slug}`}
                      className="inline-flex min-h-[44px] items-center justify-between border border-[#D6F1A7]/40 px-4 py-2.5 text-xs font-semibold text-[#D6F1A7] hover:bg-black"
                    >
                      <span>Open Service Details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/quote?service=${encodeURIComponent(relatedService.enquiryLabel)}`}
                      className="inline-flex min-h-[44px] items-center justify-between bg-[#D6F1A7] px-4 py-2.5 text-xs font-semibold text-black hover:bg-white"
                    >
                      <span>Plan a Similar Operation</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      <FinalConversionBanner preselectedService={relatedService?.enquiryLabel} />
    </main>
  );
}
