import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { FAQS } from '../../data/faqs';
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const HomeFAQ: React.FC = () => {
  const { navigateTo, openLeadModal } = useNavigation();
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id || null);

  // Top 6 general high-value questions
  const topFaqs = FAQS.slice(0, 6);

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 text-rose-600" />
              <span>Clarity & Answers</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-base text-slate-600">
              Clear, transparent answers regarding NEET cutoffs, NMC compliance, fee structures, and application timelines.
            </p>
          </div>

          <button
            onClick={() => navigateTo('faq')}
            className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm border border-slate-200 shadow-xs flex items-center gap-2 cursor-pointer transition-colors self-start md:self-auto"
          >
            <span>View All 30+ FAQs</span>
            <ArrowRight className="w-4 h-4 text-rose-600" />
          </button>
        </div>

        <div className="max-w-4xl mx-auto space-y-3">
          {topFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <span className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                    {faq.question}
                  </span>
                  <span className="text-slate-400 shrink-0">
                    {isOpen ? <ChevronUp className="w-5 h-5 text-rose-600" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <p className="text-xs text-slate-500 mb-3">
            Have a specific scenario not answered here?
          </p>
          <button
            onClick={() => openLeadModal({ source: 'Home FAQ Desk' })}
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors cursor-pointer inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-rose-400" />
            <span>Ask Our Senior Counselling Team</span>
          </button>
        </div>
      </div>
    </section>
  );
};
