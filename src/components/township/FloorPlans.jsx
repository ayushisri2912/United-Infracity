import React, { useState, useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2, ZoomIn, ZoomOut, RotateCcw, X, ArrowRight } from 'lucide-react';
import useImageReveal from '../../hooks/useImageReveal';
import { FLOOR_CATEGORIES, floorPlansData } from './floorPlansData';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SHORT_UNIT_LABELS = {
  'ff-master': 'Master Plan',
  'ff-2bhk-106-107': '2 BHK',
  'ff-3bhk-type1-101-112': '3 BHK Type 1',
  'ff-3bhk-type2-102-111': '3 BHK Type 2',
  'ff-3bhk-type3-103-110': '3 BHK Type 3',
  'ff-study-inside-104-109': '3 BHK + S (Inside)',
  'ff-study-outside-105-108': '3 BHK + S (Outside)',
  'typ-master': 'Master Plan',
  'typ-3bhk-type1': '3 BHK Type 1',
  'typ-3bhk-type2': '3 BHK Type 2',
  'typ-3bhk-type3': '3 BHK Type 3',
  'typ-3bhk-type4': '3 BHK Type 4',
  'typ-study-inside': '3 BHK + S (Inside)',
  'typ-study-outside': '3 BHK + S (Outside)'
};

export default function FloorPlans() {
  const [activeCategoryId, setActiveCategoryId] = useState('first-floor');
  const [activePlanId, setActivePlanId] = useState('ff-master');
  const [prevPlanImage, setPrevPlanImage] = useState(null);
  const [isImageFading, setIsImageFading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const infoPanelRef = useRef(null);
  const infoContentRef = useRef(null);
  const activeImgWrapRef = useRef(null);
  const prevImgWrapRef = useRef(null);
  const hasInteractedRef = useRef(false);
  const fadeTimerRef = useRef(null);
  const modalTimerRef = useRef(null);

  const plansForCategory = useMemo(
    () => floorPlansData.filter((plan) => plan.floorCategory === activeCategoryId),
    [activeCategoryId]
  );

  const activePlanIndex = useMemo(() => {
    const idx = plansForCategory.findIndex((p) => p.id === activePlanId);
    return idx >= 0 ? idx : 0;
  }, [plansForCategory, activePlanId]);

  const activePlan = plansForCategory[activePlanIndex] || plansForCategory[0];
  const displayNumber = String(activePlanIndex + 1).padStart(2, '0');
  const activeCategoryIndex = FLOOR_CATEGORIES.findIndex((c) => c.id === activeCategoryId);

  // Dynamic detail rows — hide unavailable fields (e.g. Carpet/Balcony Area on master plans)
  const detailRows = useMemo(() => {
    if (!activePlan) return [];
    const rows = [
      { label: 'Floor Level', value: activePlan.levels },
      { label: activePlan.isMaster ? 'Unit Series' : 'Flat Numbers', value: activePlan.unitSeries },
      { label: 'Configuration', value: activePlan.configuration },
      { label: 'Carpet Area', value: activePlan.carpetArea },
      { label: 'Balcony Area', value: activePlan.balconyArea }
    ];
    return rows.filter((row) => Boolean(row.value));
  }, [activePlan]);

  // Left-to-right masked reveal on initial scroll (~1.2s)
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
        const items = headerRef.current.querySelectorAll('.gsap-fp-head');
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

      if (navRef.current) {
        const navBlocks = navRef.current.querySelectorAll('.gsap-fp-nav');
        if (navBlocks.length > 0) {
          gsap.from(navBlocks, {
            y: 16,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: navRef.current,
              start: 'top 88%',
              once: true
            }
          });
        }
      }

      if (infoPanelRef.current) {
        gsap.from(infoPanelRef.current, {
          y: 20,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: infoPanelRef.current,
            start: 'top 86%',
            once: true
          }
        });

        const infoItems = infoPanelRef.current.querySelectorAll('.gsap-fp-info');
        if (infoItems.length > 0) {
          gsap.from(infoItems, {
            y: 14,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: infoPanelRef.current,
              start: 'top 86%',
              once: true
            }
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Subtle crossfade + 14px info transition on plan change (after initial interaction)
  useEffect(() => {
    if (!hasInteractedRef.current) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const anims = [];

    if (infoContentRef.current) {
      anims.push(
        gsap.fromTo(
          infoContentRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.36, ease: 'power2.out', clearProps: 'transform,opacity' }
        )
      );
    }

    if (activeImgWrapRef.current) {
      anims.push(
        gsap.fromTo(
          activeImgWrapRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.34, ease: 'power2.out', clearProps: 'opacity' }
        )
      );
    }

    if (prevImgWrapRef.current) {
      anims.push(
        gsap.fromTo(
          prevImgWrapRef.current,
          { opacity: 1 },
          { opacity: 0, duration: 0.3, ease: 'power2.out' }
        )
      );
    }

    return () => {
      anims.forEach((a) => a.kill());
    };
  }, [activePlanId]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      if (modalTimerRef.current) clearTimeout(modalTimerRef.current);
    };
  }, []);

  // Fullscreen modal lifecycle: opacity transition, Escape key, and body scroll lock
  useEffect(() => {
    if (!isModalOpen) return undefined;

    const frame = requestAnimationFrame(() => setIsModalVisible(true));
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsModalVisible(false);
        modalTimerRef.current = setTimeout(() => {
          setIsModalOpen(false);
          setZoom(1);
          setPan({ x: 0, y: 0 });
        }, 200);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isModalOpen]);

  const triggerPlanTransition = (nextPlan) => {
    if (!nextPlan || nextPlan.id === activePlanId) return;
    hasInteractedRef.current = true;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);

    if (prefersReducedMotion) {
      setPrevPlanImage(null);
      setIsImageFading(false);
      setActivePlanId(nextPlan.id);
      return;
    }

    setPrevPlanImage(activePlan.image);
    setIsImageFading(true);
    setActivePlanId(nextPlan.id);

    fadeTimerRef.current = setTimeout(() => {
      setIsImageFading(false);
      setPrevPlanImage(null);
    }, 320);
  };

  const handlePrimaryTabChange = (categoryId) => {
    if (categoryId === activeCategoryId) return;
    const defaultMaster =
      floorPlansData.find((p) => p.floorCategory === categoryId && p.isMaster) ||
      floorPlansData.find((p) => p.floorCategory === categoryId);

    setActiveCategoryId(categoryId);
    if (defaultMaster) {
      triggerPlanTransition(defaultMaster);
    }
  };

  const handleUnitSelect = (plan) => {
    triggerPlanTransition(plan);
  };

  const openModal = () => {
    if (modalTimerRef.current) clearTimeout(modalTimerRef.current);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
    modalTimerRef.current = setTimeout(() => {
      setIsModalOpen(false);
      setZoom(1);
      setPan({ x: 0, y: 0 });
    }, 200);
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.35, 3));
  const handleZoomOut = () => {
    setZoom((prev) => {
      const next = Math.max(prev - 0.35, 1);
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };
  const handleZoomReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    if (zoom <= 1) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging || zoom <= 1) return;
    setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <section
      ref={sectionRef}
      className="bg-white border-t border-[#D7CBB5]/70 py-11 sm:py-12 lg:py-[52px] overflow-hidden"
    >
      {/* Container width matched identically to Navbar */}
      <div className="max-w-[1550px] w-full mx-auto px-4 sm:px-8 lg:px-14">
        {/* Compact Centered Heading */}
        <div
          ref={headerRef}
          className="text-center max-w-2xl mx-auto mb-6 sm:mb-7"
        >
          <div className="gsap-fp-head flex items-center justify-center gap-3 mb-2">
            <span className="w-7 sm:w-9 h-[1px] bg-[#B99D65] shrink-0" />
            <span className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#92743C]">
              THOUGHTFULLY PLANNED
            </span>
            <span className="w-7 sm:w-9 h-[1px] bg-[#B99D65] shrink-0" />
          </div>

          <h2 className="gsap-fp-head font-serif text-[#25221D] text-[28px] sm:text-[36px] lg:text-[42px] font-normal leading-[1.14] tracking-[-0.01em]">
            Designed for the Way You Live.
          </h2>

          <p className="gsap-fp-head mt-1.5 text-[#716C63] text-[13.5px] sm:text-[15px] font-normal tracking-[0.02em]">
            Thoughtfully crafted spaces. Exceptional everyday living.
          </p>

          <div
            aria-hidden="true"
            className="gsap-fp-head w-14 h-[1px] bg-[#B99D65] mx-auto mt-3"
          />
        </div>

        {/* Two-Tier Floor & Unit Navigation */}
        <div ref={navRef} className="mb-6 sm:mb-7">
          {/* Primary Floor Tabs: Equal 50/50 Width with Sliding Champagne Gold Fill */}
          <div
            role="tablist"
            aria-label="Floor Categories"
            className="gsap-fp-nav relative grid grid-cols-2 border border-[#D7CBB5] bg-[#F8F5EF] rounded-none overflow-hidden"
          >
            {/* Sliding Active Champagne Gold Background */}
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${activeCategoryIndex * 100}%)`
              }}
              className="absolute inset-y-0 left-0 w-1/2 bg-[#B99D65] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none motion-reduce:transition-none"
            />

            {FLOOR_CATEGORIES.map((category, idx) => {
              const isActive = category.id === activeCategoryId;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handlePrimaryTabChange(category.id)}
                  className={`relative z-10 h-[44px] sm:h-[46px] px-3 sm:px-6 text-[11px] sm:text-xs md:text-[13px] tracking-[0.14em] sm:tracking-[0.18em] uppercase transition-colors duration-300 cursor-pointer flex items-center justify-center text-center whitespace-nowrap rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#25221D] ${
                    idx === 1 ? 'border-l border-[#D7CBB5]' : ''
                  } ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-[#25221D] hover:text-[#92743C] font-medium'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Secondary Unit Configuration Navigation Strip */}
          <div className="gsap-fp-nav bg-[#F8F5EF] border border-t-0 border-[#D7CBB5] px-3.5 sm:px-5 py-3">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5 lg:gap-4">
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#92743C] shrink-0">
                EXPLORE FLOOR CONFIGURATIONS
              </span>

              <div
                role="tablist"
                aria-label="Floor Configurations"
                className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-0.5 lg:pb-0"
              >
                {plansForCategory.map((plan) => {
                  const isPlanActive = plan.id === activePlan.id;
                  const shortLabel = SHORT_UNIT_LABELS[plan.id] || plan.planLabel;
                  return (
                    <button
                      key={plan.id}
                      role="tab"
                      type="button"
                      aria-selected={isPlanActive}
                      onClick={() => handleUnitSelect(plan)}
                      className={`relative shrink-0 px-3.5 py-2 text-[11px] sm:text-xs tracking-[0.06em] transition-all duration-250 cursor-pointer whitespace-nowrap rounded-none border focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B99D65] ${
                        isPlanActive
                          ? 'bg-[#25221D] text-white border-[#25221D] border-b-2 border-b-[#B99D65] font-medium'
                          : 'bg-white text-[#25221D] border-[#D7CBB5] hover:border-[#B99D65] hover:text-[#92743C] font-normal'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Equal 50% / 50% Architectural Image & Information Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left Column (50%): Architectural Plan Panel */}
          <div ref={imageRevealRef} className="flex flex-col h-full">
            <div className="flex flex-col h-full lg:min-h-[470px] bg-white border border-[#D7CBB5] rounded-none overflow-hidden group">
              {/* Compact Champagne Beige Header Strip */}
              <div className="bg-[#F8F5EF] border-b border-[#D7CBB5] px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase">
                  <span className="text-[#92743C] font-semibold">{displayNumber}</span>
                  <span className="text-[#D7CBB5]" aria-hidden="true">/</span>
                  <span className="text-[#25221D] font-medium truncate">
                    {activePlan.floorLabel}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={openModal}
                  aria-label={`Expand ${activePlan.title} Fullscreen`}
                  title="Expand Floor Plan"
                  className="w-8 h-8 flex items-center justify-center bg-white border border-[#D7CBB5] hover:border-[#B99D65] text-[#25221D] hover:text-[#92743C] transition-colors duration-200 cursor-pointer rounded-none shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99D65]"
                >
                  <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                </button>
              </div>

              {/* Clean White Image Canvas (Stretches Equal Height, Crossfades on Switch) */}
              <div
                onClick={openModal}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal();
                  }
                }}
                aria-label={`Open ${activePlan.title} in full-screen preview`}
                className="relative flex-1 min-h-[260px] sm:min-h-[340px] lg:min-h-0 bg-white cursor-zoom-in overflow-hidden"
              >
                {/* Previous Image Layer (Fading Out During Crossfade) */}
                {prevPlanImage && isImageFading && (
                  <div
                    ref={prevImgWrapRef}
                    className="absolute inset-1.5 sm:inset-2 flex items-center justify-center pointer-events-none"
                  >
                    <img
                      src={prevPlanImage}
                      alt=""
                      aria-hidden="true"
                      className="w-full h-full object-contain block"
                    />
                  </div>
                )}

                {/* Active Architectural Floor Plan Image */}
                <div
                  ref={activeImgWrapRef}
                  className="absolute inset-1.5 sm:inset-2 flex items-center justify-center"
                >
                  <img
                    src={activePlan.image}
                    alt={`${activePlan.title}${activePlan.unitSeries ? ` (${activePlan.unitSeries})` : ''}`}
                    loading="lazy"
                    className="w-full h-full object-contain block select-none transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transition-none"
                  />
                </div>
              </div>

              {/* Minimal Bottom Caption Strip */}
              <div className="bg-[#F8F5EF] border-t border-[#D7CBB5] px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3 shrink-0">
                <span className="text-xs sm:text-[13px] font-medium text-[#25221D] truncate">
                  {activePlan.title}
                </span>
                {activePlan.unitSeries && (
                  <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#92743C] shrink-0">
                    {activePlan.unitSeries}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right Column (50%): Champagne Ivory Information Panel */}
          <div
            ref={infoPanelRef}
            className="flex flex-col h-full lg:min-h-[470px] bg-[#F5F0E6] border border-[#D7CBB5] p-6 sm:p-7 lg:p-8 rounded-none"
          >
            <div ref={infoContentRef} className="flex-1 flex flex-col">
              {/* Large Golden Plan Number & Label */}
              <div className="gsap-fp-info flex items-baseline gap-4 mb-2.5">
                <span
                  className="font-serif text-[42px] sm:text-[46px] text-[#B99D65] font-normal leading-none tracking-tight"
                  style={{
                    fontVariantNumeric: 'lining-nums tabular-nums',
                    fontFeatureSettings: '"lnum" 1, "tnum" 1'
                  }}
                >
                  {displayNumber}
                </span>
                <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#92743C]">
                  SPATIAL EXCELLENCE
                </span>
              </div>

              {/* Selected Floor Plan Title */}
              <h3 className="gsap-fp-info font-serif text-[#25221D] text-2xl sm:text-[28px] lg:text-[30px] font-normal leading-[1.18]">
                {activePlan.title}
              </h3>

              {/* Thin Golden Divider */}
              <div
                aria-hidden="true"
                className="gsap-fp-info w-12 h-[1px] bg-[#B99D65] my-4"
              />

              {/* Brochure-Verified Description */}
              <p className="gsap-fp-info text-[#716C63] text-[14px] sm:text-[15px] leading-[1.68] font-normal">
                {activePlan.description}
              </p>

              {/* Verified Specification Rows */}
              <div className="gsap-fp-info mt-5 border-t border-[#D7CBB5] divide-y divide-[#D7CBB5]">
                {detailRows.map((detail) => (
                  <div
                    key={detail.label}
                    className="py-2.5 flex items-baseline justify-between gap-4 text-[13px] sm:text-[13.5px]"
                  >
                    <span className="text-[#716C63] uppercase tracking-[0.12em] text-[11px] font-medium shrink-0">
                      {detail.label}
                    </span>
                    <span className="text-[#25221D] font-medium text-right">
                      {detail.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Pinned Cleanly Near Bottom */}
              <div className="gsap-fp-info mt-auto pt-6">
                <button
                  type="button"
                  onClick={openModal}
                  className="group relative inline-flex items-center gap-3 overflow-hidden px-6 sm:px-7 py-3.5 bg-[#B99D65] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-none transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25221D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F0E6] motion-reduce:transition-none"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#92743C] -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  />
                  <Maximize2
                    className="relative z-10 w-3.5 h-3.5 shrink-0"
                    strokeWidth={1.85}
                  />
                  <span className="relative z-10">VIEW FULL FLOOR PLAN</span>
                  <ArrowRight
                    className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    strokeWidth={1.85}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen High-Resolution Floor Plan Preview Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activePlan.title} Fullscreen Preview`}
          onClick={closeModal}
          className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none ${
            isModalVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full bg-white border border-[#D7CBB5] p-4 sm:p-6 flex flex-col max-h-[92vh]"
          >
            {/* Modal Toolbar Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-4 border-b border-[#D7CBB5]">
              <div>
                <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase text-[#92743C]">
                  {activePlan.floorLabel} • {displayNumber}
                </span>
                <h4 className="font-serif text-lg sm:text-xl text-[#25221D] font-normal mt-0.5">
                  {activePlan.title}
                  {activePlan.unitSeries ? ` (${activePlan.unitSeries})` : ''}
                </h4>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoom <= 1}
                  aria-label="Zoom Out"
                  title="Zoom Out"
                  className="p-2 border border-[#D7CBB5] bg-white hover:border-[#B99D65] text-[#25221D] hover:text-[#92743C] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer rounded-none"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="min-w-[46px] text-center text-xs font-medium text-[#25221D]">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoom >= 3}
                  aria-label="Zoom In"
                  title="Zoom In"
                  className="p-2 border border-[#D7CBB5] bg-white hover:border-[#B99D65] text-[#25221D] hover:text-[#92743C] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer rounded-none"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleZoomReset}
                  aria-label="Reset Zoom"
                  title="Reset Zoom"
                  className="p-2 border border-[#D7CBB5] bg-white hover:border-[#B99D65] text-[#25221D] hover:text-[#92743C] transition-colors cursor-pointer rounded-none"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close Floor Plan Preview"
                  title="Close"
                  className="ml-1 p-2 border border-[#D7CBB5] bg-white hover:bg-[#B99D65] hover:border-[#B99D65] text-[#25221D] hover:text-white transition-colors cursor-pointer rounded-none"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Interactive Zoomable Floor Plan Viewport */}
            <div
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              className={`w-full flex-1 overflow-hidden bg-white border border-[#D7CBB5] flex items-center justify-center p-2 sm:p-3 select-none ${
                zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'
              }`}
            >
              <img
                src={activePlan.image}
                alt={`${activePlan.title} High-Resolution Preview`}
                draggable={false}
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                  transition: isDragging ? 'none' : 'transform 0.25s ease-out'
                }}
                className="w-auto h-auto max-h-[72vh] max-w-full object-contain block"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
