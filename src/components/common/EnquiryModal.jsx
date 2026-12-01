import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, Building2, ArrowUpRight, CheckCircle2, ChevronDown, ShieldCheck } from 'lucide-react';
import { useModal } from '../../context/ModalContext';

const PROJECT_OPTIONS_BY_CATEGORY = {
  'Ongoing Residential': [
    'United Orchid Heights',
    'Aura Grande Residency',
    'United Grand Sky Condos',
  ],
  'Ongoing Commercial': [
    'Aura Tower Corporate Center',
    'United Commercial Square',
  ],
  'United Township': [
    'United Imperial Township',
  ],
  'Completed Projects': [
    'Holiday Inn (under IHG)',
    'Seth M. R. Jaipuria School',
  ],
  'Government Projects': [
    'Government Infrastructure Portfolio',
  ],
};

const CATEGORIES = Object.keys(PROJECT_OPTIONS_BY_CATEGORY);

const INITIAL_FORM_STATE = {
  name: '',
  phone: '',
  email: '',
  category: 'Ongoing Residential',
  project: 'United Orchid Heights',
  message: '',
};

export default function EnquiryModal() {
  const { isEnquireOpen, closeEnquire } = useModal();
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const submitTimerRef = useRef(null);

  const handleClose = useCallback(() => {
    if (submitTimerRef.current) {
      clearTimeout(submitTimerRef.current);
      submitTimerRef.current = null;
    }
    setSubmitted(false);
    setErrors({});
    setFocusedField(null);
    closeEnquire();
  }, [closeEnquire]);

  // Close on Escape and lock background scroll while modal is open
  useEffect(() => {
    if (!isEnquireOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (submitTimerRef.current) {
        clearTimeout(submitTimerRef.current);
        submitTimerRef.current = null;
      }
    };
  }, [isEnquireOpen, handleClose]);

  if (!isEnquireOpen) return null;

  const availableProjects =
    PROJECT_OPTIONS_BY_CATEGORY[formData.category] ||
    PROJECT_OPTIONS_BY_CATEGORY['Ongoing Residential'];

  const handleCategoryChange = (e) => {
    const nextCategory = e.target.value;
    const nextProjects = PROJECT_OPTIONS_BY_CATEGORY[nextCategory] || [];
    setFormData((prev) => ({
      ...prev,
      category: nextCategory,
      project: nextProjects[0] || '',
    }));
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full Name is required.';
    } else if (!/^[A-Za-z\s'-]{2,60}$/.test(formData.name.trim())) {
      newErrors.name = 'Please enter a valid name.';
    }

    const cleanPhone = formData.phone.replace(/[\s-]/g, '');
    if (!cleanPhone) {
      newErrors.phone = 'Mobile Number is required.';
    } else if (!/^(?:\+91|91)?[6-9]\d{9}$/.test(cleanPhone)) {
      newErrors.phone = 'Enter a valid 10-digit mobile number.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitted(true);
    submitTimerRef.current = setTimeout(() => {
      setSubmitted(false);
      setFormData(INITIAL_FORM_STATE);
      setErrors({});
      submitTimerRef.current = null;
      closeEnquire();
    }, 2800);
  };

  const inputBaseClass = (fieldName, hasError) =>
    `w-full px-3.5 py-2.5 bg-[#FAF8F5] border ${
      hasError
        ? 'border-red-500 focus:border-red-500'
        : 'border-[#E5E5E5] focus:border-[#C5A059]'
    } focus:bg-white focus:outline-none text-xs sm:text-[13px] text-[#111111] placeholder-[#999999] rounded-none transition-colors duration-300`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#111111]/85 backdrop-blur-md animate-in fade-in duration-300"
    >
      <div className="relative w-full max-w-xl max-h-[92vh] flex flex-col bg-white border border-[#C5A059]/45 shadow-[0_24px_70px_rgba(0,0,0,0.45)] rounded-none overflow-hidden">
        {/* Top Champagne Gold Accent Line (Matches Home Sections) */}
        <div className="h-[2.5px] w-full bg-gradient-to-r from-[#C5A059]/50 via-[#C5A059] to-[#C5A059]/50 shrink-0" />

        {/* Architectural Corner Brackets */}
        <span className="pointer-events-none absolute top-[2.5px] left-0 w-3 h-3 border-t-2 border-l-2 border-[#C5A059] z-20" />
        <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#C5A059] z-20" />

        {/* Luxury Dark Header (#111111 + Champagne Gold #C5A059) */}
        <div className="bg-[#111111] text-white px-5 py-4 sm:px-7 sm:py-5 relative shrink-0 border-b border-[#C5A059]/25 overflow-hidden">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#C5A059]/10 rounded-full blur-2xl pointer-events-none" />

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close enquiry modal"
            title="Close (Esc)"
            className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 flex items-center justify-center bg-[#1C1C1C] border border-[#C5A059]/30 text-stone-300 hover:bg-[#C5A059] hover:text-[#111111] hover:border-[#C5A059] transition-colors duration-200 cursor-pointer rounded-none z-10"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5 mb-1.5 pr-10 relative z-10">
            <span className="w-6 h-[1px] bg-[#C5A059] shrink-0" />
            <Building2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
              United Infracity Private Limited
            </span>
          </div>

          <h3
            id="enquiry-modal-title"
            className="font-serif font-normal text-2xl sm:text-[28px] leading-[1.15] tracking-tight text-white pr-10 relative z-10"
          >
            Enquire Now &amp;{' '}
            <span className="italic text-[#C5A059]">Schedule Site Visit</span>
          </h3>

          <p className="text-stone-300 text-xs font-light mt-1 tracking-wide relative z-10">
            Connect directly with our senior luxury property consultants.
          </p>
        </div>

        {/* Scrollable Architectural Form Body */}
        <div className="p-5 sm:p-7 bg-white overflow-y-auto scrollbar-none flex-1">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/40 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C5A059] block">
                  Private Desk Confirmation
                </span>
                <h4 className="font-serif font-normal text-2xl text-[#111111]">
                  Enquiry Submitted{' '}
                  <span className="italic text-[#C5A059]">Successfully</span>
                </h4>
                <p className="text-[#555555] text-xs sm:text-[13px] font-light max-w-md mx-auto leading-relaxed">
                  Thank you for your interest in United Infracity. Our senior relationship manager will get in touch with you shortly.
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="inline-flex items-center justify-center px-6 py-2.5 bg-[#111111] hover:bg-[#C5A059] text-white hover:text-[#111111] text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 cursor-pointer rounded-none"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              {/* Full Name */}
              <div className="relative">
                <label
                  htmlFor="modal-enquiry-name"
                  className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#111111] mb-1"
                >
                  Full Name <span className="text-[#C5A059]">*</span>
                </label>
                <div className="relative">
                  <input
                    id="modal-enquiry-name"
                    type="text"
                    required
                    placeholder="e.g. Rajesh Sharma"
                    value={formData.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    className={inputBaseClass('name', errors.name)}
                  />
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#C5A059] transition-all duration-300 ${
                      focusedField === 'name' ? 'w-full' : 'w-0'
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="text-red-600 text-[10.5px] mt-1">{errors.name}</p>
                )}
              </div>

              {/* Mobile Number & Email Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="relative">
                  <label
                    htmlFor="modal-enquiry-phone"
                    className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#111111] mb-1"
                  >
                    Mobile Number <span className="text-[#C5A059]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="modal-enquiry-phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      className={inputBaseClass('phone', errors.phone)}
                    />
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-[#C5A059] transition-all duration-300 ${
                        focusedField === 'phone' ? 'w-full' : 'w-0'
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red-600 text-[10.5px] mt-1">{errors.phone}</p>
                  )}
                </div>

                <div className="relative">
                  <label
                    htmlFor="modal-enquiry-email"
                    className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#111111] mb-1"
                  >
                    Email Address <span className="text-[#C5A059]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="modal-enquiry-email"
                      type="email"
                      required
                      placeholder="rajesh@example.com"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className={inputBaseClass('email', errors.email)}
                    />
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-[#C5A059] transition-all duration-300 ${
                        focusedField === 'email' ? 'w-full' : 'w-0'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-red-600 text-[10.5px] mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Project Category & Interested Project */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="relative">
                  <label
                    htmlFor="modal-enquiry-category"
                    className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#111111] mb-1"
                  >
                    Project Category
                  </label>
                  <div className="relative">
                    <select
                      id="modal-enquiry-category"
                      value={formData.category}
                      onChange={handleCategoryChange}
                      onFocus={() => setFocusedField('category')}
                      onBlur={() => setFocusedField(null)}
                      className={`${inputBaseClass('category', false)} appearance-none pr-9 cursor-pointer`}
                    >
                      {CATEGORIES.map((category) => (
                        <option key={category} value={category} className="bg-white text-[#111111]">
                          {category}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#C5A059] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-[#C5A059] transition-all duration-300 ${
                        focusedField === 'category' ? 'w-full' : 'w-0'
                      }`}
                    />
                  </div>
                </div>

                <div className="relative">
                  <label
                    htmlFor="modal-enquiry-project"
                    className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#111111] mb-1"
                  >
                    Interested Project
                  </label>
                  <div className="relative">
                    <select
                      id="modal-enquiry-project"
                      value={formData.project}
                      onChange={(e) => handleFieldChange('project', e.target.value)}
                      onFocus={() => setFocusedField('project')}
                      onBlur={() => setFocusedField(null)}
                      className={`${inputBaseClass('project', false)} appearance-none pr-9 cursor-pointer`}
                    >
                      {availableProjects.map((project) => (
                        <option key={project} value={project} className="bg-white text-[#111111]">
                          {project}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#C5A059] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-[#C5A059] transition-all duration-300 ${
                        focusedField === 'project' ? 'w-full' : 'w-0'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Message / Special Request */}
              <div className="relative">
                <label
                  htmlFor="modal-enquiry-message"
                  className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#111111] mb-1"
                >
                  Message / Special Request
                </label>
                <div className="relative">
                  <textarea
                    id="modal-enquiry-message"
                    rows={3}
                    placeholder="Share details regarding your preferred configuration, budget range, or site visit date..."
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    className={`${inputBaseClass('message', false)} resize-none`}
                  />
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#C5A059] transition-all duration-300 ${
                      focusedField === 'message' ? 'w-full' : 'w-0'
                    }`}
                  />
                </div>
              </div>

              {/* Signature Home-Page Sliding Gold Fill CTA Button */}
              <div className="pt-1">
                <button
                  type="submit"
                  className="relative overflow-hidden group w-full h-[46px] sm:h-[48px] bg-[#111111] text-white border border-[#111111] hover:border-[#C5A059] text-[11.5px] sm:text-xs font-semibold uppercase tracking-[0.2em] rounded-none transition-colors duration-300 flex items-center justify-center cursor-pointer"
                >
                  <span className="absolute inset-0 bg-[#C5A059] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-out z-0" />
                  <span className="relative z-10 flex items-center gap-2 group-hover:text-[#111111] transition-colors duration-400">
                    <span>Submit Confidential Enquiry</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              </div>

              {/* Trust / Confidentiality Footnote */}
              <div className="pt-1.5 flex items-center justify-center gap-1.5 text-[10.5px] text-[#666666] font-light">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>UP-RERA: UPRERAPRJ593231/11/2026 • Private &amp; Confidential Consultation</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
