import React, { useEffect } from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { FloatingWhatsApp } from './components/common/FloatingWhatsApp';
import { MobileStickyBar } from './components/common/MobileStickyBar';
import { SearchModal } from './components/common/SearchModal';
import { SmartLeadModal } from './components/common/SmartLeadModal';
import { CallbackModal } from './components/common/CallbackModal';
import { LeadMagnetModal } from './components/common/LeadMagnetModal';
import { ExitIntentModal } from './components/common/ExitIntentModal';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { MBBSAbroadPage } from './pages/MBBSAbroadPage';
import { MBBSCountryDetailPage } from './pages/MBBSCountryDetailPage';
import { MBBSIndiaPage } from './pages/MBBSIndiaPage';
import { MBBSStateDetailPage } from './pages/MBBSStateDetailPage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { StudentStoriesPage } from './pages/StudentStoriesPage';
import { ParentZonePage } from './pages/ParentZonePage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

const AppContent: React.FC = () => {
  const { state } = useNavigation();

  // Scroll to top on page change
  useEffect(() => {
    try {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } catch {
      // fallback
    }
  }, [state.currentPage, state.countrySlug, state.stateSlug, state.courseSlug]);

  const renderPage = () => {
    switch (state.currentPage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage />;
      case 'mbbs-abroad':
        return <MBBSAbroadPage />;
      case 'mbbs-abroad-country':
        return <MBBSCountryDetailPage />;
      case 'mbbs-india':
        return <MBBSIndiaPage />;
      case 'mbbs-india-state':
        return <MBBSStateDetailPage />;
      case 'courses':
        return <CoursesPage />;
      case 'course-detail':
        return <CourseDetailPage />;
      case 'students':
        return <StudentStoriesPage />;
      case 'parents':
        return <ParentZonePage />;
      case 'faq':
        return <FAQPage />;
      case 'contact':
        return <ContactPage />;
      case 'privacy':
        return <LegalPage type="privacy" />;
      case 'terms':
        return <LegalPage type="terms" />;
      case 'disclaimer':
        return <LegalPage type="disclaimer" />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800 antialiased selection:bg-rose-500 selection:text-white pb-16 md:pb-0 w-full max-w-full overflow-x-hidden relative">
      <Header />
      <main className="flex-1 w-full max-w-full overflow-x-hidden relative">
        {renderPage()}
      </main>
      <Footer />

      {/* Global Interactive Elements */}
      <SearchModal />
      <SmartLeadModal />
      <CallbackModal />
      <LeadMagnetModal />
      <ExitIntentModal />
      <FloatingWhatsApp />
      <MobileStickyBar />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <NavigationProvider>
        <AppContent />
      </NavigationProvider>
    </ErrorBoundary>
  );
}
