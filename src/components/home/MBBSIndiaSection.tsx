import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { STATES } from '../../data/states';
import {
  Stethoscope,
  Building,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const MBBSIndiaSection: React.FC = () => {
  const { navigateState, navigateTo, openLeadModal } = useNavigation();
  const [selectedStateSlug, setSelectedStateSlug] = useState('west-bengal');

  const activeState = STATES.find((s) => s.slug === selectedStateSlug) || STATES[0];

  return (
    <section id="mbbs-india-section" className="py-16 sm:py-20 bg-white border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-wider border border-rose-200">
              <Stethoscope className="w-3.5 h-3.5 text-rose-600" />
              <span>Medical Admissions India</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
              Build Your Medical Career in India
            </h2>
            <p className="text-xs sm:text-base text-slate-600">
              Comprehensive guidance through 85% state quota counselling, open-state private college rules, and MCC Deemed university choices.
            </p>
          </div>

          <button
            onClick={() => navigateTo('mbbs-india')}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-colors self-start md:self-auto"
          >
            <span>All Indian State Portals</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* State Tabs Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {STATES.map((state) => (
            <button
              key={state.slug}
              onClick={() => setSelectedStateSlug(state.slug)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedStateSlug === state.slug
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/25'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {state.stateName}
            </button>
          ))}
        </div>

        {/* Active State Detailed Display Card */}
        <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 text-xs font-black">
                {activeState.counsellingBody.split('(')[0]}
              </span>
              <span className="text-xs text-slate-500 font-semibold">{activeState.capital}</span>
            </div>

            <h3 className="text-xl sm:text-3xl font-bold text-slate-900 font-display">
              MBBS Counselling in {activeState.stateName}
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {activeState.overview}
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Seat Categories</span>
                <span className="text-base font-extrabold text-slate-900">{activeState.seatCategories.length} Types</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Top Colleges</span>
                <span className="text-base font-extrabold text-slate-900">{activeState.keyColleges.length}+ Featured</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 col-span-2 sm:col-span-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Counselling Portal</span>
                <span className="text-xs font-extrabold text-rose-600 truncate block">
                  {activeState.officialWebsite || 'Official State Portal'}
                </span>
              </div>
            </div>

            {/* Key Advantages */}
            <div className="space-y-1.5 pt-2">
              <span className="text-xs font-bold text-slate-700">Key Counselling Features:</span>
              <ul className="text-xs text-slate-600 space-y-1">
                {activeState.eligibilityHighlights.slice(0, 3).map((adv, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Action Side */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider">
                State Strategic Desk
              </span>
              <h4 className="text-base font-bold text-slate-900">
                Planning for {activeState.stateName} Counselling?
              </h4>
              <p className="text-xs text-slate-500">
                Get rank-to-college matching, fee structures, and document verification assistance.
              </p>
            </div>

            <div className="p-3.5 bg-rose-50/70 rounded-xl border border-rose-100 text-xs text-rose-900">
              <p className="font-bold">Domicile Rule Highlights:</p>
              <p className="text-[11px] text-rose-700 mt-0.5">{activeState.seatCategories[0]?.eligibility || 'State Domicile / 85% Quota'}</p>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={() => navigateState(activeState.slug)}
                className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>View Full {activeState.stateName} Guide</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() =>
                  openLeadModal({
                    category: 'MBBS India',
                    preferred: `MBBS State Quota - ${activeState.stateName}`,
                    title: `Get ${activeState.stateName} State Quota Strategy`
                  })
                }
                className="w-full py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200 transition-colors cursor-pointer"
              >
                Check My Rank Cutoff
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
