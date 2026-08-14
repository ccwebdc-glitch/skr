import React, { useState, useEffect } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BRAND_CONFIG } from '../../data/config';
import { COUNTRIES } from '../../data/countries';
import { STATES } from '../../data/states';
import { COURSES } from '../../data/courses';
import { BrandLogo } from './BrandLogo';
import {
  GraduationCap,
  Phone,
  Search,
  Menu,
  X,
  ChevronDown,
  Globe2,
  Building,
  BookOpen,
  Users,
  MessageSquare,
  Sparkles,
  ArrowRight,
  MapPin
} from 'lucide-react';

export const Header: React.FC = () => {
  const { state, navigateTo, navigateCountry, navigateState, navigateCourse, openSearch, openLeadModal, openCallbackModal } = useNavigation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: any, slug?: string) => {
    navigateTo(page, slug);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-2.5'
          : 'bg-white border-b border-slate-100 py-3.5'
      }`}
    >
      {/* Top micro banner for office & phone */}
      <div className="hidden lg:block bg-slate-900 text-slate-300 text-xs py-1.5 px-4 -mt-3.5 mb-2 font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span>Salt Lake, Kolkata (HA-112, Sec-3)</span>
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              25+ Years of Admissions Expertise
            </span>
          </div>

          <div className="flex items-center gap-5">
            <button
              id="topbar-callback-btn"
              onClick={openCallbackModal}
              className="text-xs hover:text-white transition-colors cursor-pointer text-rose-300 flex items-center gap-1"
            >
              <Phone className="w-3 h-3" />
              Request Callback
            </button>
            <span className="text-slate-600">|</span>
            <a
              id="topbar-phone-link"
              href={`tel:${BRAND_CONFIG.phoneClean}`}
              className="text-white hover:text-rose-300 transition-colors font-semibold flex items-center gap-1"
            >
              <span>Helpline:</span>
              <span className="text-rose-400">{BRAND_CONFIG.phone}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          {/* Brand Logo - Small with icon and complete EduMentro text on mobile, standard on desktop */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="focus:outline-none group cursor-pointer flex items-center shrink-0 min-w-0"
            aria-label="EduMentro Home"
          >
            {/* Small version for Mobile */}
            <div className="block sm:hidden">
              <BrandLogo size="xs" showSubtitle={false} />
            </div>
            {/* Standard Horizontal Brand Logo for Tablet & Desktop */}
            <div className="hidden sm:block">
              <BrandLogo size="md" />
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <button
              id="nav-home-btn"
              onClick={() => handleNavClick('home')}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                state.currentPage === 'home'
                  ? 'text-rose-600 bg-rose-50/70 font-semibold'
                  : 'text-slate-700 hover:text-rose-600 hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            {/* MBBS Abroad Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('mbbs-abroad')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                id="nav-mbbs-abroad-dropdown-btn"
                onClick={() => handleNavClick('mbbs-abroad')}
                className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center gap-1 transition-colors cursor-pointer ${
                  state.currentPage.startsWith('mbbs-abroad')
                    ? 'text-rose-600 bg-rose-50/70 font-semibold'
                    : 'text-slate-700 hover:text-rose-600 hover:bg-slate-50'
                }`}
              >
                <span>MBBS Abroad</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {activeDropdown === 'mbbs-abroad' && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                  <div className="px-3 py-2 border-b border-slate-100 mb-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Explore Destinations
                    </span>
                    <button
                      onClick={() => handleNavClick('mbbs-abroad')}
                      className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                    >
                      View All
                    </button>
                  </div>
                  <div className="space-y-1">
                    {COUNTRIES.filter((c) => c.status === 'active').map((country) => (
                      <button
                        key={country.slug}
                        id={`header-country-${country.slug}`}
                        onClick={() => {
                          navigateCountry(country.slug);
                          setActiveDropdown(null);
                        }}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-rose-50/60 transition-colors text-left group cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-xl">{country.flag}</span>
                          <div>
                            <p className="text-sm font-semibold text-slate-800 group-hover:text-rose-600">
                              MBBS in {country.countryName}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate max-w-[170px]">
                              {country.estimatedCostRange}
                            </p>
                          </div>
                        </div>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 group-hover:bg-rose-100 group-hover:text-rose-700">
                          {country.duration.split(' ')[0]} Yrs
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* MBBS India Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('mbbs-india')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                id="nav-mbbs-india-dropdown-btn"
                onClick={() => handleNavClick('mbbs-india')}
                className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center gap-1 transition-colors cursor-pointer ${
                  state.currentPage.startsWith('mbbs-india')
                    ? 'text-rose-600 bg-rose-50/70 font-semibold'
                    : 'text-slate-700 hover:text-rose-600 hover:bg-slate-50'
                }`}
              >
                <span>MBBS in India</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {activeDropdown === 'mbbs-india' && (
                <div className="absolute top-full left-0 w-96 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                  <div className="px-3 py-2 border-b border-slate-100 mb-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      State Quota & NEET Guidance
                    </span>
                    <button
                      onClick={() => handleNavClick('mbbs-india')}
                      className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                    >
                      All States
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1 max-h-72 overflow-y-auto pr-1">
                    {STATES.map((st) => (
                      <button
                        key={st.slug}
                        id={`header-state-${st.slug}`}
                        onClick={() => {
                          navigateState(st.slug);
                          setActiveDropdown(null);
                        }}
                        className="flex items-center gap-2 p-2 rounded-lg hover:bg-rose-50/60 text-left group cursor-pointer transition-colors"
                      >
                        <div className="w-2 h-2 rounded-full bg-rose-500 group-hover:scale-125 transition-transform" />
                        <div>
                          <span className="text-xs font-semibold text-slate-800 group-hover:text-rose-600 block truncate">
                            {st.stateName}
                          </span>
                          <span className="text-[10px] text-slate-400 block truncate">
                            {st.counsellingBody.split(' ')[0]}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Other Courses Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('courses')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                id="nav-courses-dropdown-btn"
                onClick={() => handleNavClick('courses')}
                className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center gap-1 transition-colors cursor-pointer ${
                  state.currentPage === 'courses' || state.currentPage === 'course-detail'
                    ? 'text-rose-600 bg-rose-50/70 font-semibold'
                    : 'text-slate-700 hover:text-rose-600 hover:bg-slate-50'
                }`}
              >
                <span>Other Courses</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {activeDropdown === 'courses' && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                  <div className="px-3 py-2 border-b border-slate-100 mb-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Professional Programs
                    </span>
                    <button
                      onClick={() => handleNavClick('courses')}
                      className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                    >
                      View All
                    </button>
                  </div>
                  <div className="space-y-1">
                    {COURSES.slice(0, 6).map((crs) => (
                      <button
                        key={crs.slug}
                        id={`header-course-${crs.slug}`}
                        onClick={() => {
                          navigateCourse(crs.slug);
                          setActiveDropdown(null);
                        }}
                        className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-rose-50/60 text-left group cursor-pointer transition-colors"
                      >
                        <span className="text-xs font-semibold text-slate-800 group-hover:text-rose-600 truncate max-w-[190px]">
                          {crs.courseName}
                        </span>
                        <span className="text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                          {crs.duration.split(' ')[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              id="nav-parents-btn"
              onClick={() => handleNavClick('parents')}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                state.currentPage === 'parents'
                  ? 'text-rose-600 bg-rose-50/70 font-semibold'
                  : 'text-slate-700 hover:text-rose-600 hover:bg-slate-50'
              }`}
            >
              Parent Zone
            </button>

            <button
              id="nav-students-btn"
              onClick={() => handleNavClick('students')}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                state.currentPage === 'students'
                  ? 'text-rose-600 bg-rose-50/70 font-semibold'
                  : 'text-slate-700 hover:text-rose-600 hover:bg-slate-50'
              }`}
            >
              Student Stories
            </button>

            <button
              id="nav-about-btn"
              onClick={() => handleNavClick('about')}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                state.currentPage === 'about'
                  ? 'text-rose-600 bg-rose-50/70 font-semibold'
                  : 'text-slate-700 hover:text-rose-600 hover:bg-slate-50'
              }`}
            >
              About Us
            </button>

            <button
              id="nav-contact-btn"
              onClick={() => handleNavClick('contact')}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                state.currentPage === 'contact'
                  ? 'text-rose-600 bg-rose-50/70 font-semibold'
                  : 'text-slate-700 hover:text-rose-600 hover:bg-slate-50'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Right Action buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger (⌘K) - Hidden on mobile, visible on desktop/tablet */}
            <button
              id="header-search-btn"
              onClick={openSearch}
              title="Search courses, countries, states (⌘K)"
              className="hidden md:flex p-2 sm:px-3 sm:py-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-xl items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4 text-slate-500" />
              <span className="inline">Search</span>
              <kbd className="inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white text-slate-500 rounded border border-slate-200 shadow-xs">
                ⌘K
              </kbd>
            </button>

            {/* Primary CTA: Counselling Button (Kept prominent on mobile and desktop) */}
            <button
              id="header-counselling-cta-btn"
              onClick={() => openLeadModal({ source: 'Header Main CTA' })}
              className="px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-700 hover:to-red-800 rounded-xl shadow-md shadow-rose-600/25 hover:shadow-lg hover:shadow-rose-600/35 transition-all transform active:scale-95 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-200" />
              <span className="hidden sm:inline">GET FREE COUNSELLING</span>
              <span className="inline sm:hidden">Counselling</span>
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer active:scale-95"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu & Overlay */}
      {mobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 top-[60px] bg-slate-900/60 backdrop-blur-xs z-40 animate-in fade-in duration-200"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="lg:hidden fixed inset-x-0 top-[60px] bg-white border-b border-slate-200 shadow-2xl p-4 max-h-[82vh] overflow-y-auto touch-scroll animate-in slide-in-from-top-2 duration-200 z-50 rounded-b-3xl">
            <div className="space-y-2 mb-4">
              {/* Quick Search Button in Drawer */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openSearch();
                }}
                className="w-full text-left px-3.5 py-2.5 text-xs font-semibold rounded-xl text-slate-700 bg-slate-100 hover:bg-slate-200/80 active:bg-slate-200 flex items-center justify-between transition-colors mb-2"
              >
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-slate-500" />
                  <span>Search courses, countries, states...</span>
                </div>
                <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white text-slate-500 rounded border border-slate-200 shadow-xs">
                  ⌘K
                </kbd>
              </button>

              <button
                onClick={() => handleNavClick('home')}
                className="w-full text-left px-3 py-2.5 text-sm font-bold rounded-xl text-slate-800 hover:bg-rose-50 hover:text-rose-600 active:bg-rose-100 flex items-center justify-between"
              >
                <span>Home</span>
                <span className="text-[10px] text-rose-600 font-extrabold uppercase bg-rose-50 px-2 py-0.5 rounded-md">EduMentro</span>
              </button>

              {/* MBBS Abroad Accordion */}
              <div className="border-t border-slate-100 pt-2">
                <div className="flex items-center justify-between px-3 py-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    MBBS Abroad
                  </span>
                  <button
                    onClick={() => handleNavClick('mbbs-abroad')}
                    className="text-[11px] font-bold text-rose-600 hover:underline"
                  >
                    View All Hub →
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5 mt-1 px-1">
                  {COUNTRIES.map((c) => (
                    <button
                      key={c.slug}
                      onClick={() => {
                        navigateCountry(c.slug);
                        setMobileMenuOpen(false);
                      }}
                      className="px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-rose-50 hover:text-rose-700 text-left flex items-center gap-1.5 transition-colors border border-slate-200/60"
                    >
                      <span>{c.flag}</span>
                      <span className="truncate">{c.countryName}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* MBBS India Accordion */}
              <div className="border-t border-slate-100 pt-2">
                <div className="flex items-center justify-between px-3 py-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    MBBS In India
                  </span>
                  <button
                    onClick={() => handleNavClick('mbbs-india')}
                    className="text-[11px] font-bold text-rose-600 hover:underline"
                  >
                    View All States →
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5 mt-1 px-1">
                  {STATES.map((s) => (
                    <button
                      key={s.slug}
                      onClick={() => {
                        navigateState(s.slug);
                        setMobileMenuOpen(false);
                      }}
                      className="px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-rose-50 hover:text-rose-700 text-left flex items-center gap-1.5 transition-colors border border-slate-200/60"
                    >
                      <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{s.stateName}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Professional Courses Accordion */}
              <div className="border-t border-slate-100 pt-2">
                <div className="flex items-center justify-between px-3 py-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Other Professional Courses
                  </span>
                  <button
                    onClick={() => handleNavClick('courses')}
                    className="text-[11px] font-bold text-rose-600 hover:underline"
                  >
                    All Courses →
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5 mt-1 px-1">
                  {COURSES.slice(0, 6).map((crs) => (
                    <button
                      key={crs.slug}
                      onClick={() => {
                        navigateCourse(crs.slug);
                        setMobileMenuOpen(false);
                      }}
                      className="px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-rose-50 hover:text-rose-700 text-left flex items-center gap-1.5 transition-colors border border-slate-200/60"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{crs.courseName.split('(')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Advisory & Trust */}
              <div className="border-t border-slate-100 pt-2 space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3">
                  Advisory & Support
                </span>
                <button
                  onClick={() => handleNavClick('parents')}
                  className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-rose-50 flex items-center gap-2 rounded-xl"
                >
                  <Users className="w-4 h-4 text-rose-500" />
                  <span>Parent Zone (Safety, Costs & Direct Fees)</span>
                </button>
                <button
                  onClick={() => handleNavClick('students')}
                  className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-rose-50 flex items-center gap-2 rounded-xl"
                >
                  <GraduationCap className="w-4 h-4 text-rose-500" />
                  <span>Student Success Stories</span>
                </button>
                <button
                  onClick={() => handleNavClick('services')}
                  className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-rose-50 flex items-center gap-2 rounded-xl"
                >
                  <BookOpen className="w-4 h-4 text-rose-500" />
                  <span>Our 8-Step Admission Journey</span>
                </button>
                <button
                  onClick={() => handleNavClick('faq')}
                  className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-rose-50 flex items-center gap-2 rounded-xl"
                >
                  <MessageSquare className="w-4 h-4 text-rose-500" />
                  <span>Frequently Asked Questions</span>
                </button>
                <button
                  onClick={() => handleNavClick('about')}
                  className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-rose-50 rounded-xl"
                >
                  About EduMentro (25+ Years Experience)
                </button>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-rose-50 rounded-xl"
                >
                  Contact & Salt Lake Kolkata Office
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-2 pb-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openLeadModal({ source: 'Mobile Drawer' });
                }}
                className="w-full py-3 text-center text-xs font-bold text-white bg-gradient-to-r from-rose-600 to-red-600 rounded-xl shadow-md cursor-pointer active:scale-98"
              >
                Book Free Counselling Session
              </button>
              <a
                href={`tel:${BRAND_CONFIG.phoneClean}`}
                className="w-full py-2.5 text-center text-xs font-semibold text-slate-800 bg-slate-100 rounded-xl flex items-center justify-center gap-2 active:bg-slate-200"
              >
                <Phone className="w-4 h-4 text-rose-600" />
                <span>Call Helpline: {BRAND_CONFIG.phone}</span>
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
