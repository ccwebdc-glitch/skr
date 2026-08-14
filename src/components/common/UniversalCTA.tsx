import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { Compass, Sparkles, ArrowRight } from 'lucide-react';

interface UniversalCTAProps {
  headline?: string;
  subheadline?: string;
  buttonText?: string;
  category?: string;
  preferred?: string;
}

export const UniversalCTA: React.FC<UniversalCTAProps> = ({
  headline = 'Confused About Your Options?',
  subheadline = 'You don’t have to figure it out alone. Explore personalized courses, eligibility criteria, and realistic budget roadmaps with a senior counsellor.',
  buttonText = 'FIND MY BEST OPTION',
  category = 'Not Sure / Needs Guidance',
  preferred
}) => {
  const { openLeadModal } = useNavigation();

  return (
    <section className="my-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white p-8 sm:p-10 relative overflow-hidden border border-rose-900/40 shadow-2xl">
        {/* Background decorative glow */}
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-rose-600/15 blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-red-600/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold">
              <Compass className="w-3.5 h-3.5 text-rose-400" />
              <span>Smart Education Intelligence</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              {headline}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{subheadline}</p>
          </div>

          <div className="shrink-0 w-full md:w-auto">
            <button
              onClick={() => openLeadModal({ category, preferred, title: headline, source: 'Universal CTA Box' })}
              className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-rose-600/30 hover:shadow-2xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-rose-200" />
              <span>{buttonText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
