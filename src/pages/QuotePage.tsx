import React from 'react';
import { Phone, Mail } from 'lucide-react';
import { useRouter } from '../lib/router';
import { usePageSEO } from '../lib/seo';
import { EnquiryTerminalSection } from '../components/home/EnquiryTerminalSection';
import { COMPANY_INFO } from '../data/media';

export function QuotePage() {
  const { query } = useRouter();
  const preselected = query.get('service') || '';

  usePageSEO({
    title: 'Request a Crane Rental Quote | Kronvex Heavy Lifting',
    description:
      'Submit your project lifting requirements, load details, site access information, and optional drawings to request an accurate crane rental quote.',
  });

  return (
    <main className="bg-black text-white">
      <section className="border-b border-[#404040] pt-16 pb-12 lg:pt-24 lg:pb-14">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                  DEDICATED PROJECT QUOTE TERMINAL
                </span>
              </div>
              <h1 className="font-display text-4xl font-extrabold leading-[1.02] text-white sm:text-6xl">
                REQUEST A CRANE RENTAL QUOTE.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A6A9A1]">
                Share what your site needs to lift, move, or position. Attach site photographs or
                engineering drawings where available so our lifting team can assess requirements
                accurately.
              </p>
            </div>

            <div className="border border-[#404040] bg-[#191919] p-6 lg:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#D6F1A7]">
                NEED DIRECT ASSISTANCE?
              </p>
              <a
                href={COMPANY_INFO.phoneHref}
                className="mt-3 flex items-center gap-2 font-mono text-base font-semibold text-white tabular-nums hover:text-[#D6F1A7]"
              >
                <Phone className="h-4 w-4 text-[#D6F1A7]" aria-hidden="true" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="mt-2 flex items-center gap-2 text-xs text-[#A6A9A1] hover:text-[#D6F1A7]"
              >
                <Mail className="h-3.5 w-3.5 text-[#D6F1A7]" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <EnquiryTerminalSection initialService={preselected} compactHeader />
    </main>
  );
}
