import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BRAND_CONFIG } from '../../data/config';
import {
  Award,
  CheckCircle2,
  Building2,
  Users,
  MapPin,
  ArrowRight
} from 'lucide-react';

export const AboutPreview: React.FC = () => {
  const { navigateTo, openLeadModal } = useNavigation();

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Visual Content */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80"
                alt="EduMentro Student Counselling Session"
                className="w-full h-96 sm:h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

              {/* Float Experience Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border border-white/40 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-600 to-red-600 text-white flex items-center justify-center font-black text-xl shadow-md shadow-rose-600/30 shrink-0 font-display">
                  25+
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Years of Trusted Advisory</h4>
                  <p className="text-xs text-slate-500">Registered Office in Salt Lake, Kolkata</p>
                </div>
              </div>
            </div>

            {/* Micro decorative badge */}
            <div className="hidden sm:flex absolute -top-4 -right-4 p-3 bg-slate-900 text-white rounded-2xl shadow-xl border border-slate-800 items-center gap-2 text-xs font-bold">
              <Building2 className="w-4 h-4 text-rose-400" />
              <span>Institutional Transparency</span>
            </div>
          </div>

          {/* Right Column: Narrative Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-wider border border-rose-200">
                <Award className="w-3.5 h-3.5 text-rose-600" />
                <span>About EduMentro</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
                Education Decisions Should Be Informed, Not Rushed.
              </h2>
            </div>

            <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
              EduMentro is an education intelligence consultancy committed to helping students make confident, safe, and thoroughly informed decisions about their higher academic future.
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              With over <strong>25 years of institutional experience</strong> in student counselling and admission guidance, our senior advisors support students looking at MBBS opportunities across India and abroad, as well as a comprehensive spectrum of professional courses.
            </p>

            {/* 5 Evaluation Criteria */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <p className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                We guide students and families through 5 fundamental criteria:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                {[
                  'Verified Academic Profile & Marks',
                  'Long-term Career Objectives & Licensing',
                  'Student Living & Climate Preferences',
                  'Transparent Total Financial Commitment',
                  'Official Statutory Recognition (NMC, WHO, INC)'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                id="about-preview-discover-btn"
                onClick={() => navigateTo('about')}
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Discover EduMentro</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => openLeadModal({ source: 'About Preview CTA' })}
                className="px-5 py-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs sm:text-sm font-bold border border-rose-200 transition-colors cursor-pointer"
              >
                Schedule Office Meeting
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
