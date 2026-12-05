import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useImageReveal from '../../hooks/useImageReveal';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const projectHighlights = [
  { value: '5,301', label: 'Sq. m. Project Area' },
  { value: '180', label: 'Residences' },
  { value: '15', label: 'Storeys' },
  { value: '3 BHK', label: '& 3 BHK + S Residences' }
];

export default function ProjectOverview() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const highlightsRef = useRef(null);

  const { containerRef: imageContainerRef, imageRef } = useImageReveal({
    direction: 'left',
    duration: 1.3,
    scaleEnabled: false,
    start: 'top 90%',
    once: true,
    ease: 'power3.inOut'
  });

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (contentRef.current) {
        const items = contentRef.current.querySelectorAll('.gsap-overview-fade');
        if (items.length > 0) {
          gsap.from(items, {
            y: 24,
            opacity: 0,
            duration: 0.95,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 88%',
              once: true
            }
          });
        }
      }

      if (highlightsRef.current) {
        const highlights = highlightsRef.current.querySelectorAll('.gsap-overview-highlight');
        if (highlights.length > 0) {
          gsap.from(highlights, {
            y: 20,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: highlightsRef.current,
              start: 'top 92%',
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
      className="bg-white pt-9 pb-6 sm:pt-11 sm:pb-7 lg:pt-[50px] lg:pb-8 overflow-hidden"
    >
      <div className="max-w-[1550px] w-full mx-auto px-4 sm:px-8 lg:px-14">
        {/* Asymmetric Editorial Two-Column Layout (~40% Image / ~60% Content) */}
        <div className="flex flex-col lg:flex-row items-center gap-10 sm:gap-12 lg:gap-16 xl:gap-[72px]">
          {/* Left Column: Tall Portrait Architectural Image (~40%) */}
          <div className="w-full lg:w-[40%] shrink-0 flex flex-col items-center lg:items-start">
            <div className="w-full max-w-[440px] lg:max-w-none flex flex-col">
              <div
                ref={imageContainerRef}
                className="relative w-full overflow-hidden rounded-none"
              >
                <img
                  ref={imageRef}
                  src="/images/extff.webp"
                  alt="United Orchid Heights Architectural Elevation"
                  loading="lazy"
                  className="w-full h-auto max-h-[480px] sm:max-h-[520px] lg:max-h-[545px] object-contain object-center lg:object-left block rounded-none"
                />
              </div>

              {/* Minimal Architectural Caption */}
              <div className="mt-3.5 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#C9A45C] shrink-0" />
                <span className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#111111]">
                  UNITED ORCHID HEIGHTS
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Project Introduction (~60%) */}
          <div
            ref={contentRef}
            className="w-full lg:flex-1 text-left"
          >
            {/* Small Uppercase Heading */}
            <div className="gsap-overview-fade flex items-center gap-3 mb-4 sm:mb-5">
              <span className="w-8 h-[1px] bg-[#C9A45C] shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#C9A45C]">
                ABOUT THE PROJECT
              </span>
            </div>

            {/* Main Heading: Balanced Two Lines on Desktop */}
            <h2 className="gsap-overview-fade font-serif text-[#111111] text-[32px] sm:text-[38px] md:text-[42px] lg:text-[44px] xl:text-[47px] font-normal leading-[1.12] tracking-[-0.015em]">
              <span className="md:block">Where Thoughtful</span>{' '}
              <span className="md:block">Living Rises Higher</span>
            </h2>

            {/* Short Thin Golden Divider */}
            <div
              aria-hidden="true"
              className="gsap-overview-fade w-14 h-[1px] bg-[#C9A45C] my-5 sm:my-6"
            />

            {/* Constrained Description Copy (580–620px) */}
            <div className="max-w-[600px] space-y-4 sm:space-y-4.5 text-[#555555] text-[15px] sm:text-[15.5px] lg:text-[16px] leading-[1.78] font-normal">
              <p className="gsap-overview-fade">
                United Orchid Heights is a thoughtfully planned residential development by United Infracity Private Limited, created for modern families seeking the right balance of comfort, connectivity and contemporary living.
              </p>
              <p className="gsap-overview-fade">
                Located in Vrindavan Yojana Phase 1, Lucknow, the project brings together well-designed 3 BHK and 3 BHK + S residences within a single 15-storey residential tower.
              </p>
              <p className="gsap-overview-fade">
                Spread across 5,301 sq. m., United Orchid Heights comprises 180 residences, complemented by landscaped spaces and lifestyle amenities.
              </p>
            </div>

            {/* Closing Statement */}
            <p className="gsap-overview-fade max-w-[600px] mt-5 sm:mt-6 font-serif italic text-[19px] sm:text-[21px] text-[#C9A45C] font-normal leading-snug">
              A Higher Expression of Everyday Living.
            </p>
          </div>
        </div>

        {/* Minimal Horizontal Project Highlights Strip */}
        <div
          ref={highlightsRef}
          className="mt-8 sm:mt-10 pt-6 sm:pt-7 border-t border-[#C9A45C]/30"
        >
          <div className="grid grid-cols-2 md:grid-cols-4">
            {projectHighlights.map((item, idx) => (
              <div
                key={item.label}
                className={`gsap-overview-highlight flex flex-col items-center justify-center text-center px-4 sm:px-6 py-3 md:py-1 ${
                  idx % 2 === 0 ? 'border-r border-[#C9A45C]/30' : ''
                } ${idx < 2 ? 'border-b border-[#C9A45C]/25 md:border-b-0' : ''} ${
                  idx < projectHighlights.length - 1
                    ? 'md:border-r md:border-[#C9A45C]/35'
                    : 'md:border-r-0'
                }`}
              >
                <span
                  className="font-serif text-[32px] sm:text-[38px] lg:text-[42px] font-normal text-[#C9A45C] leading-none tracking-tight"
                  style={{
                    fontVariantNumeric: 'lining-nums tabular-nums',
                    fontFeatureSettings: '"lnum" 1, "tnum" 1'
                  }}
                >
                  {item.value}
                </span>
                <span className="mt-2.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-[#333333]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
