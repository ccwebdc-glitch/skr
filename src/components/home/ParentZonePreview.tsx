import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import {
  HeartHandshake,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Phone,
  Building2,
  Utensils,
  IndianRupee,
  FileCheck,
  ArrowRight
} from 'lucide-react';

export const ParentZonePreview: React.FC = () => {
  const { navigateTo, openLeadModal } = useNavigation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const parentConcerns = [
    {
      question: 'Is it safe for my son or daughter to study in abroad destinations?',
      icon: ShieldCheck,
      answer:
        'Safety is our utmost criteria. All recommended universities in Bangladesh, Russia, Uzbekistan, and Kyrgyzstan have dedicated on-campus university hostels with 24/7 CCTV surveillance, biometric gate entries, strict female-only hostel floors, and resident wardens. Thousands of Indian students study together in close-knit communities.'
    },
    {
      question: 'Will the degree be recognized in India by the National Medical Commission (NMC)?',
      icon: FileCheck,
      answer:
        'Yes. We only recommend universities that strictly fulfill all conditions laid down in the NMC Foreign Medical Graduate Licentiate (FMGL) Regulations 2021: 54+ months of English-medium medical theory and clinical training, 12 months mandatory internship in the same institution, and an official license to practice in the awarding country.'
    },
    {
      question: 'Are there hidden costs or sudden mid-course fee hikes?',
      icon: IndianRupee,
      answer:
        'Never. EduMentro provides a signed, transparent line-item fee schedule before you commit. All tuition fees are payable semester-wise or year-wise directly to the official university bank accounts via RBI-approved LRS banking channels. We detail hostel, mess, visa renewal, and medical insurance upfront.'
    },
    {
      question: 'What about Indian food, vegetarian meals, and dietary habits?',
      icon: Utensils,
      answer:
        'Most campuses catering to Indian students run dedicated Indian mess facilities staffed by Indian chefs serving roti, dal, rice, paneer, and chicken/fish according to regional tastes (North Indian, South Indian, and Bengali cuisines are readily available in Bangladesh and major Russian/Uzbek campuses).'
    },
    {
      question: 'How do you support families in case of medical or personal emergencies?',
      icon: Phone,
      answer:
        'EduMentro maintains on-ground student welfare coordinators in Dhaka, Moscow, Tashkent, and Bishkek, as well as a 24/7 parent emergency desk at our Salt Lake, Kolkata office. We assist with instant parent visa sponsorship, hospital coordination, and continuous academic progress monitoring.'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
                <HeartHandshake className="w-3.5 h-3.5 text-rose-400" />
                <span>Dedicated Parent Resource</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight font-display">
                Parents, We Know What You’re Thinking.
              </h2>
            </div>

            <p className="text-xs sm:text-base text-slate-300 leading-relaxed">
              Sending your child for higher education — especially across state borders or internationally — is a monumental family milestone. You deserve factual answers, not sales pitches.
            </p>

            {/* In-person invitation card */}
            <div className="p-5 bg-slate-800/90 rounded-2xl border border-slate-700 space-y-3">
              <div className="flex items-center gap-2.5 text-rose-400 font-bold text-sm">
                <Building2 className="w-5 h-5" />
                <span>Visit Us with Your Family</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Meet our senior advisory directors at our <strong>Salt Lake, Kolkata Registered Office</strong>. Review genuine fee slips, student hostel videos, and speak with parents of currently enrolled students.
              </p>
              <button
                onClick={() =>
                  openLeadModal({
                    userType: 'Parent',
                    category: 'Not Sure / Needs Guidance',
                    title: 'Schedule In-Person Parent Advisory Session',
                    source: 'Parent Zone Preview'
                  })
                }
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-rose-600/30"
              >
                <span>Book Family Counselling Meeting</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {parentConcerns.map((item, idx) => {
              const isOpen = openIndex === idx;
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-800/80 rounded-2xl border border-slate-700/80 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-700/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-white">
                        {item.question}
                      </span>
                    </div>
                    <span className="text-slate-400 shrink-0">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-700/60 bg-slate-850/40">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
