import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { X, BookOpen, Download, CheckCircle2 } from 'lucide-react';

export const ExitIntentModal: React.FC = () => {
  const { isExitIntentOpen, closeExitIntent, submitLead } = useNavigation();
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isExitIntentOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;

    await submitLead({
      name: name || 'Interested Student / Parent',
      phone,
      email: 'exit_guide@edumentro.com',
      userType: 'Student',
      targetCategory: 'MBBS Abroad',
      preferredMode: 'WhatsApp',
      message: 'Exit-Intent Resource: Comprehensive 2026 MBBS Admission & Cost Guide',
      sourceForm: 'Desktop Exit-Intent'
    });

    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border-t sm:border border-slate-200 overflow-hidden relative animate-in slide-in-from-bottom-3 sm:zoom-in-95 duration-200 safe-area-pb"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeExitIntent}
          className="absolute top-3.5 right-3.5 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-slate-100 transition-colors z-10 cursor-pointer active:scale-95"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-5 sm:p-8 max-h-[85vh] overflow-y-auto touch-scroll">
          {isSubmitted ? (
            <div className="text-center py-4 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Guide On Its Way!</h3>
              <p className="text-xs text-slate-600">
                We’ve sent the complete 2026 Medical Admission & Cost Handbook to your WhatsApp (<strong className="text-slate-800">{phone}</strong>).
              </p>
              <button
                onClick={closeExitIntent}
                className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
                <BookOpen className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider">
                  Wait — Before You Leave
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 font-display">
                  Still Deciding On The Right Institution?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Download our free <strong>2026 MBBS & Professional Education Roadmap</strong> — comparing Bangladesh, Russia, Uzbekistan, and Indian State Quotas with genuine fee breakdowns and NMC checklist.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name (Optional)"
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500 text-slate-800"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="WhatsApp Number *"
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500 text-slate-800"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Send Free Handbook to WhatsApp</span>
                </button>
              </form>

              <div className="pt-2 text-center">
                <button
                  onClick={closeExitIntent}
                  className="text-xs text-slate-400 hover:text-slate-600 underline cursor-pointer"
                >
                  No thanks, I will check later
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
