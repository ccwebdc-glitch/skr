import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BRAND_CONFIG } from '../../data/config';
import { COUNTRIES } from '../../data/countries';
import { STATES } from '../../data/states';
import { COURSES } from '../../data/courses';
import { MessageCircle, X } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const { state } = useNavigation();
  const [showTooltip, setShowTooltip] = useState(true);

  // Dynamic context-aware messaging
  const getContextMessage = () => {
    if (state.currentPage === 'mbbs-abroad-country' && state.countrySlug) {
      const country = COUNTRIES.find((c) => c.slug === state.countrySlug);
      const name = country ? country.countryName : 'Abroad';
      return {
        label: `Ask about MBBS in ${name}`,
        query: `Hi EduMentro team, I am interested in exploring MBBS opportunities in ${name}. Please guide me on eligibility, universities, and fee structure.`
      };
    }

    if (state.currentPage === 'mbbs-abroad') {
      return {
        label: 'Ask about MBBS Abroad',
        query: 'Hi EduMentro team, I want to compare MBBS abroad options (Bangladesh, Russia, Uzbekistan, etc.) for my profile.'
      };
    }

    if (state.currentPage === 'mbbs-india-state' && state.stateSlug) {
      const st = STATES.find((s) => s.slug === state.stateSlug);
      const name = st ? st.stateName : 'India';
      return {
        label: `Ask about MBBS in ${name}`,
        query: `Hi EduMentro, I need guidance regarding MBBS state quota and college options in ${name}.`
      };
    }

    if (state.currentPage === 'mbbs-india') {
      return {
        label: 'Ask about NEET Counselling in India',
        query: 'Hi EduMentro, I need expert guidance for NEET UG counselling and medical college choice filling in India.'
      };
    }

    if (state.currentPage === 'course-detail' && state.courseSlug) {
      const crs = COURSES.find((c) => c.slug === state.courseSlug);
      const name = crs ? crs.courseName : 'Professional Courses';
      return {
        label: `Find My Path in ${name.split(' ')[0]}`,
        query: `Hi EduMentro, I am interested in admission guidance for ${name}.`
      };
    }

    if (state.currentPage === 'parents') {
      return {
        label: 'Parent Advisory Desk',
        query: 'Hi EduMentro, I am a parent and would like to discuss university recognition, hostel security, and total costs.'
      };
    }

    return {
      label: 'Chat with Senior Advisor',
      query: 'Hello EduMentro, I am looking for personalized higher education and admission guidance.'
    };
  };

  const contextInfo = getContextMessage();
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(contextInfo.query)}`;

  return (
    <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end group">
      {/* Contextual Speech Bubble */}
      {showTooltip && (
        <div className="flex items-center gap-2 mb-2 bg-white text-slate-800 text-xs font-semibold px-3.5 py-2 rounded-2xl shadow-xl border border-slate-100 animate-in fade-in slide-in-from-bottom-2 duration-200 max-w-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span className="truncate">{contextInfo.label}</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-slate-400 hover:text-slate-600 ml-1 p-0.5 cursor-pointer"
            aria-label="Dismiss tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Button with Touch-Optimized Hit Target */}
      <a
        id="floating-whatsapp-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/35 hover:shadow-2xl hover:shadow-emerald-500/50 flex items-center justify-center transition-all transform hover:scale-105 active:scale-90 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="sr-only">Chat on WhatsApp</span>
      </a>
    </div>
  );
};
