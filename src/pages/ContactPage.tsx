import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BRAND_CONFIG } from '../data/config';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Building2,
  Sparkles,
  CheckCircle2,
  Send,
  ShieldCheck
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FinalCounsellingCTA } from '../components/common/FinalCounsellingCTA';

export const ContactPage: React.FC = () => {
  const { submitLead } = useNavigation();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    userType: 'Student' as 'Student' | 'Parent',
    targetCategory: 'MBBS India' as 'MBBS India' | 'MBBS Abroad' | 'Other Professional Courses' | 'Not Sure / Needs Guidance',
    preferredMode: 'In-Person Salt Lake Kolkata Office' as 'Online Video Counselling' | 'Phone Call' | 'In-Person Salt Lake Kolkata Office' | 'WhatsApp',
    preferredTime: 'Morning (10 AM - 1 PM)',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    const ok = await submitLead({
      ...formData,
      sourceForm: 'Contact Page Direct Booking'
    });
    setIsSubmitting(false);

    if (ok) {
      setIsSuccess(true);
    }
  };

  return (
    <div className="w-full bg-white">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={[{ label: 'Home', page: 'home' }, { label: 'Contact Us & Head Office' }]} />

          <div className="max-w-3xl space-y-4 mt-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5 text-rose-400" />
              <span>Registered Headquarters • Salt Lake Kolkata</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
              Connect with EduMentro
            </h1>

            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
              Visit our Kolkata office with your family or schedule an instant telephone / video consultation with our senior admissions council.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Contact Info & Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-xl font-bold text-slate-900 font-display">
                  Head Office Coordinates
                </h3>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block">Registered Office</span>
                      <p className="text-slate-600 leading-relaxed mt-0.5">
                        {BRAND_CONFIG.address.fullFormatted}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block">Direct Helplines</span>
                      <p className="text-slate-600 mt-0.5">
                        <a href={`tel:${BRAND_CONFIG.phoneClean}`} className="font-semibold text-rose-600 hover:underline">
                          {BRAND_CONFIG.phone}
                        </a>
                      </p>
                      <p className="text-slate-500 text-xs mt-0.5">
                        WhatsApp: +91 {BRAND_CONFIG.whatsappNumber}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block">Email Inquiries</span>
                      <p className="text-slate-600 mt-0.5">
                        <a href={`mailto:${BRAND_CONFIG.email}`} className="text-rose-600 hover:underline">
                          {BRAND_CONFIG.email}
                        </a>
                      </p>
                      <p className="text-slate-500 text-xs mt-0.5">
                        Admissions: {BRAND_CONFIG.counsellingEmail}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block">Operating Hours</span>
                      <p className="text-slate-600 mt-0.5">{BRAND_CONFIG.officeHours.weekdays}</p>
                      <p className="text-slate-400 text-xs mt-0.5">{BRAND_CONFIG.officeHours.sunday}</p>
                    </div>
                  </div>
                </div>

                {/* Direct WhatsApp button */}
                <div className="pt-2">
                  <a
                    href={BRAND_CONFIG.socialLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-md shadow-emerald-600/20"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp Directly</span>
                  </a>
                </div>
              </div>

              {/* Map Container */}
              <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
                <div className="p-4 bg-slate-900 text-white flex items-center justify-between text-xs font-bold">
                  <span>Salt Lake Sector V Location Map</span>
                  <span className="text-rose-400 text-[10px] uppercase">Kolkata Metro Accessible</span>
                </div>
                <iframe
                  title="EduMentro Salt Lake Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14736.29177309995!2d88.42398555000001!3d22.5763567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0275b020703c0d%3A0xeecd6f1309d43527!2sSector%20V%2C%20Bidhannagar%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full grayscale-20 hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </div>

            {/* Right: Appointment & Booking Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
                {!isSuccess ? (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                        Priority Appointment Desk
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                        Book Your Personal Counselling Session
                      </h3>
                      <p className="text-xs text-slate-500">
                        Zero obligation, 100% confidential discussion on college options and fee structures.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-700">
                          Full Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600 focus:bg-white focus:outline-hidden"
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-700">
                          Mobile / WhatsApp Number <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="10-digit phone number"
                          className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600 focus:bg-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-700">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@example.com"
                          className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600 focus:bg-white focus:outline-hidden"
                        />
                      </div>

                      {/* User Type */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-700">
                          I am a
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {(['Student', 'Parent'] as const).map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setFormData({ ...formData, userType: type })}
                              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                formData.userType === type
                                  ? 'bg-rose-600 text-white shadow-xs'
                                  : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Target Category */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-700">
                        Primary Admission Interest
                      </label>
                      <select
                        value={formData.targetCategory}
                        onChange={(e) => setFormData({ ...formData, targetCategory: e.target.value as any })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600 focus:bg-white focus:outline-hidden"
                      >
                        <option value="MBBS India">MBBS in India (State / All India Quota)</option>
                        <option value="MBBS Abroad">MBBS Abroad (Bangladesh, Russia, Uzbekistan, etc.)</option>
                        <option value="Other Professional Courses">Nursing, Pharmacy, Engineering, Hotel Mgmt</option>
                        <option value="Not Sure / Needs Guidance">Not Sure — Need Complete Career Advisory</option>
                      </select>
                    </div>

                    {/* Preferred Mode & Time */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-700">
                          Preferred Meeting Mode
                        </label>
                        <select
                          value={formData.preferredMode}
                          onChange={(e) => setFormData({ ...formData, preferredMode: e.target.value as any })}
                          className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600 focus:bg-white focus:outline-hidden"
                        >
                          <option value="In-Person Salt Lake Kolkata Office">In-Person at Kolkata Office</option>
                          <option value="Online Video Counselling">Online Video Call (Zoom/Google Meet)</option>
                          <option value="Phone Call">Direct Phone Call</option>
                          <option value="WhatsApp">WhatsApp Conversation</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-700">
                          Preferred Time Slot
                        </label>
                        <select
                          value={formData.preferredTime}
                          onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600 focus:bg-white focus:outline-hidden"
                        >
                          <option value="Morning (10 AM - 1 PM)">Morning (10:00 AM – 1:00 PM)</option>
                          <option value="Afternoon (1 PM - 4 PM)">Afternoon (1:00 PM – 4:00 PM)</option>
                          <option value="Evening (4 PM - 7 PM)">Evening (4:00 PM – 7:00 PM)</option>
                        </select>
                      </div>
                    </div>

                    {/* Message / NEET Score */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-700">
                        Specific Questions, NEET Marks, or Budget Constraints (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="e.g. Scored 490 in NEET 2025. Interested in Bangladesh vs Russia MBBS within 35L budget."
                        className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600 focus:bg-white focus:outline-hidden"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-rose-600/30 transition-all cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Confirming Session...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Confirm Counselling Appointment</span>
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                      Appointment Scheduled Successfully!
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong>{formData.name}</strong>. Our senior counselling coordinator has received your request and will connect with you via {formData.preferredMode} shortly.
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={() => setIsSuccess(false)}
                        className="px-5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer transition-colors"
                      >
                        Book Another Session
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCounsellingCTA />
    </div>
  );
};
