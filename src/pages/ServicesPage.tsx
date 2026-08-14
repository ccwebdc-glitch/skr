import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SERVICES } from '../data/services';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ShieldCheck,
  Compass,
  MessageSquareText,
  FileCheck,
  Building2,
  Layers,
  FileText,
  Globe2,
  Headphones,
  GraduationCap
} from 'lucide-react';
import { UniversalCTA } from '../components/common/UniversalCTA';
import { FinalCounsellingCTA } from '../components/common/FinalCounsellingCTA';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const ServicesPage: React.FC = () => {
  const { openLeadModal } = useNavigation();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquareText':
        return MessageSquareText;
      case 'FileCheck':
        return FileCheck;
      case 'Building2':
        return Building2;
      case 'Layers':
        return Layers;
      case 'FileText':
        return FileText;
      case 'Globe2':
        return Globe2;
      case 'Headphones':
        return Headphones;
      case 'GraduationCap':
        return GraduationCap;
      default:
        return Compass;
    }
  };

  return (
    <div className="w-full bg-white">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={[{ label: 'Home', page: 'home' }, { label: 'Our 8-Phase Services' }]} />

          <div className="max-w-3xl space-y-4 mt-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              <span>Full-Lifecycle Admission Architecture</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
              End-to-End Counselling & Admission Support
            </h1>

            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
              From the very first diagnostic dialogue to your successful campus onboarding, EduMentro stands shoulder-to-shoulder with students and parents across 8 structured phases.
            </p>
          </div>
        </div>
      </section>

      {/* 8-Phase Detailed Breakdown */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-rose-600" />
              <span>Transparent 8-Phase System</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
              How EduMentro Transforms Your Admission Experience
            </h2>
            <p className="text-xs sm:text-base text-slate-600">
              Each phase addresses a specific vulnerability in higher education admissions, safeguarding your seat, money, and time.
            </p>
          </div>

          <div className="space-y-8">
            {SERVICES.map((service, idx) => {
              const Icon = getIcon(service.icon);
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm hover:shadow-xl hover:border-rose-300 transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Header Left */}
                    <div className="lg:col-span-4 space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-2xl bg-rose-600 text-white font-mono font-black text-base flex items-center justify-center shadow-md shadow-rose-600/30">
                          {service.stepNumber}
                        </span>
                        <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                          {service.shortDesc}
                        </p>
                      </div>

                      <button
                        onClick={() =>
                          openLeadModal({
                            title: `Get Assistance for ${service.title}`,
                            source: `Services Page - ${service.title}`
                          })
                        }
                        className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>Request {service.title}</span>
                        <ArrowRight className="w-4 h-4 text-rose-400" />
                      </button>
                    </div>

                    {/* Problem vs Solution & Process */}
                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
                          <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
                            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>The Common Industry Risk</span>
                          </div>
                          <p className="text-xs text-amber-800 leading-relaxed">
                            {service.problem}
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-2">
                          <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>The EduMentro Guarantee</span>
                          </div>
                          <p className="text-xs text-emerald-800 leading-relaxed">
                            {service.solution}
                          </p>
                        </div>
                      </div>

                      <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                          Key Deliverables In This Phase
                        </h4>
                        <ul className="space-y-2.5">
                          {service.process.map((step, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2 text-xs text-slate-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 mt-1.5 shrink-0" />
                              <span className="leading-relaxed">{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Universal CTA */}
      <UniversalCTA
        headline="Have Questions About a Specific Service Phase?"
        subheadline="Connect with our senior admission counselling desk for a zero-cost consultation tailored to your NEET score and career goals."
        buttonText="SCHEDULE COMPREHENSIVE ADMISSION REVIEW"
      />

      <FinalCounsellingCTA />
    </div>
  );
};
