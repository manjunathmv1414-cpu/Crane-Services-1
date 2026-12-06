import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from '../lib/router';
import { SERVICES } from '../data/services';
import { INDUSTRIES } from '../data/industries';
import { COMPANY_INFO } from '../data/media';

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-[#404040]">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 lg:px-10 lg:pt-20">
        {/* Top Architectural Identity + Direct Dispatch Row */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#404040] pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" aria-hidden="true">
                <rect x="0.75" y="0.75" width="30.5" height="30.5" stroke="#FFFFFF" strokeWidth="1.5" />
                <path d="M6 25 L23 7" stroke="#D6F1A7" strokeWidth="2.5" />
                <line x1="23" y1="7" x2="23" y2="20" stroke="#FFFFFF" strokeWidth="1.5" />
                <rect x="20" y="20" width="6" height="4" fill="#D6F1A7" />
                <line x1="6" y1="25" x2="15" y2="25" stroke="#FFFFFF" strokeWidth="2" />
              </svg>
              <span className="font-display text-xl font-extrabold tracking-[0.1em]">
                {COMPANY_INFO.brandShort}
              </span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A6A9A1]">
              Professional crane rental and heavy lifting support for construction sites, civil
              infrastructure, industrial machinery movement, and factory material handling.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 bg-[#D6F1A7] px-5 py-3 text-xs font-semibold tracking-wide text-black transition-colors hover:bg-white"
              >
                <span>Request a Crane Rental Quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/process"
                className="inline-flex items-center gap-2 border border-[#404040] px-5 py-3 text-xs font-medium text-white transition-colors hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
              >
                <span>Our Lifting Process</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7">
            {/* Quick Links */}
            <div>
              <h3 className="font-mono text-xs tracking-[0.14em] text-[#D6F1A7]">
                NAVIGATION
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E9EBE5]">
                <li><Link to="/" className="transition-colors hover:text-[#D6F1A7]">Home</Link></li>
                <li><Link to="/about" className="transition-colors hover:text-[#D6F1A7]">About Us</Link></li>
                <li><Link to="/services" className="transition-colors hover:text-[#D6F1A7]">Crane Rental Services</Link></li>
                <li><Link to="/equipment" className="transition-colors hover:text-[#D6F1A7]">Equipment Directory</Link></li>
                <li><Link to="/projects" className="transition-colors hover:text-[#D6F1A7]">Project Portfolio</Link></li>
                <li><Link to="/process" className="transition-colors hover:text-[#D6F1A7]">Work Process</Link></li>
                <li><Link to="/insights" className="transition-colors hover:text-[#D6F1A7]">Insights &amp; Guides</Link></li>
                <li><Link to="/faq" className="transition-colors hover:text-[#D6F1A7]">FAQs</Link></li>
                <li><Link to="/contact" className="transition-colors hover:text-[#D6F1A7]">Contact Us</Link></li>
              </ul>
            </div>

            {/* Crane Rental Services */}
            <div>
              <h3 className="font-mono text-xs tracking-[0.14em] text-[#D6F1A7]">
                CRANE RENTAL SERVICES
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E9EBE5]">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="transition-colors hover:text-[#D6F1A7]"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries & Direct Contact */}
            <div className="space-y-8">
              <div>
                <h3 className="font-mono text-xs tracking-[0.14em] text-[#D6F1A7]">
                  INDUSTRIES
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#E9EBE5]">
                  {INDUSTRIES.map((industry) => (
                    <li key={industry.slug}>
                      <Link
                        to={`/industries/${industry.slug}`}
                        className="transition-colors hover:text-[#D6F1A7]"
                      >
                        {industry.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Details & Social Links Strip */}
        <div className="grid grid-cols-1 gap-6 border-b border-[#404040] py-8 md:grid-cols-4">
          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D6F1A7]" aria-hidden="true" />
            <div>
              <p className="font-mono text-[11px] tracking-wider text-[#A6A9A1]">PHONE</p>
              <a
                href={COMPANY_INFO.phoneHref}
                className="mt-1 block font-mono text-sm text-white tabular-nums transition-colors hover:text-[#D6F1A7]"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D6F1A7]" aria-hidden="true" />
            <div>
              <p className="font-mono text-[11px] tracking-wider text-[#A6A9A1]">EMAIL</p>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="mt-1 block text-sm text-white transition-colors hover:text-[#D6F1A7]"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 md:col-span-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D6F1A7]" aria-hidden="true" />
            <div>
              <p className="font-mono text-[11px] tracking-wider text-[#A6A9A1]">OPERATIONS BASE</p>
              <p className="mt-1 text-sm text-[#E9EBE5]">{COMPANY_INFO.address}</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Social Row */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-[#A6A9A1] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.brandFull}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-[#D6F1A7]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#D6F1A7]">
              Terms and Conditions
            </Link>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#D6F1A7]"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#D6F1A7]"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
