import React from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesIndexPage } from './pages/ServicesIndexPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { EquipmentDetailPage, EquipmentIndexPage } from './pages/EquipmentPages';
import { IndustriesIndexPage, IndustryDetailPage } from './pages/IndustryPages';
import { ProjectDetailPage, ProjectsIndexPage } from './pages/ProjectPages';
import { ProcessPage } from './pages/ProcessPage';
import { InsightDetailPage, InsightsIndexPage } from './pages/InsightsPages';
import { QuotePage } from './pages/QuotePage';
import { ContactPage } from './pages/ContactPage';
import {
  FaqPage,
  NotFoundPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/UtilityPages';

function RouteView() {
  const { path } = useRouter();

  if (path === '/' || path === '') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/services') return <ServicesIndexPage />;
  if (path.startsWith('/services/')) {
    return <ServiceDetailPage slug={path.slice('/services/'.length)} />;
  }
  if (path === '/equipment') return <EquipmentIndexPage />;
  if (path.startsWith('/equipment/')) {
    return <EquipmentDetailPage slug={path.slice('/equipment/'.length)} />;
  }
  if (path === '/industries') return <IndustriesIndexPage />;
  if (path.startsWith('/industries/')) {
    return <IndustryDetailPage slug={path.slice('/industries/'.length)} />;
  }
  if (path === '/projects') return <ProjectsIndexPage />;
  if (path.startsWith('/projects/')) {
    return <ProjectDetailPage slug={path.slice('/projects/'.length)} />;
  }
  if (path === '/process') return <ProcessPage />;
  if (path === '/insights') return <InsightsIndexPage />;
  if (path.startsWith('/insights/')) {
    return <InsightDetailPage slug={path.slice('/insights/'.length)} />;
  }
  if (path === '/quote') return <QuotePage />;
  if (path === '/contact') return <ContactPage />;
  if (path === '/faq') return <FaqPage />;
  if (path === '/privacy-policy') return <PrivacyPolicyPage />;
  if (path === '/terms') return <TermsPage />;

  return <NotFoundPage />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="flex min-h-screen flex-col bg-white text-black">
        <Header />
        <div className="flex-1">
          <RouteView />
        </div>
        <Footer />
      </div>
    </RouterProvider>
  );
}
