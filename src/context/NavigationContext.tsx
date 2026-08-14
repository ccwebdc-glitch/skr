import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { PageType, NavigationState, LeadSubmission } from '../types';
import { BRAND_CONFIG, getTrackingContext } from '../data/config';

interface LeadModalContextState {
  isOpen: boolean;
  initialCategory?: string;
  initialPreferred?: string;
  initialUserType?: 'Student' | 'Parent' | 'Both';
  title?: string;
  source?: string;
}

interface LeadMagnetContextState {
  isOpen: boolean;
  magnetTitle: string;
  magnetType: 'country-guide' | 'checklist' | 'neet-assessment' | 'budget-breakdown' | 'cost-sheet' | 'brochure';
  associatedSlug?: string;
}

interface NavigationContextType {
  state: NavigationState;
  navigateTo: (page: PageType, slug?: string) => void;
  navigateCountry: (slug: string) => void;
  navigateState: (slug: string) => void;
  navigateCourse: (slug: string) => void;
  
  // Modals
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  leadModal: LeadModalContextState;
  openLeadModal: (options?: { category?: string; preferred?: string; userType?: 'Student' | 'Parent' | 'Both'; title?: string; source?: string }) => void;
  closeLeadModal: () => void;

  isCallbackModalOpen: boolean;
  openCallbackModal: () => void;
  closeCallbackModal: () => void;

  leadMagnetModal: LeadMagnetContextState;
  openLeadMagnetModal: (title: string, type: LeadMagnetContextState['magnetType'], slug?: string) => void;
  closeLeadMagnetModal: () => void;

  isExitIntentOpen: boolean;
  closeExitIntent: () => void;

  // Submissions
  submitLead: (lead: Omit<LeadSubmission, 'timestamp' | 'landingPage' | 'utmSource' | 'utmMedium' | 'utmCampaign'>) => Promise<boolean>;
  lastSubmittedLead: LeadSubmission | null;
  savedLeadsCount: number;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

// In-memory fallback if localStorage is disabled in iframe
const memoryLeadsStorage: LeadSubmission[] = [];

export const NavigationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<NavigationState>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash.replace(/^#/, '');
      const parts = hash.split('/');
      if (parts[0] === 'mbbs-abroad' && parts[1]) {
        return { currentPage: 'mbbs-abroad-country', countrySlug: parts[1] };
      }
      if (parts[0] === 'mbbs-india' && parts[1]) {
        return { currentPage: 'mbbs-india-state', stateSlug: parts[1] };
      }
      if (parts[0] === 'courses' && parts[1]) {
        return { currentPage: 'course-detail', courseSlug: parts[1] };
      }
      if (['about', 'services', 'mbbs-abroad', 'mbbs-india', 'courses', 'students', 'parents', 'faq', 'contact', 'privacy', 'terms', 'disclaimer'].includes(parts[0])) {
        return { currentPage: parts[0] as PageType };
      }
    }
    return { currentPage: 'home' };
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [leadModal, setLeadModal] = useState<LeadModalContextState>({ isOpen: false });
  const [isCallbackModalOpen, setIsCallbackModalOpen] = useState(false);
  const [leadMagnetModal, setLeadMagnetModal] = useState<LeadMagnetContextState>({
    isOpen: false,
    magnetTitle: '',
    magnetType: 'country-guide'
  });
  const [isExitIntentOpen, setIsExitIntentOpen] = useState(false);
  const [hasShownExitIntent, setHasShownExitIntent] = useState(false);
  const [lastSubmittedLead, setLastSubmittedLead] = useState<LeadSubmission | null>(null);
  const [savedLeadsCount, setSavedLeadsCount] = useState(0);

  // Sync hash with browser history
  useEffect(() => {
    let hash = '';
    if (state.currentPage === 'home') {
      hash = '';
    } else if (state.currentPage === 'mbbs-abroad-country' && state.countrySlug) {
      hash = `mbbs-abroad/${state.countrySlug}`;
    } else if (state.currentPage === 'mbbs-india-state' && state.stateSlug) {
      hash = `mbbs-india/${state.stateSlug}`;
    } else if (state.currentPage === 'course-detail' && state.courseSlug) {
      hash = `courses/${state.courseSlug}`;
    } else {
      hash = state.currentPage;
    }

    if (typeof window !== 'undefined') {
      try {
        if (hash) {
          window.history.pushState(null, '', `#${hash}`);
        } else {
          window.history.pushState(null, '', window.location.pathname);
        }
      } catch {
        // In iframe or sandboxed environments, history.pushState might throw SecurityError
        try {
          if (hash) {
            window.location.hash = hash;
          }
        } catch {
          // ignore
        }
      }

      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {
        // ignore
      }
    }
  }, [state]);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) {
        setState({ currentPage: 'home' });
        return;
      }
      const parts = hash.split('/');
      if (parts[0] === 'mbbs-abroad' && parts[1]) {
        setState({ currentPage: 'mbbs-abroad-country', countrySlug: parts[1] });
      } else if (parts[0] === 'mbbs-india' && parts[1]) {
        setState({ currentPage: 'mbbs-india-state', stateSlug: parts[1] });
      } else if (parts[0] === 'courses' && parts[1]) {
        setState({ currentPage: 'course-detail', courseSlug: parts[1] });
      } else if (['about', 'services', 'mbbs-abroad', 'mbbs-india', 'courses', 'students', 'parents', 'faq', 'contact', 'privacy', 'terms', 'disclaimer'].includes(parts[0])) {
        setState({ currentPage: parts[0] as PageType });
      } else {
        setState({ currentPage: 'home' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Keyboard shortcut for search (⌘K or Ctrl+K or /)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setLeadModal((prev) => ({ ...prev, isOpen: false }));
        setIsCallbackModalOpen(false);
        setLeadMagnetModal((prev) => ({ ...prev, isOpen: false }));
        setIsExitIntentOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Desktop Exit Intent trigger (mouse leaves top of window)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10 && !hasShownExitIntent && !leadModal.isOpen && !isCallbackModalOpen) {
        setIsExitIntentOpen(true);
        setHasShownExitIntent(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShownExitIntent, leadModal.isOpen, isCallbackModalOpen]);

  // Load existing leads count from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('edumentro_leads');
      if (stored) {
        const parsed = JSON.parse(stored);
        setSavedLeadsCount(Array.isArray(parsed) ? parsed.length : 0);
      }
    } catch {
      // ignore
    }
  }, []);

  const navigateTo = (page: PageType, slug?: string) => {
    if (page === 'mbbs-abroad-country' && slug) {
      setState({ currentPage: page, countrySlug: slug });
    } else if (page === 'mbbs-india-state' && slug) {
      setState({ currentPage: page, stateSlug: slug });
    } else if (page === 'course-detail' && slug) {
      setState({ currentPage: page, courseSlug: slug });
    } else {
      setState({ currentPage: page });
    }
  };

  const navigateCountry = (slug: string) => {
    setState({ currentPage: 'mbbs-abroad-country', countrySlug: slug });
  };

  const navigateState = (slug: string) => {
    setState({ currentPage: 'mbbs-india-state', stateSlug: slug });
  };

  const navigateCourse = (slug: string) => {
    setState({ currentPage: 'course-detail', courseSlug: slug });
  };

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  const openLeadModal = (options?: { category?: string; preferred?: string; userType?: 'Student' | 'Parent' | 'Both'; title?: string; source?: string }) => {
    setLeadModal({
      isOpen: true,
      initialCategory: options?.category,
      initialPreferred: options?.preferred,
      initialUserType: options?.userType,
      title: options?.title || 'Get Free Personalized Counselling',
      source: options?.source || 'Header CTA'
    });
  };

  const closeLeadModal = () => setLeadModal({ isOpen: false });

  const openCallbackModal = () => setIsCallbackModalOpen(true);
  const closeCallbackModal = () => setIsCallbackModalOpen(false);

  const openLeadMagnetModal = (title: string, type: LeadMagnetContextState['magnetType'], slug?: string) => {
    setLeadMagnetModal({
      isOpen: true,
      magnetTitle: title,
      magnetType: type,
      associatedSlug: slug
    });
  };

  const closeLeadMagnetModal = () => {
    setLeadMagnetModal((prev) => ({ ...prev, isOpen: false }));
  };

  const closeExitIntent = () => setIsExitIntentOpen(false);

  const submitLead = async (
    leadData: Omit<LeadSubmission, 'timestamp' | 'landingPage' | 'utmSource' | 'utmMedium' | 'utmCampaign'>
  ): Promise<boolean> => {
    try {
      const tracking = getTrackingContext();
      const completeLead: LeadSubmission = {
        id: 'lead_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
        ...leadData,
        ...tracking
      };

      // Store in browser persistence (CRM-ready abstraction) with in-memory fallback
      let existing: LeadSubmission[] = [];
      try {
        const raw = localStorage.getItem('edumentro_leads');
        existing = raw ? JSON.parse(raw) : [];
      } catch {
        existing = [...memoryLeadsStorage];
      }

      existing.unshift(completeLead);

      try {
        localStorage.setItem('edumentro_leads', JSON.stringify(existing));
      } catch {
        memoryLeadsStorage.unshift(completeLead);
      }

      setSavedLeadsCount(existing.length);
      setLastSubmittedLead(completeLead);

      // Simulate API network handshake
      await new Promise((resolve) => setTimeout(resolve, 800));
      return true;
    } catch (e) {
      console.error('Lead submission error:', e);
      return false;
    }
  };

  return (
    <NavigationContext.Provider
      value={{
        state,
        navigateTo,
        navigateCountry,
        navigateState,
        navigateCourse,
        isSearchOpen,
        openSearch,
        closeSearch,
        leadModal,
        openLeadModal,
        closeLeadModal,
        isCallbackModalOpen,
        openCallbackModal,
        closeCallbackModal,
        leadMagnetModal,
        openLeadMagnetModal,
        closeLeadMagnetModal,
        isExitIntentOpen,
        closeExitIntent,
        submitLead,
        lastSubmittedLead,
        savedLeadsCount
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};
