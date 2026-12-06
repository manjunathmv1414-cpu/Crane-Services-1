import React, { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { FAQS } from '../../data/faqs';
import { Link } from '../../lib/router';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-20 text-black lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Architectural Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[3px] w-10 bg-[#D6F1A7] border border-[#202E07]/25" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.16em] text-[#202E07]">
                  12 · FREQUENTLY ASKED QUESTIONS
                </span>
              </div>

              <h2
                id="faq-heading"
                className="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.025em] text-black sm:text-5xl"
              >
                CLARITY BEFORE THE FIRST LIFT.
              </h2>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#404040] sm:text-base">
                Straight answers on our crane rental scope, machinery handling support, and the
                information needed to review your project requirements accurately.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center gap-2 bg-[#202E07] px-6 py-3.5 text-sm font-semibold text-[#D6F1A7] transition-colors hover:bg-black hover:text-white"
                >
                  <span>Contact Our Team</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/faq"
                  className="inline-flex min-h-[48px] items-center gap-2 border border-black px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
                >
                  <span>All FAQs</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Expandable Numbered Technical Accordion */}
          <div className="border-t border-black lg:col-span-7">
            <div className="divide-y divide-[#E9EBE5] border-b border-black">
              {FAQS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.number} className="relative">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="group flex min-h-[72px] w-full items-center justify-between gap-5 py-6 text-left transition-colors"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`inline-flex h-7 w-9 shrink-0 items-center justify-center font-mono text-xs font-semibold tabular-nums transition-colors ${
                            isOpen
                              ? 'bg-[#D6F1A7] text-black'
                              : 'bg-[#F8F9F6] text-[#404040] group-hover:text-black'
                          }`}
                        >
                          {item.number}
                        </span>
                        <span
                          className={`font-display text-lg font-bold leading-snug transition-colors sm:text-xl ${
                            isOpen ? 'text-[#202E07]' : 'text-black group-hover:text-[#202E07]'
                          }`}
                        >
                          {item.question}
                        </span>
                      </div>

                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                          isOpen
                            ? 'border-[#202E07] bg-[#202E07] text-[#D6F1A7]'
                            : 'border-[#E9EBE5] text-black group-hover:border-black'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-6 pl-13 pr-4 sm:pl-15">
                        <div className="mb-3 h-[2px] w-14 bg-[#D6F1A7]" aria-hidden="true" />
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
        </div>
      </div>
    </section>
  );
}
