import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BRAND_CONFIG } from '../../data/config';
import { Phone, MessageCircle, Sparkles } from 'lucide-react';

export const MobileStickyBar: React.FC = () => {
  const { openLeadModal } = useNavigation();

  return (
    <div
      id="mobile-sticky-cta-bar"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-3 py-2 shadow-2xl safe-area-pb"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          id="mobile-bar-call-btn"
          href={`tel:${BRAND_CONFIG.phoneClean}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold transition-colors active:scale-95 text-center"
        >
          <Phone className="w-4 h-4 text-slate-700 mb-0.5" />
          <span>Call</span>
        </a>

        <a
          id="mobile-bar-whatsapp-btn"
          href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=Hi%20EduMentro%2C%20I%20need%20admission%20counselling%20guidance.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-bold transition-colors active:scale-95 text-center border border-emerald-200"
        >
          <MessageCircle className="w-4 h-4 text-emerald-600 mb-0.5" />
          <span>WhatsApp</span>
        </a>

        <button
          id="mobile-bar-counselling-btn"
          onClick={() => openLeadModal({ source: 'Mobile Sticky Bar' })}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 text-white text-[11px] font-extrabold transition-all shadow-md shadow-rose-600/30 active:scale-95 text-center cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-rose-200 mb-0.5" />
          <span className="truncate w-full px-0.5">Counselling</span>
        </button>
      </div>
    </div>
  );
};
