import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../../lib/router';
import { EngineeringPhoto } from '../EngineeringPhoto';
import { MEDIA } from '../../data/media';

export function ApplicationIndexSection() {
  return (
    <section
      id="application-index"
      aria-labelledby="application-index-heading"
      className="bg-white py-20 text-black lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Editorial Masthead Row */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-[#E9EBE5] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#D6F1A7] border border-[#202E07]/25" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#202E07]">
                03 · THE INDUSTRIAL APPLICATION INDEX
              </span>
            </div>
            <h2
              id="application-index-heading"
              className="font-display text-3xl font-extrabold leading-[1.03] tracking-[-0.025em] text-black sm:text-5xl lg:text-[56px]"
            >
              ONE INDUSTRY. DIFFERENT LIFTING CHALLENGES.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm leading-relaxed text-[#404040] lg:ml-auto lg:max-w-sm lg:text-left">
              Every lifting operation carries its own load geometry, site clearance, and schedule
              pressure. Explore how our crane rental capabilities map to four distinct operational
              environments.
            </p>
          </div>
        </div>

        {/* ZONE 01 – Construction Operations (Asymmetric Wide Left Photo + Offset Editorial Narrative) */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <EngineeringPhoto
              src={MEDIA.structuralSteel}
              alt="Monochrome architectural view of structural steel lifting on a construction site"
              indexNumber="ZONE 01"
              datumCode="CONSTRUCTION OPERATIONS · VERTICAL HOIST"
              overlayStyle="vector"
              className="aspect-[16/11] w-full lg:h-[460px] lg:aspect-auto"
            />
          </div>
          <div className="flex flex-col justify-between border-t border-[#202E07] pt-6 lg:col-span-5 lg:border-t-0 lg:border-b lg:border-[#E9EBE5] lg:pt-0 lg:pb-8">
            <div>
              <span className="font-display text-6xl font-extrabold leading-none text-[#202E07] tabular-nums lg:text-8xl">
                01
              </span>
              <div className="my-5 h-1.5 w-20 bg-[#D6F1A7]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl">
                Construction Operations
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#404040]">
                Heavy construction materials and structural component lifting. Coordinated hoisting
                for precast panels, steel columns, trusses, and mechanical plant across active
                building developments.
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-[#E9EBE5] pt-5">
              <span className="font-mono text-xs text-[#404040]">
                PRECAST · STEELWORK · SITE HOISTING
              </span>
              <Link
                to="/services/lifting-heavy-construction-materials"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#202E07] transition-colors hover:text-black"
              >
                <span>View Service</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* ZONE 02 & ZONE 03 – Staggered Magazine Double-Spread (Mismatched 5/7 Asymmetric Offset) */}
        <div className="mt-20 grid grid-cols-1 gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          {/* ZONE 02 – Industrial Movement (Elevated Left Column) */}
          <div className="flex flex-col lg:col-span-5">
            <div className="mb-6 flex items-baseline justify-between border-b border-[#E9EBE5] pb-4">
              <span className="font-display text-5xl font-extrabold text-[#202E07] tabular-nums sm:text-6xl">
                02
              </span>
              <span className="font-mono text-[11px] tracking-wider text-[#404040]">
                PLANT &amp; MACHINERY TRANSFER
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl">
              Industrial Movement
            </h3>
            <div className="my-4 h-1 w-16 bg-[#D6F1A7]" aria-hidden="true" />
            <p className="text-base leading-relaxed text-[#404040]">
              Machinery movement, equipment relocation, and positioning. Controlled lifting inside
              manufacturing plants, workshops, and industrial bays using balanced spreader rigging.
            </p>
            <div className="mt-7">
              <EngineeringPhoto
                src={MEDIA.machineryLift}
                alt="High-contrast black and white photograph of heavy industrial machinery suspended by spreader bar inside a manufacturing hall"
                indexNumber="ZONE 02"
                datumCode="INDUSTRIAL MOVEMENT · BALANCED RIGGING"
                overlayStyle="datum"
                className="aspect-[4/3] w-full"
              />
            </div>
            <div className="mt-5 flex justify-end">
              <Link
                to="/services/moving-industrial-machinery"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#202E07] hover:underline"
              >
                <span>EXPLORE INDUSTRIAL MOVEMENT</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* ZONE 03 – Material Handling (Downward-Staggered Wider Right Column) */}
          <div className="flex flex-col lg:col-span-7 lg:mt-20">
            <EngineeringPhoto
              src={MEDIA.warehouseHandling}
              alt="Monochrome industrial photograph of a mobile hydraulic crane loading heavy equipment outside a concrete warehouse"
              indexNumber="ZONE 03"
              datumCode="MATERIAL HANDLING · LOGISTICS & BAY TRANSFER"
              overlayStyle="frame"
              className="aspect-[16/10] w-full"
            />
            <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#E9EBE5] pt-6 sm:grid-cols-12">
              <div className="sm:col-span-3">
                <span className="font-display text-5xl font-extrabold text-[#202E07] tabular-nums sm:text-6xl">
                  03
                </span>
                <div className="mt-3 h-1.5 w-14 bg-[#D6F1A7]" aria-hidden="true" />
              </div>
              <div className="sm:col-span-9">
                <h3 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl">
                  Material Handling
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#404040]">
                  Loading, unloading, and material movement at factories and warehouses. Responsive
                  crane support for flatbed transfers, oversized freight, and heavy yard stock.
                </p>
                <Link
                  to="/services/handling-materials-at-factories-and-warehouses"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#202E07] hover:text-black"
                >
                  <span>Explore Factory &amp; Warehouse Handling</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ZONE 04 – Infrastructure Support (Full-Width Architectural Feature Strip + Primary CTA) */}
        <div className="mt-20 border-t border-black pt-10 lg:mt-24">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4">
                <span className="font-display text-6xl font-extrabold text-[#202E07] tabular-nums">
                  04
                </span>
                <span className="h-1.5 flex-1 bg-[#D6F1A7]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-black sm:text-3xl">
                Infrastructure Support
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#404040]">
                Crane rental assistance for infrastructure and engineering projects—supporting
                bridge works, civil structures, utilities, and EPC construction programmes.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/services"
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#202E07] px-6 py-3.5 text-sm font-semibold text-[#D6F1A7] transition-colors hover:bg-black hover:text-white"
                >
                  <span>Explore Our Services</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/services/supporting-infrastructure-projects"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-black hover:text-[#202E07]"
                >
                  <span>Infrastructure Scope</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <EngineeringPhoto
                src={MEDIA.infrastructureCrane}
                alt="Wide monochrome photograph of dual heavy lattice cranes lifting a precast viaduct girder on a civil infrastructure site"
                indexNumber="ZONE 04"
                datumCode="INFRASTRUCTURE SUPPORT · CIVIL SPAN LIFT"
                overlayStyle="vector"
                className="aspect-[16/8] w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
