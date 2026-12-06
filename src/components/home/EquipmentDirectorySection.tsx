import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EQUIPMENT_CATALOGUE } from '../../data/equipment';
import { Link } from '../../lib/router';
import { EngineeringPhoto } from '../EngineeringPhoto';

export function EquipmentDirectorySection() {
  const [activeSlug, setActiveSlug] = useState<string>(EQUIPMENT_CATALOGUE[0].slug);
  const current =
    EQUIPMENT_CATALOGUE.find((item) => item.slug === activeSlug) || EQUIPMENT_CATALOGUE[0];

  const specRows = [
    { label: 'Equipment Category', value: current.category },
    { label: 'Crane Model', value: current.model },
    { label: 'Lifting Capacity', value: current.liftingCapacity },
    { label: 'Technical Specifications', value: current.technicalSpecifications },
    { label: 'Applications', value: current.applications },
    { label: 'Availability', value: current.availability },
  ];

  return (
    <section
      id="equipment-directory"
      aria-labelledby="equipment-directory-heading"
      className="bg-white py-20 text-black lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Section Heading */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-black pb-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#D6F1A7] border border-[#202E07]/25" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#202E07]">
                06 · EQUIPMENT AND FLEET DIRECTORY
              </span>
            </div>
            <h2
              id="equipment-directory-heading"
              className="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.025em] text-black sm:text-5xl lg:text-[54px]"
            >
              THE RIGHT EQUIPMENT FOR THE REQUIREMENT.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/equipment"
              className="inline-flex items-center gap-2 border border-black px-5 py-3 text-xs font-semibold tracking-wide text-black transition-colors hover:bg-black hover:text-white"
            >
              <span>View Full Fleet Directory</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Structured Editorial Catalogue: Vertical Category Rail + Large Left Photo + Technical Spec Ledger */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Vertical Category Navigation (3 cols) */}
          <div className="lg:col-span-3">
            <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-[#404040]">
              SELECT EQUIPMENT CATEGORY
            </p>
            <div className="flex flex-col divide-y divide-[#E9EBE5] border-y border-[#E9EBE5]">
              {EQUIPMENT_CATALOGUE.map((item) => {
                const active = item.slug === current.slug;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSlug(item.slug)}
                    aria-pressed={active}
                    className={`flex min-h-[60px] items-center justify-between gap-3 px-4 py-4 text-left transition-colors ${
                      active
                        ? 'bg-[#202E07] text-white'
                        : 'bg-white text-black hover:bg-[#F8F9F6]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          active ? 'text-[#D6F1A7]' : 'text-[#404040]'
                        }`}
                      >
                        {item.number}
                      </span>
                      <span className="font-display text-sm font-bold leading-snug">
                        {item.category}
                      </span>
                    </div>
                    {active && (
                      <span className="h-2 w-2 shrink-0 bg-[#D6F1A7]" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 border border-[#E9EBE5] bg-[#F8F9F6] p-4">
              <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#202E07]">
                FLEET VERIFICATION NOTICE
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#404040]">
                Exact fleet models, rated load charts, and dispatch schedules are provided directly
                upon review of your project brief rather than estimated in advance.
              </p>
            </div>
          </div>

          {/* Large Equipment Photograph on the Left (4 cols) */}
          <div className="lg:col-span-4">
            <EngineeringPhoto
              src={current.image}
              alt={current.imageAlt}
              indexNumber={current.number}
              datumCode={current.datumCode}
              overlayStyle="datum"
              className="aspect-[4/3] w-full lg:h-full lg:min-h-[480px] lg:aspect-auto"
            />
          </div>

          {/* Equipment Information & Technical Specification Panel on the Right (5 cols) */}
          <div className="flex flex-col justify-between border border-[#E9EBE5] bg-[#F8F9F6] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-[#E9EBE5] pb-4">
                <span className="font-mono text-xs font-semibold tracking-wider text-[#202E07]">
                  {current.datumCode}
                </span>
                <span className="font-mono text-xs text-[#404040] tabular-nums">
                  {current.number} / 0{EQUIPMENT_CATALOGUE.length}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-extrabold text-black sm:text-3xl">
                {current.category}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#404040]">{current.summary}</p>

              {/* Six Structured Technical Information Fields */}
              <dl className="mt-6 divide-y divide-[#E9EBE5] border-y border-[#E9EBE5]">
                {specRows.map((row) => (
                  <div key={row.label} className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                    <dt className="font-mono text-[11px] font-medium tracking-wider text-[#202E07] sm:col-span-4">
                      {row.label}
                    </dt>
                    <dd className="text-xs leading-relaxed text-black sm:col-span-8 sm:text-sm">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={`/equipment/${current.slug}`}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 border border-black bg-black px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#202E07] hover:text-[#D6F1A7]"
              >
                <span>Equipment Details</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/quote"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 bg-[#D6F1A7] px-5 py-3 text-xs font-semibold text-black transition-colors hover:bg-[#202E07] hover:text-[#D6F1A7]"
              >
                <span>Enquire Availability</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
