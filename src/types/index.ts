export type PageType = 
  | 'home'
  | 'about'
  | 'services'
  | 'mbbs-abroad'
  | 'mbbs-abroad-country'
  | 'mbbs-india'
  | 'mbbs-india-state'
  | 'courses'
  | 'course-detail'
  | 'students'
  | 'parents'
  | 'faq'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'disclaimer';

export interface NavigationState {
  currentPage: PageType;
  countrySlug?: string;
  stateSlug?: string;
  courseSlug?: string;
}

export interface CountryInfo {
  countryName: string;
  slug: string;
  flag: string;
  heroImage: string;
  tagline: string;
  shortDescription: string;
  whyStudy: string[];
  eligibility: {
    academic: string;
    neet: string;
    age: string;
    other?: string;
  };
  duration: string;
  estimatedCostRange: string;
  averageTuitionPerYear: string;
  averageHostelPerYear: string;
  language: string;
  intake: string;
  recognition: string[];
  climate: string;
  distanceFromIndia: string;
  flightTime: string;
  currency: string;
  capital: string;
  universities: {
    name: string;
    city: string;
    established?: string;
    recognition: string;
    medium: string;
    tuitionPerYear: string;
    hostelPerYear: string;
    highlights: string[];
  }[];
  hostelInfo: string;
  foodInfo: string;
  travelInfo: string;
  documentsRequired: string[];
  admissionProcess: { step: number; title: string; desc: string }[];
  faqs: { question: string; answer: string }[];
  status: 'active' | 'coming-soon';
}

export interface StateInfo {
  stateName: string;
  slug: string;
  capital: string;
  counsellingBody: string;
  officialWebsite?: string;
  overview: string;
  seatCategories: {
    category: string;
    description: string;
    eligibility: string;
  }[];
  keyColleges: {
    name: string;
    type: 'Government' | 'Private' | 'Deemed';
    city: string;
    features: string[];
  }[];
  counsellingProcess: { step: number; title: string; desc: string }[];
  eligibilityHighlights: string[];
  documentsRequired: string[];
  faqs: { question: string; answer: string }[];
}

export interface CourseInfo {
  courseName: string;
  slug: string;
  category: 'Medical' | 'Allied Healthcare' | 'Engineering & Tech' | 'Hospitality & Management' | 'Diploma';
  degree: string;
  duration: string;
  image: string;
  shortDescription: string;
  fullOverview: string;
  eligibility: string;
  careerOptions: string[];
  industrySectors: string[];
  indiaAvailable: boolean;
  abroadAvailable: boolean;
  averageStartingPackageEstimate?: string;
  keySpecializations?: string[];
  admissionRoute: string;
  documentsRequired: string[];
  faqs: { question: string; answer: string }[];
}

export interface ServiceInfo {
  id: string;
  stepNumber: string;
  title: string;
  shortDesc: string;
  problem: string;
  solution: string;
  process: string[];
  icon: string;
  badge?: string;
}

export interface TestimonialInfo {
  id: string;
  studentName: string;
  photoUrl?: string;
  course: string;
  institution: string;
  destination: string;
  year: string;
  category: 'MBBS Abroad' | 'MBBS India' | 'Engineering' | 'Nursing' | 'Other Courses';
  challenge: string;
  edumentroAssistance: string;
  outcome: string;
  quote: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  category: 'General' | 'MBBS Abroad' | 'MBBS India' | 'NEET Counselling' | 'Documentation & Visa' | 'Parents & Safety' | 'Cost & Loans';
  question: string;
  answer: string;
  popular?: boolean;
}

export interface LeadSubmission {
  id?: string;
  name: string;
  phone: string;
  email: string;
  userType: 'Student' | 'Parent';
  targetCategory: 'MBBS India' | 'MBBS Abroad' | 'Other Professional Courses' | 'Not Sure / Needs Guidance';
  preferredCountryOrState?: string;
  neetStatus?: 'Appeared & Qualified' | 'Appearing This Year' | 'Not Appeared' | 'Not Applicable';
  neetScore?: string;
  class12Percentage?: string;
  budgetRange?: string;
  preferredMode?: 'Online Video Counselling' | 'Phone Call' | 'In-Person Salt Lake Kolkata Office' | 'WhatsApp';
  preferredTime?: string;
  message?: string;
  sourceForm: string;
  landingPage: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  timestamp: string;
}
