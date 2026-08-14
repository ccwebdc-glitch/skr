import React from 'react';
import {
  UserCheck,
  ShieldCheck,
  Globe2,
  HeartHandshake,
  FolderCheck,
  Eye,
  Sparkles
} from 'lucide-react';

export const WhyEduMentro: React.FC = () => {
  const pillars = [
    {
      title: 'Personalised Guidance',
      desc: 'Recommendations tailored to your precise Class 12 marks, NEET rank, career ambitions, and family financial comfort.',
      icon: UserCheck,
      color: 'rose'
    },
    {
      title: 'End-to-End Admission Support',
      desc: 'Hands-on assistance throughout the entire journey — from initial profile assessment to seat allotment and campus onboarding.',
      icon: ShieldCheck,
      color: 'blue'
    },
    {
      title: 'India + Abroad Options',
      desc: 'A single, objective platform evaluating medical and higher education institutions in India and internationally without bias.',
      icon: Globe2,
      color: 'emerald'
    },
    {
      title: 'Student & Parent Counselling',
      desc: 'Parents are active decision-makers. We clarify safety, NMC compliance, food arrangements, hostel wardens, and emergency protocols.',
      icon: HeartHandshake,
      color: 'purple'
    },
    {
      title: 'Documentation & Attestation Assistance',
      desc: 'Comprehensive support for DGHS Bangladesh equivalence, MEA apostille, translation, embassy filing, and student visa dossiers.',
      icon: FolderCheck,
      color: 'amber'
    },
    {
      title: 'Transparent, Unbiased Advisory',
      desc: 'We help you understand all available options before you decide. Zero hidden fees, zero exaggerated placement claims.',
      icon: Eye,
      color: 'indigo'
    }
  ];

  return (
    <section id="why-edumentro-section" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-rose-600" />
            <span>The EduMentro Advantage</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            Why Students & Parents Choose EduMentro
          </h2>
          <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
            Higher education is one of the most significant emotional and financial decisions a family makes. We provide grounded, verified, and transparent guidance every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-rose-300 transition-all duration-300 transform hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-rose-600 group-hover:text-white transition-all shadow-xs">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
