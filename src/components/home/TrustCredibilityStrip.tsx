import React from 'react';
import { Award, UserCheck, Globe2, HeartHandshake, Compass } from 'lucide-react';

export const TrustCredibilityStrip: React.FC = () => {
  const trustPoints = [
    {
      title: '25+ Years Experience',
      desc: 'Institutional counselling excellence since 1999',
      icon: Award
    },
    {
      title: 'Personalised Counselling',
      desc: 'Rank, profile & budget-matched options',
      icon: UserCheck
    },
    {
      title: 'India + Abroad Options',
      desc: 'Verified medical & professional programs',
      icon: Globe2
    },
    {
      title: 'Student & Parent Support',
      desc: 'Transparent guidance with zero hidden costs',
      icon: HeartHandshake
    },
    {
      title: 'End-to-End Guidance',
      desc: 'From initial audit to on-ground arrival',
      icon: Compass
    }
  ];

  return (
    <section className="bg-slate-900 text-white py-8 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
          {trustPoints.map((tp, idx) => {
            const Icon = tp.icon;
            return (
              <div
                key={idx}
                className={`flex items-center gap-3 p-3 rounded-xl bg-slate-800/40 border border-slate-800 hover:border-slate-700 transition-colors group ${
                  idx === 4 ? 'col-span-2 md:col-span-1' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-rose-500/20 transition-all">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-white leading-tight">
                    {tp.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-tight line-clamp-1">
                    {tp.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
