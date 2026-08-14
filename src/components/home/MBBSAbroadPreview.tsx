import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { COUNTRIES } from '../../data/countries';
import {
  Globe2,
  Clock,
  IndianRupee,
  ShieldCheck,
  Building,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const MBBSAbroadPreview: React.FC = () => {
  const { navigateCountry, navigateTo, openLeadMagnetModal } = useNavigation();
  const activeCountries = COUNTRIES.filter((c) => c.status === 'active');

  return (
    <section id="mbbs-abroad-section" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
              <Globe2 className="w-3.5 h-3.5 text-rose-600" />
              <span>International Medical Education</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
              Explore MBBS Abroad
            </h2>
            <p className="text-xs sm:text-base text-slate-600">
              Government-recognized medical universities with English-medium instruction, high clinical patient exposure, and full compliance with National Medical Commission (NMC) regulations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => openLeadMagnetModal('MBBS Abroad Country Comparison Guide', 'country-guide')}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-rose-50 text-rose-600 font-bold text-xs sm:text-sm border border-rose-200 shadow-xs flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>Download Comparison Guide (PDF)</span>
            </button>
            <button
              onClick={() => navigateTo('mbbs-abroad')}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>All Countries</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active Country Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activeCountries.map((country) => (
            <div
              key={country.slug}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-2xl hover:border-rose-300 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Hero Thumbnail */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={country.heroImage}
                    alt={`MBBS in ${country.countryName}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                  {/* Flag & Name on Image */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl drop-shadow-md">{country.flag}</span>
                      <h3 className="text-lg font-black tracking-tight">{country.countryName}</h3>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
                      {country.intake.split(' ')[0]} Intake
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-3">
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {country.tagline}
                  </p>

                  {/* Quick Spec Pills */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <Clock className="w-3.5 h-3.5 text-rose-500" />
                        <span>Duration:</span>
                      </span>
                      <span className="font-bold text-slate-800">{country.duration.split('(')[0]}</span>
                    </div>

                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <IndianRupee className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Total Package:</span>
                      </span>
                      <span className="font-bold text-emerald-700 text-right text-[11px]">
                        {country.estimatedCostRange.split('(')[0]}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <ShieldCheck className="w-3.5 h-3.5 text-sky-500" />
                        <span>Recognition:</span>
                      </span>
                      <span className="font-medium text-slate-700 text-[11px]">WHO / NMC Compliant</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Action */}
              <div className="p-5 pt-0">
                <button
                  id={`home-view-country-${country.slug}`}
                  onClick={() => navigateCountry(country.slug)}
                  className="w-full py-2.5 rounded-xl bg-slate-900 group-hover:bg-rose-600 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <span>VIEW {country.countryName.toUpperCase()}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
