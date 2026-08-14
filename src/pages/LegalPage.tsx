import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { BRAND_CONFIG } from '../data/config';
import { ShieldCheck, Scale, FileText } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'disclaimer';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const getTitle = () => {
    switch (type) {
      case 'privacy':
        return 'Privacy Policy';
      case 'terms':
        return 'Terms of Service';
      case 'disclaimer':
        return 'Regulatory & Admission Disclaimer';
    }
  };

  return (
    <div className="w-full bg-white py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ label: 'Home', page: 'home' }, { label: getTitle() }]} />

        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
            Legal & Compliance Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-display">
            {getTitle()}
          </h1>
          <p className="text-xs text-slate-400">
            Last Updated: January 2026 • Registered Address: {BRAND_CONFIG.address.fullFormatted}
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 space-y-6 leading-relaxed border-t border-slate-200 pt-6">
          {type === 'privacy' && (
            <>
              <p>
                EduMentro ("we," "us," or "our") values the privacy of every student, parent, and website visitor. This Privacy Policy outlines our data collection, usage, and storage protocols when you interact with our platform, calculate fees, submit callback requests, or download brochures.
              </p>

              <h3 className="text-base font-bold text-slate-900">1. Information We Collect</h3>
              <p>
                We collect personal information voluntarily provided by you, including your name, contact phone number, email address, NEET percentile/rank, Class 10/12 board marks, state domicile, and country/course preferences.
              </p>

              <h3 className="text-base font-bold text-slate-900">2. How We Use Your Information</h3>
              <p>
                Your information is strictly utilized to:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Provide accurate college eligibility assessments and cutoff simulations.</li>
                <li>Facilitate direct 1-on-1 admission counselling via phone, video, or in-person meetings.</li>
                <li>Send requested university brochures, syllabus PDFs, and fee matrices.</li>
                <li>Update you regarding vital state counselling timelines and mop-up rounds.</li>
              </ul>

              <h3 className="text-base font-bold text-slate-900">3. Data Sharing & Security</h3>
              <p>
                We never sell, rent, or trade your personal data to third-party marketing companies. Data is only shared with accredited partner institutions and official visa processing authorities after your explicit, written consent.
              </p>
            </>
          )}

          {type === 'terms' && (
            <>
              <p>
                By accessing and utilizing the EduMentro platform, you agree to comply with the terms and conditions outlined herein.
              </p>

              <h3 className="text-base font-bold text-slate-900">1. Advisory Scope</h3>
              <p>
                EduMentro acts as an independent education counselling and facilitation organization. While we provide strategic guidance, cutoff analytics, and documentation support, ultimate admission seat allotments are governed by official counselling bodies (e.g., MCC, WBMCC, KEA) or individual international universities based on candidate merit.
              </p>

              <h3 className="text-base font-bold text-slate-900">2. Direct Fee Payments</h3>
              <p>
                All tuition, hostel, and government university fees must be remitted directly to the official university or college bank accounts through approved banking channels (e.g. RBI LRS for overseas transactions). EduMentro staff do not accept cash tuition payments.
              </p>

              <h3 className="text-base font-bold text-slate-900">3. Candidate Responsibility</h3>
              <p>
                Candidates and guardians are responsible for ensuring the authenticity and validity of all submitted academic transcripts, domicile documents, caste certificates, and identification papers.
              </p>
            </>
          )}

          {type === 'disclaimer' && (
            <>
              <p>
                EduMentro operates in strict adherence to all statutory guidelines issued by the National Medical Commission (NMC), Ministry of Health and Family Welfare (MoHFW), and relevant state counselling authorities.
              </p>

              <h3 className="text-base font-bold text-slate-900">1. National Medical Commission (NMC) FMGL 2021 Regulations</h3>
              <p>
                All foreign medical institutions represented on this platform are evaluated against the NMC Foreign Medical Graduate Licentiate (FMGL) Regulations 2021, mandating minimum 54 months of English theory and clinical instruction, 12 months internship in the host country, and licensing equivalence.
              </p>

              <h3 className="text-base font-bold text-slate-900">2. No Seat Selling or False Guarantees</h3>
              <p>
                EduMentro categorically condemns and refrains from false seat guarantees, unauthorized capitation fees, or black-market quota promises. Every admission facilitated through EduMentro strictly follows official regulatory merit orders and official portal choice locking.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
