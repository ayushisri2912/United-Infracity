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
    <section className="relative w-full h-[540px] sm:h-[620px] md:h-[680px] lg:h-[calc(100vh-80px)] lg:min-h-[600px] lg:max-h-[960px] overflow-hidden bg-[#0B0B0B] flex items-center selection:bg-[#D4B675] selection:text-[#111111]">
      {/* Full Screen Architectural Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/ff.webp"
          alt="United Orchid Heights"
          fetchPriority="high"
          className="w-full h-full object-cover object-[56%_45%] sm:object-[56%_44%] lg:object-[center_44%] select-none"
        />
        {/* Smooth Black-to-Transparent Gradient (Left to Right) for Legibility While Keeping Building Clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none [background-image:linear-gradient(90deg,rgba(10,10,10,0.88)_0%,rgba(10,10,10,0.72)_38%,rgba(10,10,10,0.36)_68%,rgba(10,10,10,0.08)_88%,rgba(10,10,10,0)_100%)] md:[background-image:linear-gradient(90deg,rgba(10,10,10,0.88)_0%,rgba(10,10,10,0.70)_20%,rgba(10,10,10,0.38)_38%,rgba(10,10,10,0.10)_54%,rgba(10,10,10,0)_66%)]"
        />
      </div>

      {/* Left-Aligned Hero Content */}
      <div className="relative z-10 max-w-[1550px] w-full mx-auto px-5 sm:px-8 lg:px-14">
        <div className="max-w-xl lg:max-w-2xl space-y-4 sm:space-y-5 text-left">
          {/* Small Upper Heading with Decorative Gold Lines */}
          <div className="flex items-center gap-3">
            <span className="w-7 sm:w-10 h-[1px] bg-[#D4B675]/80 shrink-0" />
            <span className="text-[#D4B675] text-[11px] sm:text-xs tracking-[0.26em] uppercase font-medium">
              LUXURY LIVING IN LUCKNOW
            </span>
            <span className="w-7 sm:w-10 h-[1px] bg-[#D4B675]/80 shrink-0" />
          </div>

          {/* Main Heading: Two Balanced Lines */}
          <h1 className="font-serif text-white text-[36px] sm:text-[46px] md:text-[52px] lg:text-[58px] xl:text-[64px] font-normal leading-[1.08] tracking-[-0.01em]">
            <span className="block">United</span>
            <span className="block whitespace-nowrap">Orchid Heights</span>
          </h1>

          {/* Italic Subheading */}
          <p className="font-serif italic text-lg sm:text-xl md:text-2xl lg:text-[26px] text-[#D4B675] font-normal leading-snug">
            The Finest Expression of Modern Living
          </p>

          {/* Location */}
          <div className="flex items-center gap-2.5 text-[#D4D4D4] text-sm sm:text-[15px] font-normal tracking-wide pt-0.5">
            <MapPin className="w-4 h-4 text-[#D4B675] shrink-0" strokeWidth={1.75} />
            <span>Vrindavan Yojna Phase 1, Lucknow</span>
          </div>

          {/* Redesigned CTA: Transparent with Thin Golden Border & Sweep Hover */}
          <div className="pt-2 sm:pt-3">
            <button
              onClick={handleExplore}
              className="group relative inline-flex items-center gap-3.5 overflow-hidden bg-transparent border border-[#D4B675]/85 hover:border-[#D4B675] active:scale-[0.98] text-white hover:text-[#111111] px-7 sm:px-8 py-3.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.18em] rounded-none transition-colors duration-500 ease-out cursor-pointer motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B675] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#D4B675] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              />
              <span className="relative z-10">Explore Now</span>
              <ArrowRight className="relative z-10 w-4 h-4 text-[#D4B675] group-hover:text-[#111111] transition-all duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Hairline Accent */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-[#D4B675]/40 via-[#D4B675]/20 to-transparent z-10 pointer-events-none"
      />
    </section>
  );
}
