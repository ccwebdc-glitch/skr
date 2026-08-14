import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { X, Download, CheckCircle2, FileText, Sparkles, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export const LeadMagnetModal: React.FC = () => {
  const { leadMagnetModal, closeLeadMagnetModal, submitLead } = useNavigation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [error, setError] = useState('');

  if (!leadMagnetModal.isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Please provide your name, phone, and email to receive the document.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    const success = await submitLead({
      name,
      phone,
      email,
      userType: 'Student',
      targetCategory: 'MBBS Abroad',
      preferredCountryOrState: leadMagnetModal.associatedSlug || 'Global Resource',
      preferredMode: 'WhatsApp',
      message: `Requested Resource: ${leadMagnetModal.magnetTitle} (${leadMagnetModal.magnetType})`,
      sourceForm: `Lead Magnet: ${leadMagnetModal.magnetTitle}`
    });

    setIsSubmitting(false);
    if (success) {
      setIsDownloaded(true);
      try {
        confetti({ particleCount: 70, spread: 50, origin: { y: 0.7 } });
      } catch {
        // ignore
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border-t sm:border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-3 sm:zoom-in-95 duration-200 safe-area-pb"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-rose-900 via-slate-900 to-slate-900 text-white p-4 sm:p-5 relative">
          <button
            onClick={closeLeadMagnetModal}
            className="absolute top-3.5 right-3.5 text-slate-400 hover:text-white p-1.5 rounded-full cursor-pointer active:scale-95"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold uppercase tracking-wider">
              Instant PDF / WhatsApp Resource
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-display pr-6">
            {leadMagnetModal.magnetTitle || 'Free Admission & Cost Guide'}
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-300 mt-1">
            Official 2026 comparative curriculum, NMC guidelines, and transparent fee breakdown.
          </p>
        </div>

        <div className="p-4 sm:p-5 max-h-[80vh] overflow-y-auto touch-scroll">
          {isDownloaded ? (
            <div className="text-center py-4 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-base font-bold text-slate-900">Guide Sent Successfully!</h4>
              <p className="text-xs text-slate-600">
                We have dispatched <strong>{leadMagnetModal.magnetTitle}</strong> directly to your WhatsApp (<span className="text-slate-900 font-semibold">{phone}</span>) and email (<span className="text-slate-900 font-semibold">{email}</span>).
              </p>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-800 text-left">
                <p className="font-semibold">What’s inside your document:</p>
                <ul className="list-disc list-inside mt-1 space-y-0.5 text-[11px] text-emerald-700">
                  <li>NMC Foreign Medical Graduate Licentiate (FMGL) Checklist</li>
                  <li>Transparent 5-Year / 6-Year Tuition & Living Estimates</li>
                  <li>Campus Hostel Security & Food Mess Specs</li>
                </ul>
              </div>

              <button
                onClick={closeLeadMagnetModal}
                className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Close & Return
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {error && <p className="text-xs text-red-500 font-semibold">{error}</p>}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Suman Roy"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  WhatsApp Number (to receive PDF) *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 9051 7268 60"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. suman@example.com"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-md shadow-rose-600/30 cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending Guide...' : 'Download Free Guide Now'}</span>
                </button>
              </div>

              <p className="text-[10px] text-slate-400 text-center flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Zero Spam • Immediate WhatsApp Delivery
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
