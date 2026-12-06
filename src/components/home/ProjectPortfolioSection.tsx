import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES, ProjectCategory } from '../../data/projects';
import { Link } from '../../lib/router';
import { EngineeringPhoto } from '../EngineeringPhoto';

export function ProjectPortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');

  const filtered =
    activeFilter === 'All'
      ? PROJECTS.slice(0, 4)
      : PROJECTS.filter((p) => p.category === activeFilter);

  const featuredLandscape = filtered[0] || PROJECTS[0];
  const featuredVertical = filtered[1] || null;
  const featuredFullWidth = filtered[2] || null;
  const featuredDetail = filtered[3] || null;

  return (
    <section
      id="project-portfolio"
      aria-labelledby="project-portfolio-heading"
      className="bg-white py-20 text-black lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Heading + Transparent Publication Notice */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-black pb-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#D6F1A7] border border-[#202E07]/25" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#202E07]">
                09 · PROJECT PORTFOLIO · WORK IN MOTION
              </span>
            </div>
            <h2
              id="project-portfolio-heading"
              className="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.025em] text-black sm:text-5xl lg:text-[54px]"
            >
              SEE THE OPERATIONS BEHIND THE OUTCOME.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border border-black px-5 py-3 text-xs font-semibold text-black transition-colors hover:bg-black hover:text-white"
            >
              <span>All Project Entries</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Interactive Category Filter Buttons (functional segmented controls) */}
        <div
          role="group"
          aria-label="Filter projects by application category"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setActiveFilter('All')}
            aria-pressed={activeFilter === 'All'}
            className={`min-h-[40px] border px-4 py-2 font-mono text-xs transition-colors whitespace-nowrap ${
              activeFilter === 'All'
                ? 'border-[#202E07] bg-[#202E07] text-[#D6F1A7]'
                : 'border-[#E9EBE5] bg-[#F8F9F6] text-[#404040] hover:border-black hover:text-black'
            }`}
          >
            All Categories
          </button>
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                aria-pressed={active}
                className={`min-h-[40px] border px-4 py-2 font-mono text-xs transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#202E07] bg-[#202E07] text-[#D6F1A7]'
                    : 'border-[#E9EBE5] bg-[#F8F9F6] text-[#404040] hover:border-black hover:text-black'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* ASYMMETRICAL ARCHITECTURAL PORTFOLIO LAYOUT */}
        <div className="mt-10 space-y-10">
          {/* ROW 1: One Large Landscape Photograph (8 cols) + One Narrow Vertical Photograph (4 cols) */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Large Landscape Entry */}
            <Link
              to={`/projects/${featuredLandscape.slug}`}
              className={`group flex flex-col border border-[#E9EBE5] bg-[#F8F9F6] transition-colors hover:border-black ${
                featuredVertical ? 'lg:col-span-8' : 'lg:col-span-12'
              }`}
            >
              <EngineeringPhoto
                src={featuredLandscape.primaryImage}
                alt={featuredLandscape.primaryAlt}
                indexNumber={`PROJ ${featuredLandscape.number}`}
                datumCode={featuredLandscape.category.toUpperCase()}
                overlayStyle="vector"
                className="aspect-[16/10] w-full"
              />
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#404040]">
                    <span className="font-semibold text-[#202E07]">
                      {featuredLandscape.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredLandscape.location}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-black group-hover:text-[#202E07] sm:text-3xl">
                    {featuredLandscape.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#404040]">
                    {featuredLandscape.shortDescription}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E9EBE5] pt-4">
                  <span className="font-mono text-[11px] text-[#404040]">
                    {featuredLandscape.statusNotice}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-black group-hover:text-[#202E07]">
                    <span>View Operational Scope</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Narrow Vertical Entry */}
            {featuredVertical && (
              <Link
                to={`/projects/${featuredVertical.slug}`}
                className="group flex flex-col border border-[#E9EBE5] bg-[#F8F9F6] transition-colors hover:border-black lg:col-span-4"
              >
                <EngineeringPhoto
                  src={featuredVertical.primaryImage}
                  alt={featuredVertical.primaryAlt}
                  indexNumber={`PROJ ${featuredVertical.number}`}
                  datumCode={featuredVertical.category.toUpperCase()}
                  overlayStyle="datum"
                  className="aspect-[3/4] w-full lg:h-[420px] lg:aspect-auto"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-[#202E07]">
                      {featuredVertical.category}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold leading-snug text-black group-hover:text-[#202E07]">
                      {featuredVertical.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#404040]">
                      {featuredVertical.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#E9EBE5] pt-4">
                    <span className="font-mono text-[10px] text-[#404040]">
                      {featuredVertical.location}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#202E07]" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            )}
          </div>

          {/* ROW 2: One Full-Width Industrial Photograph */}
          {featuredFullWidth && (
            <Link
              to={`/projects/${featuredFullWidth.slug}`}
              className="group block border border-black bg-black text-white"
            >
              <div className="relative">
                <EngineeringPhoto
                  src={featuredFullWidth.primaryImage}
                  alt={featuredFullWidth.primaryAlt}
                  indexNumber={`PROJ ${featuredFullWidth.number}`}
                  overlayStyle="frame"
                  scrim="bottom"
                  className="aspect-[16/9] w-full lg:aspect-[21/9]"
                />
                <div className="p-6 sm:p-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex lg:items-end lg:justify-between lg:p-10">
                  <div className="max-w-2xl">
                    <span className="inline-block bg-[#202E07] px-2.5 py-1 font-mono text-[11px] text-[#D6F1A7]">
                      {featuredFullWidth.category} · {featuredFullWidth.location}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-extrabold text-white group-hover:text-[#D6F1A7] sm:text-4xl">
                      {featuredFullWidth.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#E9EBE5]">
                      {featuredFullWidth.shortDescription}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 bg-[#D6F1A7] px-5 py-3 text-xs font-semibold text-black lg:mt-0">
                    <span>Inspect Project Dossier</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* ROW 3: Editorial Transparency Statement + One Smaller Detail Photograph */}
          {featuredDetail && (
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between border border-[#E9EBE5] bg-[#EDF3E4] p-8 lg:col-span-6">
                <div>
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                    DOCUMENTATION INTEGRITY
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-black sm:text-3xl">
                    Authentic Operational Records Over Fabricated Claims.
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#404040] sm:text-base">
                    All case-study records displayed in this portfolio are structured as verified
                    publication placeholders until client-approved project details, exact site
                    locations, and authentic operation photographs are authorised for release.
                  </p>
                </div>
                <div className="mt-8 border-t border-[#202E07]/20 pt-5">
                  <Link
                    to="/quote"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#202E07] hover:text-black"
                  >
                    <span>Request Relevant Project References on Enquiry</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <Link
                to={`/projects/${featuredDetail.slug}`}
                className="group grid grid-cols-1 border border-[#E9EBE5] bg-white transition-colors hover:border-black sm:grid-cols-12 lg:col-span-6"
              >
                <div className="sm:col-span-6">
                  <EngineeringPhoto
                    src={featuredDetail.primaryImage}
                    alt={featuredDetail.primaryAlt}
                    indexNumber={`PROJ ${featuredDetail.number}`}
                    overlayStyle="minimal"
                    className="aspect-[4/3] h-full w-full sm:aspect-auto"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-6">
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-[#202E07]">
                      {featuredDetail.category}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold leading-snug text-black group-hover:text-[#202E07]">
                      {featuredDetail.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-[#404040] sm:text-sm">
                      {featuredDetail.shortDescription}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#202E07]">
                    <span>VIEW DETAIL</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
