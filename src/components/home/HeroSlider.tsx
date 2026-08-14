import React, { useState, useEffect, useRef } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  Globe2,
  Stethoscope,
  BookOpen,
  GraduationCap
} from 'lucide-react';

interface SlideData {
  id: number;
  category: string;
  badgeIcon: any;
  headline: string;
  subheadline: string;
  primaryCtaText: string;
  primaryAction: () => void;
  secondaryCtaText: string;
  secondaryAction: () => void;
  bgImage: string;
  statsPill: string;
}

export const HeroSlider: React.FC = () => {
  const { navigateTo, navigateCountry, openLeadModal } = useNavigation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slides: SlideData[] = [
    {
      id: 1,
      category: 'MBBS IN INDIA',
      badgeIcon: Stethoscope,
      headline: 'Your Medical Career Starts With The Right Choice.',
      subheadline:
        'Explore medical education opportunities across India with expert NEET counselling, state quota guidance, verified college shortlisting and strategic admission support.',
      primaryCtaText: 'Explore MBBS in India',
      primaryAction: () => navigateTo('mbbs-india'),
      secondaryCtaText: 'Check My Options',
      secondaryAction: () => openLeadModal({ category: 'MBBS India', title: 'Check MBBS in India Options' }),
      bgImage: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1800&q=80',
      statsPill: 'State Quota & NEET Rank Guidance'
    },
    {
      id: 2,
      category: 'MBBS ABROAD',
      badgeIcon: Globe2,
      headline: 'Your MBBS Dream Can Go Beyond Borders.',
      subheadline:
        'Explore accredited international medical universities in Bangladesh, Russia, Uzbekistan, and Kyrgyzstan with transparent fee structures, NMC compliance, and complete documentation guidance.',
      primaryCtaText: 'Explore MBBS Abroad',
      primaryAction: () => navigateTo('mbbs-abroad'),
      secondaryCtaText: 'Compare Countries',
      secondaryAction: () => {
        const el = document.getElementById('country-comparison-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else navigateTo('mbbs-abroad');
      },
      bgImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1800&q=80',
      statsPill: 'WHO & NMC Compliant Medical Universities'
    },
    {
      id: 3,
      category: 'OTHER PROFESSIONAL COURSES',
      badgeIcon: BookOpen,
      headline: 'Your Career. Your Course. Your Future.',
      subheadline:
        'Explore B.Tech Engineering (AI/ML, CSE), B.Sc Nursing, Pharmacy (B.Pharm), Physiotherapy (BPT), BDS, BAMS, Hotel Management, and Polytechnic programs across top accredited campuses.',
      primaryCtaText: 'Explore Courses',
      primaryAction: () => navigateTo('courses'),
      secondaryCtaText: 'Find My Course',
      secondaryAction: () => {
        const el = document.getElementById('course-finder-quiz-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else navigateTo('courses');
      },
      bgImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=80',
      statsPill: 'High Placement & Global Career Trajectories'
    },
    {
      id: 4,
      category: 'STUDY ADVISORY & PROFILE MATCHING',
      badgeIcon: GraduationCap,
      headline: 'Don’t Just Choose a Course. Choose The Right Future.',
      subheadline:
        'Get personalized counselling based on your academic score, NEET rank, career ambitions, and family financial comfort from our senior advisory team in Salt Lake, Kolkata.',
      primaryCtaText: 'Find My Best Option',
      primaryAction: () => openLeadModal({ category: 'Not Sure / Needs Guidance', title: 'Find My Best Higher Education Option' }),
      secondaryCtaText: 'Talk to a Counsellor',
      secondaryAction: () => openLeadModal({ source: 'Hero Slide 4 CTA' }),
      bgImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1800&q=80',
      statsPill: '25+ Years of Honest, Parent-Inclusive Counselling'
    }
  ];

  // Autoplay timer
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) {
      // Swiped left -> next
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    } else if (diff < -50) {
      // Swiped right -> prev
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    }
    touchStartX.current = null;
  };

  const slide = slides[currentSlide];
  const BadgeIcon = slide.badgeIcon;

  return (
    <section
      id="hero-slider-section"
      className="relative w-full overflow-hidden bg-slate-950 text-white min-h-[540px] sm:min-h-[580px] lg:min-h-[620px] flex items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Images with Crossfade and Overlay */}
      {slides.map((s, index) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={s.bgImage}
            alt={s.headline}
            className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-10000"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
          {/* Deep Navy/Black Gradient Overlay for Crisp Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-900/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
        </div>
      ))}

      {/* Slide Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 w-full max-w-full">
        <div className="max-w-3xl space-y-4 sm:space-y-6">
          {/* Category Badge & Trust Pill */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-600/90 text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-lg shadow-rose-600/30 backdrop-blur-xs">
              <BadgeIcon className="w-3.5 h-3.5" />
              <span>{slide.category}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-slate-300 text-[11px] sm:text-xs font-medium backdrop-blur-xs">
              <Award className="w-3.5 h-3.5 text-rose-400" />
              <span>{slide.statsPill}</span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.18] sm:leading-[1.12] font-display break-words">
            {slide.headline}
          </h1>

          {/* Subheadline */}
          <p className="text-xs sm:text-base md:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
            {slide.subheadline}
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col xs:flex-row items-stretch xs:items-center gap-2.5 sm:gap-4">
            <button
              id={`hero-primary-cta-${slide.id}`}
              onClick={slide.primaryAction}
              className="px-5 py-3 sm:px-7 sm:py-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-700 hover:to-red-800 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-xl shadow-rose-600/35 hover:shadow-2xl transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer text-center"
            >
              <span>{slide.primaryCtaText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id={`hero-secondary-cta-${slide.id}`}
              onClick={slide.secondaryAction}
              className="px-4 py-3 sm:px-6 sm:py-4 rounded-xl sm:rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm border border-slate-700 hover:border-slate-500 backdrop-blur-sm transition-all cursor-pointer text-center"
            >
              <span>{slide.secondaryCtaText}</span>
            </button>
          </div>

          {/* Micro Trust Guarantee */}
          <div className="pt-1 flex flex-wrap items-center gap-2 sm:gap-4 text-[11px] sm:text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Transparent Fee Estimates</span>
            </span>
            <span className="text-slate-600">•</span>
            <span>Parent-First Counselling</span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="hidden sm:inline">Kolkata Registered Office</span>
          </div>
        </div>
      </div>

      {/* Slide Navigation Controls */}
      <div className="absolute z-20 bottom-4 sm:bottom-6 right-3 sm:right-8 flex items-center gap-2 sm:gap-3">
        {/* Left Arrow */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700 flex items-center justify-center transition-all cursor-pointer active:scale-95"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Slide Indicators */}
        <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-xs">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 sm:h-2 rounded-full transition-all cursor-pointer ${
                idx === currentSlide ? 'w-5 sm:w-7 bg-rose-500' : 'w-1.5 sm:w-2 bg-slate-600 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700 flex items-center justify-center transition-all cursor-pointer active:scale-95"
          aria-label="Next slide"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    </section>
  );
};
