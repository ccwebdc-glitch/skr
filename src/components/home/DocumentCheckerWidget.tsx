import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import {
  FileCheck2,
  CheckCircle2,
  Circle,
  Download,
  Printer,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

export const DocumentCheckerWidget: React.FC = () => {
  const { openLeadMagnetModal, openLeadModal } = useNavigation();

  const [category, setCategory] = useState<'MBBS Abroad' | 'MBBS India' | 'Professional Courses'>('MBBS Abroad');

  const documentsData = {
    'MBBS Abroad': [
      { id: 'ab1', name: 'Original 10th & 12th Mark Sheets & Passing Certificates', mandatory: true },
      { id: 'ab2', name: 'Valid International Passport (minimum 2 years validity)', mandatory: true },
      { id: 'ab3', name: 'NEET-UG Qualifying Scorecard (2024 / 2025 / 2026)', mandatory: true },
      { id: 'ab4', name: 'Passport Size Photographs with white background (35x45mm)', mandatory: true },
      { id: 'ab5', name: 'Ministry of External Affairs (MEA) Apostille / Attestation', mandatory: true },
      { id: 'ab6', name: 'DGHS Bangladesh Equivalence / Embassy Legalized Dossier', mandatory: false },
      { id: 'ab7', name: 'Medical Fitness Certificate including HIV & Chest X-Ray report', mandatory: true },
      { id: 'ab8', name: 'Parent Bank Statement & Sponsor Affidavit for Student Visa', mandatory: true }
    ],
    'MBBS India': [
      { id: 'in1', name: 'NEET-UG Official Admit Card & Rank Scorecard', mandatory: true },
      { id: 'in2', name: 'Class 10th Certificate for Date of Birth Verification', mandatory: true },
      { id: 'in3', name: 'Class 12th Mark Sheet & Migration Certificate', mandatory: true },
      { id: 'in4', name: 'State Domicile Certificate (Proforma A1/A2/B for West Bengal etc.)', mandatory: true },
      { id: 'in5', name: 'Category Certificate (OBC-A, OBC-B, SC, ST, EWS if applicable)', mandatory: false },
      { id: 'in6', name: 'Government ID Proof (Aadhaar Card / Voter Card)', mandatory: true },
      { id: 'in7', name: 'Medical Fitness Certificate by Registered Practitioner', mandatory: true }
    ],
    'Professional Courses': [
      { id: 'pc1', name: 'Class 10th & 12th Original Mark Sheets & Passing Certificate', mandatory: true },
      { id: 'pc2', name: 'Entrance Rank Card (WBJEE, JEE Main, JENPAS UG, WB JEPBN if applicable)', mandatory: false },
      { id: 'pc3', name: 'School Transfer Certificate (TC) & Character Certificate', mandatory: true },
      { id: 'pc4', name: 'Migration Certificate from Respective Board / Council', mandatory: true },
      { id: 'pc5', name: 'Aadhaar Card & Passport Size Photographs', mandatory: true },
      { id: 'pc6', name: 'Anti-Ragging Affidavits (Student & Parent)', mandatory: true }
    ]
  };

  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({
    ab1: true,
    ab3: true,
    in1: true,
    in2: true,
    pc1: true
  });

  const currentDocs = documentsData[category];
  const totalCount = currentDocs.length;
  const readyCount = currentDocs.filter((d) => checkedItems[d.id]).length;
  const progressPercent = Math.round((readyCount / totalCount) * 100);

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-wider border border-rose-200">
            <FileCheck2 className="w-3.5 h-3.5 text-rose-600" />
            <span>Document Readiness Checklist</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
            Do You Have Everything Ready?
          </h2>
          <p className="text-xs sm:text-base text-slate-600">
            Select your admission path to track your required certificates, attestations, and government filings.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
          {/* Category Tabs */}
          <div className="grid grid-cols-3 gap-2">
            {(['MBBS Abroad', 'MBBS India', 'Professional Courses'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  category === cat
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800">
                Documentation Status ({readyCount} of {totalCount} Completed)
              </span>
              <span className="font-black text-rose-600 font-mono">{progressPercent}% Ready</span>
            </div>
            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-500 to-emerald-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Checklist Items */}
          <div className="space-y-2.5">
            {currentDocs.map((doc) => {
              const isChecked = !!checkedItems[doc.id];
              return (
                <div
                  key={doc.id}
                  onClick={() => toggleItem(doc.id)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isChecked
                      ? 'bg-emerald-50/70 border-emerald-300 text-slate-900'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="shrink-0 text-emerald-600">
                      {isChecked ? (
                        <CheckCircle2 className="w-5 h-5 fill-emerald-100" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300" />
                      )}
                    </div>
                    <span className="text-xs sm:text-sm font-semibold">{doc.name}</span>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0 ${
                      doc.mandatory ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {doc.mandatory ? 'Mandatory' : 'Optional'}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Action Row */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              onClick={() =>
                openLeadMagnetModal(`Official 2026 ${category} Documentation Checklist`, 'checklist')
              }
              className="text-xs font-bold text-slate-700 hover:text-rose-600 flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4 text-rose-600" />
              <span>Download Printable Checklist (PDF)</span>
            </button>

            <button
              onClick={() =>
                openLeadModal({
                  category,
                  title: `Get Assistance for ${category} Documents & Attestations`,
                  source: 'Document Checker Widget'
                })
              }
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              Get Document Verification Help
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
