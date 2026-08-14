import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { COURSES } from '../../data/courses';
import {
  Cpu,
  HeartPulse,
  Pill,
  Activity,
  UtensilsCrossed,
  Wrench,
  Sparkles,
  ArrowRight,
  GraduationCap
} from 'lucide-react';

const iconMap: { [key: string]: any } = {
  Cpu,
  HeartPulse,
  Pill,
  Activity,
  UtensilsCrossed,
  Wrench,
  Sparkles,
  GraduationCap
};

export const OtherCoursesSection: React.FC = () => {
  const { navigateCourse, navigateTo, openLeadModal } = useNavigation();

  return (
    <section id="other-courses-section" className="py-16 sm:py-20 bg-white border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-wider border border-rose-200">
              <GraduationCap className="w-3.5 h-3.5 text-rose-600" />
              <span>Career-Focused Higher Education</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
              Explore Professional & Technical Courses
            </h2>
            <p className="text-xs sm:text-base text-slate-600">
              High-growth undergraduate and diploma programs across engineering, healthcare, pharmaceuticals, hospitality, and allied medical sciences.
            </p>
          </div>

          <button
            onClick={() => navigateTo('courses')}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-colors self-start md:self-auto"
          >
            <span>View All Programs Detail</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {COURSES.map((course) => {
            return (
              <div
                key={course.slug}
                className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 hover:border-rose-300 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-rose-600 group-hover:text-white transition-all">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                      {course.duration}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-rose-600 transition-colors leading-tight">
                    {course.courseName}
                  </h3>

                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {course.shortDescription}
                  </p>

                  <div className="mt-3 pt-3 border-t border-slate-200/60 text-xs space-y-1">
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="text-slate-400 text-[11px]">Degree:</span>
                      <span className="font-semibold text-slate-800 text-[11px]">
                        {course.degree}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="text-slate-400 text-[11px]">Category:</span>
                      <span className="font-bold text-emerald-700 text-[11px]">
                        {course.category}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center justify-between">
                  <button
                    onClick={() => navigateCourse(course.slug)}
                    className="text-xs font-bold text-slate-900 group-hover:text-rose-600 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>View Curriculum</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() =>
                      openLeadModal({
                        category: 'Other Professional Courses',
                        preferred: course.courseName,
                        title: `Inquire for ${course.courseName} Seats`
                      })
                    }
                    className="text-[11px] font-semibold text-rose-600 hover:text-rose-800 underline cursor-pointer"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
