import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { INSIGHTS, getInsightBySlug } from '../data/insights';
import { getServiceBySlug } from '../data/services';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';
import { EngineeringPhoto } from '../components/EngineeringPhoto';
import { FinalConversionBanner } from '../components/FinalConversionBanner';
import { NotFoundPage } from './UtilityPages';

export function InsightsIndexPage() {
  usePageSEO({
    title: 'Insights & Lift Planning Guides | Kronvex Crane Rental',
    description:
      'Practical engineering guides and operational checklists for site preparation, factory machinery moves, and structural crane lifting coordination.',
  });

  return (
    <main>
      <section className="bg-black py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                INSIGHTS &amp; TECHNICAL GUIDES
              </span>
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.02] text-white sm:text-6xl">
              PRACTICAL KNOWLEDGE FOR COMPLEX LIFTING OPERATIONS.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A6A9A1]">
              Editorial technical notes designed to help contractors, plant managers, and project
              engineers plan safer, smoother crane operations.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-black lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="divide-y divide-[#E9EBE5] border-y border-black">
            {INSIGHTS.map((article) => (
              <Link
                key={article.slug}
                to={`/insights/${article.slug}`}
                className="group grid grid-cols-1 items-center gap-8 py-10 transition-colors lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <EngineeringPhoto
                    src={article.image}
                    alt={article.imageAlt}
                    indexNumber={article.number}
                    datumCode={article.category.toUpperCase()}
                    overlayStyle="minimal"
                    className="aspect-[16/10] w-full"
                  />
                </div>
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#404040]">
                    <span className="font-semibold text-[#202E07]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-black group-hover:text-[#202E07] sm:text-3xl">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#404040]">{article.excerpt}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-black group-hover:text-[#202E07]">
                    <span>READ ARTICLE</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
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

export function InsightDetailPage({ slug }: { slug: string }) {
  const article = getInsightBySlug(slug);

  usePageSEO({
    title: article ? `${article.title} | Insights — Kronvex` : 'Article Not Found',
    description: article ? article.excerpt : 'Requested technical article could not be located.',
    structuredData: article
      ? {
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          author: {
            '@type': 'Organization',
            name: 'Kronvex Heavy Lifting & Crane Rental',
          },
        }
      : undefined,
  });

  if (!article) return <NotFoundPage />;

  const relatedService = getServiceBySlug(article.relatedServiceSlug);

  return (
    <main>
      <article className="bg-white py-16 text-black lg:py-24">
        <div className="mx-auto max-w-[1040px] px-5 lg:px-10">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#404040] hover:text-black"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ALL INSIGHTS &amp; GUIDES</span>
          </Link>

          <div className="mt-8 flex items-center gap-2 font-mono text-xs text-[#404040]">
            <span className="font-semibold text-[#202E07]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.06] text-black sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#404040]">{article.excerpt}</p>

          <div className="mt-10">
            <EngineeringPhoto
              src={article.image}
              alt={article.imageAlt}
              indexNumber={article.number}
              datumCode={article.category.toUpperCase()}
              overlayStyle="datum"
              priority
              className="aspect-[16/9] w-full"
            />
          </div>

          <div className="mt-12 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="border-t border-[#E9EBE5] pt-8">
                <h2 className="font-display text-2xl font-bold text-black">{section.heading}</h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#404040]">
                  {section.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {relatedService && (
            <div className="mt-14 border border-black bg-[#F8F9F6] p-6 sm:p-8">
              <span className="font-mono text-xs font-semibold text-[#202E07]">
                RELATED LIFTING CAPABILITY
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-black">
                {relatedService.title}
              </h3>
              <p className="mt-2 text-sm text-[#404040]">{relatedService.shortExplanation}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to={`/services/${relatedService.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-black px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#202E07] hover:text-[#D6F1A7]"
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/quote?service=${encodeURIComponent(relatedService.enquiryLabel)}`}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#D6F1A7] px-5 py-2.5 text-xs font-semibold text-black hover:bg-[#202E07] hover:text-[#D6F1A7]"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </article>

      <FinalConversionBanner />
    </main>
  );
}
