import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MapPin } from 'lucide-react';

export default function TownshipHero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.gsap-township-hero-item', {
        y: 24,
        opacity: 0,
        duration: 1.05,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full h-[400px] sm:h-[460px] md:h-[500px] lg:h-[530px] overflow-hidden bg-[#0E0E0E] flex items-center justify-center"
    >
      {/* Full-Width Brochure Front Elevation Image */}
      <img
        src="/images/ff.webp"
        alt="United Orchid Heights Architectural Front Elevation"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-[center_36%] sm:object-[center_38%] lg:object-[center_40%] select-none"
      />

      {/* Balanced center-focused scrim so text reads clearly while keeping architecture bright */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/15 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 68% 72% at 50% 48%, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.34) 55%, rgba(0,0,0,0.14) 100%)'
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/25 pointer-events-none"
      />

      {/* Vertically & Horizontally Centered Architectural Typography */}
      <div className="relative z-10 max-w-4xl w-full mx-auto px-5 sm:px-8 pb-8 sm:pb-10 text-center flex flex-col items-center">
        {/* Small Uppercase Heading with Thin Champagne-Gold Lines */}
        <div className="gsap-township-hero-item flex items-center justify-center gap-3 sm:gap-4 mb-3 sm:mb-3.5">
          <span className="w-7 sm:w-11 h-[1px] bg-[#D8B66D]/90 shrink-0" />
          <span className="text-[#D8B66D] text-[10px] sm:text-xs font-semibold tracking-[0.28em] sm:tracking-[0.32em] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            AN ADDRESS OF DISTINCTION
          </span>
          <span className="w-7 sm:w-11 h-[1px] bg-[#D8B66D]/90 shrink-0" />
        </div>

        {/* Main Heading */}
        <h1 className="gsap-township-hero-item font-serif text-white text-[34px] sm:text-[48px] md:text-[56px] lg:text-[64px] xl:text-[70px] font-normal leading-[1.08] tracking-[-0.01em] drop-shadow-[0_4px_16px_rgba(0,0,0,0.75)]">
          United Orchid Heights
        </h1>

        {/* Short Thin Golden Decorative Divider */}
        <div
          aria-hidden="true"
          className="gsap-township-hero-item w-16 sm:w-20 h-[1px] bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent mx-auto my-2.5 sm:my-3"
        />

        {/* Tagline in Soft Champagne Gold */}
        <p className="gsap-township-hero-item font-serif italic text-[17px] sm:text-xl md:text-2xl lg:text-[26px] text-[#E3C78D] font-normal leading-snug tracking-[0.01em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] mb-3 sm:mb-3.5">
          The Finest Expression of Modern Living
        </p>

        {/* Location */}
        <div className="gsap-township-hero-item flex items-center justify-center gap-2 text-white/95 text-xs sm:text-sm md:text-[15px] font-normal tracking-[0.04em] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
          <MapPin className="w-4 h-4 text-[#E3C78D] shrink-0" strokeWidth={1.75} />
          <span>Vrindavan Yojana Phase 1, Lucknow</span>
        </div>
      </div>
    </section>
  );
}
