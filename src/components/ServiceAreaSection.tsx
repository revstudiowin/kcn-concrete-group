import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { SERVICE_LOCATIONS } from '../data/kcnData';

export function ServiceAreaSection() {
  const [activeLocation, setActiveLocation] = useState<string>('Melbourne');

  return (
    <section
      id="locations"
      className="relative bg-[#F4F3EF] text-[#202326] py-14 sm:py-24 md:py-32 lg:py-36 border-t border-[#202326]/12 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="reveal-up mb-10 sm:mb-16 flex flex-col gap-4 sm:gap-6 border-b border-[#202326]/15 pb-7 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 sm:mb-4 flex items-center gap-3">
              <span className="inline-block h-2 w-2 bg-[#1D70B6]" />
              <span className="section-label text-[#202326]">WHERE WE WORK</span>
            </div>
            <h2 className="font-display text-[1.75rem] leading-[1.08] font-bold tracking-[-0.03em] text-[#202326] sm:text-5xl sm:leading-[1.0] xl:text-[3.75rem]">
              PROUDLY WORKING
              <span className="block text-[#1D70B6]">ACROSS MELBOURNE.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#353A3E] lg:text-base">
            Delivering commercial and domestic concrete construction across Melbourne, Victoria —
            from inner-suburban architectural builds to south-east industrial corridors and the
            Mornington Peninsula.
          </p>
        </div>

        {/* Map-Inspired Architectural Schematic + Directory */}
        <div className="grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12 items-stretch">
          {/* Left: Minimalist Architectural Schematic */}
          <div className="reveal-in-left lg:col-span-7 relative overflow-hidden border border-[#202326]/15 bg-[#202326] p-4 sm:p-8 flex flex-col justify-between min-h-[260px] sm:min-h-[420px]">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#777C80]">
              <span>Greater Melbourne &amp; Peninsula Corridor</span>
              <span className="text-[#3BA1F2] font-semibold">VIC // 37.8136° S</span>
            </div>

            {/* Minimalist Vector Schematic */}
            <div className="relative my-4 flex-1 w-full">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full max-h-[380px]"
                role="img"
                aria-label="Schematic service map of Melbourne, Victoria and surrounding suburbs"
              >
                {/* Architectural Grid Lines */}
                <defs>
                  <pattern id="kcn-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path
                      d="M 10 0 L 0 0 0 10"
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="0.25"
                    />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#kcn-grid)" />

                {/* Radial Distance Rings centered on Melbourne */}
                <circle
                  cx="40"
                  cy="36"
                  r="18"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="0.3"
                  strokeDasharray="1 1.5"
                />
                <circle
                  cx="40"
                  cy="36"
                  r="34"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="0.3"
                  strokeDasharray="1 1.5"
                />
                <circle
                  cx="40"
                  cy="36"
                  r="50"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="0.3"
                />

                {/* Minimalist Port Phillip Bay Coastline Contour */}
                <path
                  d="M 14 48 Q 28 40 38 42 Q 44 50 47 62 Q 45 78 32 88 Q 22 86 18 76 Q 12 62 14 48 Z"
                  fill="rgba(53, 58, 62, 0.35)"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="0.35"
                />

                {/* Connection Lines from Melbourne Hub */}
                {SERVICE_LOCATIONS.filter((loc) => loc.name !== 'Melbourne').map((loc) => {
                  const isActive = activeLocation === loc.name;
                  return (
                    <line
                      key={`line-${loc.name}`}
                      x1="40"
                      y1="36"
                      x2={loc.coordinates.x}
                      y2={loc.coordinates.y}
                      stroke={isActive ? '#3BA1F2' : 'rgba(255,255,255,0.14)'}
                      strokeWidth={isActive ? '0.45' : '0.25'}
                      strokeDasharray={isActive ? 'none' : '1 1'}
                    />
                  );
                })}

                {/* Interactive Suburb Markers */}
                {SERVICE_LOCATIONS.map((loc) => {
                  const isActive = activeLocation === loc.name;
                  return (
                    <g
                      key={loc.name}
                      className="cursor-pointer"
                      onClick={() => setActiveLocation(loc.name)}
                      onMouseEnter={() => setActiveLocation(loc.name)}
                    >
                      {isActive && (
                        <circle
                          cx={loc.coordinates.x}
                          cy={loc.coordinates.y}
                          r="3.8"
                          fill="rgba(29, 112, 182, 0.25)"
                        />
                      )}
                      <circle
                        cx={loc.coordinates.x}
                        cy={loc.coordinates.y}
                        r={isActive ? '1.6' : '1.15'}
                        fill={isActive ? '#3BA1F2' : '#FFFFFF'}
                        stroke="#202326"
                        strokeWidth="0.4"
                      />
                      <text
                        x={loc.coordinates.x + 2.4}
                        y={loc.coordinates.y + 0.9}
                        fill={isActive ? '#3BA1F2' : 'rgba(255,255,255,0.78)'}
                        fontSize={isActive ? '3.1' : '2.6'}
                        fontWeight={isActive ? '700' : '500'}
                        fontFamily="Space Grotesk, sans-serif"
                        letterSpacing="0.04em"
                      >
                        {loc.name.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-[11px] uppercase tracking-[0.16em] text-[#777C80]">
              <span>Select a location to inspect corridor</span>
              <span className="text-white/80">
                Active: <strong className="text-[#3BA1F2]">{activeLocation}</strong>
              </span>
            </div>
          </div>

          {/* Right: Location Directory */}
          <div className="reveal-in-right lg:col-span-5 flex flex-col justify-between border border-[#202326]/15 bg-white">
            <div className="border-b border-[#202326]/15 px-7 py-5">
              <span className="section-label text-[#777C80]">Key Service Areas</span>
            </div>

            <div className="divide-y divide-[#202326]/12 flex-1">
              {SERVICE_LOCATIONS.map((loc) => {
                const isActive = activeLocation === loc.name;
                return (
                  <button
                    key={loc.name}
                    type="button"
                    onMouseEnter={() => setActiveLocation(loc.name)}
                    onClick={() => setActiveLocation(loc.name)}
                    className={`flex w-full items-center justify-between px-5 py-3.5 sm:px-7 sm:py-4.5 text-left transition-colors duration-200 cursor-pointer ${
                      isActive ? 'bg-[#202326] text-white' : 'hover:bg-[#F4F3EF]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <MapPin
                        className={`h-4 w-4 ${
                          isActive ? 'text-[#3BA1F2]' : 'text-[#777C80]'
                        }`}
                      />
                      <div>
                        <span className="font-display text-lg font-semibold tracking-tight block">
                          {loc.name}
                        </span>
                        <span
                          className={`text-xs ${
                            isActive ? 'text-white/70' : 'text-[#777C80]'
                          }`}
                        >
                          {loc.region}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                        isActive ? 'text-[#3BA1F2]' : 'text-[#777C80]'
                      }`}
                    >
                      VIC
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
