import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BRAND_CONFIG } from '../../data/config';
import { X, Phone, CheckCircle2, Clock, Sparkles } from 'lucide-react';

export const CallbackModal: React.FC = () => {
  const { isCallbackModalOpen, closeCallbackModal, submitLead } = useNavigation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('MBBS Abroad');
  const [preferredTime, setPreferredTime] = useState('Morning (10 AM - 1 PM)');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isCallbackModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please provide your name and phone number');
      return;
    }

    setIsSubmitting(true);
    setError('');

    const success = await submitLead({
      name,
      phone,
      email: 'callback_request@edumentro.com',
      userType: 'Student',
      targetCategory: course.includes('Abroad') ? 'MBBS Abroad' : course.includes('India') ? 'MBBS India' : 'Other Professional Courses',
      preferredTime,
      preferredMode: 'Phone Call',
      message: `Callback requested for: ${course} during ${preferredTime}`,
      sourceForm: 'Request a Callback Modal'
    });

    setIsSubmitting(false);
    if (success) {
      setIsSuccess(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border-t sm:border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-3 sm:zoom-in-95 duration-200 safe-area-pb"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-slate-900 text-white p-4 sm:p-5 relative">
          <button
            onClick={closeCallbackModal}
            className="absolute top-3.5 right-3.5 text-slate-400 hover:text-white p-1.5 rounded-full cursor-pointer active:scale-95"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded-md bg-rose-500/20 text-rose-400">
              <Phone className="w-3.5 h-3.5" />
            </span>
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-rose-400">
              Priority Callback Desk
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-display">Request a Direct Callback</h3>
          <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
            Our expert counsellor will contact you at your preferred time.
          </p>
        </div>

        <div className="p-4 sm:p-5 max-h-[80vh] overflow-y-auto touch-scroll">
          {isSuccess ? (
            <div className="text-center py-4 space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-base font-bold text-slate-900">Callback Scheduled</h4>
              <p className="text-xs text-slate-600">
                Thank you! Our advisor will call you at <strong className="text-slate-900">{phone}</strong> during {preferredTime}.
              </p>
              <button
                onClick={closeCallbackModal}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {error && <p className="text-xs text-red-500 font-semibold">{error}</p>}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Phone Number (for call) *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Course of Interest</label>
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                >
                  <option value="MBBS Abroad">MBBS Abroad (Bangladesh, Russia, Uzbekistan, etc.)</option>
                  <option value="MBBS India State Quota">MBBS in India (NEET State Quota)</option>
                  <option value="B.Sc. Nursing">B.Sc. Nursing & GNM</option>
                  <option value="Engineering / B.Tech">Engineering / B.Tech (CSE, AI/ML)</option>
                  <option value="Pharmacy / BPT / AYUSH">Pharmacy / Physiotherapy / BAMS</option>
                  <option value="Not Sure / Career Counselling">Not Sure / Need Career Guidance</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Time</label>
                <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                  {[
                    'Morning (10 AM - 1 PM)',
                    'Afternoon (1 PM - 4 PM)',
                    'Evening (4 PM - 7 PM)'
                  ].map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setPreferredTime(time)}
                      className={`p-2 rounded-lg border text-center font-medium transition-colors cursor-pointer ${
                        preferredTime === time
                          ? 'border-rose-600 bg-rose-50 text-rose-700 font-bold'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {time.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-rose-600/30 cursor-pointer disabled:opacity-50"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Scheduling...' : 'Call Me Back'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
