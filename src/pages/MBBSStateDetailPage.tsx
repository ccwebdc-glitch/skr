import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { STATES } from '../data/states';
import {
  Building2,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  MapPin,
  GraduationCap,
  Scale,
  Award,
  FileCheck,
  Globe,
  ChevronDown,
  ChevronUp,
  Download,
  AlertCircle
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { UniversalCTA } from '../components/common/UniversalCTA';
import { FinalCounsellingCTA } from '../components/common/FinalCounsellingCTA';

export const MBBSStateDetailPage: React.FC = () => {
  const { state, openLeadModal, openLeadMagnetModal } = useNavigation();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const stateData = STATES.find((s) => s.slug === state.stateSlug) || STATES[0];

  return (
    <div className="w-full bg-white">
      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Home', page: 'home' },
              { label: 'MBBS in India', page: 'mbbs-india' },
              { label: stateData.stateName }
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5 text-rose-400" />
                <span>State Medical Counselling Profile</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
                MBBS in {stateData.stateName}
              </h1>

              <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {stateData.overview}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() =>
                    openLeadModal({
                      category: 'MBBS India',
                      preferred: stateData.stateName,
                      title: `Book ${stateData.stateName} State Counselling Advisory`
                    })
                  }
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-rose-200" />
                  <span>Get Choice Filling Strategy</span>
                </button>

                <button
                  onClick={() =>
                    openLeadMagnetModal(
                      `${stateData.stateName} NEET Cutoffs & College Seat Matrix 2026`,
                      'neet-assessment'
                    )
                  }
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Download className="w-4 h-4 text-rose-400" />
                  <span>Download Seat Matrix & Cutoffs</span>
                </button>
              </div>
            </div>

            {/* Quick Box */}
            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 text-white space-y-4">
              <h3 className="text-base font-bold text-white border-b border-white/10 pb-3 flex items-center gap-2">
                <Scale className="w-5 h-5 text-rose-400" />
                <span>Counselling Overview</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-white/10">
                  <span className="text-slate-300">Counselling Body</span>
                  <span className="font-bold text-white text-right max-w-[60%]">
                    {stateData.counsellingBody}
                  </span>
                </div>
                {stateData.officialWebsite && (
                  <div className="flex justify-between py-1 border-b border-white/10">
                    <span className="text-slate-300">Official Portal</span>
                    <span className="font-bold text-rose-300">{stateData.officialWebsite}</span>
                  </div>
                )}
                <div className="flex justify-between py-1 border-b border-white/10">
                  <span className="text-slate-300">Capital</span>
                  <span className="font-bold text-white">{stateData.capital}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-300">Key Quotas</span>
                  <span className="font-bold text-emerald-300">85% State + 15% Mgmt</span>
                </div>
              </div>

              <button
                onClick={() =>
                  openLeadModal({
                    category: 'MBBS India',
                    preferred: stateData.stateName,
                    title: `Check College Chances in ${stateData.stateName}`
                  })
                }
                className="w-full py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs transition-colors cursor-pointer text-center block"
              >
                Assess My State Rank Chances
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Seat Quota Breakdown */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
              Quota Categories
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
              Seat Quotas & Eligibility in {stateData.stateName}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stateData.seatCategories.map((cat, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3"
              >
                <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-mono font-bold text-xs">
                  0{idx + 1}
                </div>
                <h4 className="text-sm font-bold text-slate-900">{cat.category}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{cat.description}</p>
                <div className="pt-2 border-t border-slate-100 text-[11px] text-rose-700 font-semibold">
                  <strong>Req:</strong> {cat.eligibility}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Medical Colleges */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                Institutional Directory
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
                Top Medical Colleges in {stateData.stateName}
              </h2>
              <p className="text-xs sm:text-base text-slate-600">
                Government apex institutions and premier private medical colleges offering comprehensive bedside clinical exposure.
              </p>
            </div>

            <button
              onClick={() =>
                openLeadModal({
                  category: 'MBBS India',
                  preferred: stateData.stateName,
                  title: `Cutoff List for ${stateData.stateName} Medical Colleges`
                })
              }
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm cursor-pointer transition-colors"
            >
              Request Cutoff & Fee Matrix
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stateData.keyColleges.map((college, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-3xl p-6 border border-slate-200 shadow-xs hover:border-rose-300 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                        college.type === 'Government'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {college.type} College
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1 font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                      <span>{college.city}</span>
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 font-display">
                    {college.name}
                  </h3>

                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {college.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-200">
                  <button
                    onClick={() =>
                      openLeadModal({
                        category: 'MBBS India',
                        preferred: `${college.name} (${stateData.stateName})`,
                        title: `Enquire for ${college.name}`
                      })
                    }
                    className="w-full py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs border border-slate-200 transition-colors cursor-pointer"
                  >
                    Check NEET Cutoff
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Counselling Process Timeline */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
              State Procedure
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
              {stateData.stateName} Counselling Stages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {stateData.counsellingProcess.map((step) => (
              <div
                key={step.step}
                className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2.5"
              >
                <span className="w-8 h-8 rounded-xl bg-slate-900 text-white font-mono font-bold text-xs flex items-center justify-center">
                  0{step.step}
                </span>
                <h4 className="text-xs font-bold text-slate-900">{step.title}</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* State FAQs */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
              Counselling Clarity
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
              Frequently Asked Questions: {stateData.stateName}
            </h2>
          </div>

          <div className="space-y-3 pt-4">
            {stateData.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-100 transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      {faq.question}
                    </span>
                    <span className="text-slate-400 shrink-0">
                      {isOpen ? <ChevronUp className="w-5 h-5 text-rose-600" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white">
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
        headline={`Targeting Medical Admissions in ${stateData.stateName}?`}
        subheadline="Lock in strategic choice filling orders and prevent forfeiture of security deposits during state counselling."
        buttonText={`CONSULT ${stateData.stateName.toUpperCase()} COUNSELLOR`}
        preferred={stateData.stateName}
        category="MBBS India"
      />

      <FinalCounsellingCTA />
    </div>
  );
};
