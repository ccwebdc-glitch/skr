import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { COUNTRIES } from '../data/countries';
import {
  Globe2,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Search,
  Building,
  GraduationCap,
  Calendar,
  IndianRupee,
  MapPin,
  Download,
  AlertTriangle,
  HelpCircle,
  Clock
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CountryComparisonTool } from '../components/home/CountryComparisonTool';
import { MBBSCostCalculator } from '../components/home/MBBSCostCalculator';
import { UniversalCTA } from '../components/common/UniversalCTA';
import { FinalCounsellingCTA } from '../components/common/FinalCounsellingCTA';

export const MBBSAbroadPage: React.FC = () => {
  const { navigateCountry, openLeadModal, openLeadMagnetModal } = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBudget, setSelectedBudget] = useState('all');

  const filteredCountries = COUNTRIES.filter((country) => {
    const matchesSearch =
      country.countryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.universities.some((u) => u.name.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedBudget === 'under25') {
      return (
        country.slug === 'uzbekistan' ||
        country.slug === 'kyrgyzstan' ||
        country.slug === 'kazakhstan'
      );
    }
    if (selectedBudget === '25to40') {
      return country.slug === 'russia' || country.slug === 'georgia';
    }
    if (selectedBudget === 'above40') {
      return country.slug === 'bangladesh' || country.slug === 'nepal';
    }
    return true;
  });

  return (
    <div className="w-full bg-white">
      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={[{ label: 'Home', page: 'home' }, { label: 'MBBS Abroad' }]} />

          <div className="max-w-3xl space-y-4 mt-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
              <Globe2 className="w-3.5 h-3.5 text-rose-400" />
              <span>NMC FMGL 2021 & WHO Compliant Hub</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
              MBBS Abroad For Indian Students
            </h1>

            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
              Explore officially accredited government & premier medical universities in Bangladesh, Russia, Uzbekistan, Georgia, and Kyrgyzstan. 100% English medium, comprehensive clinical rotations, and transparent fee structures.
            </p>

            {/* Quick Action Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() =>
                  openLeadMagnetModal(
                    'Complete 2026 MBBS Abroad Country-Wise Comparative Guide',
                    'country-guide'
                  )
                }
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-2 cursor-pointer shadow-md shadow-rose-600/30 transition-colors"
              >
                <Download className="w-4 h-4 text-rose-200" />
                <span>Download MBBS Abroad Guide 2026 (PDF)</span>
              </button>

              <button
                onClick={() =>
                  openLeadModal({
                    category: 'MBBS Abroad',
                    title: 'Book 1-on-1 MBBS Abroad Country Advisory'
                  })
                }
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Sparkles className="w-4 h-4 text-rose-400" />
                <span>Free Country Selection Dialogue</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* NMC FMGL Compliance Notice Bar */}
      <section className="bg-emerald-950 border-y border-emerald-800/80 py-4 text-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
            <div className="text-xs sm:text-sm">
              <strong className="text-white">Strict NMC FMGL 2021 Guarantee:</strong> All medical universities represented by EduMentro deliver minimum 54 months of English theory/clinical classes, 12 months mandatory hospital internship, and licensing compliance.
            </div>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider bg-emerald-800/60 px-3 py-1 rounded-full text-emerald-300 shrink-0 border border-emerald-700">
            Official Advisory
          </span>
        </div>
      </section>

      {/* Filter and Country Grid */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search country or university..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600 shadow-xs"
              />
            </div>

            {/* Budget Filters */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {[
                { label: 'All Countries', value: 'all' },
                { label: 'Budget < ₹25 Lakhs', value: 'under25' },
                { label: '₹25L – ₹40 Lakhs', value: '25to40' },
                { label: '₹40L+ (Bangladesh)', value: 'above40' }
              ].map((btn) => (
                <button
                  key={btn.value}
                  onClick={() => setSelectedBudget(btn.value)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    selectedBudget === btn.value
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Countries Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCountries.map((country) => (
              <div
                key={country.slug}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-rose-300 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Hero Image & Flag */}
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-900">
                    <img
                      src={country.heroImage}
                      alt={`MBBS in ${country.countryName}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

                    <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full shadow-md text-xs font-black text-slate-900">
                      <span className="text-base">{country.flag}</span>
                      <span>{country.countryName}</span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4">
                      <span className="text-xs font-bold text-rose-300 line-clamp-1">
                        {country.tagline}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4">
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {country.shortDescription}
                    </p>

                    {/* Key Attributes */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/60">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Est. Cost</span>
                        <span className="font-bold text-rose-600 line-clamp-1">{country.estimatedCostRange}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/60">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Course Duration</span>
                        <span className="font-bold text-slate-800 line-clamp-1">{country.duration}</span>
                      </div>
                    </div>

                    {/* Universities Snippet */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Key Medical Universities:
                      </span>
                      <ul className="space-y-1 text-xs text-slate-700">
                        {country.universities.slice(0, 3).map((u, i) => (
                          <li key={i} className="flex items-center gap-1.5 truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                            <span className="truncate">{u.name}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-6 pt-0 flex items-center gap-3">
                  <button
                    onClick={() => navigateCountry(country.slug)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span>View University Guide</span>
                    <ArrowRight className="w-4 h-4 text-rose-400" />
                  </button>

                  <button
                    onClick={() =>
                      openLeadModal({
                        category: 'MBBS Abroad',
                        preferred: country.countryName,
                        title: `Apply for MBBS in ${country.countryName}`
                      })
                    }
                    className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer transition-colors shadow-xs"
                  >
                    Apply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Tool Embed */}
      <CountryComparisonTool />

      {/* Dynamic Cost Calculator */}
      <MBBSCostCalculator />

      {/* Universal CTA */}
      <UniversalCTA
        headline="Confused Between Multiple Foreign Medical Destinations?"
        subheadline="Let EduMentro's international desk map your Class 12 marks, NEET scorecard, and 5-year budget to the safest medical institution."
        buttonText="REQUEST COMPARATIVE PROFILE ANALYSIS"
        category="MBBS Abroad"
      />

      <FinalCounsellingCTA />
    </div>
  );
};
