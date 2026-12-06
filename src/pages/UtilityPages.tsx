import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { FAQS, FaqItem } from '../data/faqs';
import { COMPANY_INFO } from '../data/media';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';
import { FinalConversionBanner } from '../components/FinalConversionBanner';

export function FaqPage() {
  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');
  const [openNum, setOpenNum] = useState<string>('01');

  usePageSEO({
    title: 'Frequently Asked Questions | Kronvex Crane Rental',
    description:
      'Clear answers on crane rental services, industrial machinery lifting, structural component installation, and project quote requirements.',
    structuredData: {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  });

  const filtered = category === 'All' ? FAQS : FAQS.filter((f) => f.category === category);

  return (
    <main>
      <section className="bg-black py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                FREQUENTLY ASKED QUESTIONS
              </span>
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.02] text-white sm:text-6xl">
              CLARITY BEFORE THE FIRST LIFT.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A6A9A1]">
              Direct answers to common operational, scheduling, and quotation questions from
              contractors, engineers, and facility managers.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-black lg:py-24">
        <div className="mx-auto max-w-[1100px] px-5 lg:px-10">
          <div className="mb-10 flex flex-wrap gap-2">
            {(['All', 'Services', 'Planning', 'Operations'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`min-h-[40px] border px-4 py-2 font-mono text-xs transition-colors ${
                  category === cat
                    ? 'border-[#202E07] bg-[#202E07] text-[#D6F1A7]'
                    : 'border-[#E9EBE5] bg-[#F8F9F6] text-[#404040] hover:border-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="divide-y divide-[#E9EBE5] border-y border-black">
            {filtered.map((item) => {
              const open = openNum === item.number;
              return (
                <div key={item.number}>
                  <button
                    type="button"
                    onClick={() => setOpenNum(open ? '' : item.number)}
                    aria-expanded={open}
                    className="flex min-h-[72px] w-full items-center justify-between gap-5 py-6 text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`inline-flex h-7 w-9 shrink-0 items-center justify-center font-mono text-xs font-semibold tabular-nums ${
                          open ? 'bg-[#D6F1A7] text-black' : 'bg-[#F8F9F6] text-[#404040]'
                        }`}
                      >
                        {item.number}
                      </span>
                      <span className="font-display text-lg font-bold text-black sm:text-xl">
                        {item.question}
                      </span>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-black">
                      {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  {open && (
                    <div className="pb-6 pl-13 pr-4">
                      <p className="text-sm leading-relaxed text-[#404040] sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalConversionBanner />
    </main>
  );
}

export function PrivacyPolicyPage() {
  usePageSEO({
    title: 'Privacy Policy | Kronvex Heavy Lifting & Crane Rental',
    description:
      'How Kronvex handles project enquiries, contact details, and uploaded site documentation responsibly.',
  });

  return (
    <main className="bg-white py-20 text-black lg:py-24">
      <div className="mx-auto max-w-[960px] px-5 lg:px-10">
        <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#202E07]">
          LEGAL &amp; DATA HANDLING
        </span>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-black sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 font-mono text-xs text-[#404040]">
          Document Status: Standard Policy Framework — Finalised Upon Legal Review
        </p>

        <div className="mt-10 space-y-8 border-t border-black pt-8 text-sm leading-relaxed text-[#404040] sm:text-base">
          <section>
            <h2 className="font-display text-xl font-bold text-black">
              01. Information Collected Through Project Enquiries
            </h2>
            <p className="mt-3">
              When you submit a crane rental quote request or contact message, we collect the
              contact information and project details you voluntarily provide—including your name,
              company name, phone number, email address, project location, material or machinery
              description, and any optional site photographs or drawings uploaded to assist lift
              assessment.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-black">
              02. Purpose of Processing
            </h2>
            <p className="mt-3">
              Submitted information is used solely to review your lifting requirement, evaluate
              suitable crane configurations, coordinate site reviews, prepare project quotations,
              and communicate regarding your active enquiry.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-black">
              03. Confidentiality of Site Drawings &amp; Facility Photographs
            </h2>
            <p className="mt-3">
              Project drawings, site layouts, and facility photographs shared during quotation
              coordination are treated as confidential operational documentation and are not
              published without explicit written client authorisation.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-black">04. Contact</h2>
            <p className="mt-3">
              For privacy requests or data updates, contact{' '}
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-black underline">
                {COMPANY_INFO.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

export function TermsPage() {
  usePageSEO({
    title: 'Terms and Conditions | Kronvex Heavy Lifting & Crane Rental',
    description:
      'General website terms and operational quotation conditions for Kronvex Heavy Lifting & Crane Rental.',
  });

  return (
    <main className="bg-white py-20 text-black lg:py-24">
      <div className="mx-auto max-w-[960px] px-5 lg:px-10">
        <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#202E07]">
          LEGAL &amp; SERVICE TERMS
        </span>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-black sm:text-5xl">
          Terms and Conditions
        </h1>
        <p className="mt-4 font-mono text-xs text-[#404040]">
          Document Status: Standard Terms Framework — Finalised Upon Legal Review
        </p>

        <div className="mt-10 space-y-8 border-t border-black pt-8 text-sm leading-relaxed text-[#404040] sm:text-base">
          <section>
            <h2 className="font-display text-xl font-bold text-black">
              01. Informational Scope &amp; Non-Binding Website Content
            </h2>
            <p className="mt-3">
              Descriptions, diagrams, and equipment category summaries presented on this website
              are provided for general operational orientation. Actual crane models, load charts,
              site suitability, and service pricing are confirmed exclusively via written project
              quotation following requirement review.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-black">
              02. Site Conditions &amp; Customer Responsibilities
            </h2>
            <p className="mt-3">
              All crane rental arrangements remain subject to verified site access, ground bearing
              suitability, overhead clearance confirmation, and mutually agreed operational
              coordination schedules prior to mobilisation.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-black">
              03. Formal Hire Agreements
            </h2>
            <p className="mt-3">
              Confirmed crane rental bookings are governed by the formal written crane hire
              contract and operational terms issued upon quotation acceptance.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

export function NotFoundPage() {
  usePageSEO({
    title: '404 — Page Not Found | Kronvex',
    description: 'The requested page could not be found on Kronvex Heavy Lifting & Crane Rental.',
  });

  return (
    <main className="bg-eng-grid-dark bg-black py-24 text-white lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="max-w-2xl border border-[#404040] bg-[#0D0D0D] p-8 sm:p-14">
          <span className="inline-block bg-[#202E07] px-3 py-1 font-mono text-xs text-[#D6F1A7]">
            ERROR 404 · COORDINATES NOT FOUND
          </span>
          <h1 className="mt-6 font-display text-5xl font-extrabold leading-none text-white sm:text-7xl">
            404.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#A6A9A1]">
            The page or lifting brief route you requested does not exist or has moved. Return to
            our homepage or explore our crane rental services directly.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[46px] items-center gap-2 bg-[#D6F1A7] px-6 py-3 text-xs font-semibold text-black hover:bg-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[46px] items-center gap-2 border border-[#404040] px-6 py-3 text-xs font-semibold text-white hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
            >
              <span>Crane Rental Services</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/quote"
              className="inline-flex min-h-[46px] items-center gap-2 border border-[#404040] px-6 py-3 text-xs font-semibold text-white hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
            >
              <span>Request a Quote</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
