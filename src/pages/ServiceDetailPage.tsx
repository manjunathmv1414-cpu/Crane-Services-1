import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { getServiceBySlug, SERVICES, ServiceItem } from '../data/services';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';
import { EngineeringPhoto } from '../components/EngineeringPhoto';
import { FinalConversionBanner } from '../components/FinalConversionBanner';
import { NotFoundPage } from './UtilityPages';

function ServiceHero({ service }: { service: ServiceItem }) {
  const quoteLink = `/quote?service=${encodeURIComponent(service.enquiryLabel)}`;

  // 4 DISTINCT ARCHITECTURAL HERO STRUCTURES so individual service pages never look duplicated!
  if (service.layoutVariant === 'editorial-monolith') {
    return (
      <section className="bg-white pt-12 pb-20 text-black border-b border-black lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#404040] hover:text-black"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ALL CRANE RENTAL SERVICES</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex items-center gap-4">
                  <span className="font-display text-6xl font-extrabold text-[#202E07] tabular-nums">
                    {service.number}
                  </span>
                  <span className="h-1.5 w-20 bg-[#D6F1A7]" aria-hidden="true" />
                </div>
                <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-black sm:text-5xl lg:text-[58px]">
                  {service.title}
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-[#404040]">{service.heroTagline}</p>
              </div>
              <div className="mt-10 flex flex-wrap gap-3 border-t border-[#E9EBE5] pt-6">
                <Link
                  to={quoteLink}
                  className="inline-flex min-h-[48px] items-center gap-2 bg-[#D6F1A7] px-6 py-3 text-sm font-semibold text-black hover:bg-[#202E07] hover:text-[#D6F1A7]"
                >
                  <span>Request a Quote for This Service</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EngineeringPhoto
                src={service.image}
                alt={service.imageAlt}
                imgClassName={service.imagePosition}
                indexNumber={`SRV ${service.number}`}
                datumCode={service.schematic.datumLabel}
                overlayStyle="vector"
                priority
                className="aspect-[4/3] w-full lg:h-full lg:min-h-[460px] lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (service.layoutVariant === 'blueprint-split') {
    return (
      <section className="bg-eng-grid-dark bg-black py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="flex items-center justify-between border-b border-[#404040] pb-5">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#D6F1A7] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>BACK TO SERVICES</span>
            </Link>
            <span className="font-mono text-xs text-[#A6A9A1]">{service.schematic.datumLabel}</span>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <EngineeringPhoto
                src={service.image}
                alt={service.imageAlt}
                imgClassName={service.imagePosition}
                indexNumber={`SRV ${service.number}`}
                overlayStyle="datum"
                priority
                className="aspect-[4/3] w-full border border-[#404040]"
              />
            </div>
            <div className="lg:col-span-7">
              <span className="inline-block bg-[#202E07] px-3 py-1 font-mono text-xs text-[#D6F1A7]">
                SERVICE {service.number} · SPECIALISED LIFTING
              </span>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.03] text-white sm:text-5xl lg:text-[58px]">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E9EBE5] sm:text-lg">
                {service.heroTagline}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to={quoteLink}
                  className="inline-flex min-h-[48px] items-center gap-2 bg-[#D6F1A7] px-7 py-3.5 text-sm font-semibold text-black hover:bg-white"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/equipment"
                  className="inline-flex min-h-[48px] items-center gap-2 border border-[#404040] px-6 py-3.5 text-sm font-semibold text-white hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
                >
                  <span>Explore Equipment Directory</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (service.layoutVariant === 'technical-dossier') {
    return (
      <section className="bg-eng-grid-olive bg-[#202E07] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="mb-8 flex items-center justify-between border-b border-[#D6F1A7]/25 pb-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#D6F1A7] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>CRANE RENTAL SERVICES</span>
            </Link>
            <span className="font-mono text-xs text-[#EDF3E4]">TECHNICAL BRIEF · {service.number}</span>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl font-extrabold leading-[1.03] text-white sm:text-5xl lg:text-[58px]">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EDF3E4] sm:text-lg">
                {service.heroTagline}
              </p>
            </div>
            <div className="flex flex-col justify-end lg:col-span-5 lg:items-end">
              <Link
                to={quoteLink}
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#D6F1A7] px-7 py-3.5 text-sm font-semibold text-black hover:bg-white"
              >
                <span>Plan Your Lift</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <EngineeringPhoto
                src={service.image}
                alt={service.imageAlt}
                imgClassName={service.imagePosition}
                indexNumber={`SRV ${service.number}`}
                datumCode={service.schematic.datumLabel}
                overlayStyle="frame"
                priority
                className="aspect-[16/9] w-full border border-[#D6F1A7]/35"
              />
            </div>
            <div className="flex flex-col justify-between border border-[#D6F1A7]/30 bg-black/75 p-6 lg:col-span-4">
              <div>
                <span className="font-mono text-[11px] tracking-wider text-[#D6F1A7]">
                  TYPICAL APPLICATION PROFILE
                </span>
                <p className="mt-3 text-sm leading-relaxed text-[#E9EBE5]">
                  {service.typicalApplication}
                </p>
              </div>
              <div className="mt-6 border-t border-[#404040] pt-4 font-mono text-[11px] text-[#A6A9A1]">
                BOOM VECTOR REFERENCE: {service.schematic.boomAngle}&deg; ELEVATION MODEL
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // wide-horizon variant
  return (
    <section className="relative bg-black text-white">
      <div className="relative min-h-[480px] w-full overflow-hidden lg:min-h-[560px]">
        <img
          src={service.image}
          alt={service.imageAlt}
          referrerPolicy="no-referrer"
          className={`photo-monochrome absolute inset-0 h-full w-full object-cover ${service.imagePosition}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/35" />

        <div className="relative mx-auto flex min-h-[480px] max-w-[1440px] flex-col justify-between px-5 py-12 lg:min-h-[560px] lg:px-10 lg:py-16">
          <Link
            to="/services"
            className="inline-flex w-fit items-center gap-2 bg-black/80 px-3 py-1.5 font-mono text-xs text-[#D6F1A7] border border-[#D6F1A7]/40 hover:bg-[#202E07]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>SERVICES INDEX</span>
          </Link>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-block bg-[#202E07] px-3 py-1 font-mono text-xs text-[#D6F1A7]">
                SERVICE {service.number} · {service.schematic.datumLabel}
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.02] text-white sm:text-5xl lg:text-[62px]">
                {service.title}
              </h1>
            </div>
            <div className="border border-[#D6F1A7]/35 bg-black/85 p-6 lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#E9EBE5]">{service.heroTagline}</p>
              <Link
                to={quoteLink}
                className="mt-5 flex min-h-[46px] w-full items-center justify-between bg-[#D6F1A7] px-5 py-3 text-xs font-semibold text-black hover:bg-white"
              >
                <span>Request a Crane Rental Quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug);
  const [openFaq, setOpenFaq] = useState<number>(0);

  usePageSEO({
    title: service ? service.seoTitle : 'Service Not Found | Kronvex',
    description: service
      ? service.seoDescription
      : 'Requested crane rental service page could not be located.',
    structuredData: service
      ? {
          '@type': 'Service',
          name: service.title,
          description: service.shortExplanation,
          provider: {
            '@type': 'LocalBusiness',
            name: 'Kronvex Heavy Lifting & Crane Rental',
          },
        }
      : undefined,
  });

  if (!service) {
    return <NotFoundPage />;
  }

  const related = service.relatedSlugs
    .map((s) => SERVICES.find((item) => item.slug === s))
    .filter((item): item is ServiceItem => Boolean(item));

  return (
    <main>
      <ServiceHero service={service} />

      {/* Detailed Explanation & Typical Applications */}
      <section className="bg-white py-20 text-black lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                DETAILED SERVICE OVERVIEW
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-black">
                Operational Scope &amp; Lifting Approach
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#404040]">
                {service.detailedOverview.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Project Considerations */}
              <div className="mt-12 border-t border-black pt-8">
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                  PROJECT CONSIDERATIONS
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-black">
                  What We Review Before Mobilisation
                </h3>
                <div className="mt-6 space-y-5">
                  {service.projectConsiderations.map((item, idx) => (
                    <div
                      key={item.title}
                      className="grid grid-cols-1 gap-2 border-b border-[#E9EBE5] pb-5 sm:grid-cols-12"
                    >
                      <span className="font-mono text-xs font-semibold text-[#202E07] sm:col-span-1">
                        0{idx + 1}
                      </span>
                      <div className="sm:col-span-11">
                        <h4 className="font-display text-base font-bold text-black">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#404040]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar: Typical Applications + Equipment Verification Notes */}
            <aside className="space-y-8 lg:col-span-5">
              <div className="border border-black bg-[#F8F9F6] p-6 sm:p-8">
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                  TYPICAL APPLICATIONS
                </span>
                <ul className="mt-5 divide-y divide-[#E9EBE5]">
                  {service.applicationsList.map((app, i) => (
                    <li key={app} className="flex items-start gap-3 py-3.5 text-sm text-black">
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#202E07] tabular-nums">
                        0{i + 1}
                      </span>
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#202E07] bg-[#202E07] p-6 text-white sm:p-8">
                <span className="font-mono text-xs tracking-[0.14em] text-[#D6F1A7]">
                  RELEVANT EQUIPMENT CONSIDERATIONS
                </span>
                <div className="mt-5 space-y-5">
                  {service.equipmentNotes.map((note) => (
                    <div key={note.category} className="border-t border-[#D6F1A7]/25 pt-4">
                      <h3 className="font-display text-base font-bold text-white">
                        {note.category}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#EDF3E4]/85">
                        {note.verificationNote}
                      </p>
                    </div>
                  ))}
                </div>
                <Link
                  to="/equipment"
                  className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-[#D6F1A7] hover:underline"
                >
                  <span>EXPLORE EQUIPMENT DIRECTORY</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Service-Specific FAQs */}
      <section className="border-y border-[#E9EBE5] bg-[#F8F9F6] py-16 text-black lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
                SERVICE QUESTIONS
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-black sm:text-3xl">
                Common Questions About {service.shortTitle}
              </h2>
            </div>
            <div className="divide-y divide-[#E9EBE5] border-y border-black lg:col-span-8">
              {service.faqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      aria-expanded={open}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="font-display text-lg font-bold text-black">
                        {faq.question}
                      </span>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-black bg-white">
                        {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    {open && (
                      <p className="pb-5 text-sm leading-relaxed text-[#404040] sm:text-base">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-white py-16 text-black lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="mb-8 flex items-end justify-between border-b border-black pb-4">
            <h2 className="font-display text-2xl font-extrabold text-black sm:text-3xl">
              Related Lifting Services
            </h2>
            <Link to="/services" className="font-mono text-xs text-[#202E07] hover:underline">
              VIEW ALL 08 SERVICES
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group flex flex-col justify-between border border-[#E9EBE5] bg-[#F8F9F6] p-6 transition-colors hover:border-black"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#202E07]">
                    SERVICE {rel.number}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-black group-hover:text-[#202E07]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#404040]">{rel.shortExplanation}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-black">
                  <span>INSPECT SERVICE</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalConversionBanner preselectedService={service.enquiryLabel} />
    </main>
  );
}
