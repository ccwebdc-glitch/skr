import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { COURSES } from '../data/courses';
import {
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Clock,
  Briefcase,
  Layers,
  Award,
  Download,
  IndianRupee,
  Building2,
  ChevronDown,
  ChevronUp,
  FileCheck
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { UniversalCTA } from '../components/common/UniversalCTA';
import { FinalCounsellingCTA } from '../components/common/FinalCounsellingCTA';

export const CourseDetailPage: React.FC = () => {
  const { state, openLeadModal, openLeadMagnetModal } = useNavigation();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const course = COURSES.find((c) => c.slug === state.courseSlug) || COURSES[0];

  return (
    <div className="w-full bg-white">
      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={course.image}
            alt={course.courseName}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/90 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Home', page: 'home' },
              { label: 'Professional Courses', page: 'courses' },
              { label: course.courseName }
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
                <GraduationCap className="w-3.5 h-3.5 text-rose-400" />
                <span>{course.category} Pathway</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
                {course.courseName}
              </h1>

              <p className="text-xs sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {course.fullOverview}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-4">
                <button
                  onClick={() =>
                    openLeadModal({
                      category: 'Other Professional Courses',
                      preferred: course.courseName,
                      title: `Apply for ${course.courseName}`
                    })
                  }
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-rose-200" />
                  <span>Apply for Top Accredited Colleges</span>
                </button>

                <button
                  onClick={() =>
                    openLeadMagnetModal(
                      `${course.courseName} Career & College Placement Blueprint`,
                      'checklist'
                    )
                  }
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Download className="w-4 h-4 text-rose-400" />
                  <span>Download Course Brochure</span>
                </button>
              </div>
            </div>

            {/* Quick Box */}
            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 text-white space-y-4">
              <h3 className="text-base font-bold text-white border-b border-white/10 pb-3 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-rose-400" />
                <span>Program Snapshot</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-white/10">
                  <span className="text-slate-300">Awarded Degree</span>
                  <span className="font-bold text-white text-right max-w-[60%]">{course.degree}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/10">
                  <span className="text-slate-300">Duration</span>
                  <span className="font-bold text-rose-300">{course.duration}</span>
                </div>
                {course.averageStartingPackageEstimate && (
                  <div className="flex justify-between py-1 border-b border-white/10">
                    <span className="text-slate-300">Est. Starting Salary</span>
                    <span className="font-bold text-emerald-300">
                      {course.averageStartingPackageEstimate}
                    </span>
                  </div>
                )}
                <div className="flex justify-between py-1">
                  <span className="text-slate-300">Admission Route</span>
                  <span className="font-bold text-white text-right max-w-[60%]">
                    {course.admissionRoute}
                  </span>
                </div>
              </div>

              <button
                onClick={() =>
                  openLeadModal({
                    category: 'Other Professional Courses',
                    preferred: course.courseName,
                    title: `Check Eligibility for ${course.courseName}`
                  })
                }
                className="w-full py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs transition-colors cursor-pointer text-center block"
              >
                Check My Eligibility
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility & Specializations */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Eligibility Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <FileCheck className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                Minimum Academic Eligibility
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {course.eligibility}
              </p>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-2">
                <span className="font-bold text-slate-800 block">Required Certificates:</span>
                <ul className="space-y-1">
                  {course.documentsRequired.map((doc, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Career Opportunities */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                Career Scope & Key Industry Roles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {course.careerOptions.map((career, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 font-semibold text-slate-800 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0" />
                    <span>{career}</span>
                  </div>
                ))}
              </div>

              {/* Sectors */}
              <div className="pt-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Top Hiring Sectors:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {course.industrySectors.map((sec, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium"
                    >
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
              Clear Answers
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
              Frequently Asked Questions: {course.courseName}
            </h2>
          </div>

          <div className="space-y-3 pt-4">
            {course.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-100 transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      {faq.question}
                    </span>
                    <span className="text-slate-400 shrink-0">
                      {isOpen ? <ChevronUp className="w-5 h-5 text-rose-600" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Universal CTA */}
      <UniversalCTA
        headline={`Targeting Admissions for ${course.courseName}?`}
        subheadline="Connect with EduMentro to shortlist top private and autonomous colleges with verified lab infrastructure and active campus placements."
        buttonText={`APPLY FOR ${course.courseName.toUpperCase()}`}
        preferred={course.courseName}
        category="Other Professional Courses"
      />

      <FinalCounsellingCTA />
    </div>
  );
};
