export const BRAND_CONFIG = {
  name: 'EduMentro',
  tagline: 'Modern Education Intelligence & Admission Guidance',
  subtitle: 'Helping students & parents make informed, safe, and transparent higher education decisions.',
  experienceYears: '25+',
  establishedExperienceNote: '25+ Years of Education Consultancy Experience',
  
  // Contact details
  phone: '+91 9051 7268 60',
  phoneClean: '+919051726860',
  whatsappNumber: '919051726860',
  email: 'contact@edumentro.com',
  counsellingEmail: 'admissions@edumentro.com',
  address: {
    line1: 'HA-112, Sector-3, Salt Lake',
    city: 'Kolkata',
    state: 'West Bengal',
    pincode: '700097',
    country: 'India',
    landmark: 'Near Tank 13 / Labony Estate, Salt Lake',
    fullFormatted: 'HA-112, Sector-3, Salt Lake, Kolkata – 700097, West Bengal, India'
  },
  
  officeHours: {
    weekdays: 'Monday – Saturday: 10:00 AM – 7:00 PM',
    sunday: 'Sunday: Prior Appointment / Online Support',
  },

  // Social handles
  socialLinks: {
    whatsapp: 'https://wa.me/919051726860',
    facebook: 'https://facebook.com/edumentro',
    instagram: 'https://instagram.com/edumentro',
    linkedin: 'https://linkedin.com/company/edumentro',
    youtube: 'https://youtube.com/@edumentro'
  },

  // Core Pillars
  pillars: [
    {
      title: '25+ Years Experience',
      desc: 'Deep institutional domain knowledge in medical & professional admissions since 1999.',
      icon: 'Award'
    },
    {
      title: 'Personalised Counselling',
      desc: 'Recommendations tailored to your academic score, personality, career goals, and realistic budget.',
      icon: 'UserCheck'
    },
    {
      title: 'India + Abroad Options',
      desc: 'Single unified platform evaluating medical & higher education options across India and globally.',
      icon: 'Globe2'
    },
    {
      title: 'Student & Parent Support',
      desc: 'Active involvement of parents with complete clarity on safety, recognition, total expenses, and living conditions.',
      icon: 'HeartHandshake'
    },
    {
      title: 'End-to-End Guidance',
      desc: 'From initial profile evaluation to documentation, college selection, admissions, and post-arrival assistance.',
      icon: 'Compass'
    }
  ],

  // Verified Data Disclaimers (Strict Compliance)
  legalDisclaimers: {
    medicalAdmission: 'All medical admission guidance is subject to regulatory norms, eligibility criteria, and National Medical Commission (NMC) guidelines as applicable. EduMentro does not guarantee admission, government quotas, licensing pass rates, or visa grants, as these are determined solely by official authorities and individual universities.',
    financialEstimation: 'Fee estimates, living costs, and currency conversions displayed across the website are illustrative and subject to official university revisions, intake schedules, and prevailing foreign exchange rates. Final fee schedules are provided directly by respective institutions.',
    regulatoryNotice: 'Information is regularly updated for accuracy. Students and parents are advised to verify statutory recognitions and official notifications with official bodies (e.g., NMC, Ministry of Health, respective national accreditation councils).'
  }
};

// Helper for UTM and analytics parameters
export function getTrackingContext() {
  try {
    if (typeof window === 'undefined') {
      return {
        landingPage: '/',
        referrer: 'direct',
        device: 'desktop',
        timestamp: new Date().toISOString()
      };
    }

    let search = '';
    let pathname = '/';
    let referrer = 'direct';
    let userAgent = '';

    try {
      search = window.location.search || '';
      pathname = window.location.pathname || '/';
    } catch {
      // ignore
    }

    try {
      referrer = document.referrer || 'direct';
    } catch {
      // ignore
    }

    try {
      userAgent = navigator.userAgent || '';
    } catch {
      // ignore
    }

    const urlParams = new URLSearchParams(search);
    const isMobile = /iPhone|iPad|iPod|Android/i.test(userAgent);

    return {
      landingPage: pathname + search,
      referrer,
      device: isMobile ? 'mobile' : 'desktop',
      utmSource: urlParams.get('utm_source') || undefined,
      utmMedium: urlParams.get('utm_medium') || undefined,
      utmCampaign: urlParams.get('utm_campaign') || undefined,
      utmContent: urlParams.get('utm_content') || undefined,
      timestamp: new Date().toISOString()
    };
  } catch {
    return {
      landingPage: '/',
      referrer: 'direct',
      device: 'desktop',
      timestamp: new Date().toISOString()
    };
  }
}
