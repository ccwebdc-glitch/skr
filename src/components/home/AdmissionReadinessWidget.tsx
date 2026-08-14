import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import {
  Gauge,
  CheckSquare,
  Square,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ReadinessQuestion {
  id: number;
  category: string;
  label: string;
  points: number;
}

export const AdmissionReadinessWidget: React.FC = () => {
  const { openLeadModal } = useNavigation();

  const questions: ReadinessQuestion[] = [
    { id: 1, category: 'Academic', label: 'I have Class 10 & 12 original mark sheets with 50%+ in PCB/PCM.', points: 20 },
    { id: 2, category: 'Entrance', label: 'I have appeared for or registered for NEET-UG / Entrance Exam.', points: 20 },
    { id: 3, category: 'Financial', label: 'My family has a clear understanding of the 5-year budget & fee schedule.', points: 20 },
    { id: 4, category: 'Documentation', label: 'I possess an active Passport (valid for 2+ years) or applied for one.', points: 20 },
    { id: 5, category: 'Regulatory', label: 'I understand NMC FMGL norms, state domicile rules, and degree recognition.', points: 20 }
  ];

  const [checkedIds, setCheckedIds] = useState<number[]>([1, 2]);
  const [hasCalculated, setHasCalculated] = useState(false);

  const toggleCheck = (id: number) => {
    if (checkedIds.includes(id)) {
      setCheckedIds(checkedIds.filter((item) => item !== id));
    } else {
      setCheckedIds([...checkedIds, id]);
    }
  };

  const totalScore = checkedIds.reduce((sum, id) => {
    const q = questions.find((item) => item.id === id);
    return sum + (q ? q.points : 0);
  }, 0);

  const handleCompute = () => {
    setHasCalculated(true);
    try {
      confetti({ particleCount: 60, spread: 55, origin: { y: 0.7 } });
    } catch {
      // ignore
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
            <Gauge className="w-3.5 h-3.5 text-rose-600" />
            <span>Interactive Diagnostic Tool</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
            Your EduMentro Admission Readiness Score
          </h2>
          <p className="text-xs sm:text-base text-slate-600">
            Check off what you have in place to evaluate your admission preparation level out of 100.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
          <div className="space-y-3">
            {questions.map((q) => {
              const isChecked = checkedIds.includes(q.id);
              return (
                <div
                  key={q.id}
                  onClick={() => toggleCheck(q.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3.5 ${
                    isChecked
                      ? 'border-emerald-500 bg-emerald-50/60 text-slate-900'
                      : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="shrink-0 text-emerald-600">
                    {isChecked ? (
                      <CheckSquare className="w-5 h-5 fill-emerald-100" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                  <div className="flex-1 text-xs sm:text-sm font-semibold">
                    <span>{q.label}</span>
                  </div>
                  <span className="text-xs font-bold font-mono px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                    +{q.points} pts
                  </span>
                </div>
              );
            })}
          </div>

          {/* Score Calculation Box */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-rose-600 flex items-center justify-center font-black text-2xl font-mono text-white shadow-lg shadow-rose-600/30">
                {totalScore}
              </div>
              <div>
                <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block">
                  Readiness Score
                </span>
                <h4 className="text-lg font-bold text-white">
                  {totalScore >= 80
                    ? 'Admissions Ready! Top Candidate'
                    : totalScore >= 60
                    ? 'Good Progress — Need Minor Filing'
                    : 'Action Required — Plan Advisory Early'}
                </h4>
                <p className="text-xs text-slate-300">
                  {totalScore === 100
                    ? 'All prerequisites in order for priority seat locking.'
                    : `${100 - totalScore} points away from complete documentation clearance.`}
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                openLeadModal({
                  title: `Admission Readiness Review (Score: ${totalScore}/100)`,
                  source: 'Admission Readiness Widget'
                })
              }
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-xs shrink-0 flex items-center justify-center gap-2 shadow-md shadow-rose-600/30 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-rose-200" />
              <span>Bridge Missing Points</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
