import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { FAQS } from '../data/faqs';
import {
  HelpCircle,
  Search,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Building,
  GraduationCap
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { UniversalCTA } from '../components/common/UniversalCTA';
import { FinalCounsellingCTA } from '../components/common/FinalCounsellingCTA';

export const FAQPage: React.FC = () => {
  const { openLeadModal } = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id || null);

  const categories = [
    'All',
    'General',
    'MBBS Abroad',
    'MBBS India',
    'NEET Counselling',
    'Documentation & Visa',
    'Parents & Safety',
    'Cost & Loans'
  ];

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full bg-white">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={[{ label: 'Home', page: 'home' }, { label: 'Knowledge Base & FAQs' }]} />

          <div className="max-w-3xl space-y-4 mt-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 text-rose-400" />
              <span>Fact-Checked Intelligence Center</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
              Frequently Asked Questions & Advisory FAQs
            </h1>

            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
              Find transparent, regulatory-compliant answers to your most pressing questions about NEET cutoffs, NMC FMGL rules, foreign university accreditations, and parent security.
            </p>
          </div>
        </div>
      </section>

      {/* Filter and FAQ Accordion */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search across all 30+ questions (e.g. NMC rules, Bangladesh fees, NEET cutoffs)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-white rounded-2xl border border-slate-200 text-sm font-semibold text-slate-800 shadow-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600 focus:outline-hidden"
            />
          </div>

          {/* Categories pill bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-3 pt-2">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/80 transition-colors"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 block">
                          {faq.category}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                          {faq.question}
                        </span>
                      </div>
                      <span className="text-slate-400 shrink-0">
                        {isOpen ? <ChevronUp className="w-5 h-5 text-rose-600" /> : <ChevronDown className="w-5 h-5" />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-3">
                <HelpCircle className="w-10 h-10 text-slate-300 mx-auto" />
                <h4 className="text-base font-bold text-slate-800">No matching questions found</h4>
                <p className="text-xs text-slate-500">
                  Try searching with different keywords or connect directly with our senior counselling desk.
                </p>
                <button
                  onClick={() => openLeadModal({ source: 'FAQ Empty Search' })}
                  className="mt-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Ask an Advisor Directly</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Ask a question desk */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
            Still Have an Unanswered Query?
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            Our Senior Counsellors Are Here to Help
          </h2>
          <p className="text-xs sm:text-base text-slate-600 max-w-xl mx-auto">
            Get personalized guidance for your specific Class 12 board, NEET percentile, domicile category, or family financial requirements.
          </p>
          <div className="pt-2">
            <button
              onClick={() => openLeadModal({ source: 'FAQ Bottom Desk' })}
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm cursor-pointer inline-flex items-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-rose-400" />
              <span>Request Direct Callback from Senior Faculty</span>
            </button>
          </div>
        </div>
      </section>

      <FinalCounsellingCTA />
    </div>
  );
};
