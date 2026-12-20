export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#F4F3EF] text-[#202326] py-14 sm:py-24 md:py-32 lg:py-36 bg-architectural-grid-light overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10 lg:px-14">
        {/* Top Architectural Rule */}
        <div className="reveal-up mb-8 sm:mb-12 flex items-center justify-between border-b border-[#202326]/15 pb-4 sm:pb-5">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 bg-[#1D70B6]" />
            <span className="section-label text-[#202326]">WHO WE ARE</span>
          </div>
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#777C80]">
            03 // COMPANY INTRODUCTION
          </span>
        </div>

        {/* Two-column Asymmetrical Editorial Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Left: Large Typography & Introduction */}
          <div className="reveal-in-left lg:col-span-6 space-y-5 sm:space-y-8">
            <h2 className="reveal-up font-display text-[1.75rem] leading-[1.08] font-bold tracking-[-0.03em] text-[#202326] sm:text-5xl sm:leading-[1.02] xl:text-[3.5rem]">
              THE FOUNDATION OF
              <span className="block text-[#1D70B6]">EVERY GREAT BUILD.</span>
            </h2>

            <div className="reveal-up h-[2px] w-14 sm:w-16 bg-[#1D70B6]" />

            <p className="reveal-up max-w-xl text-sm sm:text-lg leading-relaxed text-[#353A3E]">
              KCN Concrete Group provides commercial and domestic concrete construction services
              throughout Melbourne. From early preparation and structural concrete works to
              detailed finishing, our work supports projects at every stage of construction.
            </p>

            {/* Sophisticated Visual Divider & Scope Summary */}
            <div className="reveal-up grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 border-t border-[#202326]/15 pt-6 sm:pt-8">
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1D70B6]">
                  Sector Focus
                </span>
                <p className="mt-2 font-display text-lg font-semibold text-[#202326]">
                  Commercial &amp; Domestic
                </p>
                <p className="mt-1 text-sm text-[#777C80]">
                  Industrial slabs, civil works &amp; architectural residential finishes.
                </p>
              </div>
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1D70B6]">
                  Operating Region
                </span>
                <p className="mt-2 font-display text-lg font-semibold text-[#202326]">
                  Melbourne, Victoria
                </p>
                <p className="mt-1 text-sm text-[#777C80]">
                  Metropolitan Melbourne, South-East &amp; Mornington Peninsula.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Large Photograph Showing Concrete Construction Work */}
          <div className="reveal-in-right lg:col-span-6">
            <div className="clip-reveal relative overflow-hidden border border-[#202326]/15 bg-[#353A3E]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/warehouse-floor.jpg"
                  alt="Large commercial concrete warehouse slab finishing"
                  className="parallax-subtle h-[110%] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#202326]/15 bg-white px-6 py-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#202326]">
                  Groundwork to Machine Finish
                </span>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#777C80]">
                  Melbourne, VIC
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
