import React from 'react';
import { usePageSEO } from '../lib/seo';
import { HeroSection } from '../components/home/HeroSection';
import { ApplicationIndexSection } from '../components/home/ApplicationIndexSection';
import { ServiceNavigatorSection } from '../components/home/ServiceNavigatorSection';
import { EngineeringStudioSection } from '../components/home/EngineeringStudioSection';
import { EquipmentDirectorySection } from '../components/home/EquipmentDirectorySection';
import { LiftingProcessSection } from '../components/home/LiftingProcessSection';
import { IndustryEnvironmentsSection } from '../components/home/IndustryEnvironmentsSection';
import { ProjectPortfolioSection } from '../components/home/ProjectPortfolioSection';
import { CompanyIdentitySection } from '../components/home/CompanyIdentitySection';
import { EnquiryTerminalSection } from '../components/home/EnquiryTerminalSection';
import { FaqSection } from '../components/home/FaqSection';
import { FinalConversionBanner } from '../components/FinalConversionBanner';
import { FAQS } from '../data/faqs';

export function HomePage() {
  usePageSEO({
    title: 'Kronvex Crane Rental & Heavy Lifting Solutions',
    description:
      'Professional crane rental, heavy lifting, industrial machinery movement, structural component installation, and factory material handling support.',
    structuredData: {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    },
  });

  return (
    <main>
      {/* 02 · Industrial Brand Statement Hero */}
      <HeroSection />
      {/* 03 · Project Applications Index */}
      <ApplicationIndexSection />
      {/* 04 · Interactive Service Navigator (Engineering Control Panel) */}
      <ServiceNavigatorSection />
      {/* 05 · Engineering Visualisation Studio */}
      <EngineeringStudioSection />
      {/* 06 · Equipment and Fleet Directory */}
      <EquipmentDirectorySection />
      {/* 07 · Lifting Process: Requirement to Execution */}
      <LiftingProcessSection />
      {/* 08 · Industry Environments Horizontal Gallery */}
      <IndustryEnvironmentsSection />
      {/* 09 · Project Portfolio: Work in Motion */}
      <ProjectPortfolioSection />
      {/* 10 · Company Identity and Operational Values */}
      <CompanyIdentitySection />
      {/* 11 · Interactive Project Enquiry Terminal */}
      <EnquiryTerminalSection />
      {/* 12 · Frequently Asked Questions */}
      <FaqSection />
      {/* 13 · Final Conversion Section */}
      <FinalConversionBanner />
    </main>
  );
}
