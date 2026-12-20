import { useEffect, useState } from 'react';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '../data/kcnData';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#202326]/95 backdrop-blur-md border-b border-white/10 py-2.5 text-white shadow-[0_8px_30px_rgba(0,0,0,0.18)]'
            : 'bg-[#F4F3EF]/85 backdrop-blur-md border-b border-[#202326]/8 py-3 text-[#202326]'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-2.5 px-3.5 sm:gap-4 sm:px-6 md:px-10 lg:px-14">
          {/* Prominent Brand Logo + Mobile Descriptor */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="group flex min-w-0 items-center gap-2.5 focus:outline-none sm:gap-3.5"
            aria-label="KCN Concrete Group Home"
          >
            <img
              src="/images/kcn-logo.png"
              alt="KCN Concrete Group Pty Ltd"
              className="h-14 w-auto shrink-0 rounded-md object-contain shadow-sm transition-transform duration-300 group-hover:scale-[1.03] sm:h-16 md:h-[68px]"
            />
            <div className="flex min-w-0 flex-col leading-tight lg:hidden">
              <span
                className={`truncate text-[9.5px] font-semibold uppercase tracking-[0.06em] ${
                  isScrolled ? 'text-white/90' : 'text-[#202326]'
                }`}
              >
                Commercial &amp; Domestic Concrete Construction
              </span>
              <span
                className={`truncate text-[9px] font-medium uppercase tracking-[0.1em] ${
                  isScrolled ? 'text-[#3BA1F2]' : 'text-[#1D70B6]'
                }`}
              >
                Concrete Pour · Melbourne, Victoria
              </span>
            </div>
          </a>

          {/* Tactile Pill Navigation & Action Buttons (Designjoy-inspired) */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <nav
              className={`flex items-center gap-1 rounded-xl border p-1 transition-colors duration-300 ${
                isScrolled
                  ? 'border-white/12 bg-white/5'
                  : 'border-[#202326]/10 bg-white/80 shadow-[0_2px_8px_rgba(32,35,38,0.04)]'
              }`}
              aria-label="Primary Navigation"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-[13px] font-medium tracking-tight transition-all duration-200 ${
                    isScrolled
                      ? 'text-white/80 hover:bg-white/10 hover:text-white'
                      : 'text-[#202326]/80 hover:bg-[#1D70B6]/10 hover:text-[#1D70B6]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Call Jake Tactile Pill */}
            <a
              href={COMPANY.primaryContact.phoneHref}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-[13px] font-medium tracking-tight transition-all duration-200 ${
                isScrolled
                  ? 'border-white/15 bg-white/5 text-white hover:border-[#1D70B6] hover:bg-[#1D70B6]/15'
                  : 'border-[#202326]/12 bg-white/90 text-[#202326] shadow-[0_2px_8px_rgba(32,35,38,0.05)] hover:border-[#1D70B6]/40 hover:text-[#1D70B6]'
              }`}
            >
              <Phone className="h-3.5 w-3.5 text-[#1D70B6]" />
              <span>Call {COMPANY.primaryContact.name}</span>
            </a>

            {/* Glossy Tactile Primary CTA */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#2580CC] to-[#165A94] px-5 py-2.5 text-[13px] font-semibold tracking-tight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(29,112,182,0.32)] transition-all duration-200 hover:from-[#2C8CE0] hover:to-[#1D70B6] hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Action + Hamburger */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-b from-[#2580CC] to-[#165A94] px-3.5 py-2.5 text-[11px] font-semibold tracking-tight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_12px_rgba(29,112,182,0.3)] sm:px-4 sm:text-xs"
            >
              <span>Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5 hidden sm:inline" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors hover:border-[#1D70B6] hover:text-[#1D70B6] ${
                isScrolled
                  ? 'border-white/15 bg-white/5 text-white'
                  : 'border-[#202326]/15 bg-white/85 text-[#202326] shadow-xs'
              }`}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#202326] transition-all duration-500 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 -translate-y-4'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-28 pb-10">
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3BA1F2]">
              Commercial &amp; Domestic Concrete Construction · Concrete Pour · Melbourne, Victoria
            </p>
            <nav className="flex flex-col border-t border-white/10" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                style={{
                  transitionDelay: mobileOpen ? `${idx * 60 + 80}ms` : '0ms',
                }}
                className={`group flex items-center justify-between border-b border-white/10 py-5 font-display text-2xl font-semibold tracking-tight text-white transition-all duration-300 ${
                  mobileOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                }`}
              >
                <span className="group-hover:text-[#3BA1F2] transition-colors">{link.label}</span>
                <span className="text-xs font-medium tracking-[0.2em] text-[#777C80]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>
          </div>

          <div className="space-y-5">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#2580CC] to-[#165A94] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-xs text-white/70">
              <div>
                <p className="uppercase tracking-[0.14em] text-[#777C80]">Jake</p>
                <a
                  href={COMPANY.primaryContact.phoneHref}
                  className="mt-1 block font-medium text-white hover:text-[#3BA1F2]"
                >
                  {COMPANY.primaryContact.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="uppercase tracking-[0.14em] text-[#777C80]">Mef</p>
                <a
                  href={COMPANY.additionalContact.phoneHref}
                  className="mt-1 block font-medium text-white hover:text-[#3BA1F2]"
                >
                  {COMPANY.additionalContact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
