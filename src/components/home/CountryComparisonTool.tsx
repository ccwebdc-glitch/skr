import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { COUNTRIES } from '../../data/countries';
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  HelpCircle,
  IndianRupee,
  Clock,
  Globe2,
  ShieldCheck,
  Plane,
  Heart,
  ArrowRight,
  Filter
} from 'lucide-react';

export const CountryComparisonTool: React.FC = () => {
  const { navigateCountry, openLeadModal, openLeadMagnetModal } = useNavigation();
  const activeCountries = COUNTRIES.filter((c) => c.status === 'active');

  const [selectedCountries, setSelectedCountries] = useState<string[]>([
    'bangladesh',
    'russia',
    'uzbekistan',
    'kyrgyzstan'
  ]);

  const [budgetFilter, setBudgetFilter] = useState<'All' | 'Under 25L' | '25L - 35L' | '35L - 50L'>('All');
  const [distanceFilter, setDistanceFilter] = useState<'All' | 'Short Flight (<4 hrs)' | 'Medium Flight'>('All');

  const toggleCountry = (slug: string) => {
    if (selectedCountries.includes(slug)) {
      if (selectedCountries.length > 2) {
        setSelectedCountries(selectedCountries.filter((s) => s !== slug));
      }
    } else {
      if (selectedCountries.length < 4) {
        setSelectedCountries([...selectedCountries, slug]);
      }
    }
  };

  const displayedCountries = activeCountries.filter((c) => selectedCountries.includes(c.slug));

  const comparisonRows = [
    {
      label: 'Duration & Curriculum',
      icon: Clock,
      getValue: (c: typeof COUNTRIES[0]) => c.duration
    },
    {
      label: 'Estimated Total Budget (5-6 Yrs)',
      icon: IndianRupee,
      getValue: (c: typeof COUNTRIES[0]) => (
        <span className="font-bold text-emerald-700">{c.estimatedCostRange.split('(')[0]}</span>
      )
    },
    {
      label: 'Medium of Instruction',
      icon: Globe2,
      getValue: (c: typeof COUNTRIES[0]) => c.language
    },
    {
      label: 'NMC / FMGL Compliance',
      icon: ShieldCheck,
      getValue: (c: typeof COUNTRIES[0]) => (
        <div className="flex items-center gap-1 text-emerald-600 font-semibold">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{c.recognition.slice(0, 2).join(' & ')}</span>
        </div>
      )
    },
    {
      label: 'Course & Hospital Structure',
      icon: Heart,
      getValue: (c: typeof COUNTRIES[0]) => c.whyStudy[0] || 'Modern Attached Hospitals'
    },
    {
      label: 'Indian Food & Mess',
      icon: Sparkles,
      getValue: (c: typeof COUNTRIES[0]) => c.foodInfo
    },
    {
      label: 'Flight & Distance',
      icon: Plane,
      getValue: (c: typeof COUNTRIES[0]) => `${c.flightTime} (${c.distanceFromIndia})`
    },
    {
      label: 'Major Advantage',
      icon: CheckCircle2,
      getValue: (c: typeof COUNTRIES[0]) => (
        <span className="text-rose-700 font-bold">{c.tagline}</span>
      )
    },
    {
      label: 'Key Recognition',
      icon: HelpCircle,
      getValue: (c: typeof COUNTRIES[0]) => (
        <span className="text-slate-600 text-[11px]">{c.recognition.join(', ')}</span>
      )
    }
  ];

  return (
    <section id="country-comparison-section" className="py-14 sm:py-20 bg-white border-b border-slate-200/60 w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full max-w-full overflow-hidden">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-2.5 sm:space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-[11px] sm:text-xs font-bold uppercase tracking-wider border border-rose-200">
            <Filter className="w-3.5 h-3.5 text-rose-600" />
            <span>Interactive Country Matcher</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display break-words">
            Which Country Is Right For You?
          </h2>
          <p className="text-xs sm:text-base text-slate-600">
            Compare key parameters side-by-side to understand curriculum, clinical exposure, climate, and transparent financial commitment.
          </p>
        </div>

        {/* Country Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-3 sm:mb-8">
          <span className="text-[11px] sm:text-xs font-bold text-slate-500 mr-1 sm:mr-2">Select 2 to 4 countries:</span>
          {activeCountries.map((c) => {
            const isSelected = selectedCountries.includes(c.slug);
            return (
              <button
                key={c.slug}
                onClick={() => toggleCountry(c.slug)}
                className={`px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer active:scale-95 ${
                  isSelected
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{c.flag}</span>
                <span>{c.countryName}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="sm:hidden text-center mb-2.5">
          <span className="text-[11px] font-semibold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200/80 inline-flex items-center gap-1">
            <span>⇄ Swipe table horizontally to compare</span>
          </span>
        </div>

        {/* Comparison Matrix Table */}
        <div className="w-full max-w-full overflow-x-auto touch-scroll rounded-2xl sm:rounded-3xl border border-slate-200 shadow-lg sm:shadow-xl bg-white">
          <table className="w-full text-left border-collapse min-w-[620px]">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-3.5 sm:p-5 text-[11px] sm:text-xs font-bold uppercase tracking-wider w-1/4">
                  Evaluation Parameter
                </th>
                {displayedCountries.map((c) => (
                  <th key={c.slug} className="p-3.5 sm:p-5 text-center border-l border-slate-800">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-xl sm:text-2xl">{c.flag}</span>
                      <span className="text-xs sm:text-sm font-black tracking-tight">{c.countryName}</span>
                      <button
                        onClick={() => navigateCountry(c.slug)}
                        className="text-[10px] text-rose-400 hover:text-rose-300 font-bold underline mt-0.5 cursor-pointer"
                      >
                        Explore Guide →
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[11px] sm:text-xs">
              {comparisonRows.map((row, idx) => {
                const Icon = row.icon;
                return (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? 'bg-slate-50/60 hover:bg-rose-50/30' : 'bg-white hover:bg-rose-50/30'}
                  >
                    <td className="p-3 sm:p-5 font-bold text-slate-800 flex items-center gap-1.5 sm:gap-2">
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-500 shrink-0" />
                      <span>{row.label}</span>
                    </td>
                    {displayedCountries.map((c) => (
                      <td key={c.slug} className="p-3 sm:p-5 text-center text-slate-700 border-l border-slate-200/60">
                        {row.getValue(c)}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-slate-50 border-t border-slate-200">
                <td className="p-3 sm:p-4 font-bold text-slate-800 text-xs">Next Action</td>
                {displayedCountries.map((c) => (
                  <td key={c.slug} className="p-3 sm:p-4 text-center border-l border-slate-200">
                    <button
                      onClick={() =>
                        openLeadModal({
                          category: 'MBBS Abroad',
                          preferred: `MBBS in ${c.countryName}`,
                          title: `Discuss ${c.countryName} Eligibility with Advisor`
                        })
                      }
                      className="w-full py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] transition-colors cursor-pointer shadow-xs"
                    >
                      Check Eligibility
                    </button>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Footer CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
          <div className="text-xs text-slate-600">
            <strong>Need a customized cost & living breakdown?</strong> Our advisors can calculate currency fluctuation, hostel choices, and flight budgets.
          </div>
          <button
            onClick={() => openLeadMagnetModal('Complete 2026 MBBS Abroad Comparison Report', 'country-guide')}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shrink-0 flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>Download Full Report (PDF)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
