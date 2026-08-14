import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { SERVICES } from '../../data/services';
import {
  MessageSquareText,
  FileCheck,
  Building2,
  Send,
  FolderCheck,
  CheckCircle2,
  Plane,
  Luggage,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const iconMap: { [key: string]: any } = {
  MessageSquareText,
  FileCheck,
  Building2,
  Send,
  FolderCheck,
  CheckCircle2,
  Plane,
  Luggage
};

export const ServicesPreview: React.FC = () => {
  const { navigateTo, openLeadModal } = useNavigation();

  return (
    <section id="services-preview-section" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-rose-600" />
              <span>Full-Stack Support</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
              How EduMentro Helps You
            </h2>
            <p className="text-xs sm:text-base text-slate-600">
              A continuous, structured support framework guiding you through each milestone of your academic journey.
            </p>
          </div>

          <button
            onClick={() => navigateTo('services')}
            className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm border border-slate-200 shadow-xs flex items-center gap-1.5 self-start md:self-auto cursor-pointer transition-colors"
          >
            <span>View All Services Detail</span>
            <ArrowRight className="w-4 h-4 text-rose-600" />
          </button>
        </div>

        {/* 8 Step Service Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.slice(0, 8).map((service) => {
            const Icon = iconMap[service.icon] || MessageSquareText;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-rose-300 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black text-rose-600 font-mono tracking-widest bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-100">
                      {service.stepNumber}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-slate-50 group-hover:bg-rose-600 group-hover:text-white text-slate-700 flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-rose-600 transition-colors leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-3">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <button
                    onClick={() => navigateTo('services')}
                    className="text-xs font-bold text-slate-700 hover:text-rose-600 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
