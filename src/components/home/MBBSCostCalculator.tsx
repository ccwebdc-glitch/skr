import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import {
  Calculator,
  IndianRupee,
  Sparkles,
  Building,
  Home,
  Utensils,
  Plane,
  FileCheck,
  ShieldCheck,
  Download
} from 'lucide-react';

interface CostBreakdown {
  countryName: string;
  currency: string;
  tuitionYearly: number; // in INR Lakhs
  hostelYearly: number;
  foodYearly: number;
  durationYears: number;
  oneTimeRegistrationAndVisa: number; // in INR Lakhs
  travelYearly: number;
}

const COST_DATA: { [key: string]: CostBreakdown } = {
  bangladesh: {
    countryName: 'Bangladesh',
    currency: 'USD & BDT',
    tuitionYearly: 5.5,
    hostelYearly: 0.6,
    foodYearly: 0.6,
    durationYears: 5,
    oneTimeRegistrationAndVisa: 1.5,
    travelYearly: 0.3
  },
  russia: {
    countryName: 'Russia',
    currency: 'RUB & USD',
    tuitionYearly: 3.8,
    hostelYearly: 0.5,
    foodYearly: 0.9,
    durationYears: 6,
    oneTimeRegistrationAndVisa: 2.0,
    travelYearly: 0.6
  },
  uzbekistan: {
    countryName: 'Uzbekistan',
    currency: 'USD',
    tuitionYearly: 2.8,
    hostelYearly: 0.4,
    foodYearly: 0.7,
    durationYears: 5,
    oneTimeRegistrationAndVisa: 1.8,
    travelYearly: 0.5
  },
  kyrgyzstan: {
    countryName: 'Kyrgyzstan',
    currency: 'USD',
    tuitionYearly: 2.4,
    hostelYearly: 0.4,
    foodYearly: 0.6,
    durationYears: 5,
    oneTimeRegistrationAndVisa: 1.5,
    travelYearly: 0.5
  },
  india_private: {
    countryName: 'India (Private State Quota)',
    currency: 'INR',
    tuitionYearly: 12.0,
    hostelYearly: 1.5,
    foodYearly: 0.8,
    durationYears: 4.5,
    oneTimeRegistrationAndVisa: 1.0,
    travelYearly: 0.2
  }
};

export const MBBSCostCalculator: React.FC = () => {
  const { openLeadMagnetModal, openLeadModal } = useNavigation();
  const [selectedDest, setSelectedDest] = useState<string>('bangladesh');
  const [hostelType, setHostelType] = useState<'Standard (2-3 sharing)' | 'Premium / Attached Bath'>('Standard (2-3 sharing)');
  const [includeMessFood, setIncludeMessFood] = useState(true);
  const [includeFlightVisits, setIncludeFlightVisits] = useState(true);

  const base = COST_DATA[selectedDest];

  const hostelMultiplier = hostelType === 'Premium / Attached Bath' ? 1.35 : 1.0;
  const totalTuition = base.tuitionYearly * base.durationYears;
  const totalHostel = base.hostelYearly * hostelMultiplier * base.durationYears;
  const totalFood = includeMessFood ? base.foodYearly * base.durationYears : 0;
  const totalTravel = includeFlightVisits ? base.travelYearly * base.durationYears : 0;
  const oneTimeDocs = base.oneTimeRegistrationAndVisa;

  const totalEstimate = totalTuition + totalHostel + totalFood + totalTravel + oneTimeDocs;

  return (
    <section id="cost-calculator-section" className="py-16 sm:py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5 text-rose-400" />
            <span>Budget Intelligence Simulator</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight font-display">
            Estimate Your MBBS Total Investment
          </h2>
          <p className="text-xs sm:text-base text-slate-300">
            Real education budgeting isn’t just tuition. Calculate complete 5 to 6-year commitments including university fees, hostel, Indian mess food, visas, and return flights.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Controls */}
          <div className="lg:col-span-7 bg-slate-800/80 rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-2xl space-y-5">
            {/* Step 1: Select Country */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2">
                1. Select Target Destination:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.entries(COST_DATA).map(([key, data]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedDest(key)}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all text-left cursor-pointer ${
                      selectedDest === key
                        ? 'border-rose-500 bg-rose-600/20 text-rose-300 shadow-md'
                        : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {data.countryName}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Hostel Comfort Level */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2">
                2. Campus Hostel Room Type:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['Standard (2-3 sharing)', 'Premium / Attached Bath'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setHostelType(type)}
                    className={`p-3 rounded-xl border text-xs font-semibold transition-all text-left cursor-pointer ${
                      hostelType === type
                        ? 'border-rose-500 bg-rose-600/20 text-rose-300 font-bold'
                        : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Toggles for Food and Flights */}
            <div className="space-y-3 pt-2">
              <label className="block text-xs font-bold text-slate-300">
                3. Living Add-ons & Travel:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeMessFood}
                    onChange={(e) => setIncludeMessFood(e.target.checked)}
                    className="w-4 h-4 text-rose-600 rounded-md focus:ring-rose-500 accent-rose-600"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-white block">Indian Mess Food</span>
                    <span className="text-[10px] text-slate-400">Breakfast, Lunch & Dinner</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeFlightVisits}
                    onChange={(e) => setIncludeFlightVisits(e.target.checked)}
                    className="w-4 h-4 text-rose-600 rounded-md focus:ring-rose-500 accent-rose-600"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-white block">Annual Vacation Flights</span>
                    <span className="text-[10px] text-slate-400">1 round-trip visit per year</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-700/80 text-[11px] text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Calculated at current exchange rates & university published tuition bands.</span>
            </div>
          </div>

          {/* Right Column: Estimated Total Sheet */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 sm:p-8 border border-rose-500/30 shadow-2xl space-y-6">
            <div>
              <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                {base.countryName} ({base.durationYears} Years Total)
              </span>
              <h3 className="text-3xl sm:text-4xl font-black text-white mt-1 font-display">
                ≈ ₹{totalEstimate.toFixed(1)} Lakhs
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Estimated comprehensive 5 to 6-year investment range (Tuition + Living).
              </p>
            </div>

            {/* Itemized Breakdown List */}
            <div className="space-y-2.5 pt-4 border-t border-slate-700 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Building className="w-3.5 h-3.5 text-rose-400" />
                  <span>Total Tuition Fees ({base.durationYears} Yrs):</span>
                </span>
                <span className="font-bold text-white">₹{totalTuition.toFixed(1)}L</span>
              </div>

              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Home className="w-3.5 h-3.5 text-sky-400" />
                  <span>Hostel & Accommodation:</span>
                </span>
                <span className="font-bold text-white">₹{totalHostel.toFixed(1)}L</span>
              </div>

              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Utensils className="w-3.5 h-3.5 text-amber-400" />
                  <span>Mess & Food Estimates:</span>
                </span>
                <span className="font-bold text-white">
                  {includeMessFood ? `₹${totalFood.toFixed(1)}L` : 'Self Arranged'}
                </span>
              </div>

              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Govt. Equivalence, Visa & Attestation:</span>
                </span>
                <span className="font-bold text-white">₹{oneTimeDocs.toFixed(1)}L</span>
              </div>

              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Plane className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Flights & Annual Travel:</span>
                </span>
                <span className="font-bold text-white">
                  {includeFlightVisits ? `₹${totalTravel.toFixed(1)}L` : 'Excluded'}
                </span>
              </div>
            </div>

            {/* Call to actions */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() =>
                  openLeadMagnetModal(
                    `Detailed ${base.countryName} MBBS Cost Sheet (Line-Item PDF)`,
                    'cost-sheet'
                  )
                }
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Get Detailed College-Wise Fee PDF</span>
              </button>

              <button
                onClick={() =>
                  openLeadModal({
                    category: 'MBBS Abroad',
                    preferred: `MBBS in ${base.countryName}`,
                    title: `Review ${base.countryName} Financial Plan with Advisor`
                  })
                }
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-colors cursor-pointer"
              >
                Talk to Advisor About Installments & Forex
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
