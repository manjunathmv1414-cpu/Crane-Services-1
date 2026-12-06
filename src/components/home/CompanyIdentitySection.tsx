import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../../lib/router';
import { EngineeringPhoto } from '../EngineeringPhoto';
import { MEDIA } from '../../data/media';

const OPERATIONAL_VALUES = [
  {
    number: '01',
    title: 'Project-Focused Lifting Support',
    detail:
      'Every crane deployment is planned around the real physical demands, sequence, and priorities of your jobsite.',
  },
  {
    number: '02',
    title: 'Practical Equipment Requirement Assessment',
    detail:
      'Straightforward evaluation of load geometry, reach, and access conditions before confirming crane allocation.',
  },
  {
    number: '03',
    title: 'Support Across Industrial Applications',
    detail:
      'Capable lifting assistance across factories, warehouses, machinery installations, and industrial facilities.',
  },
  {
    number: '04',
    title: 'Construction and Infrastructure Assistance',
    detail:
      'Dependable hoisting support for structural contractors, civil builders, and infrastructure project teams.',
  },
  {
    number: '05',
    title: 'Clear Communication',
    detail:
      'Direct, accurate answers on scope, site requirements, and operational arrangements without vague assumptions.',
  },
  {
    number: '06',
    title: 'Enquiry and Scheduling Coordination',
    detail:
      'Structured coordination from initial project brief through site arrival and confirmed lifting execution.',
  },
];

export function CompanyIdentitySection() {
  return (
    <section
      id="company-identity"
      aria-labelledby="company-identity-heading"
      className="bg-eng-grid-olive bg-[#202E07] py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Split Editorial Composition (items-stretch for balanced 2-column geometry) */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Large Industrial Photograph */}
          <div className="lg:col-span-5">
            <EngineeringPhoto
              src={MEDIA.machineryLift}
              alt="Black and white industrial photograph of heavy machinery suspended in a precision manufacturing bay"
              indexNumber="IDENTITY"
              datumCode="OPERATIONAL DISCIPLINE · KRONVEX"
              overlayStyle="datum"
              className="aspect-[4/3] w-full lg:h-full lg:min-h-[540px] lg:aspect-auto border border-[#D6F1A7]/30"
            />
          </div>

          {/* Right Typography-Led Content Area */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                  10 · COMPANY IDENTITY &amp; OPERATIONAL VALUES
                </span>
              </div>

              <h2
                id="company-identity-heading"
                className="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.025em] text-white sm:text-5xl lg:text-[52px]"
              >
                ENGINEERING SUPPORT WITH A CLEAR PURPOSE.
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-6 border-y border-[#D6F1A7]/25 py-7 sm:grid-cols-2">
                <p className="text-sm leading-relaxed text-[#EDF3E4] sm:text-base">
                  Heavy lifting is never an afterthought—it is a critical link in construction
                  progress, industrial plant maintenance, and infrastructure delivery. Our service
                  approach focuses on practical requirement review, careful site coordination, and
                  dependable crane rental support.
                </p>
                <p className="text-sm leading-relaxed text-[#EDF3E4] sm:text-base">
                  Whether assisting commercial builders with structural components or helping
                  factory engineers position heavy production machinery, we prioritise clear
                  communication from initial brief to final load placement.
                </p>
              </div>
            </div>

            {/* 6 Supporting Value Statements in an Architectural Hairline Ledger */}
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {OPERATIONAL_VALUES.map((value) => (
                <div key={value.number} className="border-t border-[#D6F1A7]/25 pt-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-[#D6F1A7] tabular-nums">
                      {value.number}
                    </span>
                    <h3 className="font-display text-base font-bold text-white">{value.title}</h3>
                  </div>
                  <p className="mt-2 pl-7 text-xs leading-relaxed text-[#E9EBE5]/85 sm:text-sm">
                    {value.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#D6F1A7] px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-white"
              >
                <span>About Our Approach</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center gap-2 border border-white/50 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
              >
                <span>Talk to Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
