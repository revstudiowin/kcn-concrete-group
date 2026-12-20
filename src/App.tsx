import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { MiniatureConcretePour } from './components/MiniatureConcretePour';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ApproachSection } from './components/ApproachSection';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useEffect(() => {
    if (!introDone) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero staggered headline lines
      gsap.from('.hero-line', {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.05,
      });

      // Hero supporting copy & CTAs
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power2.out',
        delay: 0.25,
      });

      // Hero image mask reveal
      gsap.from('.hero-image-mask', {
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.05,
        ease: 'power3.inOut',
        delay: 0.1,
        clearProps: 'clipPath',
      });

      // Subtle parallax on hero image
      gsap.to('.hero-parallax-img', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Scroll-triggered upward reveal elements (bidirectional)
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            end: 'top 20%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // Scroll-triggered inward animations from left & right
      gsap.utils.toArray<HTMLElement>('.reveal-in-left').forEach((el) => {
        gsap.from(el, {
          x: -45,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.reveal-in-right').forEach((el) => {
        gsap.from(el, {
          x: 45,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // Staggered grid items (services & approach pillars)
      gsap.utils.toArray<HTMLElement>('.stagger-grid').forEach((grid) => {
        const items = grid.querySelectorAll('.stagger-item');
        if (!items.length) return;
        gsap.from(items, {
          y: 26,
          scale: 0.96,
          opacity: 0,
          duration: 0.55,
          stagger: 0.055,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // Scroll-triggered image clip reveals
      gsap.utils.toArray<HTMLElement>('.clip-reveal').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(12% 0 0 0)',
          scale: 0.97,
          opacity: 0.4,
          duration: 0.95,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // Subtle parallax on secondary editorial image
      gsap.utils.toArray<HTMLElement>('.parallax-subtle').forEach((img) => {
        gsap.to(img, {
          yPercent: -7,
          ease: 'none',
          scrollTrigger: {
            trigger: img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, [introDone]);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#202326]">
      <Preloader onComplete={handleIntroComplete} />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <ApproachSection />
        <ServiceAreaSection />
        <ContactSection />
      </main>
      <Footer />
      <MiniatureConcretePour />
    </div>
  );
}

export default App;
