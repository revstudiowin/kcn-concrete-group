import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

const ROTATING_PHRASES = [
  'commercial slabs.',
  'industrial hardstands.',
  'footings & basements.',
  'exposed aggregate.',
];

const MARQUEE_ITEMS = [
  'CONCRETE SLABS',
  'WAFFLE POD SLABS',
  'FOOTINGS & BASEMENTS',
  'INDUSTRIAL HARDSTANDS',
  'COMMERCIAL CAR PARKS',
  'FORMWORK & STEEL FIXING',
  'SCREEDING & PAVING',
  'EXPOSED AGGREGATE',
  'MACHINE & BURNT FINISH',
  'MELBOURNE, VICTORIA',
];

export function HeroSection() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isAnimatingText, setIsAnimatingText] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setIsAnimatingText(true);
      setTimeout(() => {
        setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
        setIsAnimatingText(false);
      }, 320);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] bg-[#F4F3EF] text-[#202326] overflow-hidden flex flex-col justify-between pt-20 sm:pt-28 lg:pt-32"
    >
      {/* Main Centered Editorial Composition */}
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col items-center justify-center px-4 py-5 sm:px-6 sm:py-8 md:px-10 lg:py-10">
        {/* Top Centered Bold Display Headline with Left-to-Right Animated Changing Text */}
        <div className="relative z-20 w-full max-w-4xl mx-auto text-center">
          <div className="hero-stagger mb-3.5 sm:mb-5 inline-flex items-center gap-2 border border-[#1D70B6]/25 bg-white/85 px-3 py-1 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 shrink-0 bg-[#1D70B6]" />
            <span className="font-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#1D70B6]">
              MELBOURNE, VICTORIA · COMMERCIAL &amp; DOMESTIC CONCRETE CONSTRUCTION
            </span>
          </div>

          <h1 className="font-display font-bold tracking-[-0.035em] text-[#202326] text-[1.75rem] leading-[1.08] sm:text-5xl sm:leading-[1.02] md:text-6xl lg:text-[4.25rem]">
            <span className="block overflow-hidden">
              <span className="hero-line block">Precision concrete</span>
            </span>
            <span className="mt-1 flex items-center justify-center gap-x-1.5 sm:gap-x-3 whitespace-nowrap">
              <span className="hero-line inline-block">for</span>
              <span className="hero-line relative inline-block overflow-hidden align-bottom py-0.5">
                <span
                  className={`inline-block whitespace-nowrap text-[#1D70B6] transition-all duration-500 ease-out text-[1.45rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] ${
                    isAnimatingText
                      ? 'translate-x-6 opacity-0'
                      : 'translate-x-0 opacity-100'
                  }`}
                >
                  {ROTATING_PHRASES[phraseIndex]}
                </span>
              </span>
            </span>
          </h1>
        </div>

        {/* Centerpiece Composition: Sculpture + Technical Callouts + Spec Card */}
        <div className="relative z-10 mt-3 sm:mt-4 grid w-full max-w-[1140px] grid-cols-1 items-center gap-4 sm:gap-6 lg:mt-2 lg:grid-cols-12 lg:gap-8">
          {/* Centerpiece: Isometric Layered Concrete Monolith & Rebar Sculpture */}
          <div className="hero-image-mask order-1 flex items-center justify-center lg:order-2 lg:col-span-4">
            <div className="relative w-full max-w-[210px] sm:max-w-[340px] lg:max-w-[430px] lg:-mt-8">
              <img
                src="/images/hero-sculpture.jpg"
                alt="Isometric architectural concrete monolith and steel reinforcement cutaway"
                className="hero-parallax-img w-full h-auto object-contain mix-blend-multiply select-none will-change-transform"
              />
            </div>
          </div>

          {/* Left Technical Callout Boxes (Hidden/compact grid on small mobile, side column on desktop) */}
          <div className="hero-stagger order-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3.5 lg:order-1 lg:col-span-4">
            <div className="relative border border-[#202326]/20 bg-[#F4F3EF]/90 px-3.5 py-2.5 sm:px-4 sm:py-3.5 font-mono text-[10px] sm:text-[11px] leading-relaxed">
              <span className="absolute -top-1 -left-1 h-1.5 w-1.5 border-t border-l border-[#202326]" />
              <span className="absolute -bottom-1 -right-1 h-1.5 w-1.5 border-b border-r border-[#202326]" />
              <p className="font-semibold uppercase tracking-[0.14em] text-[#202326]">
                &#9656; STRUCTURAL &amp; CIVIL
              </p>
              <p className="mt-0.5 sm:mt-1 uppercase tracking-[0.06em] text-[#353A3E]">
                SLABS · WAFFLE PODS · FOOTINGS · HARDSTANDS
              </p>
            </div>

            <div className="relative border border-[#202326]/20 bg-[#F4F3EF]/90 px-3.5 py-2.5 sm:px-4 sm:py-3.5 font-mono text-[10px] sm:text-[11px] leading-relaxed">
              <span className="absolute -top-1 -left-1 h-1.5 w-1.5 border-t border-l border-[#202326]" />
              <span className="absolute -bottom-1 -right-1 h-1.5 w-1.5 border-b border-r border-[#202326]" />
              <p className="font-semibold uppercase tracking-[0.14em] text-[#202326]">
                &#9656; OPERATING CORRIDOR
              </p>
              <p className="mt-0.5 sm:mt-1 uppercase tracking-[0.06em] text-[#353A3E]">
                MELBOURNE, VICTORIA
                <span className="hidden sm:inline"><br /></span>
                <span className="sm:hidden"> · </span>
                DANDENONG · HAMPTON PARK · SORRENTO
              </p>
            </div>
          </div>

          {/* Right Floating Architectural Spec Card */}
          <div className="hero-stagger order-2 lg:order-3 flex justify-center lg:col-span-4 lg:justify-start">
            <div className="w-full max-w-[320px] border border-[#202326]/10 bg-white p-4 sm:p-5 shadow-[0_14px_40px_rgba(32,35,38,0.08)] transition-transform duration-500 hover:-translate-y-1">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center bg-[#1D70B6] font-display text-xs sm:text-sm font-bold text-white">
                    KCN
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-[#202326]">
                      KCN Concrete Group
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#777C80]">
                      Prep · Pour · Finish
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1D70B6]">
                  VIC
                </span>
              </div>

              <div className="mt-3 sm:mt-4 flex items-center justify-between border-t border-[#202326]/10 pt-2.5 sm:pt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[#353A3E]">
                <span>COMMERCIAL &amp; DOMESTIC</span>
                <span className="font-semibold text-[#202326]">0403 691 811</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Centered Supporting Copy & CTAs */}
        <div className="hero-stagger relative z-20 mt-4 sm:mt-6 flex flex-col items-center text-center max-w-xl mx-auto">
          <p className="text-[13px] leading-relaxed text-[#353A3E] sm:text-base">
            KCN Concrete Group is Melbourne&apos;s commercial and domestic concrete specialist —
            delivering slabs, footings, formwork, steel fixing, and precision finishes across
            Victoria.
          </p>

          <div className="mt-4 sm:mt-6 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('#contact')}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-b from-[#2580CC] to-[#165A94] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_6px_18px_rgba(29,112,182,0.28)] transition-all duration-300 hover:from-[#2C8CE0] hover:to-[#1D70B6] cursor-pointer"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('#work')}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#202326]/20 bg-white/85 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#202326] transition-all duration-300 hover:border-[#1D70B6] hover:text-[#1D70B6] cursor-pointer"
            >
              <span>Explore Our Work</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#1D70B6]" />
            </button>
          </div>
        </div>
      </div>

      {/* Running Text Marquee Band (Left-to-Right Continuous Ticker) */}
      <div className="relative z-20 mt-4 sm:mt-6 border-t border-b border-[#202326]/12 bg-[#202326] py-3 sm:py-3.5 text-white overflow-hidden">
        <div className="animate-marquee-ltr flex items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center whitespace-nowrap font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-white/90"
            >
              <span className="px-4 sm:px-6">{item}</span>
              <span className="h-1.5 w-1.5 bg-[#1D70B6]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
