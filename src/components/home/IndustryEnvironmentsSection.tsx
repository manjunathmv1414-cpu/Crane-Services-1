import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '../../data/industries';
import { Link } from '../../lib/router';
import { EngineeringPhoto } from '../EngineeringPhoto';

export function IndustryEnvironmentsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.72, 560);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="industry-environments"
      aria-labelledby="industry-environments-heading"
      className="bg-black py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Top Row: Heading + Horizontal Gallery Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#404040] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                08 · INDUSTRY ENVIRONMENTS
              </span>
            </div>
            <h2
              id="industry-environments-heading"
              className="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.025em] text-white sm:text-5xl lg:text-[54px]"
            >
              SUPPORTING THE ENVIRONMENTS WHERE INDUSTRY MOVES.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              aria-label="Scroll industries gallery left"
              className="inline-flex h-12 w-12 items-center justify-center border border-[#404040] bg-[#191919] text-white transition-colors hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              aria-label="Scroll industries gallery right"
              className="inline-flex h-12 w-12 items-center justify-center border border-[#404040] bg-[#191919] text-white transition-colors hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <Link
              to="/industries"
              className="ml-2 inline-flex h-12 items-center gap-2 border border-[#D6F1A7] px-5 font-mono text-xs text-[#D6F1A7] transition-colors hover:bg-[#D6F1A7] hover:text-black whitespace-nowrap"
            >
              <span>ALL SECTORS</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Horizontal Scrolling Full-Bleed Architectural Photographic Gallery */}
      <div className="mt-10 pl-5 lg:pl-10">
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pr-5 pb-4 lg:pr-10"
        >
          {INDUSTRIES.map((industry, index) => {
            // Varied architectural card proportions to avoid identical card clones
            const widthClass =
              index % 3 === 0
                ? 'w-[86vw] sm:w-[540px] lg:w-[620px]'
                : index % 3 === 1
                  ? 'w-[82vw] sm:w-[440px] lg:w-[480px]'
                  : 'w-[84vw] sm:w-[500px] lg:w-[540px]';

            return (
              <Link
                key={industry.id}
                to={`/industries/${industry.slug}`}
                className={`group relative flex shrink-0 snap-start flex-col border border-[#404040] bg-[#191919] transition-colors duration-200 hover:border-[#D6F1A7] ${widthClass}`}
              >
                <div className="relative h-[340px] w-full overflow-hidden sm:h-[410px]">
                  <EngineeringPhoto
                    src={industry.image}
                    alt={industry.imageAlt}
                    indexNumber={industry.number}
                    overlayStyle={index % 2 === 0 ? 'frame' : 'datum'}
                    scrim="bottom"
                    className="h-full w-full"
                  />

                  {/* Deep Olive Sector Label + Oversized Editorial Title Overlay */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <span className="inline-block bg-[#202E07] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#D6F1A7]">
                      {industry.datumTag}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-white transition-colors group-hover:text-[#D6F1A7] sm:text-3xl">
                      {industry.title}
                    </h3>
                  </div>
                </div>

                {/* Minimal Technical Caption Footer */}
                <div className="flex items-center justify-between gap-4 border-t border-[#404040] px-6 py-4">
                  <p className="text-xs leading-relaxed text-[#A6A9A1] sm:text-sm">
                    {industry.caption}
                  </p>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#404040] text-[#D6F1A7] transition-colors group-hover:border-[#D6F1A7] group-hover:bg-[#D6F1A7] group-hover:text-black">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div className="mx-auto mt-6 flex max-w-[1440px] items-center justify-between px-5 font-mono text-[11px] text-[#A6A9A1] lg:px-10">
        <span>06 SUPPORTED INDUSTRIAL ENVIRONMENTS</span>
        <span className="text-[#D6F1A7]">HORIZONTAL GALLERY · SELECT ANY SECTOR</span>
      </div>
    </section>
  );
}
