import React, { useState, useEffect } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BRAND_CONFIG } from '../../data/config';
import { COUNTRIES } from '../../data/countries';
import { STATES } from '../../data/states';
import { COURSES } from '../../data/courses';
import confetti from 'canvas-confetti';
import {
  X,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  User,
  Phone,
  Mail,
  GraduationCap,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Clock
} from 'lucide-react';

export const SmartLeadModal: React.FC = () => {
  const { leadModal, closeLeadModal, submitLead } = useNavigation();

  const [step, setStep] = useState<1 | 2>(1);
  const [userType, setUserType] = useState<'Student' | 'Parent'>('Student');
  const [targetCategory, setTargetCategory] = useState<
    'MBBS India' | 'MBBS Abroad' | 'Other Professional Courses' | 'Not Sure / Needs Guidance'
  >('MBBS Abroad');
  const [preferredDestination, setPreferredDestination] = useState('');
  const [neetStatus, setNeetStatus] = useState<
    'Appeared & Qualified' | 'Appearing This Year' | 'Not Appeared' | 'Not Applicable'
  >('Appeared & Qualified');
  const [neetScore, setNeetScore] = useState('');
  const [budgetRange, setBudgetRange] = useState('₹20L – ₹35L');
  const [preferredMode, setPreferredMode] = useState<
    'Online Video Counselling' | 'Phone Call' | 'In-Person Salt Lake Kolkata Office' | 'WhatsApp'
  >('Phone Call');

  // Step 2: Contact Info
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (leadModal.isOpen) {
      setStep(1);
      setIsSuccess(false);
      setErrors({});
      if (leadModal.initialCategory) {
        if (leadModal.initialCategory.includes('India')) setTargetCategory('MBBS India');
        else if (leadModal.initialCategory.includes('Abroad')) setTargetCategory('MBBS Abroad');
        else if (leadModal.initialCategory.includes('Course')) setTargetCategory('Other Professional Courses');
      }
      if (leadModal.initialPreferred) {
        setPreferredDestination(leadModal.initialPreferred);
      }
      if (leadModal.initialUserType) {
        setUserType(leadModal.initialUserType === 'Both' ? 'Parent' : leadModal.initialUserType);
      }
    }
  }, [leadModal.isOpen, leadModal.initialCategory, leadModal.initialPreferred, leadModal.initialUserType]);

  if (!leadModal.isOpen) return null;

  const validateStep1 = () => {
    return true; // Step 1 uses curated radio/select elements
  };

  const validateStep2 = () => {
    const errs: { [key: string]: string } = {};
    if (!name.trim()) errs.name = 'Please enter your full name';
    if (!phone.trim()) {
      errs.phone = 'Please enter your contact phone number';
    } else {
      const cleanPhone = phone.replace(/[^0-9+]/g, '');
      if (cleanPhone.length < 10) errs.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!email.trim()) {
      errs.email = 'Please enter your email address';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = 'Please enter a valid email format';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep2()) return;

    setIsSubmitting(true);
    const success = await submitLead({
      name,
      phone,
      email,
      userType,
      targetCategory,
      preferredCountryOrState: preferredDestination || 'Not Specified',
      neetStatus,
      neetScore: neetScore || undefined,
      budgetRange,
      preferredMode,
      message: message || undefined,
      sourceForm: leadModal.source || 'Counselling Modal'
    });

    setIsSubmitting(false);
    if (success) {
      setIsSuccess(true);
      try {
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      } catch {
        // ignore
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border-t sm:border border-slate-200 overflow-hidden flex flex-col max-h-[94vh] sm:max-h-[90vh] animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200 safe-area-pb"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-4 sm:p-6 relative">
          <button
            id="close-lead-modal-btn"
            onClick={closeLeadModal}
            className="absolute top-3.5 right-3.5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer active:scale-95"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30">
              Free 1-on-1 Advisory
            </span>
            <span className="text-[11px] sm:text-xs text-slate-400">25+ Years Experience</span>
          </div>
          <h2 className="text-base sm:text-xl font-bold text-white font-display pr-6">
            {leadModal.title || 'Get Personalized Admission Guidance'}
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-300 mt-1">
            Understand your verified options based on merit, regulatory norms, and family budget.
          </p>

          {/* Step Progress bar */}
          {!isSuccess && (
            <div className="mt-3 sm:mt-4 flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r from-rose-500 to-red-500 transition-all duration-300 ${
                    step === 1 ? 'w-1/2' : 'w-full'
                  }`}
                />
              </div>
              <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300">Step {step} of 2</span>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto touch-scroll flex-1">
          {isSuccess ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-slate-900">You’re One Step Closer.</h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong className="text-slate-900">{name}</strong>. Our senior counselling desk will review your profile and reach out within 2 hours during office timings.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 text-left text-xs text-slate-700 space-y-2 max-w-md mx-auto">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Interested Path:</span>
                  <span className="font-bold text-slate-900">{targetCategory}</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Preferred Mode:</span>
                  <span className="font-semibold text-slate-800">{preferredMode}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Office Helpline:</span>
                  <span className="font-bold text-rose-600">{BRAND_CONFIG.phone}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=Hi%20EduMentro%2C%20I%20just%20submitted%20my%20counselling%20request%20for%20${encodeURIComponent(
                    name
                  )}%20(${encodeURIComponent(targetCategory)}).`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Senior Advisor</span>
                </a>
                <button
                  onClick={closeLeadModal}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  Return to Website
                </button>
              </div>
            </div>
          ) : step === 1 ? (
            /* STEP 1: Academic & Preference Discovery */
            <div className="space-y-4">
              {/* Student or Parent */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">I am a:</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Student', 'Parent'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setUserType(type)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                        userType === type
                          ? 'border-rose-600 bg-rose-50 text-rose-700 shadow-xs'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <User className="w-4 h-4" />
                      <span>{type}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Category */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  What higher education path are you exploring?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { id: 'MBBS Abroad', label: 'MBBS Abroad (Bangladesh, Russia, etc.)' },
                    { id: 'MBBS India', label: 'MBBS in India (NEET State Quotas)' },
                    { id: 'Other Professional Courses', label: 'Engineering / Nursing / Pharmacy / BPT' },
                    { id: 'Not Sure / Needs Guidance', label: 'Not Sure / Need Course Guidance' }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setTargetCategory(cat.id as any)}
                      className={`p-2.5 rounded-xl text-xs font-medium border text-left transition-all flex items-start gap-2 cursor-pointer ${
                        targetCategory === cat.id
                          ? 'border-rose-600 bg-rose-50/80 text-rose-900 font-bold'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full mt-0.5 border flex items-center justify-center shrink-0 ${
                          targetCategory === cat.id ? 'border-rose-600 bg-rose-600' : 'border-slate-300'
                        }`}
                      >
                        {targetCategory === cat.id && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                      <span className="leading-tight">{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Specific Country or State or Course */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Specific Preference (Optional):
                </label>
                <select
                  value={preferredDestination}
                  onChange={(e) => setPreferredDestination(e.target.value)}
                  className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-rose-500"
                >
                  <option value="">-- Let counsellor suggest best options --</option>
                  <optgroup label="MBBS Abroad Destinations">
                    {COUNTRIES.map((c) => (
                      <option key={c.slug} value={`MBBS in ${c.countryName}`}>
                        {c.flag} {c.countryName}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="MBBS in India (States)">
                    {STATES.map((s) => (
                      <option key={s.slug} value={`MBBS State Quota - ${s.stateName}`}>
                        {s.stateName}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Professional Programs">
                    {COURSES.map((crs) => (
                      <option key={crs.slug} value={crs.courseName}>
                        {crs.courseName}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              {/* NEET Status */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">NEET-UG Status:</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[11px]">
                  {[
                    'Appeared & Qualified',
                    'Appearing This Year',
                    'Not Appeared',
                    'Not Applicable'
                  ].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setNeetStatus(st as any)}
                      className={`p-2 rounded-xl border text-center font-medium transition-colors cursor-pointer ${
                        neetStatus === st
                          ? 'border-rose-600 bg-rose-50 text-rose-700 font-bold'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Approximate Budget */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Approximate Total Budget Comfort:
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 text-[11px]">
                  {['Under ₹20 Lakhs', '₹20L – ₹35L', '₹35L – ₹50L', '₹50L – ₹80L+'].map((bg) => (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => setBudgetRange(bg)}
                      className={`p-2 rounded-xl border text-center font-medium transition-colors cursor-pointer ${
                        budgetRange === bg
                          ? 'border-rose-600 bg-rose-50 text-rose-700 font-bold'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {bg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Next Button */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  100% Privacy • No Spam
                </span>
                <button
                  type="button"
                  id="lead-modal-next-btn"
                  onClick={handleNext}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-rose-600/30 transition-all cursor-pointer"
                >
                  <span>Continue to Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* STEP 2: Contact Information & Preferred Counselling Mode */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {userType === 'Parent' ? 'Parent / Guardian Name *' : 'Student Full Name *'}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder="e.g. Debasish Roy"
                      className={`w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border rounded-xl focus:outline-none ${
                        errors.name ? 'border-red-500 bg-red-50/50' : 'border-slate-200 focus:border-rose-500'
                      }`}
                    />
                  </div>
                  {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Contact Phone / WhatsApp *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                      placeholder="e.g. +91 98765 43210"
                      className={`w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border rounded-xl focus:outline-none ${
                        errors.phone ? 'border-red-500 bg-red-50/50' : 'border-slate-200 focus:border-rose-500'
                      }`}
                    />
                  </div>
                  {errors.phone && <p className="text-[10px] text-red-500 mt-1">{errors.phone}</p>}
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    placeholder="e.g. debasish.roy@gmail.com"
                    className={`w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border rounded-xl focus:outline-none ${
                      errors.email ? 'border-red-500 bg-red-50/50' : 'border-slate-200 focus:border-rose-500'
                    }`}
                  />
                </div>
                {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email}</p>}
              </div>

              {/* Preferred Counselling Mode */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  How would you prefer to connect with our senior counsellor?
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { id: 'Phone Call', label: 'Direct Phone Call' },
                    { id: 'In-Person Salt Lake Kolkata Office', label: 'In-Person (Salt Lake Office)' },
                    { id: 'Online Video Counselling', label: 'Online Video Session' },
                    { id: 'WhatsApp', label: 'WhatsApp Briefing' }
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setPreferredMode(mode.id as any)}
                      className={`p-2 rounded-xl border text-left font-medium transition-colors cursor-pointer ${
                        preferredMode === mode.id
                          ? 'border-rose-600 bg-rose-50 text-rose-800 font-bold'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message / NEET Score details */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Specific Query / NEET Score Details (Optional):
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your NEET score, state domicile, or questions regarding hostel/recognition..."
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500 text-slate-800"
                />
              </div>

              {/* Disclaimer notice */}
              <p className="text-[10px] text-slate-400 leading-tight">
                By submitting, you agree to receive transparent counselling guidance from EduMentro advisors. We respect your confidentiality.
              </p>

              {/* Form buttons */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-3 py-2 text-xs text-slate-500 hover:text-slate-800 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>

                <button
                  type="submit"
                  id="lead-modal-submit-btn"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-rose-600/30 transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Submitting Profile...</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-rose-200" />
                      <span>Book Free Counselling</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
