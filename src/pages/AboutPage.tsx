import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BRAND_CONFIG } from '../data/config';
import {
  ShieldCheck,
  Award,
  Users,
  Compass,
  Building,
  Target,
  HeartHandshake,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  GraduationCap,
  Sparkles,
  ArrowRight,
  TrendingUp,
  FileText
} from 'lucide-react';
import { UniversalCTA } from '../components/common/UniversalCTA';
import { FinalCounsellingCTA } from '../components/common/FinalCounsellingCTA';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const AboutPage: React.FC = () => {
  const { openLeadModal } = useNavigation();

  return (
    <div className="w-full bg-white">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={[{ label: 'Home', page: 'home' }, { label: 'About EduMentro' }]} />

          <div className="max-w-3xl space-y-4 mt-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
              <span>Ethical • Data-Driven • Student-Centric</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
              Empowering Medical & Professional Aspirations with Integrity
            </h1>
            
            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
              Founded on the bedrock principle that every student deserves fact-checked admission intelligence without false promises, hidden costs, or confusing legalities.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Counter Bar */}
      <section className="border-y border-slate-200 bg-slate-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '25+ Years', label: 'Legacy & Expertise' },
              { value: '15,000+', label: 'Students Counselled' },
              { value: '100%', label: 'NMC & WHO Compliance' },
              { value: '₹0 Hidden Fees', label: 'Transparent Fee Policy' }
            ].map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-2xl sm:text-4xl font-black text-rose-600 font-mono tracking-tight">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Origin Story / Mission & Vision */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-wider border border-rose-200">
                <Target className="w-3.5 h-3.5 text-rose-600" />
                <span>Our Origin & Purpose</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
                Demystifying the Higher Education Maze
              </h2>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p>
                  Every year, over 2.4 million Indian students appear for NEET-UG, alongside millions competing in state engineering, nursing, and technical entrances. Yet, less than 5% secure subsidized government seats. The remaining majority are thrust into an aggressive commercial marketplace filled with unregulated agents, outdated fee estimates, and unverified promises about foreign universities.
                </p>
                <p>
                  <strong>EduMentro</strong> was founded to serve as an authentic lighthouse. We bridge students and parents with vetted, officially accredited medical colleges and premier professional institutes across India and globally.
                </p>
                <p>
                  From strict compliance with the <strong>National Medical Commission (NMC) Foreign Medical Graduate Licentiate (FMGL) Regulations 2021</strong> to direct institutional fee transparency and 24/7 on-ground student coordination in Bangladesh, Russia, Uzbekistan, and Kyrgyzstan, EduMentro stands for unyielding reliability.
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => openLeadModal({ source: 'About Story' })}
                  className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer shadow-md shadow-rose-600/30 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-rose-200" />
                  <span>Talk with an EduMentro Senior Advisor</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative">
                <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
                    alt="Students consulting university admissions"
                    className="w-full h-80 sm:h-96 object-cover"
                  />
                </div>

                <div className="absolute -bottom-6 -left-6 bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-xl max-w-xs hidden sm:block">
                  <p className="text-xs font-mono text-rose-400 font-bold uppercase tracking-wider mb-1">
                    Salt Lake City, Kolkata
                  </p>
                  <p className="text-xs font-semibold text-slate-200">
                    Registered office for transparent in-person counselling & document verification.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values / 4 Cornerstones */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
              <HeartHandshake className="w-3.5 h-3.5 text-rose-600" />
              <span>The EduMentro Code</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
              Our 4 Pillars of Uncompromising Practice
            </h2>
            <p className="text-xs sm:text-base text-slate-600">
              How we protect every student's future and every parent's hard-earned investment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Zero Hidden Costs',
                desc: 'Every fee component—tuition, hostel, mess, visa renewal, medical insurance, and apostille—is itemized in a signed pre-admission prospectus.'
              },
              {
                icon: Award,
                title: '100% NMC Compliance',
                desc: 'We never represent universities that fail the NMC 54-month English instruction or mandatory 12-month clinical internship benchmarks.'
              },
              {
                icon: Users,
                title: 'End-to-End Support',
                desc: 'From NEET rank mapping to visa stamping, airport group pickups, hostel allotment, and NEXT orientation in later years.'
              },
              {
                icon: Compass,
                title: 'Tailored Matchmaking',
                desc: 'We map candidate scores, family budget, regional food preference, and career goals rather than pushing high-commission colleges.'
              }
            ].map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-rose-300 transition-all duration-300 space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{pillar.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership & Advisory Desk */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-wider border border-rose-200">
                <GraduationCap className="w-3.5 h-3.5 text-rose-600" />
                <span>Senior Academic Council</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
                Guided by Senior Education Experts & Doctors
              </h2>
              <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
                Our advisory board comprises seasoned academic counsellors, former medical college faculty, and international student welfare officers who maintain direct relationships with vice-chancellors and deans.
              </p>
              <div className="space-y-2 pt-2">
                {[
                  'Direct University Authorizations & MOUs',
                  'In-House Legal & Visa Verification Team',
                  'Dedicated Hostel Wardens in International Hostels',
                  'Free Counselling & Score Assessment for All Aspirants'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3">
                <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-700 font-bold flex items-center justify-center text-base">
                  Dr. S
                </div>
                <h4 className="text-sm font-bold text-slate-900">Dr. S. Bhattacharya</h4>
                <p className="text-xs text-rose-600 font-semibold">Chief Medical Academic Advisor</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  25+ years in medical education administration. Spearheads curriculum parity verification and NEXT exam roadmap development.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-200 text-slate-800 font-bold flex items-center justify-center text-base">
                  A.K
                </div>
                <h4 className="text-sm font-bold text-slate-900">Anirban Karmakar</h4>
                <p className="text-xs text-rose-600 font-semibold">Director of International Admissions</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Over 12 years of handling international student visas, MEA apostilles, embassy clearances, and foreign student safety.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Universal CTA */}
      <UniversalCTA
        headline="Ready to Map Your Higher Education Strategy?"
        subheadline="Schedule an in-person meeting at our Salt Lake, Kolkata office or join an interactive video counselling session."
        buttonText="BOOK FREE ADVISORY SESSION"
      />

      <FinalCounsellingCTA />
    </div>
  );
};
