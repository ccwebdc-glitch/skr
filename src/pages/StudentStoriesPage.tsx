import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { TESTIMONIALS } from '../data/testimonials';
import {
  GraduationCap,
  Sparkles,
  Quote,
  Star,
  CheckCircle2,
  MapPin,
  Building2,
  Calendar,
  Search,
  Filter
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { UniversalCTA } from '../components/common/UniversalCTA';
import { FinalCounsellingCTA } from '../components/common/FinalCounsellingCTA';

export const StudentStoriesPage: React.FC = () => {
  const { openLeadModal } = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filtered = TESTIMONIALS.filter((item) => {
    const matchesSearch =
      item.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.institution.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.quote.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedCategory === 'mbbs-abroad') return item.category === 'MBBS Abroad';
    if (selectedCategory === 'mbbs-india') return item.category === 'MBBS India';
    if (selectedCategory === 'professional') return item.category !== 'MBBS Abroad' && item.category !== 'MBBS India';

    return true;
  });

  return (
    <div className="w-full bg-white">
      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={[{ label: 'Home', page: 'home' }, { label: 'Student Stories & Reviews' }]} />

          <div className="max-w-3xl space-y-4 mt-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5 text-rose-400" />
              <span>Verified Alumni & Parent Experiences</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
              Real Students. Authentic Admission Journeys.
            </h1>

            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
              Read how students and parents navigated NEET score uncertainties, state medical counselling portals, and international university selections with EduMentro.
            </p>
          </div>
        </div>
      </section>

      {/* Filter and Stories Grid */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search student, college, country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 shadow-xs focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600 focus:outline-hidden"
              />
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {[
                { label: 'All Reviews', value: 'all' },
                { label: 'MBBS Abroad Stories', value: 'mbbs-abroad' },
                { label: 'MBBS India & State Quota', value: 'mbbs-india' },
                { label: 'Nursing, Engineering & Tech', value: 'professional' }
              ].map((btn) => (
                <button
                  key={btn.value}
                  onClick={() => setSelectedCategory(btn.value)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    selectedCategory === btn.value
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-rose-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Top Quote & Verified Tag */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                      <Quote className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verified Admission</span>
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                    "{item.quote}"
                  </p>

                  {/* Challenge & EduMentro Assistance breakdown */}
                  <div className="space-y-2 pt-2 text-xs">
                    <div className="p-3 bg-amber-50/60 rounded-xl border border-amber-200/60">
                      <span className="font-bold text-amber-900 block mb-0.5">Initial Challenge:</span>
                      <p className="text-amber-800 leading-relaxed">{item.challenge}</p>
                    </div>

                    <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-200/60">
                      <span className="font-bold text-emerald-900 block mb-0.5">EduMentro Support:</span>
                      <p className="text-emerald-800 leading-relaxed">{item.edumentroAssistance}</p>
                    </div>
                  </div>
                </div>

                {/* Student Profile Footer */}
                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center gap-3.5">
                  <img
                    src={item.photoUrl}
                    alt={item.studentName}
                    className="w-12 h-12 rounded-full object-cover border-2 border-rose-500/20"
                    loading="lazy"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{item.studentName}</h4>
                    <p className="text-xs text-rose-600 font-semibold">{item.course} • {item.year}</p>
                    <p className="text-[11px] text-slate-500">{item.institution}, {item.destination}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Universal CTA */}
      <UniversalCTA
        headline="Ready to Write Your Own Success Story?"
        subheadline="Join thousands of students and parents who unlocked top medical, engineering, and nursing colleges with EduMentro."
        buttonText="BEGIN YOUR ADMISSION CONSULTATION"
      />

      <FinalCounsellingCTA />
    </div>
  );
};
