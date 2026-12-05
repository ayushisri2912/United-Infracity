import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Minus, FileText, ArrowRight, X } from 'lucide-react';
import useImageReveal from '../../hooks/useImageReveal';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const specificationGroups = [
  {
    id: 'living-dining-bedrooms',
    number: '01',
    title: 'Living, Dining & Bedrooms',
    image: '/assets/interiors/living-room.webp',
    alt: 'Living, Dining and Bedroom Interior Finishes - United Orchid Heights',
    specs: [
      { label: 'Living / Dining / Study — Flooring', value: 'Vitrified Tiles' },
      { label: 'Living / Dining / Study — Walls & Ceiling', value: 'Oil-bound distemper / Acrylic emulsion paint' },
      { label: 'Master & Other Bedrooms — Flooring', value: 'Vitrified Tiles' },
      { label: 'Master & Other Bedrooms — Walls & Ceiling', value: 'Oil-bound distemper / Acrylic emulsion paint' },
      { label: 'Balconies & Terraces — Flooring', value: 'Anti-skid ceramic tiles' },
      { label: 'Balconies & Terraces — Walls & Ceiling', value: 'Exterior Grade Paint' },
      { label: 'Balconies & Terraces — Railing', value: 'SS Railing with Glass' }
    ]
  },
  {
    id: 'kitchen-utility',
    number: '02',
    title: 'Kitchen & Utility',
    image: '/assets/interiors/kit.webp',
    alt: 'Modular Kitchen Finishes and Granite Counter - United Orchid Heights',
    specs: [
      { label: 'Kitchen Flooring', value: 'Vitrified Tiles' },
      { label: 'Kitchen Walls', value: 'Ceramic tiles' },
      { label: 'Kitchen Ceiling', value: 'Acrylic Emulsion Paint' },
      { label: 'Kitchen Counter', value: 'Granite' },
      { label: 'Servant / Utility Room', value: 'Same as the room' },
      { label: 'Utility Balcony Railing', value: 'MS Railing with Synthetic Enamel Paint' }
    ]
  },
  {
    id: 'bathrooms-sanitary',
    number: '03',
    title: 'Bathrooms & Sanitary Fittings',
    image: '/assets/interiors/bedroom.webp',
    alt: 'Master Suite and Attached Bath Finishes - United Orchid Heights',
    specs: [
      { label: 'Flooring', value: 'Ceramic tiles (anti-skid)' },
      { label: 'Walls', value: 'Ceramic Tiles' },
      { label: 'Ceiling', value: 'MR Gypsum Board False Ceiling' },
      { label: 'Counter, Ledge Coping & Window Cill', value: 'Granite' },
      { label: 'Doors', value: 'Hardwood door frame with factory-made skin doors' },
      { label: 'Glazing & Shutters', value: 'uPVC / anodized aluminium glazing and shutters' },
      { label: 'Sanitary Fixtures', value: 'Jaquar / Kohler or equivalent' }
    ]
  },
  {
    id: 'doors-windows',
    number: '04',
    title: 'Doors & Windows',
    image: '/assets/interiors/din2.webp',
    alt: 'Hardwood Framed Doors and Architectural Panelling - United Orchid Heights',
    specs: [
      { label: 'Doors', value: 'Hardwood door frame with factory-made skin doors' },
      { label: 'Glazing & Shutters', value: 'uPVC / anodized aluminium glazing and shutters' },
      { label: 'Window Cill', value: 'Granite' }
    ]
  },
  {
    id: 'electrical-plumbing',
    number: '05',
    title: 'Electrical & Plumbing',
    image: '/images/dg-power-backup-system.webp',
    alt: 'Electrical Systems and Power Backup Infrastructure - United Orchid Heights',
    specs: [
      { label: 'Accessories & Specialities', value: '5KV (3BHK, 3BHK+S)' },
      {
        label: 'Electrical',
        value: 'ISI-marked switches, sockets, distribution boxes and circuit breakers from established brands'
      },
      {
        label: 'Plumbing',
        value: 'ISI-marked CPVC water supply pipes with standard valves and fittings, CP fittings by Jaquar or an equivalent brand'
      }
    ]
  },
  {
    id: 'building-common-areas',
    number: '06',
    title: 'Building & Common Areas',
    image: '/images/neo c.webp',
    alt: 'Building Colonnade Lobby and Common Areas - United Orchid Heights',
    specs: [
      { label: 'Lobby / Common Area', value: 'Granite, tiles and marble' },
      {
        label: 'Lift',
        value: 'High-speed lift from a reputed brand such as Otis, Schindler, Johnson or an equivalent brand'
      },
      { label: 'Staircase — Flooring', value: 'Granite / tiles' },
      { label: 'Staircase — Walls & Ceiling', value: 'OBD over Gypsum Plaster' },
      { label: 'Staircase — Railing', value: 'MS Railing with Synthetic Enamel Paint' },
      { label: 'External Facade', value: 'External cement-based paint' }
    ]
  }
];

export default function TechnicalSpecifications() {
  const [openId, setOpenId] = useState(specificationGroups[0].id);
  const [selectedId, setSelectedId] = useState(specificationGroups[0].id);
  const [prevImage, setPrevImage] = useState(null);
  const [isImageFading, setIsImageFading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const accordionRef = useRef(null);
  const activeImgWrapRef = useRef(null);
  const prevImgWrapRef = useRef(null);
  const hasInteractedRef = useRef(false);
  const fadeTimerRef = useRef(null);
  const modalTimerRef = useRef(null);

  const activeGroup =
    specificationGroups.find((g) => g.id === selectedId) || specificationGroups[0];

  // Left-to-right masked reveal for the dynamic image container
  const { containerRef: imageRevealRef } = useImageReveal({
    direction: 'left',
    duration: 1.2,
    scaleEnabled: false,
    start: 'top 86%',
    once: true,
    ease: 'power3.inOut'
  });

  // Initial scroll GSAP animations
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        const items = headerRef.current.querySelectorAll('.gsap-spec-head');
        if (items.length > 0) {
          gsap.from(items, {
            y: 20,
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

      if (accordionRef.current) {
        const rows = accordionRef.current.querySelectorAll('.gsap-spec-row');
        if (rows.length > 0) {
          gsap.from(rows, {
            y: 18,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: accordionRef.current,
              start: 'top 86%',
              once: true
            }
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Image crossfade when selected category changes
  useEffect(() => {
    if (!hasInteractedRef.current) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const anims = [];
    if (activeImgWrapRef.current) {
      anims.push(
        gsap.fromTo(
          activeImgWrapRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.36, ease: 'power2.out', clearProps: 'opacity' }
        )
      );
    }
    if (prevImgWrapRef.current) {
      anims.push(
        gsap.fromTo(
          prevImgWrapRef.current,
          { opacity: 1 },
          { opacity: 0, duration: 0.32, ease: 'power2.out' }
        )
      );
    }

    return () => anims.forEach((a) => a.kill());
  }, [selectedId]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      if (modalTimerRef.current) clearTimeout(modalTimerRef.current);
    };
  }, []);

  // Modal lifecycle: Escape key, opacity fade, and body scroll lock
  useEffect(() => {
    if (!isModalOpen) return undefined;

    const frame = requestAnimationFrame(() => setIsModalVisible(true));
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsModalVisible(false);
        modalTimerRef.current = setTimeout(() => setIsModalOpen(false), 200);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isModalOpen]);

  const handleToggleGroup = (group) => {
    const isCurrentlyOpen = openId === group.id;
    setOpenId(isCurrentlyOpen ? null : group.id);

    if (group.id === selectedId) return;

    hasInteractedRef.current = true;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);

    if (prefersReducedMotion) {
      setPrevImage(null);
      setIsImageFading(false);
      setSelectedId(group.id);
      return;
    }

    setPrevImage(activeGroup.image);
    setIsImageFading(true);
    setSelectedId(group.id);

    fadeTimerRef.current = setTimeout(() => {
      setIsImageFading(false);
      setPrevImage(null);
    }, 340);
  };

  const openModal = () => {
    if (modalTimerRef.current) clearTimeout(modalTimerRef.current);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
    modalTimerRef.current = setTimeout(() => setIsModalOpen(false), 200);
  };

  return (
    <section
      ref={sectionRef}
      className="bg-[#EAE7E0] border-t border-[#D7CBB5] py-11 sm:py-12 lg:py-[48px] overflow-hidden"
    >
      {/* Container width matched identically to Navbar */}
      <div className="max-w-[1550px] w-full mx-auto px-4 sm:px-8 lg:px-14">
        {/* Compact Centered Heading */}
        <div
          ref={headerRef}
          className="text-center max-w-2xl mx-auto mb-7 sm:mb-8"
        >
          <div className="gsap-spec-head flex items-center justify-center gap-3 mb-2">
            <span className="w-7 sm:w-9 h-[1px] bg-[#B99D65] shrink-0" />
            <span className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#B99D65]">
              THE FINER DETAILS
            </span>
            <span className="w-7 sm:w-9 h-[1px] bg-[#B99D65] shrink-0" />
          </div>

          <h2 className="gsap-spec-head font-serif text-[#25221D] text-[28px] sm:text-[36px] lg:text-[42px] font-normal leading-[1.14] tracking-[-0.01em]">
            Excellence in Every Detail.
          </h2>

          <p className="gsap-spec-head mt-1.5 text-[#716C63] text-[13.5px] sm:text-[15px] font-normal tracking-[0.02em]">
            Thoughtful craftsmanship. Refined finishes. Timeless quality.
          </p>

          <div
            aria-hidden="true"
            className="gsap-spec-head w-14 h-[1px] bg-[#B99D65] mx-auto mt-3"
          />
        </div>

        {/* Equal 50% / 50% Two-Column Showcase (items-stretch for Top/Bottom Alignment) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-9 items-stretch">
          {/* Left Column (50%): Dynamic Architectural Image + Charcoal Caption */}
          <div ref={imageRevealRef} className="flex flex-col h-full">
            <div className="flex flex-col h-full lg:min-h-[480px] border border-[#D7CBB5] bg-[#25221D] rounded-none overflow-hidden">
              {/* Dynamic Image Viewport */}
              <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] lg:min-h-0 overflow-hidden bg-[#1D1A16]">
                {prevImage && isImageFading && (
                  <div
                    ref={prevImgWrapRef}
                    className="absolute inset-0 pointer-events-none"
                  >
                    <img
                      src={prevImage}
                      alt=""
                      aria-hidden="true"
                      className="w-full h-full object-cover object-center block"
                    />
                  </div>
                )}

                <div ref={activeImgWrapRef} className="absolute inset-0">
                  <img
                    src={activeGroup.image}
                    alt={activeGroup.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center block select-none"
                  />
                </div>
              </div>

              {/* Minimal Charcoal Caption Strip */}
              <div className="bg-[#25221D] border-t border-[#B99D65]/35 px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#B99D65] shrink-0">
                    {activeGroup.number}
                  </span>
                  <span className="text-[#D7CBB5]/40 shrink-0" aria-hidden="true">
                    —
                  </span>
                  <span className="font-serif text-white text-base sm:text-lg font-normal truncate">
                    {activeGroup.title}
                  </span>
                </div>
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#B99D65]/80 hidden sm:inline shrink-0">
                  FINISHES
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (50%): Interactive Specifications Accordion + Modal Trigger */}
          <div
            ref={accordionRef}
            className="flex flex-col justify-between h-full lg:min-h-[480px]"
          >
            <div className="space-y-2.5">
              {specificationGroups.map((group) => {
                const isOpen = openId === group.id;
                return (
                  <div
                    key={group.id}
                    className={`gsap-spec-row border transition-colors duration-300 rounded-none overflow-hidden ${
                      isOpen
                        ? 'bg-[#25221D] border-[#25221D]'
                        : 'bg-[#F7F5F0] border-[#D7CBB5] hover:border-[#B99D65]'
                    }`}
                  >
                    <button
                      type="button"
                      id={`township-spec-head-${group.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`township-spec-body-${group.id}`}
                      onClick={() => handleToggleGroup(group)}
                      className="w-full text-left px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B99D65]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-semibold tracking-[0.18em] text-[#B99D65] shrink-0">
                          {group.number}
                        </span>
                        <span className="text-[#B99D65]/50 shrink-0" aria-hidden="true">
                          —
                        </span>
                        <span
                          className={`font-serif text-base sm:text-[18px] font-normal truncate transition-colors duration-300 ${
                            isOpen ? 'text-white' : 'text-[#25221D]'
                          }`}
                        >
                          {group.title}
                        </span>
                      </div>

                      {/* Subtle Rotating Plus / Minus Icon */}
                      <span
                        aria-hidden="true"
                        className={`relative w-5 h-5 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? 'text-[#B99D65] rotate-180'
                            : 'text-[#716C63] rotate-0'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" strokeWidth={1.75} />
                        ) : (
                          <Plus className="w-4 h-4" strokeWidth={1.75} />
                        )}
                      </span>
                    </button>

                    {/* Smooth Expandable Details */}
                    <div
                      id={`township-spec-body-${group.id}`}
                      role="region"
                      aria-labelledby={`township-spec-head-${group.id}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-350 ease-out motion-reduce:transition-none ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 sm:px-5 pb-4 pt-1 border-t border-[#B99D65]/25 space-y-2">
                          {group.specs.map((spec) => (
                            <div
                              key={spec.label}
                              className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4 py-1 border-b border-white/10 last:border-b-0 text-[12.5px] sm:text-[13px] leading-relaxed"
                            >
                              <span className="text-[#B99D65] font-medium shrink-0">
                                {spec.label}
                              </span>
                              <span className="text-white/85 font-normal sm:text-right">
                                {spec.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Minimal Golden Action Button */}
            <div className="gsap-spec-row pt-5">
              <button
                type="button"
                onClick={openModal}
                className="group relative inline-flex items-center gap-3 overflow-hidden px-6 sm:px-7 py-3.5 bg-[#B99D65] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-none transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25221D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAE7E0] motion-reduce:transition-none"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#25221D] -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                />
                <FileText
                  className="relative z-10 w-3.5 h-3.5 shrink-0"
                  strokeWidth={1.85}
                />
                <span className="relative z-10">VIEW ALL SPECIFICATIONS</span>
                <ArrowRight
                  className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                  strokeWidth={1.85}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Modal: Complete Verified Technical Specifications */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Complete Technical Specifications"
          onClick={closeModal}
          className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none ${
            isModalVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-[#F7F5F0] border border-[#D7CBB5] p-5 sm:p-7 flex flex-col max-h-[90vh]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#D7CBB5]">
              <div>
                <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#B99D65]">
                  UNITED ORCHID HEIGHTS • THE FINER DETAILS
                </span>
                <h4 className="font-serif text-xl sm:text-2xl text-[#25221D] font-normal mt-0.5">
                  Complete Technical Specifications
                </h4>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close Technical Specifications"
                className="p-2 border border-[#D7CBB5] bg-white hover:bg-[#25221D] hover:border-[#25221D] text-[#25221D] hover:text-white transition-colors cursor-pointer rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99D65]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Organized Specification Groups */}
            <div className="overflow-y-auto pr-1 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {specificationGroups.map((group) => (
                <div
                  key={group.id}
                  className="bg-white border border-[#D7CBB5] p-4 sm:p-5 rounded-none"
                >
                  <div className="flex items-center gap-2.5 pb-2.5 mb-3 border-b border-[#D7CBB5]">
                    <span className="text-xs font-semibold tracking-[0.18em] text-[#B99D65]">
                      {group.number}
                    </span>
                    <span className="text-[#D7CBB5]" aria-hidden="true">
                      —
                    </span>
                    <h5 className="font-serif text-lg text-[#25221D] font-normal">
                      {group.title}
                    </h5>
                  </div>

                  <div className="divide-y divide-[#E8E1D3]">
                    {group.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-2 flex flex-col gap-0.5 text-[13px] leading-relaxed"
                      >
                        <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#92743C]">
                          {spec.label}
                        </span>
                        <span className="text-[#25221D] font-normal">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
