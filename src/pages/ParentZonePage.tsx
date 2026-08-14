import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import {
  HeartHandshake,
  ShieldCheck,
  Building2,
  Utensils,
  IndianRupee,
  FileCheck,
  Phone,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Clock,
  Sparkles,
  Lock
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ParentZonePreview } from '../components/home/ParentZonePreview';
import { UniversalCTA } from '../components/common/UniversalCTA';
import { FinalCounsellingCTA } from '../components/common/FinalCounsellingCTA';

export const ParentZonePage: React.FC = () => {
  const { openLeadModal } = useNavigation();

  return (
    <div className="w-full bg-white">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={[{ label: 'Home', page: 'home' }, { label: 'Parent Advisory Desk' }]} />

          <div className="max-w-3xl space-y-4 mt-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
              <HeartHandshake className="w-3.5 h-3.5 text-rose-400" />
              <span>Dedicated Family & Parent Zone</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
              Parents First: Safety, Financial Security & Legal Compliance
            </h1>

            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
              We understand the anxieties, financial sacrifices, and emotional weight of sending your son or daughter for higher education. Here is how EduMentro protects your family every step of the way.
            </p>

            <div className="pt-2">
              <button
                onClick={() =>
                  openLeadModal({
                    userType: 'Parent',
                    category: 'Not Sure / Needs Guidance',
                    title: 'Book In-Person Parent Advisory at Salt Lake Office'
                  })
                }
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-rose-200" />
                <span>Book Family Meeting at Kolkata Office</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Commitments to Parents */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
              Zero Compromise
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
              Our 6 Unbreakable Guarantees to Parents
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Hostel & Female Safety Protocol',
                desc: 'Separate female hostels with 24/7 CCTV surveillance, biometric entry points, resident female wardens, and strict evening curfews across all international and domestic campuses.'
              },
              {
                icon: IndianRupee,
                title: 'Strict Direct Bank Payments',
                desc: 'Tuition fees are payable directly to the official university or college bank account via RBI LRS banking channels. No cash handling, no unauthorized middleman commissions.'
              },
              {
                icon: FileCheck,
                title: '100% Legal & NMC Compliance',
                desc: 'We verify that every international degree complies with the NMC FMGL 2021 regulations, guaranteeing 54 months of English theory and clinical instruction and licensing equivalence.'
              },
              {
                icon: Utensils,
                title: 'Hygienic Indian & Vegetarian Mess',
                desc: 'Access to dedicated Indian mess facilities serving nutritious meals, roti, dal, rice, and regional dishes prepared by experienced Indian cooks.'
              },
              {
                icon: Phone,
                title: '24/7 Parent Emergency Desk',
                desc: 'Direct hotline connecting parents to on-ground student coordinators in Dhaka, Moscow, Tashkent, Bishkek, and our Salt Lake Kolkata headquarters.'
              },
              {
                icon: Lock,
                title: 'Itemized Fee Commitment',
                desc: 'We supply a signed, binding fee schedule detailing all 5 years of tuition, hostel, visa renewal, and medical insurance before you commit a single rupee.'
              }
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-xl hover:border-rose-300 transition-all space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{card.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accordion Questions Preview */}
      <ParentZonePreview />

      {/* In-Person Office Invitation */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
                  <Building2 className="w-3.5 h-3.5 text-rose-400" />
                  <span>Kolkata Registered Headquarters</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white font-display">
                  Visit EduMentro With Your Family
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  We encourage parents to visit our registered office in Salt Lake Sector V, Kolkata. Review authentic fee receipts, view live campus video walkthroughs, and connect directly with parents of existing enrolled students.
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-slate-300 pt-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-rose-400" />
                    <span>Salt Lake Sector V, Kolkata, West Bengal 700091</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    <span>Mon – Sat: 10:00 AM – 7:00 PM</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4">
                <button
                  onClick={() =>
                    openLeadModal({
                      userType: 'Parent',
                      title: 'Schedule In-Person Family Meeting at Salt Lake Office',
                      source: 'Parent Zone HQ Invitation'
                    })
                  }
                  className="w-full py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 shadow-lg shadow-rose-600/40 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-rose-200" />
                  <span>Book Free In-Person Appointment</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCounsellingCTA />
    </div>
  );
};
