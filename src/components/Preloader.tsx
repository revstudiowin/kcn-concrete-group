import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setVisible(false);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
          onComplete();
        },
      });

      // Subtle entrance of the centered architectural wordmark
      tl.from('.preloader-item', {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
      })
        // Thin orange architectural rule fills across ~0.95s (total ~1.4-1.5s hold)
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.95, ease: 'power2.inOut' },
          '-=0.15'
        )
        // Smooth upward architectural curtain exit
        .to(contentRef.current, {
          y: -16,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
        })
        .to(
          containerRef.current,
          {
            yPercent: -100,
            duration: 0.55,
            ease: 'power3.inOut',
          },
          '-=0.15'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFFFF] text-[#202326] select-none"
      aria-label="Loading KCN Concrete Group"
    >
      <div
        ref={contentRef}
        className="flex flex-col items-center text-center px-6"
      >
        {/* Monogram */}
        <span className="preloader-item font-display text-5xl font-bold tracking-[-0.04em] text-[#202326] sm:text-6xl md:text-7xl leading-none">
          KCN
        </span>

        {/* Primary Company Name */}
        <span className="preloader-item mt-3 font-display text-sm font-semibold uppercase tracking-[0.26em] text-[#202326] sm:text-base md:text-lg">
          KCN CONCRETE GROUP
        </span>

        {/* Wide-Tracked Architectural Subtitle */}
        <span className="preloader-item mt-2 text-[10px] font-medium uppercase tracking-[0.42em] text-[#777C80] sm:text-[11px]">
          COMMERCIAL &amp; DOMESTIC · MELBOURNE
        </span>

        {/* Minimal Brand Blue Rule */}
        <div className="preloader-item mt-6 h-[2px] w-28 overflow-hidden bg-[#202326]/10">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-[#1D70B6]"
          />
        </div>
      </div>
    </div>
  );
}
