import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import {
  Compass,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CourseFinderQuiz: React.FC = () => {
  const { navigateCourse, openLeadModal } = useNavigation();

  const [step, setStep] = useState(1);
  const [stream, setStream] = useState('Science (PCB)');
  const [interest, setInterest] = useState('Patient Care & Hospital Medicine');
  const [workSetting, setWorkSetting] = useState('Hospitals & Clinical Centers');
  const [durationPref, setDurationPref] = useState('4 - 5 Years (Full Degree)');
  const [budgetBand, setBudgetBand] = useState('₹4 Lakhs – ₹12 Lakhs');

  const [isCompleted, setIsCompleted] = useState(false);

  const handleFinish = () => {
    setIsCompleted(true);
    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    } catch {
      // ignore
    }
  };

  const getMatchedCourses = () => {
    if (interest.includes('Patient Care') || stream.includes('PCB')) {
      return [
        {
          title: 'B.Sc. Nursing',
          slug: 'bsc-nursing',
          desc: 'High clinical demand across multi-specialty hospitals with swift overseas licensing in UK, Gulf, and North America.',
          match: '98%'
        },
        {
          title: 'Bachelor of Pharmacy (B.Pharm)',
          slug: 'pharmacy',
          desc: 'Blend of pharmaceutical chemistry, drug regulatory affairs, hospital pharmacy, and multinational formulation companies.',
          match: '94%'
        },
        {
          title: 'Bachelor of Physiotherapy (BPT)',
          slug: 'physiotherapy',
          desc: 'Rehabilitation, sports injury medicine, neuro-rehab, and independent clinical outpatient practices.',
          match: '91%'
        }
      ];
    } else if (stream.includes('PCM') || interest.includes('Software')) {
      return [
        {
          title: 'B.Tech in Computer Science & AI/ML',
          slug: 'btech-engineering',
          desc: 'Core computer systems, artificial intelligence models, cloud architecture, and global software engineering placements.',
          match: '97%'
        },
        {
          title: 'Polytechnic Diploma in Engineering',
          slug: 'polytechnic-diploma',
          desc: 'Early technical expertise with lateral entry directly into 2nd year B.Tech or core industrial technician roles.',
          match: '89%'
        },
        {
          title: 'B.Pharm / Healthcare Tech',
          slug: 'pharmacy',
          desc: 'High demand in biotech instrumentation and pharmaceutical software management.',
          match: '86%'
        }
      ];
    } else {
      return [
        {
          title: 'Hotel & Hospitality Management (BHM)',
          slug: 'hotel-management',
          desc: 'Luxury international hotel groups, airline hospitality, cruise management with paid foreign internship stints.',
          match: '96%'
        },
        {
          title: 'Polytechnic Diploma',
          slug: 'polytechnic-diploma',
          desc: 'Practical, industry-focused skill diplomas leading straight to employment in manufacturing and tech.',
          match: '88%'
        }
      ];
    }
  };

  return (
    <section id="course-finder-quiz-section" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-rose-600" />
            <span>Interactive Career Diagnostic</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
            Which Course Fits Your Personality & Career Vision?
          </h2>
          <p className="text-xs sm:text-base text-slate-600">
            Answer 5 quick preference questions to find matching professional programs tailored to your strengths.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl">
          {!isCompleted ? (
            <div className="space-y-6">
              {/* Step indicator */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-bold text-rose-600">
                  Question {step} of 5
                </span>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all ${
                        i === step ? 'w-6 bg-rose-600' : i < step ? 'w-3 bg-emerald-500' : 'w-3 bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Step 1 */}
              {step === 1 && (
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-slate-800">
                    1. What was your primary 10+2 / Higher Secondary subject combination?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {[
                      'Science (PCB - Physics, Chemistry, Biology)',
                      'Science (PCM - Physics, Chemistry, Math)',
                      'Science (PCMB - All 4 Subjects)',
                      'Commerce or Arts / Humanities'
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setStream(opt)}
                        className={`p-3.5 rounded-xl border text-left font-semibold transition-all cursor-pointer ${
                          stream === opt
                            ? 'border-rose-600 bg-rose-50 text-rose-800 font-bold shadow-xs'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-slate-800">
                    2. What type of work activities excite you the most?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {[
                      'Patient Care & Hospital Medicine',
                      'Coding, Software, AI & Electronics',
                      'Pharmaceutical Labs & Drug Research',
                      'Luxury Hospitality, Global Tourism & Events',
                      'Hands-on Machine Tech & Maintenance'
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setInterest(opt)}
                        className={`p-3.5 rounded-xl border text-left font-semibold transition-all cursor-pointer ${
                          interest === opt
                            ? 'border-rose-600 bg-rose-50 text-rose-800 font-bold shadow-xs'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-slate-800">
                    3. What working environment do you see yourself thriving in?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {[
                      'Hospitals & Clinical Centers',
                      'Tech Companies & Corporate Offices',
                      'Pharmaceutical Plants & Biotech Labs',
                      '5-Star Luxury Hotels & Aviation',
                      'Industrial Manufacturing & Plants'
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setWorkSetting(opt)}
                        className={`p-3.5 rounded-xl border text-left font-semibold transition-all cursor-pointer ${
                          workSetting === opt
                            ? 'border-rose-600 bg-rose-50 text-rose-800 font-bold shadow-xs'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4 */}
              {step === 4 && (
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-slate-800">
                    4. What program duration fits your timeline?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {[
                      '4 - 5 Years (Full Degree & Clinical Exposure)',
                      '3 Years (Fast-Track Diploma / B.Sc)',
                      'Short-term Practical Program'
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDurationPref(opt)}
                        className={`p-3.5 rounded-xl border text-left font-semibold transition-all cursor-pointer ${
                          durationPref === opt
                            ? 'border-rose-600 bg-rose-50 text-rose-800 font-bold shadow-xs'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 5 */}
              {step === 5 && (
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-slate-800">
                    5. What total college fee range is comfortable for your family?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {[
                      'Under ₹3 Lakhs Total',
                      '₹4 Lakhs – ₹8 Lakhs Total',
                      '₹8 Lakhs – ₹15 Lakhs Total',
                      'Above ₹15 Lakhs'
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setBudgetBand(opt)}
                        className={`p-3.5 rounded-xl border text-left font-semibold transition-all cursor-pointer ${
                          budgetBand === opt
                            ? 'border-rose-600 bg-rose-50 text-rose-800 font-bold shadow-xs'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quiz Nav buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => setStep((prev) => Math.max(1, prev - 1))}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 disabled:opacity-30 flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={() => setStep((prev) => prev + 1)}
                    className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-rose-600/30 transition-colors cursor-pointer"
                  >
                    <span>Next Question</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinish}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-rose-200" />
                    <span>View Matched Programs</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Results View */
            <div className="space-y-6">
              <div className="text-center space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                  Quiz Matched Successfully
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
                  Recommended Career Pathways For You
                </h3>
                <p className="text-xs text-slate-500">
                  Based on your {stream} background and interest in {interest}.
                </p>
              </div>

              <div className="space-y-3">
                {getMatchedCourses().map((course, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-rose-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm sm:text-base font-bold text-slate-900">{course.title}</h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          {course.match} Match
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{course.desc}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => navigateCourse(course.slug)}
                        className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200 transition-colors cursor-pointer"
                      >
                        Explore
                      </button>
                      <button
                        onClick={() =>
                          openLeadModal({
                            category: 'Other Professional Courses',
                            preferred: course.title,
                            title: `Discuss ${course.title} Colleges & Scholarships`
                          })
                        }
                        className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Retake and lead modal CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsCompleted(false);
                    setStep(1);
                  }}
                  className="text-xs text-slate-500 hover:text-slate-800 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Start Over</span>
                </button>

                <button
                  onClick={() =>
                    openLeadModal({
                      category: 'Other Professional Courses',
                      title: 'Get 1-on-1 Course & Placement Advisory'
                    })
                  }
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  Schedule Senior Career Counselling
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
