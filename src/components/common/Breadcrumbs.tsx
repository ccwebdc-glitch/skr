import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { COUNTRIES } from '../../data/countries';
import { STATES } from '../../data/states';
import { COURSES } from '../../data/courses';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  page?: string;
  onClick?: () => void;
}

export interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items: customItems }) => {
  const { state, navigateTo, navigateCountry, navigateState, navigateCourse } = useNavigation();

  if (state.currentPage === 'home' && !customItems) return null;

  const getBreadcrumbTrail = (): BreadcrumbItem[] => {
    if (customItems && customItems.length > 0) {
      return customItems.map((item) => {
        if (item.page) {
          return { ...item, onClick: () => navigateTo(item.page as any) };
        }
        return item;
      });
    }

    const items: BreadcrumbItem[] = [{ label: 'Home', onClick: () => navigateTo('home') }];

    if (state.currentPage === 'about') {
      items.push({ label: 'About Us' });
    } else if (state.currentPage === 'services') {
      items.push({ label: 'Services & Admission Journey' });
    } else if (state.currentPage === 'mbbs-abroad') {
      items.push({ label: 'MBBS Abroad' });
    } else if (state.currentPage === 'mbbs-abroad-country' && state.countrySlug) {
      const country = COUNTRIES.find((c) => c.slug === state.countrySlug);
      items.push({ label: 'MBBS Abroad', onClick: () => navigateTo('mbbs-abroad') });
      items.push({ label: country ? `MBBS in ${country.countryName}` : state.countrySlug });
    } else if (state.currentPage === 'mbbs-india') {
      items.push({ label: 'MBBS in India' });
    } else if (state.currentPage === 'mbbs-india-state' && state.stateSlug) {
      const st = STATES.find((s) => s.slug === state.stateSlug);
      items.push({ label: 'MBBS in India', onClick: () => navigateTo('mbbs-india') });
      items.push({ label: st ? `MBBS in ${st.stateName}` : state.stateSlug });
    } else if (state.currentPage === 'courses') {
      items.push({ label: 'Professional Courses' });
    } else if (state.currentPage === 'course-detail' && state.courseSlug) {
      const crs = COURSES.find((c) => c.slug === state.courseSlug);
      items.push({ label: 'Professional Courses', onClick: () => navigateTo('courses') });
      items.push({ label: crs ? crs.courseName : state.courseSlug });
    } else if (state.currentPage === 'parents') {
      items.push({ label: 'Parent Zone' });
    } else if (state.currentPage === 'students') {
      items.push({ label: 'Student Stories' });
    } else if (state.currentPage === 'faq') {
      items.push({ label: 'FAQs' });
    } else if (state.currentPage === 'contact') {
      items.push({ label: 'Contact Us' });
    } else if (state.currentPage === 'privacy') {
      items.push({ label: 'Privacy Policy' });
    } else if (state.currentPage === 'terms') {
      items.push({ label: 'Terms of Service' });
    } else if (state.currentPage === 'disclaimer') {
      items.push({ label: 'Medical Admission Disclaimer' });
    }

    return items;
  };

  const trail = getBreadcrumbTrail();

  return (
    <nav aria-label="Breadcrumb" className="w-full max-w-full overflow-hidden bg-slate-50 border-b border-slate-200/60 py-2.5 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap no-scrollbar touch-scroll">
        {trail.map((item, idx) => {
          const isLast = idx === trail.length - 1;
          return (
            <React.Fragment key={idx}>
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
              {idx === 0 && <Home className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
              {item.onClick && !isLast ? (
                <button
                  onClick={item.onClick}
                  className="hover:text-rose-600 font-medium transition-colors cursor-pointer text-left"
                >
                  {item.label}
                </button>
              ) : (
                <span className={`font-semibold ${isLast ? 'text-slate-900' : 'text-slate-500'}`}>
                  {item.label}
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};
