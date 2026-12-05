import React, { useState, useEffect, useRef } from 'react';
import { Clock, Hotel, Sparkles, GraduationCap } from 'lucide-react';

export default function TrustInNumbersSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Authentic statistics synchronized directly with Home Page (AboutAwasthiGroup & GroupProjects)
  const stats = [
    {
      id: 1,
      number: 40,
      suffix: '+',
      label: 'Years Group Legacy',
      sublabel: 'Founded in 1980s · Steel & Infra',
      icon: Clock
    },
    {
      id: 2,
      number: 192,
      suffix: '',
      label: 'Luxury Hotel Rooms',
      sublabel: 'Holiday Inn under IHG',
      icon: Hotel
    },
    {
      id: 3,
      number: 50000,
      suffix: '+',
      label: 'Sq. Ft. Banqueting Space',
      sublabel: 'Operational Hospitality & Lawns',
      icon: Sparkles
    },
    {
      id: 4,
      number: 7,
      suffix: '+ Acres',
      label: 'Educational Campus',
      sublabel: 'Seth M.R. Jaipuria School',
      icon: GraduationCap
    }
  ];

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);

    return () => {
      observer.unobserve(node);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-11 sm:py-12 lg:py-[50px] bg-[#F5F2EB] text-[#1C1C1C] border-t border-[#DED4BF]/70 relative"
    >
      <div className="max-w-[1550px] w-full mx-auto px-4 sm:px-8 lg:px-14">
        {/* Compact Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-8 sm:mb-9">
          <span className="font-montserrat text-xs font-semibold uppercase tracking-[0.35em] text-[#A18449] block">
            TRUST IN NUMBERS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1C1C]">
            A Legacy Written In <span className="italic text-[#B99D65]">Numbers</span>
          </h2>
          <p className="font-montserrat text-xs sm:text-sm text-[#65615A] font-normal leading-relaxed max-w-xl mx-auto">
            Decades of architectural brilliance, structural perfection, and unwavering client trust.
          </p>
        </div>

        {/* Compact Luxury Counters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
          {stats.map((stat) => (
            <CounterCard key={stat.id} stat={stat} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Sub-component for individual Counter Card with smooth single-line counter
function CounterCard({ stat, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = stat.number;
    const duration = 1800; // 1.8 seconds smooth animation
    const incrementTime = 25;
    const totalSteps = duration / incrementTime;
    const stepValue = end / totalSteps;

    const timer = setInterval(() => {
      start += stepValue;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isVisible, stat.number]);

  const Icon = stat.icon;

  return (
    <div className="relative group h-full p-5 sm:p-6 bg-white border border-[#DED4BF] hover:border-[#B99D65] hover:-translate-y-1 transition-all duration-300 ease-out text-center flex flex-col items-center justify-center space-y-3 shadow-[0_2px_10px_rgba(28,28,28,0.03)] hover:shadow-[0_10px_24px_rgba(161,132,73,0.1)]">
      {/* Icon Badge */}
      <div className="w-10 h-10 rounded-full bg-[#F5F0E5] border border-[#DED4BF] group-hover:border-[#B99D65] flex items-center justify-center text-[#A18449] transition-colors duration-300">
        <Icon className="w-4 h-4" />
      </div>

      {/* Large Luxury Number Display - Single Line Aligned */}
      <div
        className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-normal text-[#A18449] tracking-tight leading-none flex items-baseline justify-center whitespace-nowrap"
        style={{
          fontVariantNumeric: 'lining-nums tabular-nums',
          fontFeatureSettings: '"lnum" 1, "tnum" 1'
        }}
      >
        <span>{count.toLocaleString()}</span>
        {stat.suffix && <span className="font-light ml-1">{stat.suffix}</span>}
      </div>

      {/* Counter Label & Sublabel */}
      <div className="space-y-1 pt-0.5">
        <h3 className="font-montserrat text-xs sm:text-[13px] font-bold tracking-wider text-[#1C1C1C] uppercase">
          {stat.label}
        </h3>
        <p className="font-montserrat text-[11px] sm:text-xs text-[#65615A] font-normal">
          {stat.sublabel}
        </p>
      </div>

      {/* Minimal Champagne Gold Decorative Line */}
      <div className="w-9 h-[1px] bg-[#B99D65]/60 group-hover:w-14 group-hover:bg-[#B99D65] transition-all duration-300 mt-0.5" />
    </div>
  );
}
