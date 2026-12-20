import { APPROACH_PILLARS } from '../data/kcnData';

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="relative bg-[#202326] text-white py-14 sm:py-24 md:py-32 lg:py-36 bg-architectural-grid overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="reveal-up mb-10 sm:mb-16 grid grid-cols-1 gap-5 sm:gap-8 border-b border-white/12 pb-8 sm:pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 sm:mb-4 flex items-center gap-3">
              <span className="inline-block h-2 w-2 bg-[#1D70B6]" />
              <span className="section-label text-white/80">THE KCN APPROACH</span>
            </div>
            <h2 className="font-display text-[1.75rem] leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.0] xl:text-[3.75rem]">
              EVERY DETAIL MATTERS.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-white/70">
              Concrete construction leaves no room for shortcuts. Our process is structured around
              thorough preparation, disciplined structural execution, and clean surface finishing.
            </p>
          </div>
        </div>

        {/* Four Pillars */}
        <div className="stagger-grid grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/12">
          {APPROACH_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="stagger-item group relative border-r border-b border-white/12 p-6 sm:p-10 lg:p-12 transition-colors duration-300 hover:bg-[#353A3E]/40"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-bold text-[#3BA1F2] sm:text-4xl">
                  {pillar.number}
                </span>
                <span className="h-px w-12 bg-white/15 transition-all duration-300 group-hover:w-20 group-hover:bg-[#1D70B6]" />
              </div>

              <h3 className="mt-5 sm:mt-8 font-display text-xl font-bold tracking-tight text-white sm:text-[1.75rem]">
                {pillar.title}
              </h3>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
