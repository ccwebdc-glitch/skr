import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import {
  Compass,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ChevronRight
} from 'lucide-react';

export const AdmissionJourneyTimeline: React.FC = () => {
  const { openLeadModal } = useNavigation();
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      step: '01',
      title: 'Tell Us Your Goal',
      desc: 'Share your academic stream, NEET rank (if applicable), career dream, and preferred budget.',
      highlight: 'Initial 1-on-1 discovery dialogue with student & parents.'
    },
    {
      step: '02',
      title: 'Get Profile Assessment',
      desc: 'Our senior team checks exact subject percentages, regulatory eligibility norms, and previous cutoff trends.',
      highlight: 'Mathematical & regulatory eligibility audit.'
    },
    {
      step: '03',
      title: 'Explore Suitable Options',
      desc: 'We present a comparative matrix of accredited medical universities (India/Abroad) or professional programs.',
      highlight: 'No random college pushes — only vetted institutions.'
    },
    {
      step: '04',
      title: 'Shortlist Institution',
      desc: 'Review clinical patient bed capacity, hostel safety, Indian mess food, and total line-item fee sheets.',
      highlight: 'Parent-approved college selection.'
    },
    {
      step: '05',
      title: 'Complete Documentation',
      desc: 'Our documentation desk coordinates mark sheet attestations, MEA apostille, translation, and DGHS equivalence.',
      highlight: 'Zero error document verification.'
    },
    {
      step: '06',
      title: 'Apply & Secure Offer',
      desc: 'Direct application submission to university / state counselling portals with prioritized choice locking.',
      highlight: 'Official admission letter issued by university.'
    },
    {
      step: '07',
      title: 'Admission / Visa Support',
      desc: 'Direct bank fee transfer guidance, embassy visa filing, biometric appointments, and student visa stamping.',
      highlight: 'Complete visa dossier clearance.'
    },
    {
      step: '08',
      title: 'Start Your Journey',
      desc: 'Batched pre-departure briefing in Kolkata/Delhi, accompanied airport departure, and hostel check-in support.',
      highlight: 'On-ground airport reception & registration.'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-wider border border-rose-200">
            <Compass className="w-3.5 h-3.5 text-rose-600" />
            <span>The Admission Journey</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
            From Dream to Admission in 8 Clear Steps
          </h2>
          <p className="text-xs sm:text-base text-slate-600">
            Every step is guided by experienced education counsellors so you never feel lost, hurried, or uninformed.
          </p>
        </div>

        {/* Step Selector for Mobile & Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-8">
          {steps.map((st, idx) => {
            const stepNum = idx + 1;
            const isCurrent = activeStep === stepNum;
            return (
              <button
                key={st.step}
                onClick={() => setActiveStep(stepNum)}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                  isCurrent
                    ? 'border-rose-600 bg-rose-600 text-white shadow-lg shadow-rose-600/25 scale-105'
                    : 'border-slate-200 bg-slate-50 hover:bg-rose-50 text-slate-700'
                }`}
              >
                <span className={`text-xs font-mono font-black ${isCurrent ? 'text-rose-200' : 'text-rose-600'}`}>
                  Step {st.step}
                </span>
                <span className="text-[11px] font-bold mt-1 line-clamp-1">
                  {st.title.split(' ')[0]} {st.title.split(' ')[1] || ''}
                </span>
              </button>
            );
          })}
        </div>

        {/* Highlighted Step Feature Card */}
        {(() => {
          const current = steps[activeStep - 1];
          return (
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-700 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="text-2xl sm:text-3xl font-black text-rose-500 font-mono">
                    Step {current.step}
                  </span>
                  <span className="h-6 w-px bg-slate-700" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Admission Roadmap
                  </span>
                </div>

                <h3 className="text-xl sm:text-3xl font-extrabold text-white font-display">
                  {current.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {current.desc}
                </p>

                <div className="p-3.5 bg-slate-800/80 rounded-xl border border-slate-700 text-xs text-rose-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span><strong>Key Outcome:</strong> {current.highlight}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 w-full md:w-auto shrink-0">
                <button
                  onClick={() => openLeadModal({ title: `Get Assistance for Step ${current.step}: ${current.title}`, source: 'Admission Journey Timeline' })}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-rose-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-rose-200" />
                  <span>Get Help With This Step</span>
                </button>

                <div className="flex items-center justify-between gap-2">
                  <button
                    disabled={activeStep === 1}
                    onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
                    className="flex-1 py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    Previous Step
                  </button>
                  <button
                    disabled={activeStep === steps.length}
                    onClick={() => setActiveStep((prev) => Math.min(steps.length, prev + 1))}
                    className="flex-1 py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    Next Step
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
};
