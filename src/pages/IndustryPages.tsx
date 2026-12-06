import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { INDUSTRIES, getIndustryBySlug } from '../data/industries';
import { SERVICES } from '../data/services';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';
import { EngineeringPhoto } from '../components/EngineeringPhoto';
import { FinalConversionBanner } from '../components/FinalConversionBanner';
import { NotFoundPage } from './UtilityPages';

export function IndustriesIndexPage() {
  usePageSEO({
    title: 'Industries We Support | Crane Rental Solutions — Kronvex',
    description:
      'Industrial crane rental and heavy lifting support for construction, infrastructure, manufacturing plants, warehousing, heavy machinery, and EPC projects.',
  });

  return (
    <main>
      <section className="bg-black py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                INDUSTRY ENVIRONMENTS · 06 SECTORS
              </span>
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.02] text-white sm:text-6xl">
              SUPPORTING THE ENVIRONMENTS WHERE INDUSTRY MOVES.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A6A9A1]">
              Explore how our crane rental and lifting coordination adapts to the distinct physical
              constraints, safety requirements, and schedules of six major industrial sectors.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-black lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="space-y-12">
            {INDUSTRIES.map((industry, idx) => (
              <Link
                key={industry.slug}
                to={`/industries/${industry.slug}`}
                className="group grid grid-cols-1 items-stretch border border-[#E9EBE5] bg-[#F8F9F6] transition-colors hover:border-black lg:grid-cols-12"
              >
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <EngineeringPhoto
                    src={industry.image}
                    alt={industry.imageAlt}
                    indexNumber={industry.number}
                    datumCode={industry.datumTag}
                    overlayStyle={idx % 2 === 0 ? 'frame' : 'vector'}
                    className="aspect-[16/10] h-full w-full"
                  />
                </div>
                <div
                  className={`flex flex-col justify-between p-8 sm:p-10 lg:col-span-6 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#202E07]">
                      {industry.datumTag}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-extrabold text-black group-hover:text-[#202E07] sm:text-3xl">
                      {industry.title}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-[#404040] sm:text-base">
                      {industry.summary}
                    </p>
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-[#E9EBE5] pt-5">
                    <span className="font-mono text-xs text-[#404040]">{industry.caption}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#202E07]">
                      <span>EXPLORE SECTOR</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalConversionBanner />
    </main>
  );
}

export function IndustryDetailPage({ slug }: { slug: string }) {
  const industry = getIndustryBySlug(slug);

  usePageSEO({
    title: industry ? `${industry.title} | Crane Rental — Kronvex` : 'Industry Not Found',
    description: industry ? industry.summary : 'Requested industry sector page not found.',
  });

  if (!industry) return <NotFoundPage />;

  const relatedServices = industry.relatedServiceSlugs
    .map((s) => SERVICES.find((srv) => srv.slug === s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <main>
      <section className="bg-black py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <Link
            to="/industries"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#D6F1A7] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ALL INDUSTRY ENVIRONMENTS</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-block bg-[#202E07] px-3 py-1 font-mono text-xs text-[#D6F1A7]">
                {industry.datumTag}
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.03] text-white sm:text-5xl lg:text-[58px]">
                {industry.title}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#E9EBE5]">{industry.summary}</p>
            </div>
          </div>

          <div className="mt-10">
            <EngineeringPhoto
              src={industry.image}
              alt={industry.imageAlt}
              indexNumber={industry.number}
              datumCode={industry.datumTag}
              overlayStyle="vector"
              priority
              className="aspect-[16/8] w-full border border-[#404040]"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-black lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                SECTOR LIFTING OVERVIEW
              </span>
              <div className="mt-5 space-y-5 text-base leading-relaxed text-[#404040]">
                {industry.overview.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-12 border-t border-black pt-8">
                <h2 className="font-display text-2xl font-extrabold text-black">
                  Typical Lifting Operations in This Sector
                </h2>
                <ul className="mt-5 divide-y divide-[#E9EBE5] border-y border-[#E9EBE5]">
                  {industry.typicalOperations.map((op, i) => (
                    <li key={op} className="flex items-start gap-4 py-4 text-sm text-black sm:text-base">
                      <span className="font-mono text-xs font-semibold text-[#202E07]">0{i + 1}</span>
                      <span>{op}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-8 lg:col-span-5">
              <div className="border border-black bg-[#F8F9F6] p-6 sm:p-8">
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                  KEY SITE PLANNING FOCUS
                </span>
                <ul className="mt-5 space-y-4">
                  {industry.planningFocus.map((focus) => (
                    <li key={focus} className="border-b border-[#E9EBE5] pb-3 text-sm text-[#404040]">
                      {focus}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#202E07] bg-[#202E07] p-6 text-white sm:p-8">
                <span className="font-mono text-xs tracking-[0.14em] text-[#D6F1A7]">
                  RELEVANT CRANE RENTAL SERVICES
                </span>
                <div className="mt-5 space-y-3">
                  {relatedServices.map((srv) => (
                    <Link
                      key={srv.slug}
                      to={`/services/${srv.slug}`}
                      className="flex items-center justify-between border border-[#D6F1A7]/25 bg-black/40 px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
                    >
                      <span>{srv.title}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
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
