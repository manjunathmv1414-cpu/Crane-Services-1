import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';
import { EngineeringPhoto } from '../components/EngineeringPhoto';
import { FinalConversionBanner } from '../components/FinalConversionBanner';
import { MEDIA } from '../data/media';

const PILLARS = [
  {
    number: '01',
    title: 'Project-Focused Lifting Support',
    copy: 'Every lift begins with understanding the specific geometry, constraints, and sequence of your site—never a one-size-fits-all dispatch.',
  },
  {
    number: '02',
    title: 'Practical Equipment Requirement Assessment',
    copy: 'We evaluate available load details, reach envelopes, and access clearances so equipment recommendations align with operational realities.',
  },
  {
    number: '03',
    title: 'Support Across Industrial Applications',
    copy: 'From enclosed manufacturing plants and warehouses to open civil yards, our capabilities serve diverse industrial lifting environments.',
  },
  {
    number: '04',
    title: 'Construction and Infrastructure Assistance',
    copy: 'Dependable crane rental supporting structural steel contractors, precast builds, and public infrastructure developments.',
  },
  {
    number: '05',
    title: 'Clear Communication',
    copy: 'Transparent documentation, direct answers on scope and scheduling, and zero fabricated claims or vague estimates.',
  },
  {
    number: '06',
    title: 'Enquiry and Scheduling Coordination',
    copy: 'Structured pre-lift coordination aligning crane setup with transport arrivals, plant windows, and site teams.',
  },
];

export function AboutPage() {
  usePageSEO({
    title: 'About Us | Kronvex Crane Rental & Heavy Lifting',
    description:
      'Learn about Kronvex’s disciplined service approach, practical equipment assessment, and transparent project coordination for heavy lifting operations.',
  });

  return (
    <main>
      {/* Architectural Editorial Hero */}
      <section className="bg-black py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                  ABOUT KRONVEX HEAVY LIFTING
                </span>
              </div>
              <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl">
                ENGINEERING SUPPORT WITH A CLEAR PURPOSE.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#E9EBE5] sm:text-base">
                We provide professional crane rental and heavy lifting support built around
                practical requirement assessment, clear communication, and disciplined on-site
                coordination.
              </p>
            </div>
          </div>

          <div className="mt-12">
            <EngineeringPhoto
              src={MEDIA.infrastructureCrane}
              alt="Monochrome architectural view of heavy lattice cranes operating on a major civil infrastructure site"
              indexNumber="PROFILE"
              datumCode="ARCHITECTURAL INDUSTRIAL LIFTING"
              overlayStyle="vector"
              priority
              className="aspect-[16/8] w-full border border-[#404040]"
            />
          </div>
        </div>
      </section>

      {/* Background & Service Philosophy (White Editorial Split) */}
      <section className="bg-white py-20 text-black lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                OUR OPERATIONAL APPROACH
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-black sm:text-4xl">
                Dependable Coordination for Demanding Industrial Environments.
              </h2>
              <div className="mt-8">
                <EngineeringPhoto
                  src={MEDIA.machineryLift}
                  alt="Black and white documentary photograph of heavy industrial machinery suspended by spreader bar rigging"
                  indexNumber="01"
                  datumCode="FACILITY PRECISION"
                  overlayStyle="datum"
                  className="aspect-[4/3] w-full"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-7 lg:pl-8">
              <div className="space-y-6 text-base leading-relaxed text-[#404040]">
                <p className="text-lg font-medium text-black">
                  Contractors, plant engineers, and project managers rely on lifting partners who
                  ask the right technical questions before equipment ever arrives on site.
                </p>
                <p>
                  Our work spans active commercial construction sites, civil infrastructure builds,
                  manufacturing plants, factories, and logistics yards. Rather than treating crane
                  rental as a simple dispatch transaction, we review material or machinery
                  characteristics, site access envelopes, and project timing together with your
                  team.
                </p>
                <p>
                  We believe operational trust is built through honesty and preparation. We publish
                  only verifiable operational scope and confirm exact equipment models, load charts,
                  and availability directly against each project’s confirmed lift brief.
                </p>
              </div>

              <div className="mt-10 border-t border-black pt-8">
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                  CORE COMPANY INFORMATION PLACEHOLDER
                </span>
                <p className="mt-3 text-sm leading-relaxed text-[#404040]">
                  [Official company registration history, regional yard coverage, and verified
                  credentials are published here once finalised by company leadership.]
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Link
                    to="/services"
                    className="inline-flex min-h-[46px] items-center gap-2 bg-[#202E07] px-6 py-3 text-sm font-semibold text-[#D6F1A7] hover:bg-black hover:text-white"
                  >
                    <span>Explore Our Services</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/process"
                    className="inline-flex min-h-[46px] items-center gap-2 border border-black px-6 py-3 text-sm font-semibold text-black hover:bg-black hover:text-white"
                  >
                    <span>View Work Process</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Olive Operational Values Grid */}
      <section className="bg-eng-grid-olive bg-[#202E07] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="mb-12 border-b border-[#D6F1A7]/25 pb-6">
            <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
              OPERATIONAL VALUES
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Six Standards That Guide Every Project Coordination.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((item) => (
              <div key={item.number} className="border-t border-[#D6F1A7]/40 pt-5">
                <span className="font-mono text-xs font-semibold text-[#D6F1A7] tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#EDF3E4]/85">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalConversionBanner />
    </main>
  );
}
