import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../../lib/router';

interface StageItem {
  number: string;
  title: string;
  description: string;
  deliverable: string;
  stepOffsetClass: string;
  illustration: React.ReactNode;
}

const STAGES: StageItem[] = [
  {
    number: '01',
    title: 'Project Brief',
    description:
      'Understand the customer’s lifting requirement, material or machinery, location, and project objective.',
    deliverable: 'LOAD PROFILE & SCHEDULE SCOPE',
    stepOffsetClass: 'lg:mt-0',
    illustration: (
      <svg viewBox="0 0 120 76" className="h-16 w-28" fill="none" aria-hidden="true">
        <rect x="10" y="10" width="76" height="56" stroke="#202E07" strokeWidth="1.5" />
        <line x1="22" y1="26" x2="72" y2="26" stroke="#404040" strokeWidth="1.2" />
        <line x1="22" y1="38" x2="62" y2="38" stroke="#404040" strokeWidth="1.2" />
        <line x1="22" y1="50" x2="52" y2="50" stroke="#404040" strokeWidth="1.2" />
        <rect x="74" y="34" width="34" height="24" fill="#D6F1A7" stroke="#202E07" strokeWidth="1.4" />
        <path d="M 82 46 L 100 46 M 91 39 L 91 53" stroke="#202E07" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Site and Requirement Review',
    description:
      'Review available load details, site access, working conditions, and equipment requirements.',
    deliverable: 'ACCESS & RADIUS ASSESSMENT',
    stepOffsetClass: 'lg:mt-16',
    illustration: (
      <svg viewBox="0 0 120 76" className="h-16 w-28" fill="none" aria-hidden="true">
        <circle cx="58" cy="40" r="26" stroke="#202E07" strokeWidth="1.4" strokeDasharray="4 4" />
        <circle cx="58" cy="40" r="14" stroke="#202E07" strokeWidth="1.2" />
        <line x1="16" y1="40" x2="100" y2="40" stroke="#404040" strokeWidth="1" />
        <line x1="58" y1="8" x2="58" y2="70" stroke="#404040" strokeWidth="1" />
        <rect x="52" y="34" width="12" height="12" fill="#D6F1A7" stroke="#202E07" strokeWidth="1.4" />
        <line x1="58" y1="40" x2="96" y2="18" stroke="#202E07" strokeWidth="1.8" />
        <circle cx="96" cy="18" r="3.5" fill="#D6F1A7" stroke="#202E07" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Operational Coordination',
    description:
      'Discuss the proposed lifting arrangement, scheduling, and project coordination.',
    deliverable: 'LIFT ARRANGEMENT & TIMING',
    stepOffsetClass: 'lg:mt-32',
    illustration: (
      <svg viewBox="0 0 120 76" className="h-16 w-28" fill="none" aria-hidden="true">
        <line x1="10" y1="62" x2="110" y2="62" stroke="#202E07" strokeWidth="1.5" />
        <rect x="14" y="20" width="28" height="12" fill="#202E07" />
        <rect x="46" y="36" width="32" height="12" fill="#D6F1A7" stroke="#202E07" strokeWidth="1.4" />
        <rect x="82" y="48" width="26" height="10" stroke="#202E07" strokeWidth="1.4" />
        <path d="M 42 26 L 52 26 L 52 36" stroke="#202E07" strokeWidth="1.2" />
        <path d="M 78 42 L 88 42 L 88 48" stroke="#202E07" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Lifting Support',
    description:
      'Provide the agreed crane rental and lifting assistance according to the confirmed project arrangement.',
    deliverable: 'ON-SITE EXECUTION & PLACEMENT',
    stepOffsetClass: 'lg:mt-48',
    illustration: (
      <svg viewBox="0 0 120 76" className="h-16 w-28" fill="none" aria-hidden="true">
        <line x1="12" y1="66" x2="108" y2="66" stroke="#202E07" strokeWidth="1.5" />
        <line x1="22" y1="66" x2="74" y2="14" stroke="#202E07" strokeWidth="2.4" />
        <line x1="74" y1="14" x2="74" y2="40" stroke="#202E07" strokeWidth="1.4" />
        <rect x="60" y="40" width="28" height="16" fill="#D6F1A7" stroke="#202E07" strokeWidth="1.5" />
        <circle cx="74" cy="14" r="4" fill="#D6F1A7" stroke="#202E07" strokeWidth="1.4" />
        <rect x="16" y="56" width="26" height="10" fill="#202E07" />
      </svg>
    ),
  },
];

export function LiftingProcessSection() {
  return (
    <section
      id="lifting-process"
      aria-labelledby="lifting-process-heading"
      className="bg-eng-grid-light relative overflow-hidden border-y border-[#E9EBE5] bg-[#F8F9F6] py-20 text-black lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Heading Row */}
        <div className="grid grid-cols-1 items-end gap-6 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#202E07]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#202E07]">
                07 · LIFTING PROCESS · REQUIREMENT TO EXECUTION
              </span>
            </div>
            <h2
              id="lifting-process-heading"
              className="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.025em] text-black sm:text-5xl lg:text-[54px]"
            >
              EVERY SUCCESSFUL OPERATION STARTS WITH A PLAN.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              to="/process"
              className="inline-flex items-center gap-2 border border-black bg-white px-5 py-3 text-xs font-semibold text-black transition-colors hover:bg-black hover:text-white"
            >
              <span>Full Methodology Overview</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Diagonal Engineering Pathway with Animated Pale-Lime Connector SVG */}
        <div className="relative">
          {/* Desktop Diagonal Connecting Vector Line behind stepped stages */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1280 420"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            {/* Base graphite guide track */}
            <path
              d="M 150 65 L 470 140 L 800 220 L 1130 300"
              fill="none"
              stroke="#202E07"
              strokeOpacity="0.22"
              strokeWidth="4"
            />
            {/* Animated Pale-Lime directional flow */}
            <path
              d="M 150 65 L 470 140 L 800 220 L 1130 300"
              fill="none"
              stroke="#D6F1A7"
              strokeWidth="3"
              className="animate-dash-flow"
            />
            {/* Orthogonal datum drops */}
            <line x1="150" y1="65" x2="150" y2="410" stroke="#202E07" strokeOpacity="0.12" strokeDasharray="3 4" />
            <line x1="470" y1="140" x2="470" y2="410" stroke="#202E07" strokeOpacity="0.12" strokeDasharray="3 4" />
            <line x1="800" y1="220" x2="800" y2="410" stroke="#202E07" strokeOpacity="0.12" strokeDasharray="3 4" />
            <line x1="1130" y1="300" x2="1130" y2="410" stroke="#202E07" strokeOpacity="0.12" strokeDasharray="3 4" />
          </svg>

          {/* 4 Stepped Elevation Modules */}
          <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STAGES.map((stage) => (
              <article
                key={stage.number}
                className={`flex flex-col justify-between border border-black bg-white p-6 transition-transform duration-200 hover:-translate-y-1 ${stage.stepOffsetClass}`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#E9EBE5] pb-4">
                    <span className="bg-[#202E07] px-2.5 py-1 font-mono text-xs font-semibold text-[#D6F1A7] tabular-nums">
                      STAGE {stage.number}
                    </span>
                    <span className="h-2.5 w-2.5 bg-[#D6F1A7] border border-[#202E07]" aria-hidden="true" />
                  </div>

                  {/* Individual Engineering Illustration */}
                  <div className="my-6 flex items-center justify-start">
                    {stage.illustration}
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight text-black">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#404040]">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E9EBE5] pt-4">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#202E07]">
                    {stage.deliverable}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom Variation Disclaimer + Direct CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-[#E9EBE5] pt-8 md:flex-row md:items-center">
          <p className="max-w-2xl text-xs leading-relaxed text-[#404040] sm:text-sm">
            Note: The operational workflow, site inspection steps, and coordination timeline may
            vary depending on specific site conditions, load geometry, and confirmed project
            requirements.
          </p>
          <Link
            to="/quote"
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 bg-[#D6F1A7] px-6 py-3.5 text-sm font-semibold text-black border border-[#202E07]/20 transition-colors hover:bg-[#202E07] hover:text-[#D6F1A7]"
          >
            <span>Discuss Your Project Requirements</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
