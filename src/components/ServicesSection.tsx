import { SERVICE_CATEGORIES } from '../data/kcnData';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-[#FFFFFF] text-[#202326] py-14 sm:py-24 md:py-32 lg:py-36 border-t border-[#202326]/12 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="reveal-up mb-10 sm:mb-16 flex flex-col gap-4 sm:gap-6 border-b border-[#202326]/15 pb-7 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 sm:mb-4 flex items-center gap-3">
              <span className="inline-block h-2 w-2 bg-[#1D70B6]" />
              <span className="section-label text-[#202326]">WHAT WE DO</span>
            </div>
            <h2 className="font-display text-[1.75rem] leading-[1.08] font-bold tracking-[-0.03em] text-[#202326] sm:text-5xl sm:leading-[1.0] xl:text-[3.75rem]">
              CONCRETE SOLUTIONS.
              <span className="block text-[#1D70B6]">FROM GROUNDWORK TO FINISH.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#353A3E] lg:text-base">
            Comprehensive structural, civil, preparation, and surface finishing capabilities for
            commercial builders, developers, and residential clients across Melbourne.
          </p>
        </div>

        {/* Architectural Category Panels */}
        <div className="space-y-16 sm:space-y-24 lg:space-y-32">
          {SERVICE_CATEGORIES.map((category, catIdx) => {
            const isReversed = catIdx % 2 === 1;

            return (
              <article
                key={category.id}
                className="reveal-up grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start"
              >
                {/* Imagery Column */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {/* Primary Featured Image */}
                  <div className="clip-reveal group relative overflow-hidden border border-[#202326]/15 bg-[#202326]">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.imageAlt}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute top-4 left-4 bg-[#202326]/90 px-3.5 py-1.5 backdrop-blur-sm">
                      <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#3BA1F2]">
                        CATEGORY {category.number}
                      </span>
                    </div>
                  </div>

                  {/* Secondary Detail Image + Scope Bar */}
                  <div className="grid grid-cols-12 gap-3 sm:gap-5 items-stretch">
                    <div className="col-span-7 group relative overflow-hidden border border-[#202326]/15 bg-[#202326]">
                      <div className="aspect-[16/10] h-full w-full overflow-hidden">
                        <img
                          src={category.secondaryImage}
                          alt={category.secondaryImageAlt}
                          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div className="col-span-5 flex flex-col justify-between border border-[#202326]/15 bg-[#F4F3EF] p-3.5 sm:p-5">
                      <span className="font-display text-2xl sm:text-3xl font-bold text-[#1D70B6]">
                        {String(category.items.length).padStart(2, '0')}
                      </span>
                      <div>
                        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#202326]">
                          Core Capabilities
                        </p>
                        <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs text-[#777C80]">
                          Commercial &amp; Domestic
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specification List Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="border-b border-[#202326] pb-5 sm:pb-6">
                    <div className="flex items-baseline gap-3 sm:gap-4">
                      <span className="font-display text-xl sm:text-2xl font-bold text-[#1D70B6]">
                        {category.number}
                      </span>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#202326] sm:text-4xl">
                        {category.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 sm:mt-3 text-sm sm:text-base leading-relaxed text-[#353A3E]">
                      {category.subtitle}
                    </p>
                  </div>

                  {/* Architectural Two-Column Specification Grid */}
                  <div className="stagger-grid grid grid-cols-1 sm:grid-cols-2 border-l border-[#202326]/15">
                    {category.items.map((item, idx) => (
                      <div
                        key={item.name}
                        className="stagger-item group relative border-r border-b border-[#202326]/15 p-4 sm:p-5 transition-colors duration-300 hover:bg-[#F4F3EF]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-[10px] font-semibold tracking-[0.18em] text-[#777C80] group-hover:text-[#1D70B6] transition-colors">
                            {category.number}.{String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="h-1.5 w-1.5 bg-[#202326]/20 transition-colors duration-300 group-hover:bg-[#1D70B6]" />
                        </div>
                        <h4 className="mt-3 font-display text-lg font-semibold text-[#202326]">
                          {item.name}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#777C80]">
                          {item.scope}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
