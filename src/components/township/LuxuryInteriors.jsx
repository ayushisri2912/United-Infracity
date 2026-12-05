import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useImageReveal from '../../hooks/useImageReveal';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function LuxuryInteriors() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const bedroomRevealRef = useRef(null);
  const kitchenTextRef = useRef(null);

  // Living room: left-to-right masked reveal via shared hook
  const { containerRef: livingRevealRef } = useImageReveal({
    direction: 'left',
    duration: 1.25,
    scaleEnabled: false,
    start: 'top 86%',
    once: true,
    ease: 'power3.inOut'
  });

  // Kitchen: right-to-left masked reveal via shared hook
  const { containerRef: kitchenRevealRef } = useImageReveal({
    direction: 'right',
    duration: 1.25,
    scaleEnabled: false,
    start: 'top 86%',
    once: true,
    ease: 'power3.inOut'
  });

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Two-column editorial header staggered fade-up
      if (headerRef.current) {
        const headerItems = headerRef.current.querySelectorAll('.gsap-interiors-header');
        if (headerItems.length > 0) {
          gsap.from(headerItems, {
            y: 22,
            opacity: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 86%',
              once: true
            }
          });
        }
      }

      // Bedroom: bottom-to-top masked reveal
      if (bedroomRevealRef.current) {
        gsap.fromTo(
          bedroomRevealRef.current,
          { clipPath: 'inset(100% 0 0 0)' },
          {
            clipPath: 'inset(0% 0 0 0)',
            duration: 1.2,
            ease: 'power3.inOut',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: bedroomRevealRef.current,
              start: 'top 86%',
              once: true
            }
          }
        );
      }

      // Captions & kitchen text staggered fade-up
      const captionItems = sectionRef.current?.querySelectorAll('.gsap-interiors-caption');
      if (captionItems && captionItems.length > 0) {
        gsap.from(captionItems, {
          y: 18,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: captionItems[0],
            start: 'top 90%',
            once: true
          }
        });
      }

      if (kitchenTextRef.current) {
        const items = kitchenTextRef.current.querySelectorAll('.gsap-interiors-kitchen-text');
        if (items.length > 0) {
          gsap.from(items, {
            y: 22,
            opacity: 0,
            duration: 0.9,
            stagger: 0.11,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: kitchenTextRef.current,
              start: 'top 88%',
              once: true
            }
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white pt-11 pb-7 sm:pt-12 sm:pb-8 lg:pt-[52px] lg:pb-9 overflow-hidden"
    >
      {/* Container width matched identically to Navbar and ProjectOverview */}
      <div className="max-w-[1550px] w-full mx-auto px-4 sm:px-8 lg:px-14">
        {/* Two-Column Editorial Header */}
        <div
          ref={headerRef}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-12 pb-7 sm:pb-8 mb-8 sm:mb-10 border-b border-[#C9A45C]/30"
        >
          <div className="lg:max-w-2xl">
            <div className="gsap-interiors-header flex items-center gap-3 mb-2.5">
              <span className="w-8 h-[1px] bg-[#C9A45C] shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-[#C9A45C]">
                REFINED LIVING
              </span>
            </div>
            <h2 className="gsap-interiors-header font-serif text-[#111111] text-[30px] sm:text-[38px] lg:text-[44px] font-normal leading-[1.12] tracking-[-0.015em]">
              Comfort, Beautifully Considered.
            </h2>
          </div>

          <div className="gsap-interiors-header lg:max-w-md lg:pb-1">
            <div className="w-12 h-[1px] bg-[#C9A45C]/80 mb-3 hidden lg:block" />
            <p className="text-[#555555] text-[14.5px] sm:text-[15.5px] leading-[1.7] font-normal">
              Warm, elegant interiors designed for everyday living and memorable moments.
            </p>
          </div>
        </div>

        {/* Row 1: Asymmetric Staggered Living Room (60%) & Master Bedroom (40%) */}
        <div className="grid grid-cols-1 lg:grid-cols-[60fr_40fr] items-start gap-8 sm:gap-10 lg:gap-12">
          {/* Left: Large Living Room Showcase (60%) */}
          <div className="group w-full">
            <div
              ref={livingRevealRef}
              className="relative w-full h-[240px] sm:h-[330px] md:h-[380px] lg:h-[420px] xl:h-[445px] overflow-hidden rounded-none bg-[#EAE6DC]"
            >
              <img
                src="/assets/interiors/bed22.webp"
                alt="Luxury Living Room - United Orchid Heights"
                loading="lazy"
                className="w-full h-full object-cover object-center block rounded-none transition-transform duration-700 ease-out group-hover:scale-[1.04] will-change-transform motion-reduce:transition-none"
              />
            </div>

            <div className="gsap-interiors-caption pt-3.5 sm:pt-4">
              <span className="block text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C9A45C]">
                01 — THE LIVING EXPERIENCE
              </span>
              <h3 className="mt-1 font-serif text-[#111111] text-2xl sm:text-[26px] lg:text-[28px] font-normal leading-snug">
                Spaces to Feel at Home
              </h3>
            </div>
          </div>

          {/* Right: Master Bedroom Top-Aligned With Left Image (40%) */}
          <div className="group w-full">
            <div
              ref={bedroomRevealRef}
              className="relative w-full h-[220px] sm:h-[280px] lg:h-[345px] xl:h-[376px] overflow-hidden rounded-none bg-[#EAE6DC]"
            >
              <img
                src="/assets/interiors/bed11.webp"
                alt="Master Bedroom - United Orchid Heights"
                loading="lazy"
                className="w-full h-full object-cover object-center block rounded-none transition-transform duration-700 ease-out group-hover:scale-[1.04] will-change-transform motion-reduce:transition-none"
              />
            </div>

            <div className="gsap-interiors-caption pt-3.5 sm:pt-4">
              <span className="block text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C9A45C]">
                02 — PERSONAL RETREATS
              </span>
              <h3 className="mt-1 font-serif text-[#111111] text-xl sm:text-[23px] lg:text-[25px] font-normal leading-snug">
                Rest in Elegance
              </h3>
            </div>
          </div>
        </div>

        {/* Row 2: Minimal Text Content (Left) & Wide Landscape Kitchen (Right) */}
        <div className="mt-6 sm:mt-7 lg:mt-8 grid grid-cols-1 lg:grid-cols-[38fr_62fr] items-center gap-6 sm:gap-8 lg:gap-12">
          {/* Left: Kitchen Editorial Copy */}
          <div
            ref={kitchenTextRef}
            className="order-2 lg:order-1 text-left"
          >
            <div className="gsap-interiors-kitchen-text flex items-center gap-3 mb-3">
              <span className="w-7 h-[1px] bg-[#C9A45C] shrink-0" />
              <span className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C9A45C]">
                03 — EVERYDAY SOPHISTICATION
              </span>
            </div>

            <h3 className="gsap-interiors-kitchen-text font-serif text-[#111111] text-[26px] sm:text-[32px] lg:text-[34px] font-normal leading-[1.16] tracking-[-0.01em]">
              A Kitchen Made for Everyday Moments.
            </h3>

            <div
              aria-hidden="true"
              className="gsap-interiors-kitchen-text w-12 h-[1px] bg-[#C9A45C]/80 my-4"
            />

            <p className="gsap-interiors-kitchen-text text-[#555555] text-[14.5px] sm:text-[15.5px] leading-[1.72] font-normal max-w-md">
              Thoughtful details and warm finishes make every day feel special.
            </p>
          </div>

          {/* Right: Wide Landscape Kitchen Image */}
          <div className="order-1 lg:order-2 group w-full">
            <div
              ref={kitchenRevealRef}
              className="relative w-full h-[230px] sm:h-[310px] md:h-[360px] lg:h-[390px] xl:h-[420px] overflow-hidden rounded-none bg-[#EAE6DC]"
            >
              <img
                src="/assets/interiors/kit.webp"
                alt="Modular Kitchen - United Orchid Heights"
                loading="lazy"
                className="w-full h-full object-cover object-center block rounded-none transition-transform duration-700 ease-out group-hover:scale-[1.04] will-change-transform motion-reduce:transition-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
