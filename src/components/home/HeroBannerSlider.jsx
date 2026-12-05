import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useModal } from '../../context/ModalContext';

export default function HeroBannerSlider() {
  const navigate = useNavigate();
  const { setActiveProjectFilter } = useModal();

  const handleExplore = () => {
    setActiveProjectFilter('Residential');
    navigate('/projects/residential');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // const handleScrollDown = () => {
  //   const nextElem = document.getElementById('central-filter');
  //   if (nextElem) {
  //     nextElem.scrollIntoView({ behavior: 'smooth' });
  //   } else {
  //     window.scrollTo({ top: window.innerHeight - 80, behavior: 'smooth' });
  //   }
  // };

  return (
    <section className="relative w-full h-[540px] sm:h-[600px] md:h-[660px] lg:h-[calc(100vh-80px)] lg:min-h-[640px] lg:max-h-[960px] overflow-hidden bg-[#0B0B0B] flex items-center selection:bg-[#C9A45C] selection:text-[#0B0B0B]">
      {/* Full Screen Architectural Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/herosection-img.webp"
          alt="United Orchid Heights"
          fetchPriority="high"
          className="w-full h-full object-cover object-[84%_30%] sm:object-[80%_30%] md:object-[76%_30%] lg:object-[74%_28%] select-none"
        />
        {/* Smooth Left-to-Right Black-to-Transparent Gradient, Fading Completely Around 65% Width */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none [background-image:linear-gradient(90deg,rgba(8,8,8,0.74)_0%,rgba(8,8,8,0.54)_42%,rgba(8,8,8,0.22)_68%,rgba(8,8,8,0)_90%)] md:[background-image:linear-gradient(90deg,rgba(8,8,8,0.72)_0%,rgba(8,8,8,0.56)_22%,rgba(8,8,8,0.32)_42%,rgba(8,8,8,0.10)_56%,rgba(8,8,8,0)_65%)]"
        />
      </div>

      {/* Left-Aligned Hero Content (aligned to Navbar container width) */}
      <div className="relative z-10 max-w-[1550px] w-full mx-auto px-4 sm:px-8 lg:px-14">
        <div className="w-full max-w-[94%] sm:max-w-[82%] md:max-w-[62%] lg:w-[44vw] lg:max-w-[660px] text-left">
          {/* Upper Eyebrow Label */}
          <div className="flex items-center gap-3 mb-4 sm:mb-5">
            <span className="w-7 sm:w-9 h-[1px] bg-[#C9A45C]/85 shrink-0" />
            <span className="text-[#D4B472] text-[11px] sm:text-xs tracking-[0.28em] uppercase font-medium">
              LUXURY LIVING IN LUCKNOW
            </span>
          </div>

          {/* Main Heading: Two Balanced Lines */}
          <h1 className="font-serif text-[#FFFDF7] text-[40px] sm:text-[52px] md:text-[62px] lg:text-[76px] xl:text-[82px] 2xl:text-[86px] font-normal leading-[1.05] tracking-[-0.015em]">
            <span className="block">United</span>
            <span className="block sm:whitespace-nowrap">Orchid Heights</span>
          </h1>

          {/* Short Thin Champagne-Gold Divider */}
          <div
            aria-hidden="true"
            className="mt-5 sm:mt-6 mb-5 sm:mb-6 w-16 sm:w-20 h-[1px] bg-[#C9A45C]/85"
          />

          {/* Italic Subheading */}
          <p className="font-serif italic text-[19px] sm:text-[22px] md:text-[24px] lg:text-[25px] xl:text-[27px] text-[#DFC48C] font-normal leading-[1.35] tracking-[0.01em] mb-4 sm:mb-5">
            The Finest Expression of Modern Living
          </p>

          {/* Location */}
          <div className="flex items-center gap-2.5 text-[#E8E4DC]/90 text-sm sm:text-[15px] font-normal tracking-[0.02em] mb-7 sm:mb-8 lg:mb-9">
            <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0" strokeWidth={1.75} />
            <span>Vrindavan Yojna Phase 1, Lucknow</span>
          </div>

          {/* Solid Champagne-Gold CTA */}
          <div>
            <button
              onClick={handleExplore}
              className="group relative inline-flex items-center gap-3.5 overflow-hidden bg-[#C9A45C] hover:bg-[#D4B26E] active:scale-[0.985] text-[#0B0B0B] px-7 sm:px-9 py-3.5 sm:py-4 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] rounded-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out motion-reduce:transition-none"
              />
              <span className="relative z-10">Explore Now</span>
              <ArrowRight
                className="relative z-10 w-4 h-4 text-[#0B0B0B] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 motion-reduce:transition-none"
                strokeWidth={1.9}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Hairline Accent */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-[#C9A45C]/40 via-[#C9A45C]/15 to-transparent z-10 pointer-events-none"
      />
    </section>
  );
}
