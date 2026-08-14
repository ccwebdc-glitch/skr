import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BRAND_CONFIG } from '../../data/config';
import { COUNTRIES } from '../../data/countries';
import { STATES } from '../../data/states';
import { COURSES } from '../../data/courses';
import { BrandLogo } from './BrandLogo';
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Award,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, navigateCountry, navigateState, navigateCourse, openLeadModal, openCallbackModal } = useNavigation();

  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-400 pt-16 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Trust Banner */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800/80 rounded-2xl p-6 sm:p-8 mb-16 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-rose-600/20 border border-rose-500/30 flex items-center justify-center text-rose-500 shrink-0">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Education Decisions Should Be Informed, Not Rushed.
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
                Over 25 years of personalized guidance. We don’t push students toward arbitrary institutions — we evaluate eligibility, transparent total costs, and authentic future scopes.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
            <button
              id="footer-trust-counselling-btn"
              onClick={() => openLeadModal({ source: 'Footer Banner CTA' })}
              className="w-full md:w-auto px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm transition-colors shadow-lg shadow-rose-600/30 cursor-pointer text-center"
            >
              Get Free Counselling
            </button>
            <button
              id="footer-trust-callback-btn"
              onClick={openCallbackModal}
              className="hidden sm:inline-block px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm transition-colors cursor-pointer border border-slate-700"
            >
              Request Callback
            </button>
          </div>
        </div>

        {/* 4 Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          {/* Column 1: Brand & Contact */}
          <div className="space-y-4">
            <button
              onClick={() => navigateTo('home')}
              className="text-left focus:outline-none group cursor-pointer"
              aria-label="EduMentro Home"
            >
              <BrandLogo theme="dark" size="md" />
            </button>
            <p className="text-xs text-slate-400 leading-relaxed">
              Premier Education Intelligence & Admission Guidance platform. Specialized counselling for MBBS in India & Abroad and top professional programs.
            </p>

            <div className="space-y-2.5 pt-2 text-xs">
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.address.fullFormatted}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-rose-500 shrink-0" />
                <a href={`tel:${BRAND_CONFIG.phoneClean}`} className="hover:text-white transition-colors">
                  {BRAND_CONFIG.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-rose-500 shrink-0" />
                <a href={`mailto:${BRAND_CONFIG.email}`} className="hover:text-white transition-colors">
                  {BRAND_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-slate-400">
                <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                <span>{BRAND_CONFIG.officeHours.weekdays}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  id="footer-link-home"
                  onClick={() => navigateTo('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home Overview
                </button>
              </li>
              <li>
                <button
                  id="footer-link-about"
                  onClick={() => navigateTo('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About EduMentro (25+ Years)
                </button>
              </li>
              <li>
                <button
                  id="footer-link-services"
                  onClick={() => navigateTo('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  8-Step Admission Services
                </button>
              </li>
              <li>
                <button
                  id="footer-link-parents"
                  onClick={() => navigateTo('parents')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 text-rose-400 font-semibold"
                >
                  <span>Parent Zone (Safety & Costs)</span>
                </button>
              </li>
              <li>
                <button
                  id="footer-link-students"
                  onClick={() => navigateTo('students')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Student Success Stories
                </button>
              </li>
              <li>
                <button
                  id="footer-link-faq"
                  onClick={() => navigateTo('faq')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Comprehensive FAQ Hub
                </button>
              </li>
              <li>
                <button
                  id="footer-link-contact"
                  onClick={() => navigateTo('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Kolkata Office
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Study Options (MBBS Abroad & India) */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              MBBS Opportunities
            </h4>
            <div className="space-y-3">
              <div>
                <span className="text-[11px] font-bold text-slate-300 block mb-1.5">MBBS Abroad</span>
                <ul className="space-y-1 text-xs">
                  {COUNTRIES.filter((c) => c.status === 'active').map((country) => (
                    <li key={country.slug}>
                      <button
                        onClick={() => navigateCountry(country.slug)}
                        className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <span>{country.flag}</span>
                        <span>MBBS in {country.countryName}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-slate-900">
                <span className="text-[11px] font-bold text-slate-300 block mb-1.5">MBBS India State Quotas</span>
                <div className="grid grid-cols-2 gap-1 text-[11px]">
                  {STATES.slice(0, 6).map((st) => (
                    <button
                      key={st.slug}
                      onClick={() => navigateState(st.slug)}
                      className="text-left hover:text-white transition-colors cursor-pointer truncate"
                    >
                      {st.stateName}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Professional Courses */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              Professional Programs
            </h4>
            <ul className="space-y-2 text-xs">
              {COURSES.map((crs) => (
                <li key={crs.slug}>
                  <button
                    onClick={() => navigateCourse(crs.slug)}
                    className="hover:text-white transition-colors cursor-pointer flex items-center justify-between w-full group"
                  >
                    <span className="truncate max-w-[170px]">{crs.courseName}</span>
                    <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-rose-400 transition-colors" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Regulatory & Medical Admission Compliance Notice (Prompt Mandate) */}
        <div className="py-6 border-b border-slate-800/80 text-[11px] text-slate-400 space-y-2">
          <div className="flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-slate-200">Statutory Transparency Disclaimer:</strong> {BRAND_CONFIG.legalDisclaimers.medicalAdmission} {BRAND_CONFIG.legalDisclaimers.financialEstimation}
            </p>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-400">
            © 2026 EduMentro. All rights reserved. Registered Office: Salt Lake, Kolkata, West Bengal.
          </p>

          <div className="flex items-center gap-6">
            <button
              onClick={() => navigateTo('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => navigateTo('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              onClick={() => navigateTo('disclaimer')}
              className="hover:text-white transition-colors cursor-pointer text-slate-400"
            >
              Medical Disclaimer
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
