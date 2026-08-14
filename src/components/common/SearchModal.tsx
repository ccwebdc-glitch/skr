import React, { useState, useEffect, useRef } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { COUNTRIES } from '../../data/countries';
import { STATES } from '../../data/states';
import { COURSES } from '../../data/courses';
import { FAQS } from '../../data/faqs';
import {
  Search,
  X,
  Globe2,
  MapPin,
  BookOpen,
  HelpCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, closeSearch, navigateCountry, navigateState, navigateCourse, navigateTo } = useNavigation();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const normalizedQuery = query.toLowerCase().trim();

  // Search Countries
  const matchingCountries = COUNTRIES.filter(
    (c) =>
      c.countryName.toLowerCase().includes(normalizedQuery) ||
      c.tagline.toLowerCase().includes(normalizedQuery) ||
      c.shortDescription.toLowerCase().includes(normalizedQuery) ||
      c.universities.some((u) => u.name.toLowerCase().includes(normalizedQuery))
  );

  // Search States
  const matchingStates = STATES.filter(
    (s) =>
      s.stateName.toLowerCase().includes(normalizedQuery) ||
      s.counsellingBody.toLowerCase().includes(normalizedQuery) ||
      s.keyColleges.some((k) => k.name.toLowerCase().includes(normalizedQuery))
  );

  // Search Courses
  const matchingCourses = COURSES.filter(
    (crs) =>
      crs.courseName.toLowerCase().includes(normalizedQuery) ||
      crs.shortDescription.toLowerCase().includes(normalizedQuery) ||
      crs.category.toLowerCase().includes(normalizedQuery) ||
      crs.careerOptions.some((co) => co.toLowerCase().includes(normalizedQuery))
  );

  // Search FAQs
  const matchingFaqs = FAQS.filter(
    (f) =>
      f.question.toLowerCase().includes(normalizedQuery) ||
      f.answer.toLowerCase().includes(normalizedQuery) ||
      f.category.toLowerCase().includes(normalizedQuery)
  );

  const totalResults =
    matchingCountries.length + matchingStates.length + matchingCourses.length + matchingFaqs.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-2 sm:p-6 md:p-20 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-2xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[88vh] sm:max-h-[85vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-3 sm:p-4 border-b border-slate-100 flex items-center gap-2 sm:gap-3 bg-slate-50/70">
          <Search className="w-5 h-5 text-rose-600 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search countries, states, courses (Nursing, B.Tech), FAQs..."
            className="w-full bg-transparent text-sm sm:text-base font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            onClick={closeSearch}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer active:scale-95"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="p-3 sm:p-4 overflow-y-auto touch-scroll space-y-4 sm:space-y-6 flex-1">
          {!query && (
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {['MBBS in Bangladesh', 'Russia Medical Colleges', 'West Bengal NEET Counselling', 'B.Sc. Nursing Scope', 'Uzbekistan NMC Compliance', 'Engineering Admissions', 'Parent Safety FAQs'].map(
                    (term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term.split(' ')[0])}
                        className="text-xs font-medium px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 transition-colors text-slate-700 cursor-pointer"
                      >
                        {term}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="p-3 bg-rose-50/60 rounded-xl border border-rose-100 text-xs text-slate-600 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-rose-600 shrink-0" />
                <span>
                  Tip: Use <kbd className="font-mono bg-white px-1 py-0.5 rounded border border-rose-200">⌘K</kbd> anywhere on the site to quickly search.
                </span>
              </div>
            </div>
          )}

          {query && totalResults === 0 && (
            <div className="text-center py-10 text-slate-500">
              <HelpCircle className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              <p className="font-semibold text-slate-800">No matching results found</p>
              <p className="text-xs text-slate-400 mt-1">
                Try searching for general terms like &quot;MBBS&quot;, &quot;NEET&quot;, &quot;Russia&quot;, or &quot;Nursing&quot;.
              </p>
            </div>
          )}

          {/* Matching Countries */}
          {matchingCountries.length > 0 && (
            <div>
              <p className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Globe2 className="w-3.5 h-3.5" />
                <span>MBBS Abroad Destinations ({matchingCountries.length})</span>
              </p>
              <div className="space-y-1.5">
                {matchingCountries.map((c) => (
                  <button
                    key={c.slug}
                    onClick={() => {
                      navigateCountry(c.slug);
                      closeSearch();
                    }}
                    className="w-full p-2.5 rounded-xl hover:bg-rose-50/70 border border-slate-100 hover:border-rose-200 transition-all text-left flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{c.flag}</span>
                      <div>
                        <p className="text-sm font-bold text-slate-900 group-hover:text-rose-600">
                          MBBS in {c.countryName}
                        </p>
                        <p className="text-xs text-slate-500 line-clamp-1">{c.tagline}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-rose-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matching Courses */}
          {matchingCourses.length > 0 && (
            <div>
              <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Professional Courses ({matchingCourses.length})</span>
              </p>
              <div className="space-y-1.5">
                {matchingCourses.map((crs) => (
                  <button
                    key={crs.slug}
                    onClick={() => {
                      navigateCourse(crs.slug);
                      closeSearch();
                    }}
                    className="w-full p-2.5 rounded-xl hover:bg-indigo-50/70 border border-slate-100 hover:border-indigo-200 transition-all text-left flex items-center justify-between group cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600">
                          {crs.courseName}
                        </p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
                          {crs.duration}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{crs.shortDescription}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matching States */}
          {matchingStates.length > 0 && (
            <div>
              <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>MBBS India State Quotas ({matchingStates.length})</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {matchingStates.map((st) => (
                  <button
                    key={st.slug}
                    onClick={() => {
                      navigateState(st.slug);
                      closeSearch();
                    }}
                    className="p-2.5 rounded-xl hover:bg-emerald-50/70 border border-slate-100 hover:border-emerald-200 transition-all text-left group cursor-pointer"
                  >
                    <p className="text-sm font-bold text-slate-900 group-hover:text-emerald-700">
                      {st.stateName}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{st.counsellingBody}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matching FAQs */}
          {matchingFaqs.length > 0 && (
            <div>
              <p className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Frequently Asked Questions ({matchingFaqs.length})</span>
              </p>
              <div className="space-y-2">
                {matchingFaqs.slice(0, 4).map((f) => (
                  <div
                    key={f.id}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-left"
                  >
                    <p className="text-xs font-bold text-slate-900">{f.question}</p>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{f.answer}</p>
                  </div>
                ))}
                {matchingFaqs.length > 4 && (
                  <button
                    onClick={() => {
                      navigateTo('faq');
                      closeSearch();
                    }}
                    className="text-xs font-bold text-rose-600 hover:underline pt-1 block cursor-pointer"
                  >
                    View all {matchingFaqs.length} FAQs →
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-100 text-slate-500 text-xs flex items-center justify-between border-t border-slate-200">
          <span>Search EduMentro Platform</span>
          <span className="hidden sm:inline">Press ESC to close</span>
        </div>
      </div>
    </div>
  );
};
