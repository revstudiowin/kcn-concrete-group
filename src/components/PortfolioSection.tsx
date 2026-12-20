import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  ADDITIONAL_PROJECT_SUBURBS,
  COMPANY,
  PROJECT_REFERENCES,
} from '../data/kcnData';

export function PortfolioSection() {
  const [featured, second, third] = PROJECT_REFERENCES;

  return (
    <section
      id="work"
      className="relative bg-[#F4F3EF] text-[#202326] py-14 sm:py-24 md:py-32 lg:py-36 border-t border-[#202326]/12 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="reveal-up mb-10 sm:mb-14 flex flex-col gap-5 sm:gap-6 border-b border-[#202326]/15 pb-7 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 sm:mb-4 flex items-center gap-3">
              <span className="inline-block h-2 w-2 bg-[#1D70B6]" />
              <span className="section-label text-[#202326]">SELECTED WORK</span>
            </div>
            <h2 className="font-display text-[1.75rem] leading-[1.08] font-bold tracking-[-0.03em] text-[#202326] sm:text-5xl sm:leading-[1.0] xl:text-[3.75rem]">
              OUR WORK SPEAKS
              <span className="block text-[#1D70B6]">IN CONCRETE.</span>
            </h2>
          </div>

          <a
            href={COMPANY.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 self-start border border-[#202326] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#202326] transition-all duration-300 hover:bg-[#202326] hover:text-white lg:self-auto"
          >
            <span>Site Updates {COMPANY.instagramHandle}</span>
            <ArrowUpRight className="h-4 w-4 text-[#1D70B6]" />
          </a>
        </div>

        {/* Asymmetric Editorial Portfolio Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 01 — Full-Width Dominant Commercial Panel */}
          <article className="reveal-up group lg:col-span-12 border border-[#202326]/15 bg-[#202326] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="clip-reveal relative aspect-[16/10] lg:aspect-[16/9] lg:col-span-8 overflow-hidden bg-[#353A3E]">
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-5 left-5 bg-[#202326]/90 px-4 py-2 backdrop-blur-sm">
                  <span className="font-display text-xs font-semibold tracking-[0.18em] text-[#3BA1F2]">
                    {featured.number} // {featured.category.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-4 lg:p-10 text-white">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#3BA1F2]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{featured.location}</span>
                  </div>
                  <h3 className="mt-3 sm:mt-4 font-display text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                    {featured.title}
                  </h3>
                  <div className="mt-6 h-px w-12 bg-[#1D70B6]" />
                </div>

                <div className="mt-10 border-t border-white/10 pt-5">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#777C80]">
                    {featured.isIllustrativeNote}
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* 02 — Tall / Asymmetric Industrial Hardstand Panel */}
          <article className="reveal-in-left group lg:col-span-5 flex flex-col border border-[#202326]/15 bg-white overflow-hidden">
            <div className="clip-reveal relative aspect-[4/3] lg:aspect-[4/4.2] overflow-hidden bg-[#353A3E]">
              <img
                src={second.image}
                alt={second.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute top-5 left-5 bg-[#202326]/90 px-4 py-2 backdrop-blur-sm">
                <span className="font-display text-xs font-semibold tracking-[0.18em] text-[#3BA1F2]">
                  {second.number} // {second.category.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#1D70B6]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{second.location}</span>
                </div>
                <h3 className="mt-2.5 sm:mt-3 font-display text-xl font-bold text-[#202326] sm:text-3xl">
                  {second.title}
                </h3>
              </div>
              <p className="mt-6 border-t border-[#202326]/10 pt-4 text-[11px] uppercase tracking-[0.14em] text-[#777C80]">
                {second.isIllustrativeNote}
              </p>
            </div>
          </article>

          {/* 03 — Wide Residential & Concrete Works Panel */}
          <article className="reveal-in-right group lg:col-span-7 flex flex-col border border-[#202326]/15 bg-white overflow-hidden">
            <div className="clip-reveal relative aspect-[4/3] lg:aspect-[16/11] overflow-hidden bg-[#353A3E]">
              <img
                src={third.image}
                alt={third.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute top-5 left-5 bg-[#202326]/90 px-4 py-2 backdrop-blur-sm">
                <span className="font-display text-xs font-semibold tracking-[0.18em] text-[#3BA1F2]">
                  {third.number} // {third.category.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#1D70B6]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{third.location}</span>
                </div>
                <h3 className="mt-2.5 sm:mt-3 font-display text-xl font-bold text-[#202326] sm:text-3xl">
                  {third.title}
                </h3>
              </div>
              <p className="mt-6 border-t border-[#202326]/10 pt-4 text-[11px] uppercase tracking-[0.14em] text-[#777C80]">
                {third.isIllustrativeNote}
              </p>
            </div>
          </article>
        </div>

        {/* Additional Project Locations Strip */}
        <div className="reveal-up mt-10 flex flex-col justify-between gap-6 border border-[#202326]/15 bg-white p-6 sm:flex-row sm:items-center lg:px-8">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#1D70B6]" />
            <span className="section-label text-[#202326]">
              Additional Project Locations
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {ADDITIONAL_PROJECT_SUBURBS.map((suburb) => (
              <span
                key={suburb}
                className="font-display text-base font-semibold tracking-tight text-[#353A3E] flex items-center gap-2"
              >
                <span className="h-1 w-1 rounded-full bg-[#1D70B6]" />
                {suburb}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
