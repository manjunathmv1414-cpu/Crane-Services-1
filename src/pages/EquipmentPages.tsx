import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { EQUIPMENT_CATALOGUE, getEquipmentBySlug } from '../data/equipment';
import { SERVICES } from '../data/services';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';
import { EngineeringPhoto } from '../components/EngineeringPhoto';
import { EquipmentDirectorySection } from '../components/home/EquipmentDirectorySection';
import { FinalConversionBanner } from '../components/FinalConversionBanner';
import { NotFoundPage } from './UtilityPages';

export function EquipmentIndexPage() {
  usePageSEO({
    title: 'Equipment & Crane Fleet Directory | Kronvex',
    description:
      'Explore crane categories and heavy rigging systems supported by Kronvex. Verified crane models, load charts, and availability confirmed directly per project.',
  });

  return (
    <main>
      <section className="bg-black py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                EQUIPMENT &amp; FLEET DIRECTORY
              </span>
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.02] text-white sm:text-6xl">
              THE RIGHT EQUIPMENT FOR THE REQUIREMENT.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A6A9A1]">
              Browse our core crane and rigging categories below. In line with transparent
              engineering practice, exact models, lifting capacities, and unit availability are
              verified directly against your confirmed project brief.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Structured Catalogue */}
      <EquipmentDirectorySection />

      {/* Complete Category Links Ledger */}
      <section className="border-t border-[#E9EBE5] bg-[#F8F9F6] py-16 text-black lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <h2 className="font-display text-2xl font-extrabold text-black sm:text-3xl">
            Dedicated Equipment Category Dossiers
          </h2>
          <div className="mt-8 divide-y divide-[#E9EBE5] border-y border-black bg-white">
            {EQUIPMENT_CATALOGUE.map((item) => (
              <Link
                key={item.slug}
                to={`/equipment/${item.slug}`}
                className="group grid grid-cols-1 items-center gap-4 px-6 py-6 transition-colors hover:bg-[#EDF3E4] md:grid-cols-12"
              >
                <span className="font-mono text-xs font-semibold text-[#202E07] md:col-span-2">
                  {item.datumCode}
                </span>
                <span className="font-display text-xl font-bold text-black md:col-span-4">
                  {item.category}
                </span>
                <span className="text-sm text-[#404040] md:col-span-5">{item.summary}</span>
                <span className="flex justify-end md:col-span-1">
                  <ArrowUpRight
                    className="h-5 w-5 text-[#202E07] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalConversionBanner />
    </main>
  );
}

export function EquipmentDetailPage({ slug }: { slug: string }) {
  const item = getEquipmentBySlug(slug);

  usePageSEO({
    title: item ? `${item.category} | Equipment Directory — Kronvex` : 'Equipment Not Found',
    description: item ? item.summary : 'Requested equipment category could not be located.',
  });

  if (!item) return <NotFoundPage />;

  const relatedServices = item.recommendedServices
    .map((s) => SERVICES.find((srv) => srv.slug === s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <main>
      <section className="bg-black py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <Link
            to="/equipment"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#D6F1A7] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>BACK TO EQUIPMENT DIRECTORY</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block bg-[#202E07] px-3 py-1 font-mono text-xs text-[#D6F1A7]">
                {item.datumCode}
              </span>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.03] text-white sm:text-5xl">
                {item.category}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#E9EBE5]">{item.summary}</p>
              <div className="mt-8">
                <Link
                  to="/quote"
                  className="inline-flex min-h-[48px] items-center gap-2 bg-[#D6F1A7] px-7 py-3.5 text-sm font-semibold text-black hover:bg-white"
                >
                  <span>Verify Fleet Availability &amp; Specs</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <EngineeringPhoto
                src={item.image}
                alt={item.imageAlt}
                indexNumber={item.number}
                datumCode={item.datumCode}
                overlayStyle="datum"
                priority
                className="aspect-[16/10] w-full border border-[#404040]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Structured 6-Field Specification Dossier */}
      <section className="bg-white py-20 text-black lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                VERIFIED FLEET SPECIFICATION LEDGER
              </span>
              <dl className="mt-6 divide-y divide-[#E9EBE5] border-y border-black">
                {[
                  ['Equipment Category', item.category],
                  ['Crane Model', item.model],
                  ['Lifting Capacity', item.liftingCapacity],
                  ['Technical Specifications', item.technicalSpecifications],
                  ['Applications', item.applications],
                  ['Availability', item.availability],
                ].map(([label, val]) => (
                  <div key={label} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12">
                    <dt className="font-mono text-xs font-semibold text-[#202E07] sm:col-span-4">
                      {label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-black sm:col-span-8">{val}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-12">
                <h2 className="font-display text-2xl font-extrabold text-black">
                  Operational Role &amp; Deployment Profile
                </h2>
                <ul className="mt-5 space-y-4">
                  {item.operationalRole.map((point, idx) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#404040] sm:text-base">
                      <span className="font-mono text-xs font-semibold text-[#202E07]">0{idx + 1}</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-8 lg:col-span-5">
              <div className="border border-black bg-[#F8F9F6] p-6 sm:p-8">
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                  PRE-DISPATCH PLANNING FACTORS
                </span>
                <ul className="mt-5 space-y-4">
                  {item.planningFactors.map((factor) => (
                    <li key={factor} className="border-b border-[#E9EBE5] pb-3 text-sm text-black">
                      {factor}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#E9EBE5] bg-white p-6 sm:p-8">
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                  COMMONLY PAIRED SERVICES
                </span>
                <div className="mt-4 space-y-3">
                  {relatedServices.map((srv) => (
                    <Link
                      key={srv.slug}
                      to={`/services/${srv.slug}`}
                      className="flex items-center justify-between border border-[#E9EBE5] px-4 py-3 text-sm font-semibold text-black transition-colors hover:border-black hover:bg-[#EDF3E4]"
                    >
                      <span>{srv.title}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#202E07]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FinalConversionBanner />
    </main>
  );
}
