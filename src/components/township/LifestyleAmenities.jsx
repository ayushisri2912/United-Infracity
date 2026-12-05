import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Trees,
  Car,
  Cctv,
  PlugZap,
  Zap,
  Landmark
} from 'lucide-react';

import useImageReveal from '../../hooks/useImageReveal';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const additionalAmenities = [
  { label: 'Kids’ Park', icon: Trees },
  { label: 'Car Parking', icon: Car },
  { label: 'CCTV Security', icon: Cctv },
  { label: 'EV Charging', icon: PlugZap },
  { label: 'DG Power Backup', icon: Zap },
  { label: 'Banquet Hall', icon: Landmark }
];

export default function LifestyleAmenities() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const upperRightWrapRef = useRef(null);
  const lowerRightWrapRef = useRef(null);
  const iconsRef = useRef(null);

  // Swimming pool image reveal
  const { containerRef: poolRevealRef } = useImageReveal({
    direction: 'left',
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

      // Heading animation
      if (headingRef.current) {
        const headingItems =
          headingRef.current.querySelectorAll(
            '.gsap-amenities-heading'
          );

        gsap.from(headingItems, {
          y: 22,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 86%',
            once: true
          }
        });
      }

      // Clubhouse image reveal
      if (upperRightWrapRef.current) {
        gsap.fromTo(
          upperRightWrapRef.current,
          {
            clipPath: 'inset(0 0 100% 0)'
          },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.2,
            ease: 'power3.inOut',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: upperRightWrapRef.current,
              start: 'top 86%',
              once: true
            }
          }
        );
      }

      // Gymnasium image reveal
      if (lowerRightWrapRef.current) {
        gsap.fromTo(
          lowerRightWrapRef.current,
          {
            clipPath: 'inset(100% 0 0 0)'
          },
          {
            clipPath: 'inset(0% 0 0 0)',
            duration: 1.2,
            ease: 'power3.inOut',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: lowerRightWrapRef.current,
              start: 'top 88%',
              once: true
            }
          }
        );
      }

      // Additional amenities animation
      if (iconsRef.current) {
        const iconItems =
          iconsRef.current.querySelectorAll(
            '.gsap-amenity-icon-item'
          );

        gsap.from(iconItems, {
          y: 16,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: iconsRef.current,
            start: 'top 95%',
            once: true
          }
        });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#111111] pt-9 pb-8 sm:pt-10 sm:pb-9 lg:pt-[44px] lg:pb-[38px] overflow-hidden"
    >
      <div className="max-w-[1550px] w-full mx-auto px-4 sm:px-8 lg:px-14">

        {/* Section Heading */}
        <div
          ref={headingRef}
          className="text-center w-full mx-auto mb-6 sm:mb-7 lg:mb-[28px]"
        >
          <div className="gsap-amenities-heading flex items-center justify-center gap-3 mb-2">

            <span className="w-7 sm:w-9 h-px bg-[#C9A45C]/85 shrink-0" />

            <span className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#C9A45C]">
              THE ART OF LIVING
            </span>

            <span className="w-7 sm:w-9 h-px bg-[#C9A45C]/85 shrink-0" />

          </div>

          <h2 className="gsap-amenities-heading font-serif text-white text-[28px] sm:text-[34px] md:text-[38px] lg:text-[42px] font-normal leading-[1.14] tracking-[-0.01em]">
            Designed Around the Way You Live
          </h2>

          <p className="gsap-amenities-heading mt-2 text-[#B8B4AC] text-[13px] sm:text-[14px] font-normal tracking-[0.04em]">
            Premium Amenities. Everyday Comfort.
          </p>

          <div
            aria-hidden="true"
            className="gsap-amenities-heading w-14 h-px bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent mx-auto mt-3"
          />
        </div>

        {/* Main Amenities Gallery */}
        <div className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:grid-rows-[minmax(0,1fr)] gap-4 sm:gap-[18px] lg:h-[460px] xl:h-[500px]">

          {/* Left Side: Swimming Pool */}
          <div
            ref={poolRevealRef}
            className="group relative w-full min-w-0 min-h-0 h-[280px] sm:h-[360px] lg:h-full overflow-hidden bg-[#181818]"
          >
            <img
              src="/images/poolop2 (1).webp"
              alt="Swimming Pool - United Orchid Heights"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-[center_58%] block transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
            />

            {/* Bottom Gradient */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none"
            />

            {/* Swimming Pool Caption */}
            <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none">

              <div className="flex items-center gap-2.5 mb-1.5">

                <span className="w-5 h-px bg-[#C9A45C] shrink-0" />

                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C9A45C]">
                  01 — LEISURE &amp; RELAXATION
                </span>

              </div>

              <h3 className="font-serif text-white text-xl sm:text-2xl lg:text-[26px] font-normal leading-tight">
                Your Everyday Escape
              </h3>

            </div>
          </div>

          {/* Right Side: Clubhouse and Gymnasium */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-4 sm:gap-[18px] w-full min-w-0 min-h-0 lg:h-full">

            {/* Grand Clubhouse */}
            <div
              ref={upperRightWrapRef}
              className="group relative w-full min-w-0 min-h-0 h-[220px] sm:h-[250px] lg:h-full overflow-hidden bg-[#181818]"
            >
              <img
                src="/images/banqqu2.webp"
                alt="Grand Clubhouse - United Orchid Heights"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-[center_55%] block transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
              />

              {/* Bottom Gradient */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none"
              />

              {/* Clubhouse Caption */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none">

                <div className="flex items-center gap-2.5 mb-1">

                  <span className="w-4 h-px bg-[#C9A45C] shrink-0" />

                  <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C9A45C]">
                    02 — SOCIAL &amp; CELEBRATION
                  </span>

                </div>

                <h3 className="font-serif text-white text-lg sm:text-xl lg:text-[22px] font-normal leading-tight">
                  Grand Clubhouse
                </h3>

              </div>
            </div>

            {/* Modern Gymnasium */}
            <div
              ref={lowerRightWrapRef}
              className="group relative w-full min-w-0 min-h-0 h-[220px] sm:h-[250px] lg:h-full overflow-hidden bg-[#181818]"
            >
              <img
                src="/images/image.webp"
                alt="Modern Gymnasium - United Orchid Heights"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-[center_62%] block transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
              />

              {/* Bottom Gradient */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none"
              />

              {/* Gymnasium Caption */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none">

                <div className="flex items-center gap-2.5 mb-1">

                  <span className="w-4 h-px bg-[#C9A45C] shrink-0" />

                  <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C9A45C]">
                    03 — FITNESS &amp; WELLNESS
                  </span>

                </div>

                <h3 className="font-serif text-white text-lg sm:text-xl lg:text-[22px] font-normal leading-tight">
                  Modern Gymnasium
                </h3>

              </div>
            </div>

          </div>
        </div>

        {/* Additional Amenities Strip */}
        <div
          ref={iconsRef}
          className="relative w-full mt-7 lg:mt-8 pt-6 border-t border-[#C9A45C]/20"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-6">

            {additionalAmenities.map((item, idx) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.label}
                  className={`gsap-amenity-icon-item group flex flex-col items-center justify-center text-center px-2 sm:px-3 py-2 ${
                    idx % 2 === 0
                      ? 'border-r border-[#C9A45C]/20'
                      : 'border-r-0'
                  } ${
                    idx % 3 !== 2
                      ? 'sm:border-r'
                      : 'sm:border-r-0'
                  } ${
                    idx < additionalAmenities.length - 1
                      ? 'lg:border-r lg:border-[#C9A45C]/25'
                      : 'lg:border-r-0'
                  }`}
                >
                  <IconComponent
                    className="w-7 h-7 sm:w-8 sm:h-8 text-[#C9A45C] shrink-0 transition-transform duration-300 group-hover:-translate-y-1"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />

                  <span className="mt-2.5 text-[12px] sm:text-[13px] font-normal tracking-[0.05em] text-white/90">
                    {item.label}
                  </span>

                </div>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
}