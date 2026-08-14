import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { TESTIMONIALS } from '../../data/testimonials';
import {
  Quote,
  Star,
  CheckCircle2,
  Building,
  MapPin,
  ArrowRight,
  GraduationCap
} from 'lucide-react';

export const StudentStoriesPreview: React.FC = () => {
  const { navigateTo } = useNavigation();

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-wider border border-rose-200">
              <GraduationCap className="w-3.5 h-3.5 text-rose-600" />
              <span>Real Experiences</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
              Real Students. Real Journeys.
            </h2>
            <p className="text-xs sm:text-base text-slate-600">
              Hear directly from students and parents who navigated college choices, state counsellings, and international admissions with EduMentro.
            </p>
          </div>

          <button
            onClick={() => navigateTo('students')}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-colors self-start md:self-auto"
          >
            <span>Read All 18+ Stories</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Testimonials 3 Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="bg-slate-50 rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-rose-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Quote Icon & Rating */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
                    <Quote className="w-5 h-5" />
                  </div>
                  <div className="flex gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{item.quote}"
                </p>

                {/* Highlight metric */}
                <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs text-rose-800 font-medium">
                  <strong>Outcome:</strong> {item.outcome}
                </div>
              </div>

              {/* Author Details */}
              <div className="pt-5 mt-5 border-t border-slate-200/60 flex items-center gap-3">
                <img
                  src={item.photoUrl}
                  alt={item.studentName}
                  className="w-11 h-11 rounded-full object-cover border-2 border-rose-500/20"
                  loading="lazy"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{item.studentName}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </h4>
                  <p className="text-[11px] text-slate-500">{item.course} • {item.year}</p>
                  <p className="text-[10px] text-rose-600 font-semibold mt-0.5">{item.institution}, {item.destination}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
