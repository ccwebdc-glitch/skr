import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import {
  Stethoscope,
  Sparkles,
  Award,
  ShieldAlert,
  ArrowRight,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const NEETProfileChecker: React.FC = () => {
  const { openLeadModal } = useNavigation();
  const [score, setScore] = useState<number | ''>(420);
  const [category, setCategory] = useState<'General / UR' | 'OBC' | 'EWS' | 'SC / ST'>('General / UR');
  const [homeState, setHomeState] = useState('West Bengal');
  const [budgetBand, setBudgetBand] = useState<'Under ₹25L' | '₹25L - ₹50L' | '₹50L - ₹80L' | '₹80L+'>('Under ₹25L');

  const [hasEvaluated, setHasEvaluated] = useState(false);

  const handleEvaluate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!score || score < 50 || score > 720) return;
    setHasEvaluated(true);
    try {
      confetti({ particleCount: 50, spread: 45, origin: { y: 0.7 } });
    } catch {
      // ignore
    }
  };

  const getOptionsAssessment = () => {
    const numScore = Number(score) || 0;

    const outcomes = [];

    if (numScore >= 620) {
      outcomes.push({
        tier: 'All India Quota (AIQ 15%) & State Govt. Medical Colleges',
        badge: 'High Probability',
        color: 'emerald',
        detail: 'Strong positioning for prestigious government medical colleges under state 85% domicile and AIQ rounds.'
      });
      outcomes.push({
        tier: 'Top Central Universities & Premier AIIMS',
        badge: 'Competitive Chance',
        color: 'blue',
        detail: 'Depending on All India Rank (AIR), competitive opportunities across leading central medical institutions.'
      });
    } else if (numScore >= 520) {
      outcomes.push({
        tier: 'State Government Quota / Semi-Government Institutions',
        badge: 'Moderate to Good Chance',
        color: 'emerald',
        detail: 'Favorable chance for state government seats depending on annual state-wise cutoff variations, or semi-govt / trust seats.'
      });
      outcomes.push({
        tier: 'State Private Medical Colleges (Govt. Quota Fees)',
        badge: 'Very High Probability',
        color: 'blue',
        detail: 'Highly suitable for state-regulated private medical seats with subsidized fee caps in domicile state.'
      });
      outcomes.push({
        tier: 'Top Tier MBBS Abroad (Bangladesh / Russia Top Gov Universities)',
        badge: '100% Eligible',
        color: 'purple',
        detail: 'Immediate direct admission into apex international government medical universities with 5-year budget under ₹35L.'
      });
    } else if (numScore >= 350) {
      outcomes.push({
        tier: 'State Private Medical Colleges (Management / Open Quotas)',
        badge: 'Available',
        color: 'amber',
        detail: 'Viable in open states (e.g., Karnataka, Uttar Pradesh, Bihar) subject to private fee brackets (₹10L - ₹18L/yr).'
      });
      outcomes.push({
        tier: 'Deemed Medical Universities (MCC Counselling)',
        badge: 'High Probability',
        color: 'blue',
        detail: 'Qualifies for central deemed university counselling rounds across Maharashtra, Karnataka, Tamil Nadu.'
      });
      outcomes.push({
        tier: 'Premier MBBS Abroad (Bangladesh, Russia, Uzbekistan, Kyrgyzstan)',
        badge: 'Top Recommendation for Budget',
        color: 'emerald',
        detail: 'Access to century-old medical universities with complete NMC compliance at 1/4th the cost of Indian private seats.'
      });
    } else {
      outcomes.push({
        tier: 'MBBS Abroad (NMC Compliant English-Medium Universities)',
        badge: 'NEET Qualified Route',
        color: 'emerald',
        detail: 'Meets official qualifying cutoff criteria for international medical universities in Uzbekistan, Russia, Kyrgyzstan & Bangladesh.'
      });
      outcomes.push({
        tier: 'High-Demand Allied Healthcare (B.Sc Nursing, B.Pharm, BPT)',
        badge: 'Strong Alternative Route',
        color: 'blue',
        detail: 'Direct professional career entry into hospital medicine, pharmacy development, or physiotherapy.'
      });
    }

    return outcomes;
  };

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
            <Stethoscope className="w-3.5 h-3.5 text-rose-600" />
            <span>NEET-UG Profile Intelligence</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
            What Could Your Options Look Like?
          </h2>
          <p className="text-xs sm:text-base text-slate-600">
            Enter your NEET score or expected range to view realistic scenarios across Government, Private, Deemed, and Abroad medical institutions.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl">
          <form onSubmit={handleEvaluate} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                NEET Score (Out of 720) *
              </label>
              <input
                type="number"
                min={50}
                max={720}
                value={score}
                onChange={(e) => {
                  setScore(e.target.value === '' ? '' : Number(e.target.value));
                  setHasEvaluated(false);
                }}
                placeholder="e.g. 450"
                className="w-full px-3.5 py-2.5 text-sm font-bold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500 text-slate-900"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Category</label>
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value as any);
                  setHasEvaluated(false);
                }}
                className="w-full px-3 py-2.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500 text-slate-800"
              >
                <option value="General / UR">General / Unreserved</option>
                <option value="OBC">OBC</option>
                <option value="EWS">EWS</option>
                <option value="SC / ST">SC / ST</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Domicile State</label>
              <select
                value={homeState}
                onChange={(e) => {
                  setHomeState(e.target.value);
                  setHasEvaluated(false);
                }}
                className="w-full px-3 py-2.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500 text-slate-800"
              >
                <option value="West Bengal">West Bengal</option>
                <option value="Bihar">Bihar</option>
                <option value="Assam / North East">Assam / North East</option>
                <option value="Jharkhand">Jharkhand</option>
                <option value="Odisha">Odisha</option>
                <option value="Uttar Pradesh">Uttar Pradesh</option>
                <option value="Delhi / NCR">Delhi / NCR</option>
                <option value="Other State">Other State</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-xs shadow-md shadow-rose-600/30 transition-all flex items-center justify-center gap-1.5 h-[42px] cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-rose-200" />
              <span>Analyze Options</span>
            </button>
          </form>

          {/* Results Output */}
          {hasEvaluated && (
            <div className="mt-8 pt-8 border-t border-slate-100 space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">
                    Profile Assessment
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                    Scenarios for {score} Marks ({category}, {homeState} Domicile)
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setHasEvaluated(false)}
                  className="text-xs text-slate-400 hover:text-slate-700 flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {getOptionsAssessment().map((opt, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-rose-300 transition-colors space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">{opt.tier}</span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        {opt.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{opt.detail}</p>
                  </div>
                ))}
              </div>

              {/* Disclaimer */}
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Realistic Notice:</strong> NEET cutoffs vary yearly based on question difficulty, total test-takers, and state seat additions. This evaluation provides indicative pathways based on historical trends without false guarantees.
                </p>
              </div>

              {/* Action */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-slate-600">
                  Want the college-by-college cutoff list for {homeState} & verified abroad universities?
                </p>
                <button
                  onClick={() =>
                    openLeadModal({
                      category: 'MBBS India',
                      title: `Discuss NEET Score (${score}) Options with Senior Counsellor`,
                      source: 'NEET Profile Checker'
                    })
                  }
                  className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors cursor-pointer shrink-0"
                >
                  Get Exact Cutoff Strategy
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
