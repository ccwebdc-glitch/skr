import React from 'react';
import { HeroSlider } from '../components/home/HeroSlider';
import { QuickDecisionBar } from '../components/home/QuickDecisionBar';
import { TrustCredibilityStrip } from '../components/home/TrustCredibilityStrip';
import { WhyEduMentro } from '../components/home/WhyEduMentro';
import { AboutPreview } from '../components/home/AboutPreview';
import { ServicesPreview } from '../components/home/ServicesPreview';
import { AdmissionJourneyTimeline } from '../components/home/AdmissionJourneyTimeline';
import { MBBSAbroadPreview } from '../components/home/MBBSAbroadPreview';
import { CountryComparisonTool } from '../components/home/CountryComparisonTool';
import { MBBSCostCalculator } from '../components/home/MBBSCostCalculator';
import { MBBSIndiaSection } from '../components/home/MBBSIndiaSection';
import { NEETProfileChecker } from '../components/home/NEETProfileChecker';
import { OtherCoursesSection } from '../components/home/OtherCoursesSection';
import { CourseFinderQuiz } from '../components/home/CourseFinderQuiz';
import { StudentStoriesPreview } from '../components/home/StudentStoriesPreview';
import { ParentZonePreview } from '../components/home/ParentZonePreview';
import { AdmissionReadinessWidget } from '../components/home/AdmissionReadinessWidget';
import { DocumentCheckerWidget } from '../components/home/DocumentCheckerWidget';
import { HomeFAQ } from '../components/home/HomeFAQ';
import { UniversalCTA } from '../components/common/UniversalCTA';
import { FinalCounsellingCTA } from '../components/common/FinalCounsellingCTA';

export const HomePage: React.FC = () => {
  return (
    <div className="w-full">
      {/* 1. Hero 4-Slide Interactive Slider */}
      <HeroSlider />

      {/* 2. Quick Decision Navigator & Quiz Matcher */}
      <QuickDecisionBar />

      {/* 3. 5-Point Trust & Credibility Strip */}
      <div className="mt-12 sm:mt-16">
        <TrustCredibilityStrip />
      </div>

      {/* 4. Why EduMentro 6 Core Pillars */}
      <WhyEduMentro />

      {/* 5. About EduMentro Preview */}
      <AboutPreview />

      {/* 6. How EduMentro Helps You (8 Services) */}
      <ServicesPreview />

      {/* 7. Admission Journey 8-Step Timeline */}
      <AdmissionJourneyTimeline />

      {/* 8. MBBS Abroad Country Cards */}
      <MBBSAbroadPreview />

      {/* 9. Interactive Country Comparison Matrix */}
      <CountryComparisonTool />

      {/* 10. Dynamic MBBS Investment & Cost Calculator */}
      <MBBSCostCalculator />

      {/* 11. Mid-Page Universal CTA */}
      <UniversalCTA
        headline="Still Weighing India vs. Abroad?"
        subheadline="Let our senior advisors compare actual state cutoffs against top-tier NMC-approved global medical universities."
        buttonText="COMPARE MY OPTIONS WITH AN EXPERT"
        category="Not Sure / Needs Guidance"
      />

      {/* 12. MBBS in India State Quota Preview */}
      <MBBSIndiaSection />

      {/* 13. NEET-UG Profile & Score Assessment Simulator */}
      <NEETProfileChecker />

      {/* 14. Professional & Technical Courses Grid */}
      <OtherCoursesSection />

      {/* 15. Career & Course Finder Interactive Diagnostic */}
      <CourseFinderQuiz />

      {/* 16. Student & Parent Admission Readiness Score (/100) */}
      <AdmissionReadinessWidget />

      {/* 17. Document Verification & Checklist Hub */}
      <DocumentCheckerWidget />

      {/* 18. Verified Student & Parent Stories Preview */}
      <StudentStoriesPreview />

      {/* 19. Dedicated Parent Zone Preview */}
      <ParentZonePreview />

      {/* 20. Top High-Value FAQs */}
      <HomeFAQ />

      {/* 21. Reusable High-Conversion Final Counselling CTA */}
      <FinalCounsellingCTA />
    </div>
  );
};
