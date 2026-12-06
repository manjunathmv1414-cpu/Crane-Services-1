import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';
import { EngineeringPhoto } from '../components/EngineeringPhoto';
import { ServiceNavigatorSection } from '../components/home/ServiceNavigatorSection';
import { FinalConversionBanner } from '../components/FinalConversionBanner';

export function ServicesIndexPage() {
  usePageSEO({
    title: 'Crane Rental Services & Heavy Lifting | Kronvex',
    description:
      'Explore all eight crane rental and heavy lifting services for construction materials, industrial machinery movement, structural installation, and infrastructure projects.',
    structuredData: {
      '@type': 'Service',
      name: 'Crane Rental and Heavy Lifting Services',
      provider: {
        '@type': 'LocalBusiness',
        name: 'Kronvex Heavy Lifting & Crane Rental',
      },
      serviceType: SERVICES.map((s) => s.title),
    },
  });

  return (
    <main>
      {/* Architectural Header */}
      <section className="bg-black py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                  CRANE RENTAL SERVICES · 08 CORE DISCIPLINES
                </span>
              </div>
              <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl">
                PRECISION LIFTING ACROSS EVERY INDUSTRIAL REQUIREMENT.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#A6A9A1] sm:text-base">
                Select any of our eight dedicated lifting disciplines below to review typical
                applications, site planning considerations, and request a tailored project quote.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Engineering Control Panel */}
      <ServiceNavigatorSection />

      {/* Editorial Alternating Service Dossier Directory (Not Identical Cards!) */}
      <section className="bg-white py-20 text-black lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="mb-12 border-b border-black pb-6">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#202E07]">
              COMPLETE SERVICE DIRECTORY
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-black sm:text-4xl">
              Explore Each Dedicated Service Capability.
            </h2>
          </div>

          <div className="divide-y divide-[#E9EBE5] border-b border-black">
            {SERVICES.map((service, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={service.slug}
                  className="grid grid-cols-1 items-center gap-8 py-12 lg:grid-cols-12 lg:gap-12"
                >
                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                    <EngineeringPhoto
                      src={service.image}
                      alt={service.imageAlt}
                      imgClassName={service.imagePosition}
                      indexNumber={service.number}
                      datumCode={service.schematic.datumLabel}
                      overlayStyle={index % 2 === 0 ? 'datum' : 'vector'}
                      className="aspect-[16/10] w-full"
                    />
                  </div>
                  <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3">
                      <span className="bg-[#202E07] px-2.5 py-1 font-mono text-xs font-semibold text-[#D6F1A7] tabular-nums">
                        SERVICE {service.number}
                      </span>
                      <span className="h-[2px] w-12 bg-[#D6F1A7]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-extrabold text-black sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#404040]">
                      {service.shortExplanation}
                    </p>
                    <p className="mt-4 border-t border-[#E9EBE5] pt-4 text-sm text-black">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-[#202E07]">
                        TYPICAL APPLICATION:{' '}
                      </span>
                      {service.typicalApplication}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-2 bg-black px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#202E07] hover:text-[#D6F1A7]"
                      >
                        <span>View Full Service Page</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/quote?service=${encodeURIComponent(service.enquiryLabel)}`}
                        className="inline-flex min-h-[44px] items-center gap-2 bg-[#D6F1A7] px-5 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-[#202E07] hover:text-[#D6F1A7]"
                      >
                        <span>Request Quote</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FinalConversionBanner />
    </main>
  );
}
