import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from '../../lib/router';
import { MEDIA } from '../../data/media';

export function HeroSection() {
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      const y = Math.min(window.scrollY, 700);
      setScrollOffset(y * 0.12);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      aria-label="Hero — Heavy Lifting & Crane Rental"
      className="relative min-h-[calc(100vh-112px)] w-full overflow-hidden bg-black text-white"
    >
      {/* Full-Bleed Monochrome Industrial Crane Photograph with subtle compositor-only scroll parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={MEDIA.infrastructureCrane}
          alt="Full-bleed black and white architectural photograph of heavy lattice cranes lifting a massive bridge girder"
          referrerPolicy="no-referrer"
          loading="eager"
          style={{ transform: `translate3d(0, ${scrollOffset}px, 0) scale(1.06)` }}
          className="photo-monochrome h-full w-full object-cover object-center will-change-transform"
        />
        {/* Measured multi-stop scrim guaranteeing > 7:1 contrast for lower-left typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-black/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/75 via-transparent to-black/70"
        />
      </div>

      {/* Signature Pale-Lime (#D6F1A7) & Deep-Olive (#202E07) Architectural Engineering Overlay */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 820"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Outer architectural datum frame */}
        <line x1="64" y1="36" x2="1376" y2="36" stroke="#D6F1A7" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="64" y1="36" x2="64" y2="784" stroke="#D6F1A7" strokeOpacity="0.22" strokeWidth="1" />

        {/* Animated Vertical Crane Cable Line descending into lifting axis */}
        <line
          x1="780"
          y1="0"
          x2="780"
          y2="468"
          stroke="#D6F1A7"
          strokeWidth="1.5"
          className="animate-cable-draw"
        />
        {/* Secondary parallel hoist cable */}
        <line
          x1="790"
          y1="0"
          x2="790"
          y2="468"
          stroke="#D6F1A7"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="6 6"
          className="animate-dash-flow"
        />
        {/* Geometric Lifting Hook / Load-Axis Reticle */}
        <g className="animate-plumb">
          <rect x="769" y="468" width="32" height="14" fill="#202E07" stroke="#D6F1A7" strokeWidth="1.5" />
          <path
            d="M 785 482 L 785 497 C 785 505 776 508 773 502"
            fill="none"
            stroke="#D6F1A7"
            strokeWidth="1.8"
          />
          <circle cx="785" cy="475" r="2.2" fill="#D6F1A7" />
        </g>

        {/* Subtle diagonal boom reference geometry */}
        <line
          x1="140"
          y1="784"
          x2="780"
          y2="144"
          stroke="#D6F1A7"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="5 7"
        />

        {/* Pale-lime directional markers along left datum */}
        <path d="M 56 144 L 72 144 M 64 136 L 64 152" stroke="#D6F1A7" strokeWidth="1.4" />
        <path d="M 56 468 L 72 468 M 64 460 L 64 476" stroke="#D6F1A7" strokeWidth="1.4" />
      </svg>

      {/* Deep-Olive Top Architectural Corner Framing Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-2 w-48 bg-[#202E07] border-b border-r border-[#D6F1A7]/50"
      />

      {/* Slim Vertical Left Rail Label: "ENGINEERED FOR HEAVY OPERATIONS" */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 hidden -translate-y-1/2 xl:flex flex-col items-center gap-4"
      >
        <span className="h-12 w-px bg-[#D6F1A7]/60" />
        <span
          className="font-mono text-[10px] tracking-[0.26em] text-[#D6F1A7]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          ENGINEERED FOR HEAVY OPERATIONS
        </span>
        <span className="h-12 w-px bg-[#D6F1A7]/60" />
      </div>

      {/* Main Architectural Hero Grid: Lower-Left Monumental Headline + Narrow Vertical Right Information Panel */}
      <div className="relative mx-auto flex min-h-[calc(100vh-112px)] max-w-[1440px] flex-col justify-between px-5 pt-10 pb-8 sm:px-8 lg:px-14 lg:pt-14 lg:pb-12">
        {/* Top Technical Measurement Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
          <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.14em] text-[#D6F1A7]">
            <span>ELEVATION DATUM 00</span>
            <span aria-hidden="true" className="text-[#404040]">/</span>
            <span className="text-[#E9EBE5]">ARCHITECTURAL INDUSTRIAL LIFTING</span>
          </div>
          <div className="hidden items-center gap-4 font-mono text-[11px] tracking-[0.14em] text-[#A6A9A1] sm:flex">
            <span>HOIST AXIS: VERTICAL</span>
            <span aria-hidden="true" className="text-[#D6F1A7]">+</span>
            <span>LOAD-PATH VERIFIED</span>
          </div>
        </div>

        {/* Bottom Asymmetric Composition */}
        <div className="mt-auto grid grid-cols-1 items-end gap-8 pt-16 lg:grid-cols-12 lg:gap-10 lg:pt-24">
          {/* Lower-Left Oversized White Typographic Composition */}
          <div className="lg:col-span-8">
            <div className="mb-5 inline-flex items-center gap-3 bg-[#202E07] px-3.5 py-1.5 border border-[#D6F1A7]/40">
              <span className="h-1.5 w-4 bg-[#D6F1A7]" aria-hidden="true" />
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#D6F1A7]">
                BUILT FOR THE WEIGHT OF PROGRESS
              </span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl lg:text-[72px] xl:text-[82px]">
              WE LIFT.
              <br />
              WE MOVE.
              <br />
              WE MAKE PROGRESS{' '}
              <span className="text-[#D6F1A7]">POSSIBLE.</span>
            </h1>

            <div className="mt-8 flex items-center gap-5 font-mono text-xs text-[#E9EBE5]">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('application-index');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-[#D6F1A7] transition-colors hover:text-white"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
                <span>SCROLL TO APPLICATION INDEX</span>
              </button>
              <span className="hidden h-px w-20 bg-white/30 sm:inline-block" aria-hidden="true" />
              <span className="hidden text-[#A6A9A1] sm:inline">01 / 04 CORE APPLICATIONS</span>
            </div>
          </div>

          {/* Right Narrow Vertical Information Panel (Deep Olive + Black Architectural Frame) */}
          <aside className="flex flex-col justify-between border border-[#D6F1A7]/35 bg-black/88 p-6 backdrop-blur-[2px] sm:p-8 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-[#404040] pb-4">
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#D6F1A7]">
                  OPERATIONAL BRIEF
                </span>
                <span className="bg-[#202E07] px-2 py-0.5 font-mono text-[10px] text-[#D6F1A7]">
                  SEC 02
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#E9EBE5] sm:text-[15px]">
                Professional crane rental and heavy lifting support for construction,
                infrastructure, industrial machinery, and complex equipment operations.
              </p>

              {/* Compact engineering scope markers (clean unboxed text) */}
              <div className="mt-6 grid grid-cols-2 gap-y-2 border-t border-[#404040] pt-4 font-mono text-[11px] text-[#A6A9A1]">
                <span>01 · Construction</span>
                <span>02 · Industrial</span>
                <span>03 · Warehousing</span>
                <span>04 · Infrastructure</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <Link
                to="/quote"
                className="flex min-h-[48px] w-full items-center justify-between bg-[#D6F1A7] px-5 py-3.5 text-sm font-semibold text-black transition-colors duration-150 hover:bg-white"
              >
                <span>Request a Project Quote</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('service-navigator');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex min-h-[46px] w-full items-center justify-between border border-[#404040] bg-[#191919] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
              >
                <span>Explore Our Capabilities</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
