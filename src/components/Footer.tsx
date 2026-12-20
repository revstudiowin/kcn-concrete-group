import { ArrowUpRight } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '../data/kcnData';

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#181A1D] text-white border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 md:px-10 lg:px-14 lg:py-20">
        {/* Monumental All-Caps Display Wordmark Above Contacts & Details */}
        <div className="reveal-up border-b border-white/12 pb-8 mb-10 sm:pb-10 sm:mb-12 lg:pb-14 lg:mb-16">
          <p className="section-label text-[#3BA1F2] mb-2 sm:mb-3 text-[10px] sm:text-xs">
            COMMERCIAL &amp; DOMESTIC CONCRETE CONSTRUCTION
          </p>
          <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.92] text-white text-[clamp(1.85rem,7.8vw,7.75rem)] break-words">
            KCN CONCRETE <span className="text-[#3BA1F2]">GROUP</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-12">
          {/* Branding & Description */}
          <div className="md:col-span-5 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#home');
              }}
              className="inline-block"
              aria-label="KCN Concrete Group Home"
            >
              <img
                src="/images/kcn-logo.png"
                alt="KCN Concrete Group Pty Ltd"
                className="h-14 w-auto rounded-md object-contain sm:h-20 md:h-24"
              />
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-[#777C80]">
              Commercial and domestic concrete construction across Melbourne, Victoria. Structural
              slabs, civil concrete works, site preparation, and precision architectural finishes.
            </p>

            <p className="text-xs uppercase tracking-[0.16em] text-white/70">
              {COMPANY.location}, {COMPANY.country}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <span className="section-label text-[#3BA1F2]">Navigation</span>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-sm text-white/75 transition-colors hover:text-[#3BA1F2]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4 space-y-5">
            <span className="section-label text-[#3BA1F2]">Contact</span>
            <div className="mt-5 space-y-3 text-sm text-white/80">
              <p>
                <span className="text-[#777C80]">{COMPANY.primaryContact.name}:</span>{' '}
                <a
                  href={COMPANY.primaryContact.phoneHref}
                  className="hover:text-[#3BA1F2] transition-colors"
                >
                  {COMPANY.primaryContact.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="text-[#777C80]">{COMPANY.additionalContact.name}:</span>{' '}
                <a
                  href={COMPANY.additionalContact.phoneHref}
                  className="hover:text-[#3BA1F2] transition-colors"
                >
                  {COMPANY.additionalContact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={COMPANY.primaryContact.emailHref}
                  className="hover:text-[#3BA1F2] transition-colors break-all"
                >
                  {COMPANY.primaryContact.email}
                </a>
              </p>
            </div>

            <div className="pt-2">
              <a
                href={COMPANY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#1D70B6] hover:text-[#3BA1F2]"
              >
                <span>Instagram {COMPANY.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#3BA1F2]" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-[#777C80] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.</p>
          <p className="uppercase tracking-[0.14em]">
            Commercial &amp; Domestic Concrete Construction
          </p>
        </div>
      </div>
    </footer>
  );
}
