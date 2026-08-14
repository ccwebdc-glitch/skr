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
  Search,
  FileCheck,
  AlertCircle
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { NEETProfileChecker } from '../components/home/NEETProfileChecker';
import { UniversalCTA } from '../components/common/UniversalCTA';
import { FinalCounsellingCTA } from '../components/common/FinalCounsellingCTA';

export const MBBSIndiaPage: React.FC = () => {
  const { navigateState, openLeadModal } = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStates = STATES.filter(
    (s) =>
      s.stateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.counsellingBody.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.keyColleges.some((c) => c.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="w-full bg-white">
      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={[{ label: 'Home', page: 'home' }, { label: 'MBBS in India' }]} />

          <div className="max-w-3xl space-y-4 mt-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5 text-rose-400" />
              <span>National & State Medical Counselling Desk</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
              MBBS Admissions in India (2026-27)
            </h1>

            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
              Master the MCC All India 15% Quota and State 85% Domicile Counselling matrices across West Bengal, Karnataka, Uttar Pradesh, Bihar, and premier Deemed Medical Universities.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() =>
                  openLeadModal({
                    category: 'MBBS India',
                    title: 'Book State Medical Counselling Strategy Session'
                  })
                }
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-rose-200" />
                <span>Calculate My College Chances</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Domicile & AIQ Clarity Bar */}
      <section className="bg-slate-900 text-white py-12 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold">
                85%
              </div>
              <h3 className="text-sm font-bold text-white">State Quota Seats</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Exclusive to state domicile holders (e.g. West Bengal WBMCC, UP DGME) with significantly lower NEET cutoffs compared to national open merit.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold">
                15%
              </div>
              <h3 className="text-sm font-bold text-white">All India Quota (MCC)</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Open to all candidates across India for premier central institutes, AIIMS, JIPMER, and top-tier state government medical colleges.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold">
                100%
              </div>
              <h3 className="text-sm font-bold text-white">Private & Deemed Universities</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Management quota and NRI quota seats across Karnataka (KEA), Maharashtra, and Tamil Nadu deemed institutions accessible via merit counselling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* State Medical Counselling Portals Grid */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                State-Specific Insights
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
                State Medical Counselling Guides
              </h2>
              <p className="text-xs sm:text-base text-slate-600">
                Deep ground intelligence on seat reservation matrices, verification procedures, and private college fee structures.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search state or college..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 shadow-xs focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600 focus:outline-hidden"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStates.map((state) => (
              <div
                key={state.slug}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-rose-300 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                      {state.counsellingBody.split('(')[0]}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400 font-mono">
                      {state.capital}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-display">
                      MBBS in {state.stateName}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 mt-2 leading-relaxed">
                      {state.overview}
                    </p>
                  </div>

                  {/* Top colleges snippet */}
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Prominent Colleges:
                    </span>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {state.keyColleges.slice(0, 3).map((c, i) => (
                        <li key={i} className="flex items-center gap-1.5 truncate">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                          <span className="truncate">{c.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => navigateState(state.slug)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span>View Counselling Guide</span>
                    <ArrowRight className="w-4 h-4 text-rose-400" />
                  </button>

                  <button
                    onClick={() =>
                      openLeadModal({
                        category: 'MBBS India',
                        preferred: state.stateName,
                        title: `Discuss ${state.stateName} Medical Cutoffs`
                      })
                    }
                    className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer transition-colors"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEET Profile Checker Simulator */}
      <NEETProfileChecker />

      {/* Universal CTA */}
      <UniversalCTA
        headline="Need Expert Assistance for State or MCC All India Counselling?"
        subheadline="EduMentro provides precision choice locking algorithms, cutoff benchmarking, and document scrutiny."
        buttonText="BOOK NEET COUNSELLING ADVISORY"
        category="MBBS India"
      />

      <FinalCounsellingCTA />
    </div>
  );
};
