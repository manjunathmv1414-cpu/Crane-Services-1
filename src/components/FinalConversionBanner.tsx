import React from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { Link } from '../lib/router';
import { MEDIA, COMPANY_INFO } from '../data/media';

interface FinalConversionBannerProps {
  preselectedService?: string;
}

export function FinalConversionBanner({ preselectedService }: FinalConversionBannerProps) {
  const quotePath = preselectedService
    ? `/quote?service=${encodeURIComponent(preselectedService)}`
    : '/quote';

  return (
    <section
      aria-label="Project Quote Conversion"
      className="relative overflow-hidden bg-black text-white"
    >
      {/* Full-width monochrome crane photography backdrop */}
      <div className="absolute inset-0">
        <img
          src={MEDIA.infrastructureCrane}
          alt="Monochrome industrial photograph of heavy cranes lifting a structural girder"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="photo-monochrome h-full w-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/75"
        />
      </div>

      {/* Animated Pale-Lime Engineering Tension Lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <line
          x1="0"
          y1="88"
          x2="1440"
          y2="88"
          stroke="#D6F1A7"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <line
          x1="140"
          y1="0"
          x2="140"
          y2="520"
          stroke="#D6F1A7"
          strokeOpacity="0.25"
          strokeWidth="1"
          className="animate-dash-flow"
        />
        <line
          x1="980"
          y1="0"
          x2="1320"
          y2="520"
          stroke="#D6F1A7"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
      </svg>

      {/* Overlaid Large Deep-Olive (#202E07) Asymmetrical Geometric Panel */}
      <div className="relative mx-auto max-w-[1440px] px-5 py-20 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="bg-eng-grid-olive relative border border-[#D6F1A7]/35 bg-[#202E07]/95 p-8 sm:p-12 lg:col-span-8 lg:p-16">
            {/* Corner architectural tick */}
            <div className="mb-6 flex items-center justify-between border-b border-[#D6F1A7]/25 pb-4">
              <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                PROJECT DISPATCH &amp; LIFT COORDINATION
              </span>
              <span className="font-mono text-xs text-[#E9EBE5] tabular-nums">13 / 14</span>
            </div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.04]">
              YOUR NEXT BIG MOVE{' '}
              <span className="text-[#D6F1A7]">STARTS HERE.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#EDF3E4] sm:text-lg">
              Tell us what your project needs to lift, move, or position. Our team is ready to
              discuss the crane rental support required for your operation.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to={quotePath}
                className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#D6F1A7] px-7 py-3.5 text-sm font-semibold text-black transition-colors duration-150 hover:bg-white"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center gap-2.5 border border-white/60 bg-transparent px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
              >
                <span>Contact Our Team</span>
              </Link>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 px-3 font-mono text-xs text-[#D6F1A7] tabular-nums hover:underline"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Structural Counterweight Datum Box */}
          <div className="hidden flex-col justify-end lg:col-span-4 lg:flex lg:pl-8">
            <div className="border border-[#404040] bg-black/85 p-6 backdrop-blur-[2px]">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#D6F1A7]">
                DIRECT ENQUIRY BRIEF
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#E9EBE5]">
                Have site photos, load dimensions, or engineering drawings ready? Attach them
                directly in our Project Enquiry Terminal for faster assessment.
              </p>
              <Link
                to="/quote"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[#D6F1A7] hover:underline"
              >
                <span>Open Enquiry Terminal</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
