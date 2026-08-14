import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { COUNTRIES } from '../data/countries';
import {
  Globe2,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Building,
  GraduationCap,
  Calendar,
  IndianRupee,
  MapPin,
  Download,
  AlertTriangle,
  HelpCircle,
  Clock,
  Utensils,
  Plane,
  Home,
  FileCheck,
  Phone,
  RotateCcw,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { UniversalCTA } from '../components/common/UniversalCTA';
import { FinalCounsellingCTA } from '../components/common/FinalCounsellingCTA';

export const MBBSCountryDetailPage: React.FC = () => {
  const { state, navigateTo, openLeadModal, openLeadMagnetModal } = useNavigation();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const country = COUNTRIES.find((c) => c.slug === state.countrySlug) || COUNTRIES[0];

  return (
    <div className="w-full bg-white">
      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={country.heroImage}
            alt={`MBBS in ${country.countryName}`}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/90 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Home', page: 'home' },
              { label: 'MBBS Abroad', page: 'mbbs-abroad' },
              { label: country.countryName }
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
                <span className="text-base">{country.flag}</span>
                <span>MBBS in {country.countryName} (2026-27 Intake)</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
                Study MBBS in {country.countryName}
              </h1>

              <p className="text-base sm:text-xl text-rose-300 font-semibold">
                {country.tagline}
              </p>

              <p className="text-xs sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {country.shortDescription}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {country.recognition.map((rec, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-xs text-slate-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{rec}</span>
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-4">
                <button
                  onClick={() =>
                    openLeadModal({
                      category: 'MBBS Abroad',
                      preferred: country.countryName,
                      title: `Apply for MBBS in ${country.countryName}`
                    })
                  }
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-rose-200" />
                  <span>Apply for {country.countryName} Admissions</span>
                </button>

                <button
                  onClick={() =>
                    openLeadMagnetModal(
                      `Complete 2026 Guide to MBBS in ${country.countryName}`,
                      'country-guide',
                      country.slug
                    )
                  }
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Download className="w-4 h-4 text-rose-400" />
                  <span>Download Country Brochure (PDF)</span>
                </button>
              </div>
            </div>

            {/* Quick Summary Card */}
            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 text-white space-y-4">
              <h3 className="text-base font-bold text-white border-b border-white/10 pb-3 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>Key Program Facts</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-white/10">
                  <span className="text-slate-300">Total Budget (Est.)</span>
                  <span className="font-bold text-rose-300">{country.estimatedCostRange}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/10">
                  <span className="text-slate-300">Course Duration</span>
                  <span className="font-bold text-white">{country.duration}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/10">
                  <span className="text-slate-300">Medium of Instruction</span>
                  <span className="font-bold text-white">{country.language}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/10">
                  <span className="text-slate-300">Upcoming Intake</span>
                  <span className="font-bold text-emerald-300">{country.intake}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/10">
                  <span className="text-slate-300">Flight / Travel</span>
                  <span className="font-bold text-white">{country.flightTime}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-300">Capital & Currency</span>
                  <span className="font-bold text-white">
                    {country.capital} • {country.currency}
                  </span>
                </div>
              </div>

              <button
                onClick={() =>
                  openLeadModal({
                    category: 'MBBS Abroad',
                    preferred: country.countryName,
                    title: `Check Eligibility for MBBS in ${country.countryName}`
                  })
                }
                className="w-full py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs transition-colors cursor-pointer text-center block"
              >
                Check My Eligibility Score
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Study in this Country */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
              Advantages & Academic Parity
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
              Why Choose {country.countryName} for Your MBBS Degree?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {country.whyStudy.map((point, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-rose-300 hover:shadow-md transition-all flex items-start gap-3.5"
              >
                <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 font-bold text-xs font-mono">
                  0{idx + 1}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Universities Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                Accredited Medical Colleges
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
                Top Medical Universities in {country.countryName}
              </h2>
              <p className="text-xs sm:text-base text-slate-600">
                Government and high-ranking private universities with extensive Indian student communities and attached teaching hospitals.
              </p>
            </div>

            <button
              onClick={() =>
                openLeadModal({
                  category: 'MBBS Abroad',
                  preferred: country.countryName,
                  title: `Get Fee Breakup for ${country.countryName} Universities`
                })
              }
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm cursor-pointer transition-colors"
            >
              Get University Fee Breakups
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {country.universities.map((uni, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xs hover:shadow-xl hover:border-rose-300 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-base">
                      <Building className="w-5 h-5" />
                    </div>
                    {uni.established && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 font-mono">
                        Est. {uni.established}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                      {uni.name}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                      <span>{uni.city}, {country.countryName}</span>
                    </p>
                  </div>

                  {/* Fee overview */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Tuition (Approx):</span>
                      <span className="font-bold text-rose-600">{uni.tuitionPerYear}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Hostel & Mess:</span>
                      <span className="font-semibold text-slate-700">{uni.hostelPerYear}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {uni.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-200/80">
                  <button
                    onClick={() =>
                      openLeadModal({
                        category: 'MBBS Abroad',
                        preferred: `${uni.name} (${country.countryName})`,
                        title: `Apply to ${uni.name}`
                      })
                    }
                    className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs text-center"
                  >
                    Check Seat Availability
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Living, Food & Safety Logistics Grid */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
              Campus Life & Logistics
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
              Hostel, Indian Food & Travel in {country.countryName}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <Home className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Hostel & Accommodation</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{country.hostelInfo}</p>
            </div>

            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <Utensils className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Indian Food & Mess Options</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{country.foodInfo}</p>
            </div>

            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <Plane className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Travel & Distance from India</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{country.travelInfo}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Admission Process */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
              Admission Road Map
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
              How to Secure Admission in {country.countryName}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {country.admissionProcess.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <span className="w-8 h-8 rounded-xl bg-slate-900 text-white font-mono font-bold text-xs flex items-center justify-center">
                  0{step.step}
                </span>
                <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Country Specific FAQs */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
              MBBS in {country.countryName} Queries
            </h2>
          </div>

          <div className="space-y-3 pt-4">
            {country.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      {faq.question}
                    </span>
                    <span className="text-slate-400 shrink-0">
                      {isOpen ? <ChevronUp className="w-5 h-5 text-rose-600" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Universal CTA */}
      <UniversalCTA
        headline={`Reserve Your 2026 MBBS Seat in ${country.countryName}`}
        subheadline="EduMentro handles official invitation letters, MEA apostilles, embassy visas, and on-ground airport reception."
        buttonText={`APPLY FOR MBBS IN ${country.countryName.toUpperCase()}`}
        preferred={country.countryName}
        category="MBBS Abroad"
      />

      <FinalCounsellingCTA />
    </div>
  );
};
