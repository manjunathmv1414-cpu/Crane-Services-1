import React, { useEffect, useState } from 'react';
import { Menu, Phone, X, ArrowUpRight } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { COMPANY_INFO } from '../data/media';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Equipment', to: '/equipment' },
  { label: 'Industries', to: '/industries' },
  { label: 'Projects', to: '/projects' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [path]);

  const isActive = (to: string) => {
    if (to === '/') return path === '/';
    return path === to || path.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white transition-shadow duration-200">
      {/* Thin Pure Black Information Strip — collapses cleanly on scroll */}
      <div
        className={`overflow-hidden bg-black text-white transition-all duration-200 ${
          scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-2 lg:px-10">
          <p className="truncate font-mono text-[10px] tracking-[0.16em] text-[#E9EBE5] sm:text-[11px]">
            CRANE RENTAL <span className="mx-1.5 text-[#D6F1A7]">|</span> HEAVY LIFTING{' '}
            <span className="mx-1.5 text-[#D6F1A7]">|</span> INDUSTRIAL MACHINERY MOVEMENT
          </p>
          <a
            href={COMPANY_INFO.phoneHref}
            className="hidden shrink-0 items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#D6F1A7] transition-colors hover:text-white sm:inline-flex"
          >
            <Phone className="h-3 w-3" aria-hidden="true" />
            <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main White Architectural Navigation Bar */}
      <div
        className={`border-b border-[#E9EBE5] bg-white transition-all duration-200 ${
          scrolled ? 'shadow-[0_1px_0_0_rgba(0,0,0,0.08)]' : ''
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 lg:px-10 transition-all duration-200 ${
            scrolled ? 'h-14' : 'h-18'
          }`}
        >
          {/* Left: Architectural Geometric Logo Mark + Brand Wordmark */}
          <Link
            to="/"
            className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-black"
            aria-label="Kronvex Home"
          >
            <svg
              viewBox="0 0 32 32"
              className="h-7 w-7 shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <rect x="0.75" y="0.75" width="30.5" height="30.5" stroke="#000000" strokeWidth="1.5" />
              <path d="M6 25 L23 7" stroke="#202E07" strokeWidth="2.5" />
              <line x1="23" y1="7" x2="23" y2="20" stroke="#000000" strokeWidth="1.5" />
              <rect x="20" y="20" width="6" height="4" fill="#D6F1A7" stroke="#202E07" strokeWidth="1.2" />
              <line x1="6" y1="25" x2="15" y2="25" stroke="#000000" strokeWidth="2" />
            </svg>
            <span className="font-display text-lg font-extrabold tracking-[0.08em] text-black">
              {COMPANY_INFO.brandShort}
            </span>
          </Link>

          {/* Centre: Clean Single-Line Navigation with Deep-Olive Active Indicators */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 xl:gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[#202E07] font-semibold'
                      : 'text-[#404040] hover:text-black'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 -bottom-1 left-0 h-[2px] transition-transform duration-200 origin-left ${
                      active
                        ? 'scale-x-100 bg-[#202E07]'
                        : 'scale-x-0 bg-[#D6F1A7]'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Sharp Pale-Lime Highlighted Enquiry CTA + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/quote"
              className="inline-flex h-10 items-center gap-2 bg-[#D6F1A7] px-4 text-xs font-semibold tracking-wide text-black whitespace-nowrap shrink-0 border border-[#202E07]/20 transition-colors duration-150 hover:bg-[#202E07] hover:text-[#D6F1A7] sm:px-5"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#E9EBE5] text-black transition-colors hover:border-black lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#E9EBE5] bg-white lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-[1440px] flex-col divide-y divide-[#E9EBE5] px-5 py-2"
          >
            {NAV_ITEMS.map((item, idx) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex min-h-[48px] items-center justify-between py-2 text-sm font-medium ${
                    active ? 'text-[#202E07] font-semibold' : 'text-black'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#404040] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {active && (
                    <span className="h-2 w-6 bg-[#D6F1A7] border border-[#202E07]" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
            <div className="flex flex-col gap-3 py-4">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex min-h-[46px] items-center justify-center gap-2 border border-black bg-black px-4 font-mono text-xs text-white"
              >
                <Phone className="h-4 w-4 text-[#D6F1A7]" aria-hidden="true" />
                <span className="tabular-nums">Call Dispatch: {COMPANY_INFO.phoneDisplay}</span>
              </a>
              <Link
                to="/quote"
                className="flex min-h-[46px] items-center justify-center gap-2 bg-[#D6F1A7] px-4 text-xs font-semibold text-black"
              >
                <span>Request a Project Quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
