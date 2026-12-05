import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Map as MapIcon, ArrowRight, X } from 'lucide-react';
import useImageReveal from '../../hooks/useImageReveal';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const destinations = [
  {
    code: '01 / TRAVEL',
    title: 'Airport Connectivity',
    image: '/images/airport.webp',
    alt: 'Airport Connectivity - Chaudhary Charan Singh International Airport',
    objectPosition: 'center 35%',
    landmarks: [
      { name: 'CCS International Airport', time: '15 min' },
      { name: 'Transport Nagar Metro', time: '10 min' },
      { name: 'Shaheed Path', time: '5 min' }
    ]
  },
  {
    code: '02 / EDUCATION',
    title: 'Leading Schools',
    image: '/images/image (4).webp',
    alt: 'Leading Schools near Vrindavan Yojana, Lucknow',
    objectPosition: 'center center',
    landmarks: [
      { name: 'Lucknow Public School', time: '7 min' },
      { name: 'DPS Eldeco', time: '10 min' },
      { name: 'Seth M. R. Jaipuria School', time: '20 min' }
    ]
  },
  {
    code: '03 / HEALTHCARE',
    title: 'Healthcare Facilities',
    image: '/images/image (5).webp',
    alt: 'Leading Hospitals and Healthcare Institutions',
    objectPosition: 'center center',
    landmarks: [
      { name: 'SGPGI (Sanjay Gandhi PGIMS)', time: '10 min' },
      { name: 'Medanta Hospital', time: '10 min' },
      { name: 'Wellsun Medicity', time: '10 min' }
    ]
  },
  {
    code: '04 / LIFESTYLE',
    title: 'Shopping & Leisure',
    image: '/images/image (6).webp',
    alt: 'Shopping Malls and Lifestyle Destinations in Lucknow',
    objectPosition: 'center 55%',
    landmarks: [
      { name: 'Lulu Mall', time: '15 min' },
      { name: 'Phoenix Palassio Mall', time: '20 min' },
      { name: 'Ekana Cricket Stadium', time: '15 min' }
    ]
  }
];

export default function LocationConnectivity() {
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const destinationsRef = useRef(null);
  const mapStripRef = useRef(null);
  const closeTimerRef = useRef(null);

  // Panoramic banner: left-to-right masked reveal via shared hook
  const { containerRef: bannerRevealRef } = useImageReveal({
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
      // Section header fade-up
      if (headerRef.current) {
        const items = headerRef.current.querySelectorAll('.gsap-location-header');
        if (items.length > 0) {
          gsap.from(items, {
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

      // Destination images: subtle staggered bottom-to-top reveal
      if (destinationsRef.current) {
        const destImages = destinationsRef.current.querySelectorAll('.gsap-dest-image-wrap');
        if (destImages.length > 0) {
          gsap.fromTo(
            destImages,
            { clipPath: 'inset(100% 0 0 0)' },
            {
              clipPath: 'inset(0% 0 0 0)',
              duration: 1.05,
              stagger: 0.12,
              ease: 'power3.inOut',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: destinationsRef.current,
                start: 'top 86%',
                once: true
              }
            }
          );
        }

        const destTexts = destinationsRef.current.querySelectorAll('.gsap-dest-text');
        if (destTexts.length > 0) {
          gsap.from(destTexts, {
            y: 18,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: destinationsRef.current,
              start: 'top 84%',
              once: true
            }
          });
        }
      }

      // Bottom map CTA strip fade-up
      if (mapStripRef.current) {
        gsap.from(mapStripRef.current, {
          y: 18,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: mapStripRef.current,
            start: 'top 92%',
            once: true
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Modal lifecycle: opacity transition, Escape key, and body scroll lock
  useEffect(() => {
    if (!isMapOpen) return undefined;

    const frame = requestAnimationFrame(() => setIsModalVisible(true));
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsModalVisible(false);
        closeTimerRef.current = setTimeout(() => setIsMapOpen(false), 200);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isMapOpen]);

  const openModal = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsMapOpen(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
    closeTimerRef.current = setTimeout(() => setIsMapOpen(false), 200);
  };

  return (
    <section
      ref={sectionRef}
      className="bg-[#F9F7F2] border-t border-[#E8E2D5] py-11 sm:py-12 lg:py-[54px] overflow-hidden"
    >
      {/* Container width matched identically to Navbar */}
      <div className="max-w-[1550px] w-full mx-auto px-4 sm:px-8 lg:px-14">
        {/* Centered Minimal Section Header */}
        <div
          ref={headerRef}
          className="text-center max-w-2xl mx-auto mb-7 sm:mb-8 lg:mb-9"
        >
          <div className="gsap-location-header flex items-center justify-center gap-3 mb-2">
            <span className="w-7 sm:w-9 h-[1px] bg-[#C5A059] shrink-0" />
            <span className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#C5A059]">
              EXCEPTIONALLY LOCATED
            </span>
            <span className="w-7 sm:w-9 h-[1px] bg-[#C5A059] shrink-0" />
          </div>

          <h2 className="gsap-location-header font-serif text-[#111111] text-[30px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.14] tracking-[-0.01em]">
            The Privilege of Location.
          </h2>

          <p className="gsap-location-header mt-2 text-[#555555] text-[14px] sm:text-[15px] font-normal tracking-[0.03em]">
            A coveted address. A world of possibilities.
          </p>

          <div
            aria-hidden="true"
            className="gsap-location-header w-14 h-[1px] bg-[#C5A059] mx-auto mt-3.5"
          />
        </div>

        {/* Wide Cinematic Panoramic Location Banner */}
        <div
          ref={bannerRevealRef}
          className="group relative w-full h-[220px] sm:h-[260px] md:h-[290px] lg:h-[305px] overflow-hidden rounded-none bg-[#EFECE5]"
        >
          <img
            src="/images/image (7).webp"
            alt="United Orchid Heights Surrounded by Vrindavan Yojana Infrastructure, Lucknow"
            loading="lazy"
            className="w-full h-full object-cover object-[center_58%] block rounded-none transition-transform duration-1000 ease-out group-hover:scale-[1.03] will-change-transform motion-reduce:transition-none"
          />

          {/* Subtle Bottom-Only Gradient for Caption Readability */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#111111]/80 via-[#111111]/35 to-transparent pointer-events-none"
          />

          {/* Minimal Bottom-Left Address Caption */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:px-8 lg:py-6">
            <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#E2C994] mb-1.5">
              YOUR ADDRESS OF DISTINCTION
            </span>
            <div className="flex items-center gap-2 text-white">
              <MapPin className="w-4 h-4 text-[#E2C994] shrink-0" strokeWidth={1.75} />
              <span className="font-serif text-lg sm:text-xl lg:text-2xl font-normal tracking-[0.01em]">
                Vrindavan Yojana, Lucknow
              </span>
            </div>
          </div>
        </div>

        {/* Four Destination Showcase Items (Single Row on Desktop, 2-Col Tablet, 1-Col Mobile) */}
        <div
          ref={destinationsRef}
          className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-6 lg:gap-7"
        >
          {destinations.map((dest) => (
            <div key={dest.code} className="group flex flex-col">
              {/* Equal-Height Sharp Rectangular Image */}
              <div className="gsap-dest-image-wrap relative w-full h-[185px] overflow-hidden rounded-none bg-[#EFECE5]">
                <img
                  src={dest.image}
                  alt={dest.alt}
                  loading="lazy"
                  style={{ objectPosition: dest.objectPosition }}
                  className="w-full h-full object-cover block rounded-none transition-transform duration-700 ease-out group-hover:scale-[1.05] will-change-transform motion-reduce:transition-none"
                />
              </div>

              {/* Destination Editorial Copy (No Card Background) */}
              <div className="gsap-dest-text pt-4 transition-transform duration-500 ease-out group-hover:-translate-y-1 motion-reduce:transition-none">
                <span className="block text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C5A059]">
                  {dest.code}
                </span>

                <h3 className="mt-1.5 font-serif text-[#111111] text-xl lg:text-[22px] font-normal leading-snug">
                  {dest.title}
                </h3>

                <div className="mt-3 pt-2.5 border-t border-[#E2DAC8] space-y-1.5">
                  {dest.landmarks.map((landmark) => (
                    <div
                      key={landmark.name}
                      className="flex items-baseline justify-between gap-3 text-[12.5px] sm:text-[13px] leading-snug"
                    >
                      <span className="text-[#555555] font-normal">
                        {landmark.name}
                      </span>
                      <span className="text-[#A88440] font-medium whitespace-nowrap shrink-0">
                        {landmark.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Horizontal Map Action Strip */}
        <div
          ref={mapStripRef}
          className="mt-9 sm:mt-10 pt-6 sm:pt-7 border-t border-[#E2DAC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
        >
          <div>
            <span className="block text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C5A059] mb-1">
              STRATEGICALLY POSITIONED
            </span>
            <h3 className="font-serif text-[#111111] text-2xl sm:text-[26px] font-normal leading-snug">
              Everything Within Reach.
            </h3>
          </div>

          <button
            type="button"
            onClick={openModal}
            className="group inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 bg-transparent border border-[#C5A059] hover:bg-[#C5A059] text-[#A88440] hover:text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-none transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F7F2] motion-reduce:transition-none"
          >
            <MapIcon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>VIEW LOCATION MAP</span>
            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              strokeWidth={1.75}
            />
          </button>
        </div>
      </div>

      {/* Full-Screen Responsive Brochure Location Map Modal */}
      {isMapOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="United Orchid Heights Location Map"
          onClick={closeModal}
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none ${
            isModalVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full bg-[#F9F7F2] border border-[#E2DAC8] p-4 sm:p-6 flex flex-col max-h-[92vh]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 pb-3.5 mb-4 border-b border-[#E8E2D5]">
              <div>
                <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C5A059]">
                  UNITED ORCHID HEIGHTS
                </span>
                <h4 className="font-serif text-lg sm:text-xl text-[#111111] font-normal mt-0.5">
                  Location &amp; Connectivity Map — Vrindavan Yojana, Lucknow
                </h4>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close Location Map"
                className="p-2 border border-[#E2DAC8] hover:border-[#C5A059] hover:bg-[#C5A059] text-[#111111] hover:text-white transition-colors cursor-pointer rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Original High-Resolution Brochure Map */}
            <div className="w-full flex-1 overflow-auto flex items-center justify-center bg-[#FAF8F4] p-2 sm:p-3">
              <img
                src="/images/orchid-location-map.webp"
                alt="United Orchid Heights Brochure Location Map"
                className="w-auto h-auto max-h-[75vh] max-w-full object-contain block select-none"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
