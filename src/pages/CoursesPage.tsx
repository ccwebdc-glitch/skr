import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { COURSES } from '../data/courses';
import {
  GraduationCap,
  Sparkles,
  Search,
  ArrowRight,
  CheckCircle2,
  Clock,
  Briefcase,
  Layers,
  Award
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CourseFinderQuiz } from '../components/home/CourseFinderQuiz';
import { UniversalCTA } from '../components/common/UniversalCTA';
import { FinalCounsellingCTA } from '../components/common/FinalCounsellingCTA';

export const CoursesPage: React.FC = () => {
  const { navigateCourse, openLeadModal } = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredCourses = COURSES.filter((course) => {
    const matchesSearch =
      course.courseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.careerOptions.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedCategory === 'healthcare') {
      return course.category === 'Allied Healthcare' || course.category === 'Medical';
    }
    if (selectedCategory === 'tech') {
      return course.category === 'Engineering & Tech' || course.category === 'Diploma';
    }
    if (selectedCategory === 'management') {
      return course.category === 'Hospitality & Management';
    }
    return true;
  });

  return (
    <div className="w-full bg-white">
      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={[{ label: 'Home', page: 'home' }, { label: 'Professional Courses' }]} />

          <div className="max-w-3xl space-y-4 mt-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5 text-rose-400" />
              <span>Future-Proof Professional Pathways</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
              Technical, Healthcare & Applied Professional Courses
            </h1>

            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
              Discover top-accredited programs in Nursing, Pharmacy, Physiotherapy, Engineering, Hotel Management, and Technical Diplomas with high corporate placement records.
            </p>
          </div>
        </div>
      </section>

      {/* Filter and Course Catalog */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search course, career or specialization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 shadow-xs focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600 focus:outline-hidden"
              />
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {[
                { label: 'All Disciplines', value: 'all' },
                { label: 'Allied Healthcare & Pharmacy', value: 'healthcare' },
                { label: 'Engineering & Tech Diploma', value: 'tech' },
                { label: 'Hospitality & Management', value: 'management' }
              ].map((btn) => (
                <button
                  key={btn.value}
                  onClick={() => setSelectedCategory(btn.value)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    selectedCategory === btn.value
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div
                key={course.slug}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-rose-300 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-slate-900">
                    <img
                      src={course.image}
                      alt={course.courseName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

                    <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 text-slate-900 backdrop-blur-xs shadow-md">
                      {course.category}
                    </span>

                    <span className="absolute bottom-3 left-4 text-xs font-bold text-rose-300 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{course.duration}</span>
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 font-display">
                        {course.courseName}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2 mt-2 leading-relaxed">
                        {course.shortDescription}
                      </p>
                    </div>

                    {/* Careers snippet */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Top Career Roles:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {course.careerOptions.slice(0, 3).map((career, i) => (
                          <span
                            key={i}
                            className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700"
                          >
                            {career}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center gap-2">
                  <button
                    onClick={() => navigateCourse(course.slug)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span>View Curriculum</span>
                    <ArrowRight className="w-4 h-4 text-rose-400" />
                  </button>

                  <button
                    onClick={() =>
                      openLeadModal({
                        category: 'Other Professional Courses',
                        preferred: course.courseName,
                        title: `Apply for ${course.courseName}`
                      })
                    }
                    className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer transition-colors shadow-xs"
                  >
                    Apply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Diagnostic Quiz Section */}
      <CourseFinderQuiz />

      {/* Universal CTA */}
      <UniversalCTA
        headline="Unsure Which Professional Degree Aligns with Your Strengths?"
        subheadline="Connect with EduMentro's career counselling faculty for a one-on-one diagnostic session."
        buttonText="BOOK CAREER COUNSELLING SESSION"
        category="Other Professional Courses"
      />

      <FinalCounsellingCTA />
    </div>
  );
};
