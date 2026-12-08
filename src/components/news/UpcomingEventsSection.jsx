import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, FileText, CalendarCheck, ArrowRight } from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { UNITED_ORCHID_HEIGHTS_ROUTE } from '../../constants/routes';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PROJECT_UPDATES = [
  {
    id: 'project-intro',
    number: '01',
    label: 'PROJECT INTRODUCTION',
    heading: 'United Orchid Heights',
    description:
      'Discover a premium residential address at Vrindavan Yojana, Lucknow, designed around modern living.',
    ctaLabel: 'Explore Project',
    type: 'route',
    to: UNITED_ORCHID_HEIGHTS_ROUTE,
    Icon: Building2
  },
  {
    id: 'project-brochure',
    number: '02',
    label: 'PROJECT BROCHURE',
    heading: 'Discover the Finest Expression of Modern Living',
    description:
      'Explore residence layouts, lifestyle amenities, architectural details and project specifications.',
    ctaLabel: 'View Brochure',
    type: 'pdf',
    href: '/assets/United%20Orchid%20Brochure%20_16-11-26.pdf',
    Icon: FileText
  },
  {
    id: 'private-consultation',
    number: '03',
    label: 'PRIVATE CONSULTATION',
    heading: 'Experience United Orchid Heights',
    description:
      'Connect with our sales team to learn more about the project and request a personalised site visit.',
    ctaLabel: 'Schedule a Site Visit',
    type: 'modal',
    Icon: CalendarCheck
  }
];

export default function UpcomingEventsSection({ onRegisterEvent }) {
  const { openEnquire } = useModal();
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.from(headingRef.current.querySelectorAll('.updates-heading-item'), {
          y: 20,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true
          }
        });
      }

      if (listRef.current) {
        gsap.from(listRef.current.querySelectorAll('.updates-row-item'), {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: listRef.current,
            start: 'top 85%',
            once: true
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSiteVisitClick = () => {
    if (onRegisterEvent) {
      onRegisterEvent();
    } else {
      openEnquire();
    }
  };

  const ctaBaseClass =
    'group/cta relative inline-flex items-center gap-2 font-montserrat text-xs font-bold uppercase tracking-[0.16em] text-[#1C1C1A] hover:text-[#C5A059] transition-colors duration-300 cursor-pointer py-0.5';

  return (
    <section
      ref={sectionRef}
      id="project-information-updates"
      className="updates-section py-10 sm:py-12 lg:py-14 bg-[#FAF8F5] border-t border-[#C5A059]/25"
    >
      <div className="max-w-[1550px] w-full mx-auto px-4 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div
          ref={headingRef}
          className="text-center max-w-2xl mx-auto space-y-2 mb-7 sm:mb-9"
        >
          <div className="updates-heading-item inline-flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-6 sm:w-8 bg-[#C5A059]" />
            <span className="font-montserrat text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#C5A059]">
              STAY INFORMED
            </span>
            <span className="h-[1px] w-6 sm:w-8 bg-[#C5A059]" />
          </div>

          <h2 className="updates-heading-item font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#1C1C1A] leading-[1.15] tracking-tight">
            Project Information &amp; <span className="italic text-[#C5A059]">Updates</span>
          </h2>

          <p className="updates-heading-item font-montserrat text-xs sm:text-sm text-[#66625A] font-light leading-relaxed">
            Discover the latest project information and explore your future home at United Orchid Heights.
          </p>
        </div>

        {/* Horizontal Rows with Thin Golden Separators */}
        <div
          ref={listRef}
          className="border-t border-b border-[#C5A059]/35"
        >
          {PROJECT_UPDATES.map((item) => {
            const RowIcon = item.Icon;

            return (
              <div
                key={item.id}
                className="updates-row-item py-5 lg:py-6 px-2 sm:px-4 border-b border-[#C5A059]/30 last:border-b-0 transition-colors duration-300 hover:bg-white/60"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-center">
                  {/* Left Column: Golden Number + Minimal Icon & Label */}
                  <div className="md:col-span-4 lg:col-span-4 flex items-center gap-4">
                    <span className="font-serif text-4xl sm:text-[44px] font-normal text-[#C5A059] leading-none tracking-tight select-none min-w-[48px]">
                      {item.number}
                    </span>

                    <div className="flex items-center gap-2 border-l border-[#C5A059]/35 pl-4 py-1">
                      <RowIcon className="w-4 h-4 text-[#C5A059] shrink-0 stroke-[1.75]" />
                      <span className="font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C1C1A]">
                        {item.label}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Heading, Description & CTA */}
                  <div className="md:col-span-8 lg:col-span-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 lg:gap-8">
                    <div className="space-y-1 max-w-2xl">
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1C1C1A] leading-snug">
                        {item.heading}
                      </h3>
                      <p className="font-montserrat text-xs sm:text-[13.5px] text-[#66625A] font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="shrink-0 pt-0.5 lg:pt-0">
                      {item.type === 'route' && (
                        <Link
                          to={item.to}
                          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                          className={ctaBaseClass}
                        >
                          <span className="relative">
                            {item.ctaLabel}
                            <span className="absolute left-0 -bottom-0.5 w-full h-[1px] bg-[#C5A059] scale-x-0 group-hover/cta:scale-x-100 origin-left transition-transform duration-300" />
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C5A059] transform group-hover/cta:translate-x-1.5 transition-transform duration-300" />
                        </Link>
                      )}

                      {item.type === 'pdf' && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={ctaBaseClass}
                        >
                          <span className="relative">
                            {item.ctaLabel}
                            <span className="absolute left-0 -bottom-0.5 w-full h-[1px] bg-[#C5A059] scale-x-0 group-hover/cta:scale-x-100 origin-left transition-transform duration-300" />
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C5A059] transform group-hover/cta:translate-x-1.5 transition-transform duration-300" />
                        </a>
                      )}

                      {item.type === 'modal' && (
                        <button
                          type="button"
                          onClick={handleSiteVisitClick}
                          className={ctaBaseClass}
                        >
                          <span className="relative">
                            {item.ctaLabel}
                            <span className="absolute left-0 -bottom-0.5 w-full h-[1px] bg-[#C5A059] scale-x-0 group-hover/cta:scale-x-100 origin-left transition-transform duration-300" />
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C5A059] transform group-hover/cta:translate-x-1.5 transition-transform duration-300" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reduced-Motion Support */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .updates-section,
          .updates-section * {
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}
