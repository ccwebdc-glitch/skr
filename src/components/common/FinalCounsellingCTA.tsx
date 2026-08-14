import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BRAND_CONFIG } from '../../data/config';
import { MessageSquareText, MessageCircle, Phone, Award, ShieldCheck, Sparkles } from 'lucide-react';

interface FinalCounsellingCTAProps {
  title?: string;
  subtitle?: string;
  category?: string;
  preferred?: string;
}

export const FinalCounsellingCTA: React.FC<FinalCounsellingCTAProps> = ({
  title = 'Your Career Decision Starts With One Conversation.',
  subtitle = 'Tell us about your goals, academic profile, NEET score, and family budget. Our senior counselling team in Salt Lake, Kolkata will help you understand every verified option available to you.',
  category,
  preferred
}) => {
  const { openLeadModal } = useNavigation();

  return (
    <section className="bg-slate-900 text-white py-16 sm:py-20 border-t border-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4 text-rose-400" />
            <span>25+ Years of Dedicated Guidance</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            {title}
          </h2>

          <p className="text-xs sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => openLeadModal({ category, preferred, title, source: 'Final Page CTA' })}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-700 hover:to-red-800 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-rose-600/35 hover:shadow-2xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-rose-200" />
              <span>GET FREE COUNSELLING</span>
            </button>

            <a
              href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=Hi%20EduMentro%2C%20I%20would%20like%20to%20speak%20to%20a%20senior%20education%20counsellor.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WHATSAPP US DIRECTLY</span>
            </a>
          </div>

          {/* Trust points */}
          <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-400">
            <div className="flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>No Hidden Fees & Transparent Estimates</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Phone className="w-4 h-4 text-rose-400" />
              <span>Direct Salt Lake Kolkata Office Support</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <MessageSquareText className="w-4 h-4 text-sky-400" />
              <span>Parent-Inclusive Guidance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
