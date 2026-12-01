import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Building2, MapPin, Handshake } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const pillars = [
  {
    id: 'trust-integrity',
    icon: ShieldCheck,
    title: 'Trust & Integrity',
    description: 'Transparency in every step.',
  },
  {
    id: 'quality-construction',
    icon: Building2,
    title: 'Quality Construction',
    description: 'Crafted with attention to detail.',
  },
  {
    id: 'strategic-locations',
    icon: MapPin,
    title: 'Strategic Locations',
    description: 'Spaces connected to possibilities.',
  },
  {
    id: 'customer-first',
    icon: Handshake,
    title: 'Customer First',
    description: 'Relationships beyond developments.',
  },
];

export default function WhyUnitedInfracity() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
          once: true,
        },
      });

      // 1. Small "WHY UNITED INFRACITY" heading from top to bottom
      tl.fromTo(
        '.why-eyebrow-text',
        { y: -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, clearProps: 'transform,opacity' }
      )
        // 2. Golden horizontal lines from zero width to original width
        .fromTo(
          '.why-eyebrow-line-left',
          { scaleX: 0, opacity: 0, transformOrigin: 'right center' },
          { scaleX: 1, opacity: 1, duration: 0.65, clearProps: 'transform,opacity' },
          '<'
        )
        .fromTo(
          '.why-eyebrow-line-right',
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          { scaleX: 1, opacity: 1, duration: 0.65, clearProps: 'transform,opacity' },
          '<'
        )
        // 3. Main "The United Advantage" heading from bottom to top with smooth fade-in
        .fromTo(
          '.why-main-heading',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, clearProps: 'transform,opacity' },
          '-=0.45'
        )
        // 4. Subtitle subtle fade-up
        .fromTo(
          '.why-subtitle',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, clearProps: 'transform,opacity' },
          '-=0.5'
        )
        // 5. Four company value items sequentially left-to-right, bottom-to-top
        .fromTo(
          '.why-pillar-item',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.19,
            clearProps: 'transform,opacity',
          },
          '-=0.4'
        )
        // 6. Thin vertical golden dividers from zero height to original height
        .fromTo(
          '.why-pillar-divider',
          { scaleY: 0, opacity: 0, transformOrigin: 'center center' },
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.65,
            stagger: 0.19,
            clearProps: 'transform,opacity',
          },
          '<'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-united-infracity"
      className="bg-[#141414] py-8 lg:py-9 text-white overflow-hidden"
    >
      <div className="max-w-[1550px] w-full mx-auto px-4 sm:px-8 lg:px-14">
        {/* Centered Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-5 lg:mb-6">
          <div className="flex items-center justify-center gap-3 mb-1.5">
            <span className="why-eyebrow-line-left w-7 sm:w-10 h-px bg-[#C49D55]" />
            <span className="why-eyebrow-text text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-[#C49D55]">
              WHY UNITED INFRACITY
            </span>
            <span className="why-eyebrow-line-right w-7 sm:w-10 h-px bg-[#C49D55]" />
          </div>

          <h2 className="why-main-heading font-serif text-2xl sm:text-3xl lg:text-[34px] font-normal leading-tight text-[#FFFFFF]">
            The United Advantage
          </h2>

          <p className="why-subtitle text-xs sm:text-sm text-[#B8B8B8] font-light mt-1">
            Built on trust. Driven by quality. Designed for tomorrow.
          </p>
        </div>

        {/* Four Equally Spaced Columns */}
        <div className="why-pillars-grid grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-4 sm:gap-x-6 lg:gap-x-0">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const showDivider = index < pillars.length - 1;

            return (
              <div
                key={pillar.id}
                className="why-pillar-item group relative flex flex-col items-center text-center px-2 sm:px-4 lg:px-6"
              >
                <Icon
                  className="w-8 h-8 lg:w-[34px] lg:h-[34px] text-[#C49D55] mb-2.5 transition-transform duration-300 ease-out group-hover:-translate-y-[5px] motion-reduce:transition-none"
                  strokeWidth={1.35}
                  aria-hidden="true"
                />

                <h3 className="font-serif text-base sm:text-lg lg:text-[19px] font-normal leading-snug text-[#FFFFFF] transition-colors duration-300 group-hover:text-[#C49D55] motion-reduce:transition-none">
                  {pillar.title}
                </h3>

                <p className="text-[11.5px] sm:text-xs lg:text-[13px] text-[#B8B8B8] font-light leading-snug mt-0.5 max-w-[210px]">
                  {pillar.description}
                </p>

                {showDivider && (
                  <span
                    aria-hidden="true"
                    className="why-pillar-divider hidden lg:block absolute right-0 inset-y-0 my-auto h-14 w-px bg-[#C49D55]/25"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
