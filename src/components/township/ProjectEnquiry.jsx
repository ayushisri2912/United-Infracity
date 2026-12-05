import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Download,
  MapPin,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  Phone
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const INITIAL_FORM_STATE = {
  fullName: '',
  phone: '',
  email: '',
  visitDate: '',
  message: ''
};

export default function ProjectEnquiry() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const sectionRef = useRef(null);
  const bgImageRef = useRef(null);
  const contentRef = useRef(null);
  const headingRef = useRef(null);
  const ctaWrapRef = useRef(null);
  const modalTimerRef = useRef(null);

  const todayIso = new Date().toISOString().split('T')[0];

  // GSAP Scroll-triggered cinematic background & content animations
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Background image: slow cinematic scale from 1.04 to 1
      if (bgImageRef.current) {
        gsap.fromTo(
          bgImageRef.current,
          { scale: 1.04 },
          {
            scale: 1,
            duration: 1.8,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 88%',
              once: true
            }
          }
        );
      }

      // Golden eyebrow label fade-up
      const eyebrow = contentRef.current?.querySelector('.gsap-enquiry-eyebrow');
      if (eyebrow) {
        gsap.from(eyebrow, {
          y: 18,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true
          }
        });
      }

      // Main heading: smooth masked text reveal
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { clipPath: 'inset(0 0 100% 0)', y: 26, opacity: 0 },
          {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            opacity: 1,
            duration: 1.05,
            delay: 0.12,
            ease: 'power3.out',
            clearProps: 'clipPath,transform,opacity',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 84%',
              once: true
            }
          }
        );
      }

      // Tagline & supporting description staggered fade-up
      const copyItems = contentRef.current?.querySelectorAll('.gsap-enquiry-copy');
      if (copyItems && copyItems.length > 0) {
        gsap.from(copyItems, {
          y: 20,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true
          }
        });
      }

      // CTA buttons & location subtle bottom-to-top reveal
      if (ctaWrapRef.current) {
        gsap.fromTo(
          ctaWrapRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: 0.3,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              once: true
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Cleanup pending modal timer on unmount
  useEffect(() => {
    return () => {
      if (modalTimerRef.current) clearTimeout(modalTimerRef.current);
    };
  }, []);

  const closeModal = useCallback(() => {
    setIsModalVisible(false);
    modalTimerRef.current = setTimeout(() => {
      setIsModalOpen(false);
      setErrors({});
      setSubmitError('');
      setIsSubmitted(false);
      setIsSubmitting(false);
    }, 200);
  }, []);

  // Modal lifecycle: smooth opacity/scale reveal, Escape key, body scroll lock
  useEffect(() => {
    if (!isModalOpen) return undefined;

    const frame = requestAnimationFrame(() => setIsModalVisible(true));
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isModalOpen, closeModal]);

  const openModal = () => {
    if (modalTimerRef.current) clearTimeout(modalTimerRef.current);
    setErrors({});
    setSubmitError('');
    setIsSubmitted(false);
    setIsModalOpen(true);
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (submitError) setSubmitError('');
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    } else if (!/^[A-Za-z\s'-]{2,60}$/.test(formData.fullName.trim())) {
      newErrors.fullName = 'Please enter a valid name.';
    }

    const cleanPhone = formData.phone.replace(/[\s-]/g, '');
    if (!cleanPhone) {
      newErrors.phone = 'Phone Number is required.';
    } else if (!/^(?:\+91|91)?[6-9]\d{9}$/.test(cleanPhone)) {
      newErrors.phone = 'Enter a valid 10-digit mobile number.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.visitDate) {
      newErrors.visitDate = 'Preferred Visit Date is required.';
    } else if (formData.visitDate < todayIso) {
      newErrors.visitDate = 'Please select today or an upcoming date.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) return;

    const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT;
    if (!endpoint) {
      setSubmitError(
        'Online form submission requires a configured backend endpoint. Please send your site visit details via email or call our sales desk directly below.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project: 'United Orchid Heights',
          ...formData
        })
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setIsSubmitted(true);
      setFormData(INITIAL_FORM_STATE);
    } catch {
      setSubmitError(
        'Unable to submit your enquiry right now. Please try again or reach us directly via email or phone.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoHref = `mailto:info@unitedinfracity.com?subject=${encodeURIComponent(
    `Site Visit Request - United Orchid Heights (${formData.fullName || 'Prospective Buyer'})`
  )}&body=${encodeURIComponent(
    `Project: United Orchid Heights\nFull Name: ${formData.fullName}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nPreferred Visit Date: ${formData.visitDate}\nMessage: ${formData.message || 'N/A'}`
  )}`;

  const inputClass = (hasError) =>
    `w-full px-3.5 py-2.5 bg-white border ${
      hasError
        ? 'border-red-600 focus:border-red-600'
        : 'border-[#D7CBB5] focus:border-[#B99D65]'
    } focus:outline-none text-xs sm:text-[13.5px] text-[#25221D] placeholder-[#8E877D] rounded-none transition-colors duration-200`;

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[420px] sm:min-h-[450px] lg:h-[465px] overflow-hidden bg-[#111111] flex items-center justify-center border-b border-[#B99D65]/60"
    >
      {/* Full-Width Evening Architectural Elevation Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgImageRef}
          src="/images/holiday-in-pool.webp"
          alt="United Orchid Heights Illuminated Evening Elevation"
          loading="lazy"
          className="w-full h-full object-cover object-[center_42%] block select-none will-change-transform"
        />

        {/* Balanced Dark Gradient Overlay for Text Legibility While Preserving Architectural Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/65 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none [background-image:radial-gradient(ellipse_68%_65%_at_50%_50%,rgba(10,10,10,0.48)_0%,rgba(10,10,10,0.14)_75%,transparent_100%)]"
        />
      </div>

      {/* Centered Invitation Content Aligned with Navbar Container Width */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[1550px] w-full mx-auto px-4 sm:px-8 lg:px-14 py-10 sm:py-12 text-center flex flex-col items-center"
      >
        {/* Small Uppercase Golden Label */}
        <div className="gsap-enquiry-eyebrow flex items-center justify-center gap-3 mb-3">
          <span className="w-7 sm:w-10 h-[1px] bg-[#C9A45C]/85 shrink-0" />
          <span className="text-[#C9A45C] text-[10px] sm:text-xs font-semibold tracking-[0.3em] uppercase">
            A NEW BEGINNING
          </span>
          <span className="w-7 sm:w-10 h-[1px] bg-[#C9A45C]/85 shrink-0" />
        </div>

        {/* Main Heading */}
        <div className="overflow-hidden">
          <h2
            ref={headingRef}
            className="font-serif text-white text-[32px] sm:text-[42px] md:text-[48px] lg:text-[52px] font-normal leading-[1.1] tracking-[-0.01em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
          >
            Your New Address Awaits.
          </h2>
        </div>

        {/* Golden Italic Tagline */}
        <p className="gsap-enquiry-copy mt-2.5 font-serif italic text-[18px] sm:text-[21px] md:text-[23px] text-[#E3C78D] font-normal leading-snug drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]">
          The Finest Expression of Modern Living.
        </p>

        {/* Supporting Description */}
        <p className="gsap-enquiry-copy mt-3 text-white/90 text-[14px] sm:text-[15.5px] leading-[1.68] font-normal max-w-xl mx-auto">
          Discover an exceptional lifestyle at United Orchid Heights. Take the first step towards your new home.
        </p>

        {/* CTA Buttons & Location */}
        <div ref={ctaWrapRef} className="w-full flex flex-col items-center">
          <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
            {/* Primary Button: SCHEDULE A SITE VISIT */}
            <button
              type="button"
              onClick={openModal}
              className="group relative inline-flex items-center justify-center gap-3 overflow-hidden h-[48px] px-7 sm:px-8 bg-[#C9A45C] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-none transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] motion-reduce:transition-none"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#A88642] -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              />
              <span className="relative z-10">SCHEDULE A SITE VISIT</span>
              <ArrowUpRight
                className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                strokeWidth={1.85}
              />
            </button>

            {/* Secondary Button: DOWNLOAD BROCHURE */}
            <a
              href="/assets/United%20Orchid%20Brochure%20_16-11-26.pdf"
              download="United Orchid Heights Brochure.pdf"
              className="group relative inline-flex items-center justify-center gap-3 overflow-hidden h-[48px] px-7 sm:px-8 bg-transparent border border-[#C9A45C] text-[#C9A45C] hover:text-[#111111] text-xs font-semibold uppercase tracking-[0.2em] rounded-none transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] motion-reduce:transition-none"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#C9A45C] -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              />
              <Download
                className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5 motion-reduce:transition-none"
                strokeWidth={1.85}
              />
              <span className="relative z-10">DOWNLOAD BROCHURE</span>
            </a>
          </div>

          {/* Subtle Golden Separator & Location */}
          <div
            aria-hidden="true"
            className="w-12 h-[1px] bg-[#C9A45C]/65 mx-auto mt-6 mb-4"
          />

          <div className="flex items-center justify-center gap-2 text-white/90 text-xs sm:text-sm tracking-[0.06em]">
            <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0" strokeWidth={1.75} />
            <span>Vrindavan Yojana Phase 1, Lucknow</span>
          </div>
        </div>
      </div>

      {/* Responsive Site Visit Enquiry Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="township-enquiry-modal-title"
          onClick={closeModal}
          className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none ${
            isModalVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-lg bg-[#F8F5EF] border border-[#D7CBB5] rounded-none overflow-hidden max-h-[92vh] flex flex-col transition-all duration-200 motion-reduce:transition-none ${
              isModalVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            {/* Top Champagne Gold Bar */}
            <div className="h-[2px] w-full bg-[#B99D65] shrink-0" />

            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-[#D7CBB5] flex items-start justify-between gap-4 bg-[#F5F0E6]">
              <div>
                <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#92743C]">
                  UNITED ORCHID HEIGHTS • PRIVATE CONSULTATION
                </span>
                <h3
                  id="township-enquiry-modal-title"
                  className="font-serif text-2xl sm:text-[26px] text-[#25221D] font-normal leading-tight mt-1"
                >
                  Schedule a Site Visit
                </h3>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close site visit enquiry modal"
                className="p-2 border border-[#D7CBB5] bg-white hover:bg-[#25221D] hover:border-[#25221D] text-[#25221D] hover:text-white transition-colors cursor-pointer rounded-none shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99D65]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form Body */}
            <div className="p-6 overflow-y-auto flex-1">
              {isSubmitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 bg-[#B99D65]/15 text-[#92743C] border border-[#B99D65] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-2xl text-[#25221D]">
                    Site Visit Request Received
                  </h4>
                  <p className="text-[#716C63] text-sm leading-relaxed max-w-sm mx-auto">
                    Thank you for your interest in United Orchid Heights. Our property advisor will reach out to confirm your visit schedule.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-6 py-3 bg-[#25221D] hover:bg-[#B99D65] text-white text-xs font-semibold uppercase tracking-[0.18em] rounded-none transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="township-visit-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#25221D] mb-1.5"
                    >
                      Full Name <span className="text-[#92743C]">*</span>
                    </label>
                    <input
                      id="township-visit-name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      className={inputClass(errors.fullName)}
                    />
                    {errors.fullName && (
                      <p className="text-red-600 text-[11px] mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Phone & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="township-visit-phone"
                        className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#25221D] mb-1.5"
                      >
                        Phone Number <span className="text-[#92743C]">*</span>
                      </label>
                      <input
                        id="township-visit-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        className={inputClass(errors.phone)}
                      />
                      {errors.phone && (
                        <p className="text-red-600 text-[11px] mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="township-visit-email"
                        className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#25221D] mb-1.5"
                      >
                        Email Address <span className="text-[#92743C]">*</span>
                      </label>
                      <input
                        id="township-visit-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        className={inputClass(errors.email)}
                      />
                      {errors.email && (
                        <p className="text-red-600 text-[11px] mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Preferred Visit Date */}
                  <div>
                    <label
                      htmlFor="township-visit-date"
                      className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#25221D] mb-1.5"
                    >
                      Preferred Visit Date <span className="text-[#92743C]">*</span>
                    </label>
                    <input
                      id="township-visit-date"
                      type="date"
                      required
                      min={todayIso}
                      value={formData.visitDate}
                      onChange={(e) => handleFieldChange('visitDate', e.target.value)}
                      className={inputClass(errors.visitDate)}
                    />
                    {errors.visitDate && (
                      <p className="text-red-600 text-[11px] mt-1">{errors.visitDate}</p>
                    )}
                  </div>

                  {/* Message (optional) */}
                  <div>
                    <label
                      htmlFor="township-visit-message"
                      className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#25221D] mb-1.5"
                    >
                      Message <span className="text-[#716C63] font-normal">(Optional)</span>
                    </label>
                    <textarea
                      id="township-visit-message"
                      rows={3}
                      placeholder="Preferred floor, configuration (3 BHK / 3 BHK + S), or time slot..."
                      value={formData.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      className={`${inputClass(false)} resize-none`}
                    />
                  </div>

                  {/* Honest Backend/Submission Error Feedback with Direct Contact Options */}
                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 bg-white border border-[#B99D65] text-left space-y-2.5"
                    >
                      <div className="flex items-start gap-2 text-xs text-[#25221D] leading-relaxed">
                        <AlertCircle className="w-4 h-4 text-[#92743C] shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-[#E5DFD3]">
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#92743C] hover:text-[#25221D] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Send via Email</span>
                        </a>
                        <span className="text-[#D7CBB5]">|</span>
                        <a
                          href="tel:+916391579595"
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#92743C] hover:text-[#25221D] transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call +91 6391579595</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative w-full h-[46px] overflow-hidden bg-[#B99D65] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-none transition-colors duration-300 flex items-center justify-center gap-2.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25221D] motion-reduce:transition-none"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#25221D] -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                      />
                      {isSubmitting ? (
                        <span className="relative z-10 flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>SUBMITTING...</span>
                        </span>
                      ) : (
                        <span className="relative z-10 flex items-center gap-2">
                          <span>SUBMIT ENQUIRY</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
