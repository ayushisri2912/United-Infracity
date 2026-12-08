import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import useImageReveal from '../../hooks/useImageReveal';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const CAMPAIGN_POSTERS = [
  {
    id: 'campaign-1',
    image: '/images/media/Artboard 2.webp',
    title: 'Launching Soon — Elevated Living with Grace',
    project: 'United Orchid Heights',
    category: 'Brand & Lifestyle Campaign'
  },
  {
    id: 'campaign-2',
    image: '/images/media/Orchid 261103.webp',
    title: 'Just Launched — Open the Balcony Doors to Morning Light',
    project: 'United Orchid Heights',
    category: 'Brand & Lifestyle Campaign'
  },
  {
    id: 'campaign-3',
    image: '/images/media/Orchid 261104.webp',
    title: 'A Closer Look at Your Neighbourhood — Raebareli Road, Lucknow',
    project: 'United Orchid Heights',
    category: 'Location & Connectivity Campaign'
  },
  {
    id: 'campaign-4',
    image: '/images/media/Orchid 261105.webp',
    title: 'More Ways to Unwind — Resort-Style Lifestyle Amenities',
    project: 'United Orchid Heights',
    category: 'Lifestyle Amenities Campaign'
  },
  {
    id: 'campaign-5',
    image: '/images/media/Orchid 261106.webp',
    title: 'An Evening Above the City — Balcony Lifestyle',
    project: 'United Orchid Heights',
    category: 'Brand & Lifestyle Campaign'
  },
  {
    id: 'campaign-6',
    image: '/images/media/Rera orchid (16).webp',
    title: 'Lucknow, The Wait Is Over — An Elevated Address',
    project: 'United Orchid Heights',
    category: 'Launch Campaign'
  },
  {
    id: 'campaign-7',
    image: '/images/media/Rera orchid (17).webp',
    title: 'A Little Escape. Every Single Day.',
    project: 'United Orchid Heights',
    category: 'Lifestyle & Wellness Campaign'
  }
];

const TOTAL_POSTERS = CAMPAIGN_POSTERS.length;
// Clone count matches max simultaneous visible posters (3 on desktop) for seamless infinite looping
const CLONE_COUNT = 3;

const EXTENDED_POSTERS = [
  ...CAMPAIGN_POSTERS.slice(-CLONE_COUNT).map((item, idx) => ({
    ...item,
    renderKey: `clone-prev-${idx}-${item.id}`
  })),
  ...CAMPAIGN_POSTERS.map((item) => ({
    ...item,
    renderKey: item.id
  })),
  ...CAMPAIGN_POSTERS.slice(0, CLONE_COUNT).map((item, idx) => ({
    ...item,
    renderKey: `clone-next-${idx}-${item.id}`
  }))
];

export default function LatestNewsGrid({ onOpenLightbox }) {
  const [trackIndex, setTrackIndex] = useState(CLONE_COUNT);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const carouselViewportRef = useRef(null);
  const trackRef = useRef(null);

  const touchStartRef = useRef({ x: 0, y: 0, isHorizontal: null });
  const didSwipeRef = useRef(false);

  // Reuse existing horizontal reveal hook on the carousel viewport stage (no image zoom/crop)
  useImageReveal({
    direction: 'left',
    duration: 0.9,
    scaleEnabled: false,
    start: 'top 85%',
    ease: 'power3.out',
    containerRef: carouselViewportRef
  });

  // Detect ImageLightboxModal open/close state in the DOM without modifying parent or modal components
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    const syncLightboxState = () => {
      const open = Boolean(document.querySelector('[title="Close Lightbox"]'));
      setIsLightboxOpen(open);
    };

    syncLightboxState();
    const observer = new MutationObserver(syncLightboxState);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  // GSAP ScrollTrigger animations for section heading and staggered bottom-to-top poster reveals
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.from(headingRef.current.querySelectorAll('.campaign-heading-item'), {
          y: 22,
          opacity: 0,
          duration: 0.8,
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

      if (trackRef.current) {
        const cards = trackRef.current.querySelectorAll('.campaign-poster-card');
        gsap.fromTo(
          cards,
          {
            y: 28,
            opacity: 0,
            clipPath: 'inset(100% 0 0 0)'
          },
          {
            y: 0,
            opacity: 1,
            clipPath: 'inset(0% 0 0 0)',
            duration: 0.85,
            stagger: {
              each: 0.1,
              from: CLONE_COUNT
            },
            ease: 'power3.out',
            clearProps: 'clipPath,transform,opacity',
            scrollTrigger: {
              trigger: carouselViewportRef.current,
              start: 'top 85%',
              once: true
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Normalize track index seamlessly once a clone boundary slide completes
  const snapBackIfNeeded = useCallback((idx) => {
    if (idx >= CLONE_COUNT + TOTAL_POSTERS) {
      setIsTransitionEnabled(false);
      setTrackIndex(idx - TOTAL_POSTERS);
      return true;
    }
    if (idx < CLONE_COUNT) {
      setIsTransitionEnabled(false);
      setTrackIndex(idx + TOTAL_POSTERS);
      return true;
    }
    return false;
  }, []);

  // Re-enable smooth CSS transition on the frame immediately following a silent loop reset
  useEffect(() => {
    if (isTransitionEnabled) return undefined;
    let rafId2 = 0;
    const rafId1 = requestAnimationFrame(() => {
      rafId2 = requestAnimationFrame(() => {
        setIsTransitionEnabled(true);
      });
    });
    return () => {
      cancelAnimationFrame(rafId1);
      cancelAnimationFrame(rafId2);
    };
  }, [isTransitionEnabled]);

  // Safety fallback if transitionend is skipped (e.g. background tab or reduced-motion)
  useEffect(() => {
    if (trackIndex >= CLONE_COUNT && trackIndex < CLONE_COUNT + TOTAL_POSTERS) {
      return undefined;
    }
    const timer = setTimeout(() => {
      snapBackIfNeeded(trackIndex);
    }, 700);
    return () => clearTimeout(timer);
  }, [trackIndex, snapBackIfNeeded]);

  const stepSlide = useCallback((delta, isManual = false) => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isManual) {
      setInteractionTick((t) => t + 1);
    }

    if (prefersReducedMotion) {
      setTrackIndex((prev) => {
        const logical = ((prev - CLONE_COUNT + delta) % TOTAL_POSTERS + TOTAL_POSTERS) % TOTAL_POSTERS;
        return CLONE_COUNT + logical;
      });
      return;
    }

    setIsTransitionEnabled(true);
    setTrackIndex((prev) => {
      // Normalize immediately if already sitting in a clone range before stepping further
      let base = prev;
      if (base >= CLONE_COUNT + TOTAL_POSTERS) base -= TOTAL_POSTERS;
      else if (base < CLONE_COUNT) base += TOTAL_POSTERS;
      const next = base + delta;
      return Math.max(0, Math.min(CLONE_COUNT + TOTAL_POSTERS, next));
    });
  }, []);

  const handlePrev = useCallback(() => {
    stepSlide(-1, true);
  }, [stepSlide]);

  const handleNext = useCallback(() => {
    stepSlide(1, true);
  }, [stepSlide]);

  // Automatic carousel sliding every 2500ms, paused on hover, drag, or open lightbox
  useEffect(() => {
    if (isHovered || isLightboxOpen || isDragging) return undefined;

    const intervalId = setInterval(() => {
      stepSlide(1, false);
    }, 2500);

    return () => clearInterval(intervalId);
  }, [isHovered, isLightboxOpen, isDragging, interactionTick, stepSlide]);

  const handleTrackTransitionEnd = (e) => {
    if (e.target !== trackRef.current || e.propertyName !== 'transform') return;
    snapBackIfNeeded(trackIndex);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  // Mobile swipe gesture handlers (preserves vertical page scroll)
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    didSwipeRef.current = false;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      isHorizontal: null
    };
    setIsDragging(true);
  };

  const handleTouchMove = (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - touchStartRef.current.x;
    const dy = e.touches[0].clientY - touchStartRef.current.y;

    if (touchStartRef.current.isHorizontal === null) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        touchStartRef.current.isHorizontal = Math.abs(dx) > Math.abs(dy);
      }
    }

    if (!touchStartRef.current.isHorizontal) return;

    if (Math.abs(dx) > 8) {
      didSwipeRef.current = true;
    }

    setDragOffset(dx);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    const threshold = 45;
    if (touchStartRef.current.isHorizontal) {
      if (dragOffset <= -threshold) {
        handleNext();
      } else if (dragOffset >= threshold) {
        handlePrev();
      }
    }
    setDragOffset(0);
    setIsDragging(false);
  };

  const handlePosterClick = (poster) => {
    if (didSwipeRef.current) {
      didSwipeRef.current = false;
      return;
    }
    if (onOpenLightbox) {
      setIsLightboxOpen(true);
      onOpenLightbox(poster);
    }
  };

  const activeLogicalIndex =
    (((trackIndex - CLONE_COUNT) % TOTAL_POSTERS) + TOTAL_POSTERS) % TOTAL_POSTERS;
  const progressPercentage = ((activeLogicalIndex + 1) / TOTAL_POSTERS) * 100;

  return (
    <section
      ref={sectionRef}
      id="brand-lifestyle-campaigns"
      className="campaigns-section py-10 sm:py-11 bg-[#111111] overflow-hidden border-t border-b border-[#C5A059]/15"
    >
      <div className="max-w-[1550px] w-full mx-auto px-4 sm:px-8 lg:px-14">
        {/* Centered Section Header */}
        <div
          ref={headingRef}
          className="text-center max-w-2xl mx-auto mb-[18px] sm:mb-[20px] space-y-2"
        >
          <div className="campaign-heading-item inline-flex items-center justify-center gap-2.5 sm:gap-3">
            <span className="h-[1px] w-6 sm:w-8 bg-[#C5A059]" />
            <span className="font-montserrat text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A059]">
              BRAND &amp; LIFESTYLE CAMPAIGNS
            </span>
            <span className="h-[1px] w-6 sm:w-8 bg-[#C5A059]" />
          </div>

          <h2 className="campaign-heading-item font-serif font-normal text-3xl sm:text-4xl lg:text-[40px] text-[#FFFFFF] leading-[1.15] tracking-tight">
            Expressions of Exceptional Living.
          </h2>

          <p className="campaign-heading-item font-montserrat text-sm sm:text-[15px] text-[#BEBBB5] font-light leading-relaxed">
            Discover the lifestyle at United Orchid Heights.
          </p>

          <div className="campaign-heading-item pt-0.5">
            <div className="h-[1px] w-16 sm:w-20 bg-[#C5A059] mx-auto" />
          </div>
        </div>

        {/* Campaign Posters Carousel */}
        <div
          className="campaign-carousel-root relative focus:outline-none"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-roledescription="carousel"
          aria-label="Brand and Lifestyle Campaign Posters"
        >
          <div
            ref={carouselViewportRef}
            className="w-full overflow-hidden pt-2 pb-1 touch-pan-y"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            <div
              ref={trackRef}
              onTransitionEnd={handleTrackTransitionEnd}
              className="campaign-track flex will-change-transform"
              style={{
                '--slide-index': trackIndex,
                transform: `translate3d(calc(-1 * var(--slide-index, ${CLONE_COUNT}) * ((100% + var(--poster-gap)) / var(--slides-per-view)) + ${dragOffset}px), 0, 0)`,
                transition:
                  isDragging || !isTransitionEnabled
                    ? 'none'
                    : 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)'
              }}
            >
              {EXTENDED_POSTERS.map((poster) => (
                <button
                  key={poster.renderKey}
                  type="button"
                  onClick={() => handlePosterClick(poster)}
                  aria-label={`Preview poster: ${poster.title}`}
                  className="campaign-poster-card group relative aspect-[4/5] rounded-none bg-[#161616] border border-[#C5A059]/30 hover:border-[#C5A059] hover:-translate-y-[5px] hover:shadow-[0_12px_28px_rgba(197,160,89,0.18)] transition-[transform,border-color,box-shadow] duration-300 ease-out overflow-hidden cursor-pointer focus:outline-none focus-visible:border-[#C5A059] focus-visible:ring-1 focus-visible:ring-[#C5A059] p-0 block text-left"
                >
                  <img
                    src={poster.image}
                    alt={poster.title}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className="w-full h-full object-contain block select-none pointer-events-none"
                  />

                  {/* Minimal Top-Right Expand Icon (hover on desktop, always accessible on touch) */}
                  <span
                    aria-hidden="true"
                    className="poster-expand-icon absolute top-2.5 right-2.5 w-7 h-7 rounded-none bg-[#111111]/80 backdrop-blur-xs border border-[#C5A059]/50 flex items-center justify-center text-[#C5A059] transition-opacity duration-300 pointer-events-none"
                  >
                    <Maximize2 className="w-3.5 h-3.5 stroke-[1.8]" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Controls: Dynamic Golden Progress Bar (Left) & Centered Golden Navigation Arrows */}
          <div className="mt-5 sm:mt-6 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4">
            <div
              role="progressbar"
              aria-label="Campaign carousel progress"
              aria-valuemin={1}
              aria-valuemax={TOTAL_POSTERS}
              aria-valuenow={activeLogicalIndex + 1}
              className="order-2 sm:order-1 justify-self-center sm:justify-self-start w-36 sm:w-56 md:w-64 h-[2px] bg-[#C5A059]/20 overflow-hidden"
            >
              <div
                className="h-full bg-[#C5A059] transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            <div className="order-1 sm:order-2 justify-self-center flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous campaign poster"
                className="w-10 h-10 rounded-none border border-[#C5A059]/55 text-[#C5A059] hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#111111] flex items-center justify-center transition-all duration-300 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 stroke-[1.8]" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next campaign poster"
                className="w-10 h-10 rounded-none border border-[#C5A059]/55 text-[#C5A059] hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#111111] flex items-center justify-center transition-all duration-300 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 stroke-[1.8]" />
              </button>
            </div>

            <div className="hidden sm:block sm:order-3" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Responsive Carousel Sizing, Touch Accessibility & Reduced-Motion Support */}
      <style>{`
        .campaign-carousel-root {
          --slides-per-view: 1;
          --poster-gap: 20px;
        }
        @media (min-width: 640px) {
          .campaign-carousel-root {
            --slides-per-view: 2;
            --poster-gap: 20px;
          }
        }
        @media (min-width: 1024px) {
          .campaign-carousel-root {
            --slides-per-view: 3;
            --poster-gap: 24px;
          }
        }
        .campaign-track {
          gap: var(--poster-gap);
        }
        .campaign-poster-card {
          flex: 0 0 auto;
          width: calc((100% - (var(--slides-per-view) - 1) * var(--poster-gap)) / var(--slides-per-view));
        }
        .poster-expand-icon {
          opacity: 0;
        }
        .group:hover .poster-expand-icon,
        .group:focus-visible .poster-expand-icon {
          opacity: 1;
        }
        @media (hover: none) {
          .poster-expand-icon {
            opacity: 0.85;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .campaigns-section,
          .campaigns-section * {
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}
