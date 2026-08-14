import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import {
  Stethoscope,
  Globe2,
  BookOpen,
  HelpCircle,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
  ShieldAlert
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const QuickDecisionBar: React.FC = () => {
  const { navigateTo, openLeadModal } = useNavigation();
  const [showQuizModal, setShowQuizModal] = useState(false);

  // Quiz state for "Not Sure Yet"
  const [quizStep, setQuizStep] = useState(1);
  const [stream, setStream] = useState('Science (PCB)');
  const [percentage, setPercentage] = useState('60% - 75%');
  const [neetStatus, setNeetStatus] = useState('Qualified (300 - 550 Marks)');
  const [budget, setBudget] = useState('₹20L - ₹35L');
  const [preference, setPreference] = useState('Open to Both India & Abroad');
  const [careerInterest, setCareerInterest] = useState('Clinical Medicine / Doctor');

  const [isCalculated, setIsCalculated] = useState(false);

  const handleCalculate = () => {
    setIsCalculated(true);
    try {
      confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } });
    } catch {
      // ignore
    }
  };

  const getRecommendations = () => {
    const list = [];
    if (stream.includes('PCB') && careerInterest.includes('Medicine')) {
      if (budget === 'Under ₹20L' || budget === '₹20L - ₹35L') {
        list.push({
          title: 'MBBS Abroad (Bangladesh, Uzbekistan, Russia, Kyrgyzstan)',
          desc: 'High clinical exposure, English-medium NMC compliant curriculum fitting within your ₹16L–₹35L budget.',
          route: () => navigateTo('mbbs-abroad')
        });
        list.push({
          title: 'B.Sc. Nursing / B.Pharm / BPT in India',
          desc: 'Resilient healthcare careers with attached multi-specialty hospital training and overseas migration paths.',
          route: () => navigateTo('courses')
        });
      } else {
        list.push({
          title: 'MBBS in India (State Private Quota / Deemed Universities)',
          desc: 'Guidance through state counselling portals (WBMCC, KEA, BCECEB) and MCC Deemed choices.',
          route: () => navigateTo('mbbs-india')
        });
        list.push({
          title: 'MBBS in Bangladesh / Russia Premier Colleges',
          desc: 'Century-old government medical universities with apex hospital patient loads.',
          route: () => navigateTo('mbbs-abroad')
        });
      }
    } else if (stream.includes('PCM')) {
      list.push({
        title: 'B.Tech Engineering (CSE / AI & ML / Data Science)',
        desc: 'Product-focused computer science engineering with industry tech certifications.',
        route: () => navigateTo('courses')
      });
      list.push({
        title: 'B.Pharm / Biotechnology',
        desc: 'Pharmaceutical research and industrial drug development careers.',
        route: () => navigateTo('courses')
      });
    } else {
      list.push({
        title: 'Hotel & Hospitality Management (BHM / B.Sc)',
        desc: 'Global luxury hotel chains, international airlines, and cruise lines with paid global internships.',
        route: () => navigateTo('courses')
      });
      list.push({
        title: 'Polytechnic Diploma & Technical Programs',
        desc: 'Fast-track practical training with early career placements or lateral B.Tech entry.',
        route: () => navigateTo('courses')
      });
    }

    return list;
  };

  return (
    <>
      <section
        id="quick-decision-bar-section"
        className="relative z-20 -mt-8 sm:-mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl shadow-slate-900/10 border border-slate-200/80 p-4 sm:p-6 lg:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-600 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Quick Decision Navigator
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 font-display">
                What are you looking for today?
              </h2>
            </div>
            <p className="text-xs text-slate-500 max-w-md">
              Select your goal to explore verified institutions, state cutoffs, and cost sheets instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Option 1: MBBS in India */}
            <button
              id="decision-mbbs-india-btn"
              onClick={() => navigateTo('mbbs-india')}
              className="p-4 rounded-2xl bg-slate-50 hover:bg-rose-50/70 border border-slate-200/80 hover:border-rose-300 transition-all text-left group cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-rose-600 group-hover:translate-x-1 transition-all" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-rose-600">
                  MBBS in India
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  NEET counselling, State quotas (WB, Bihar, Karnataka, etc.) & private college seats.
                </p>
              </div>
            </button>

            {/* Option 2: MBBS Abroad */}
            <button
              id="decision-mbbs-abroad-btn"
              onClick={() => navigateTo('mbbs-abroad')}
              className="p-4 rounded-2xl bg-slate-50 hover:bg-rose-50/70 border border-slate-200/80 hover:border-rose-300 transition-all text-left group cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Globe2 className="w-5 h-5" />
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-rose-600 group-hover:translate-x-1 transition-all" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-rose-600">
                  MBBS Abroad
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Bangladesh, Russia, Uzbekistan, Kyrgyzstan with NMC compliance & English medium.
                </p>
              </div>
            </button>

            {/* Option 3: Other Courses */}
            <button
              id="decision-other-courses-btn"
              onClick={() => navigateTo('courses')}
              className="p-4 rounded-2xl bg-slate-50 hover:bg-rose-50/70 border border-slate-200/80 hover:border-rose-300 transition-all text-left group cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <BookOpen className="w-5 h-5" />
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-rose-600 group-hover:translate-x-1 transition-all" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-rose-600">
                  Other Courses
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Engineering, Nursing, Pharmacy, Physiotherapy, Hotel Management, BAMS & BDS.
                </p>
              </div>
            </button>

            {/* Option 4: Not Sure Yet */}
            <button
              id="decision-not-sure-btn"
              onClick={() => {
                setShowQuizModal(true);
                setIsCalculated(false);
                setQuizStep(1);
              }}
              className="p-4 rounded-2xl bg-gradient-to-br from-rose-500/10 via-red-500/5 to-rose-500/15 hover:from-rose-500/20 hover:to-red-500/20 border-2 border-dashed border-rose-300 transition-all text-left group cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-md shadow-rose-600/20">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-rose-600 text-white">
                  Quiz Match
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-rose-900 group-hover:text-rose-700">
                  Not Sure Yet?
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Answer 5 quick profile questions to generate a tailored preliminary roadmap.
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* "LET'S FIND YOUR BEST OPTION" Interactive Quiz Modal (Prompt #8) */}
      {showQuizModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-slate-900 text-white p-5 sm:p-6 relative">
              <button
                onClick={() => setShowQuizModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  Smart Profile Matcher
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white font-display">
                Let’s Find Your Best Option
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Answer 5 simple academic & financial preferences to map potential higher education routes.
              </p>
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6 overflow-y-auto flex-1">
              {!isCalculated ? (
                <div className="space-y-4">
                  {/* Q1: Stream */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      1. What was your Class 12 / Higher Secondary stream?
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                      {['Science (PCB)', 'Science (PCM)', 'Science (PCMB)', 'Commerce', 'Arts / Humanities'].map(
                        (st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setStream(st)}
                            className={`p-2.5 rounded-xl border text-center font-medium transition-colors cursor-pointer ${
                              stream === st
                                ? 'border-rose-600 bg-rose-50 text-rose-800 font-bold'
                                : 'border-slate-200 bg-white text-slate-700'
                            }`}
                          >
                            {st}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  {/* Q2: Class 12 Percentage */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      2. Your approximate Class 12 aggregate / expected percentage?
                    </label>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      {['Above 75%', '60% - 75%', '50% - 60%'].map((pct) => (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => setPercentage(pct)}
                          className={`p-2.5 rounded-xl border text-center font-medium transition-colors cursor-pointer ${
                            percentage === pct
                              ? 'border-rose-600 bg-rose-50 text-rose-800 font-bold'
                              : 'border-slate-200 bg-white text-slate-700'
                          }`}
                        >
                          {pct}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q3: NEET Status */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      3. Have you appeared for or are you preparing for NEET?
                    </label>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {[
                        'Qualified (300 - 550 Marks)',
                        'Qualified (Cutoff - 300 Marks)',
                        'Appearing This Year',
                        'Not Appearing / Non-Medical'
                      ].map((nst) => (
                        <button
                          key={nst}
                          type="button"
                          onClick={() => setNeetStatus(nst)}
                          className={`p-2.5 rounded-xl border text-left font-medium transition-colors cursor-pointer ${
                            neetStatus === nst
                              ? 'border-rose-600 bg-rose-50 text-rose-800 font-bold'
                              : 'border-slate-200 bg-white text-slate-700'
                          }`}
                        >
                          {nst}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q4: Approximate Budget */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      4. What is your approximate total budget commitment?
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 text-xs">
                      {['Under ₹20L', '₹20L - ₹35L', '₹35L - ₹50L', '₹50L+'].map((bg) => (
                        <button
                          key={bg}
                          type="button"
                          onClick={() => setBudget(bg)}
                          className={`p-2.5 rounded-xl border text-center font-medium transition-colors cursor-pointer ${
                            budget === bg
                              ? 'border-rose-600 bg-rose-50 text-rose-800 font-bold'
                              : 'border-slate-200 bg-white text-slate-700'
                          }`}
                        >
                          {bg}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q5: India or Abroad Preference */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      5. India vs Abroad Preference:
                    </label>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      {['Prefer India Only', 'Open to Abroad', 'Open to Both India & Abroad'].map(
                        (pref) => (
                          <button
                            key={pref}
                            type="button"
                            onClick={() => setPreference(pref)}
                            className={`p-2.5 rounded-xl border text-center font-medium transition-colors cursor-pointer ${
                              preference === pref
                                ? 'border-rose-600 bg-rose-50 text-rose-800 font-bold'
                                : 'border-slate-200 bg-white text-slate-700'
                            }`}
                          >
                            {pref}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  {/* Calculate Button */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">Instant AI Match</span>
                    <button
                      type="button"
                      onClick={handleCalculate}
                      className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-rose-600/30 transition-colors cursor-pointer"
                    >
                      <span>Show My Suitable Options</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                /* Recommendation Results */
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-900 space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                      Preliminary Analysis
                    </span>
                    <h4 className="text-sm sm:text-base font-bold">
                      Based on the information provided, these may be suitable options to explore:
                    </h4>
                  </div>

                  <div className="space-y-3">
                    {getRecommendations().map((rec, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-rose-300 transition-colors text-left"
                      >
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs sm:text-sm font-bold text-slate-900">{rec.title}</h5>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                            Match #{idx + 1}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">{rec.desc}</p>
                        <button
                          onClick={() => {
                            setShowQuizModal(false);
                            rec.route();
                          }}
                          className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 mt-2.5 cursor-pointer"
                        >
                          <span>Explore Detailed Pathway</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Mandatory Prompt Disclaimer (Prompt #8) */}
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-800 flex items-start gap-2">
                    <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p>
                      <strong>Important Notice:</strong> Recommendations are indicative starting points based on self-reported parameters and do not constitute an official guarantee of admission. Final eligibility depends on verified board scores, official entrance cutoffs, and regulatory seat matrices.
                    </p>
                  </div>

                  {/* CTAs */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setIsCalculated(false)}
                      className="text-xs text-slate-500 hover:text-slate-800 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Retake Quiz</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowQuizModal(false);
                        openLeadModal({
                          category: stream.includes('PCB') ? 'MBBS Abroad' : 'Other Professional Courses',
                          title: 'Get Personalized Counselling for Matched Options',
                          source: 'Decision Bar Matcher'
                        });
                      }}
                      className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white text-xs font-bold shadow-md shadow-rose-600/30 transition-all cursor-pointer"
                    >
                      GET PERSONALIZED COUNSELLING
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
