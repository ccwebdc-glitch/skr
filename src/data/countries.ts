import { CountryInfo } from '../types';

export const COUNTRIES: CountryInfo[] = [
  {
    countryName: 'Bangladesh',
    slug: 'bangladesh',
    flag: '🇧🇩',
    heroImage: 'https://images.unsplash.com/photo-1609137144822-2615a1334c9c?auto=format&fit=crop&w=1600&q=80',
    tagline: 'High Clinical Exposure, Similar Disease Spectrum & Food Culture',
    shortDescription: 'One of the most preferred destinations for Indian students due to geographical proximity, clinical curriculum identical to India, and English-medium instruction.',
    whyStudy: [
      'Identical syllabus, textbook curriculum & disease spectrum matching Indian medical context.',
      'High outpatient flow in affiliated teaching hospitals providing substantial bedside clinical training.',
      'English medium of instruction for all lectures, clinical rounds, and exams.',
      'Extremely close proximity to West Bengal, North-East, and eastern India with minimal travel friction.',
      'Indian dietary habits, familiar culture, and safe hostel accommodation for boys and girls.',
      'Favourable passing track record in Indian screening / NEXT orientation programs.'
    ],
    eligibility: {
      academic: 'Minimum 60% aggregate in PCB in Class 12 (Minimum GPA required as per DGHS Bangladesh criteria).',
      neet: 'Mandatory NEET qualification in the year of admission or valid score.',
      age: 'Minimum 17 years completed by 31st December of the admission year.',
      other: 'Gap between Class 10 & Class 12 should generally not exceed standard DGHS criteria.'
    },
    duration: '5 Years + 1 Year Internship (Internship in Bangladesh / India as per prevailing NMC norms)',
    estimatedCostRange: '₹35 Lakhs – ₹45 Lakhs (Entire 5-Year Package inclusive of Tuition & Hostel)',
    averageTuitionPerYear: '₹6.5 Lakhs – ₹8.5 Lakhs / year',
    averageHostelPerYear: '₹60,000 – ₹90,000 / year (including mess)',
    language: 'English (Bengali/English for patient interaction)',
    intake: 'January – February Session',
    recognition: ['NMC / National Medical Commission Guidelines Compliant', 'WHO / WDOMS Listed', 'BMDC Recognized'],
    climate: 'Tropical monsoon, warm summers, mild winters (identical to Eastern India)',
    distanceFromIndia: 'Direct train (Maitree Express) or 45-min flight from Kolkata',
    flightTime: '45 mins from Kolkata / 2 hrs from Delhi',
    currency: 'Bangladeshi Taka (BDT)',
    capital: 'Dhaka',
    universities: [
      {
        name: 'Dhaka National Medical College',
        city: 'Dhaka',
        established: '1925',
        recognition: 'BMDC, WHO, NMC Guidelines',
        medium: 'English',
        tuitionPerYear: 'Approx ₹7.5 Lakhs/yr (Total pkg ₹40L approx)',
        hostelPerYear: 'Included in comprehensive college package',
        highlights: ['850+ Bedded Teaching Hospital in Old Dhaka', 'Large Indian student alumni base', 'High patient footfall']
      },
      {
        name: 'Bangladesh Medical College',
        city: 'Dhaka (Dhanmondi)',
        established: '1986',
        recognition: 'BMDC, Dhaka University, WHO, NMC',
        medium: 'English',
        tuitionPerYear: 'Approx ₹8.0 Lakhs/yr',
        hostelPerYear: 'Included in college package',
        highlights: ['First private medical college in Bangladesh', 'High academic prestige', 'State-of-the-art simulation labs']
      },
      {
        name: 'Popular Medical College',
        city: 'Dhaka',
        established: '2010',
        recognition: 'BMDC, University of Dhaka, WHO',
        medium: 'English',
        tuitionPerYear: 'Approx ₹7.0 Lakhs/yr',
        hostelPerYear: 'Approx ₹75,000/yr',
        highlights: ['Backed by leading diagnostic conglomerate', 'Modern infrastructure', 'Dhanmondi central location']
      },
      {
        name: 'Jahurul Islam Medical College',
        city: 'Bajitpur, Kishoreganj',
        established: '1992',
        recognition: 'BMDC, Dhaka University, WHO',
        medium: 'English',
        tuitionPerYear: 'Approx ₹6.8 Lakhs/yr',
        hostelPerYear: 'Included in campus residency package',
        highlights: ['Sprawling 50+ acre self-contained campus', '500+ Bed Hospital', 'Safe serene residential environment']
      }
    ],
    hostelInfo: 'Dedicated on-campus hostels for international students with 24/7 security, separate facilities for female students, Indian mess cooks, and Wi-Fi.',
    foodInfo: 'Indian food (both vegetarian and non-vegetarian) is readily available across all private medical college mess facilities.',
    travelInfo: 'Daily direct flights from Kolkata, Delhi, Mumbai to Dhaka, plus border road and train connectivity for Eastern Indian residents.',
    documentsRequired: [
      'Valid Indian Passport with at least 18 months validity',
      'Class 10 & Class 12 Original Mark sheets and Passing Certificates',
      'NEET Qualifying Scorecard',
      'DGHS Equivalence Certificate (facilitated by EduMentro)',
      'Birth Certificate & Passport Size Photographs',
      'Police Clearance Certificate & Medical Fitness Certificate'
    ],
    admissionProcess: [
      { step: 1, title: 'Profile & DGHS GPA Evaluation', desc: 'EduMentro reviews 10th and 12th marks to verify GPA eligibility as mandated by DGHS Bangladesh.' },
      { step: 2, title: 'College Selection & Seat Booking', desc: 'Select institutions based on clinical bed capacity, budget, location, and alumni feedback.' },
      { step: 3, title: 'DGHS Application & Attestation', desc: 'Complete Ministry of Foreign Affairs (MEA) and Bangladesh High Commission document attestations.' },
      { step: 4, title: 'Offer Letter & Visa Issuance', desc: 'Receive official admission letter, complete fee transfer, and obtain student visa.' },
      { step: 5, title: 'Pre-Departure Briefing & Campus Arrival', desc: 'Travel in accompanied student batches with EduMentro representatives for campus reporting.' }
    ],
    faqs: [
      {
        question: 'Why is Bangladesh MBBS considered ideal for Indian students?',
        answer: 'Bangladesh follows the British curriculum identical to Indian medical colleges, utilizes the same standard textbooks (e.g., Guyton, Robbins, BD Chaurasia), and deals with identical tropical clinical pathology, resulting in high clinical readiness.'
      },
      {
        question: 'Is NEET qualification mandatory for Bangladesh?',
        answer: 'Yes, as per NMC guidelines, NEET qualification is mandatory for all Indian citizens seeking to study MBBS abroad.'
      },
      {
        question: 'What is the medium of instruction?',
        answer: 'The entire 5-year curriculum, lectures, textbooks, and examinations are conducted in English.'
      }
    ],
    status: 'active'
  },
  {
    countryName: 'Russia',
    slug: 'russia',
    flag: '🇷🇺',
    heroImage: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?auto=format&fit=crop&w=1600&q=80',
    tagline: 'Centuries-Old Government Universities & World-Renowned Infrastructure',
    shortDescription: 'A historic destination offering globally prestigious government medical universities, advanced scientific research laboratories, and subsidised tuition fees.',
    whyStudy: [
      'Century-old state-funded medical universities with global research reputation.',
      'Affordable tuition fee structure subsidized by the Russian Federal Government.',
      'Advanced medical simulation centers, cadaveric dissection labs, and robotic surgery suites.',
      'Direct degree recognized globally by WHO, ECFMG (USA), GMC (UK), and compliant with NMC regulations.',
      'Vibrant multicultural student campuses with thousands of Indian doctors already graduated.',
      'European standard student accommodation and sports complexes.'
    ],
    eligibility: {
      academic: 'Minimum 50% in Physics, Chemistry, Biology in Class 12 (40% for reserved categories).',
      neet: 'Mandatory NEET qualification in the year of admission.',
      age: 'Minimum 17 years completed by 31st December of the admission year.',
      other: 'Clean medical test report including HIV negative certificate.'
    },
    duration: '5.8 to 6 Years (Inclusive of Clinical Rotations & Practical Hospital Postings)',
    estimatedCostRange: '₹22 Lakhs – ₹38 Lakhs (Total 6-Year Tuition & Accommodation)',
    averageTuitionPerYear: '₹3.5 Lakhs – ₹6.0 Lakhs / year',
    averageHostelPerYear: '₹40,000 – ₹70,000 / year',
    language: 'English medium for international division (Russian taught for bedside patient interaction)',
    intake: 'September – October Intake',
    recognition: ['NMC Guidelines Compliant', 'WHO / WDOMS Listed', 'Ministry of Science & Higher Education Russia'],
    climate: 'Continental climate with snowy cold winters (fully centrally heated campuses) and mild summers',
    distanceFromIndia: '5.5 to 7 hours direct or 1-stop connecting flight from Delhi/Mumbai',
    flightTime: 'Approx 6 hours to Moscow',
    currency: 'Russian Ruble (RUB)',
    capital: 'Moscow',
    universities: [
      {
        name: 'Kazan Federal University (Institute of Medicine)',
        city: 'Kazan',
        established: '1804',
        recognition: 'WHO, NMC Guidelines, Russian Ministry',
        medium: 'English',
        tuitionPerYear: 'Approx ₹4.8 Lakhs/yr',
        hostelPerYear: 'Approx ₹45,000/yr (Universiade Village)',
        highlights: ['Top 400 Global QS Ranked University', 'Own clinical hospital network', 'Modern Universiade village accommodation']
      },
      {
        name: 'Bashkir State Medical University',
        city: 'Ufa',
        established: '1932',
        recognition: 'WHO, NMC, ECFMG',
        medium: 'English',
        tuitionPerYear: 'Approx ₹3.8 Lakhs/yr',
        hostelPerYear: 'Approx ₹40,000/yr',
        highlights: ['Large Indian student body', 'Pioneering robotic surgery training', 'Affordable living cost']
      },
      {
        name: 'Crimea Federal University (Medical Academy)',
        city: 'Simferopol',
        established: '1918',
        recognition: 'WHO, NMC Guidelines',
        medium: 'English',
        tuitionPerYear: 'Approx ₹3.4 Lakhs/yr',
        hostelPerYear: 'Approx ₹35,000/yr',
        highlights: ['Mild Black Sea coastal climate', 'Century-old medical tradition', 'Extensive Indian mess facilities']
      },
      {
        name: 'Kursk State Medical University',
        city: 'Kursk',
        established: '1935',
        recognition: 'WHO, NMC, GMC',
        medium: 'English',
        tuitionPerYear: 'Approx ₹4.2 Lakhs/yr',
        hostelPerYear: 'Approx ₹50,000/yr',
        highlights: ['One of the first Russian universities to offer complete English medium', 'Over 1,200 Indian students']
      }
    ],
    hostelInfo: 'Centrally heated university hostels with 2-3 bedded rooms, study lounges, security personnel, and dedicated Indian mess arrangements on campus.',
    foodInfo: 'Indian mess serving authentic North and South Indian meals run by experienced Indian caterers.',
    travelInfo: 'Direct flights from Delhi/Mumbai to Moscow with seamless connecting domestic flights or express trains to university cities.',
    documentsRequired: [
      'Valid Passport with minimum 2 years validity',
      'Class 10 & 12 Mark sheets & Pass Certificates with Apostille Stamp',
      'NEET Qualification Scorecard',
      'Birth Certificate & HIV / General Medical Test Report',
      'Official Invitation Letter issued by Russian Federal Migration Service',
      'Passport size photos with white background'
    ],
    admissionProcess: [
      { step: 1, title: 'Counselling & University Shortlisting', desc: 'Evaluate state medical universities based on ranking, climate, clinical facilities, and budget.' },
      { step: 2, title: 'Document Apostille & University Application', desc: 'Translate and apostille academic transcripts and apply for official university admission.' },
      { step: 3, title: 'Official Migration Invitation Letter', desc: 'University applies to the Russian Ministry of Internal Affairs for the official student invitation.' },
      { step: 4, title: 'Visa Stamping & Pre-Departure Briefing', desc: 'Secure student visa through the Russian Embassy/VFS and participate in orientation.' },
      { step: 5, title: 'Group Travel & On-Ground Airport Reception', desc: 'EduMentro representatives accompany students to the university and assist in hostel allotment and registration.' }
    ],
    faqs: [
      {
        question: 'Are Russian medical degrees compliant with NMC guidelines?',
        answer: 'Yes, designated Russian state medical universities offer 6-year programs with English medium instruction and clinical rotations that align with the National Medical Commission (Foreign Medical Graduate Licentiate) regulations.'
      },
      {
        question: 'How do students manage the Russian winter?',
        answer: 'All university academic buildings, laboratories, hospitals, and student hostels have 24/7 central heating systems maintained at a comfortable 22°C–24°C.'
      }
    ],
    status: 'active'
  },
  {
    countryName: 'Uzbekistan',
    slug: 'uzbekistan',
    flag: '🇺🇿',
    heroImage: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1600&q=80',
    tagline: 'Modern 6-Year NMC Compliant Programs, High Safety & Budget Friendly',
    shortDescription: 'A rapidly emerging destination in Central Asia offering government-backed medical infrastructure, affordable living, and strict alignment with NMC regulations.',
    whyStudy: [
      'Comprehensive 6-Year MBBS curriculum strictly designed in compliance with NMC FMGL regulations.',
      'Only 3 hours direct flight from New Delhi, offering convenient connectivity for parents and students.',
      'Exceptional campus safety, peaceful social environment, and warm diplomatic relations with India.',
      'Modern digital anatomy dissection tables, simulation centers, and multi-specialty clinical bases.',
      'Very affordable tuition fees and minimal cost of living compared to other overseas destinations.',
      'Indian mess running inside university hostel premises.'
    ],
    eligibility: {
      academic: 'Minimum 50% in PCB in 12th Standard for General Category (40% for Reserved).',
      neet: 'Mandatory NEET qualification.',
      age: 'Minimum 17 years completed by 31st December of the admission year.',
      other: 'Medical fitness certificate.'
    },
    duration: '6 Years (inclusive of integrated clinical internship as per NMC regulations)',
    estimatedCostRange: '₹18 Lakhs – ₹26 Lakhs (Entire 6-Year Package)',
    averageTuitionPerYear: '₹2.8 Lakhs – ₹3.8 Lakhs / year',
    averageHostelPerYear: '₹40,000 – ₹60,000 / year (including mess)',
    language: 'English medium throughout the 6-year program',
    intake: 'September – October Intake',
    recognition: ['NMC Guidelines Compliant', 'WHO / WDOMS Listed', 'Ministry of Higher Education Uzbekistan'],
    climate: 'Moderate continental, warm sunny summers, moderate winters',
    distanceFromIndia: '3 Hours direct flight from New Delhi to Tashkent',
    flightTime: 'Approx 3 hours direct flight',
    currency: 'Uzbekistani Som (UZS)',
    capital: 'Tashkent',
    universities: [
      {
        name: 'Tashkent Medical Academy',
        city: 'Tashkent',
        established: '1919',
        recognition: 'WHO, NMC Guidelines, Ministry of Health',
        medium: 'English',
        tuitionPerYear: 'Approx ₹3.5 Lakhs/yr',
        hostelPerYear: 'Approx ₹50,000/yr',
        highlights: ['Premier national medical academy of Uzbekistan', 'Affiliated with top national referral hospitals', 'Capital city advantages']
      },
      {
        name: 'Samarkand State Medical University',
        city: 'Samarkand',
        established: '1930',
        recognition: 'WHO, NMC Guidelines',
        medium: 'English',
        tuitionPerYear: 'Approx ₹3.2 Lakhs/yr',
        hostelPerYear: 'Approx ₹45,000/yr',
        highlights: ['Historic university with state-of-the-art new campus', 'Extensive digital medical library', 'Large Indian community']
      },
      {
        name: 'Bukhara State Medical Institute',
        city: 'Bukhara',
        established: '1990',
        recognition: 'WHO, NMC',
        medium: 'English',
        tuitionPerYear: 'Approx ₹2.9 Lakhs/yr',
        hostelPerYear: 'Approx ₹45,000/yr',
        highlights: ['Modern simulation clinical center', 'Comfortable student dormitories', 'Active Indian faculty members']
      },
      {
        name: 'Andijan State Medical Institute',
        city: 'Andijan',
        established: '1955',
        recognition: 'WHO, NMC',
        medium: 'English',
        tuitionPerYear: 'Approx ₹2.8 Lakhs/yr',
        hostelPerYear: 'Approx ₹40,000/yr',
        highlights: ['Well-equipped clinical diagnostic bases', 'Affordable fee structure', 'Safe residential campus']
      }
    ],
    hostelInfo: 'Modern university hostels located inside or adjacent to the medical campus with round-the-clock wardens, CCTV, Wi-Fi, and Indian cuisine.',
    foodInfo: 'Dedicated Indian mess serving veg and non-veg meals cooked by Indian chefs.',
    travelInfo: 'Direct flights from Delhi to Tashkent operated regularly (Uzbekistan Airways & Indigo) with flight time under 3 hours.',
    documentsRequired: [
      'Passport with 18+ months validity',
      '10th & 12th Grade Mark sheets & Pass Certificates with apostille/attestation',
      'NEET Scorecard',
      'Birth Certificate & Medical Check-up Report',
      'University Admission Acceptance Letter',
      'Passport size photographs'
    ],
    admissionProcess: [
      { step: 1, title: 'Application & Eligibility Verification', desc: 'Submit academic transcripts and NEET score for initial institutional approval.' },
      { step: 2, title: 'Provisional Admission Letter', desc: 'Receive official university acceptance letter within 3-5 working days.' },
      { step: 3, title: 'Ministry Approval & Visa Processing', desc: 'EduMentro processes Ministry of Foreign Affairs clearance and eVisa/Sticker visa.' },
      { step: 4, title: 'Group Departure from New Delhi', desc: 'Direct flight departure with EduMentro student mentors.' },
      { step: 5, title: 'Campus Allotment & Class Commencement', desc: 'Smooth hostel check-in, medical insurance, and orientation classes.' }
    ],
    faqs: [
      {
        question: 'Is Uzbekistan MBBS recognized in India?',
        answer: 'Yes, programs offered by state medical universities in Uzbekistan are listed in WHO/WDOMS and structured to fulfill the guidelines established by the National Medical Commission (NMC).'
      },
      {
        question: 'How safe is Uzbekistan for Indian students?',
        answer: 'Uzbekistan is rated among the safest countries in Central Asia with strict law enforcement, respectful community attitudes, and secure campus residences.'
      }
    ],
    status: 'active'
  },
  {
    countryName: 'Kyrgyzstan',
    slug: 'kyrgyzstan',
    flag: '🇰🇬',
    heroImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1600&q=80',
    tagline: 'Most Economical MBBS Destination with High Indian Student Community',
    shortDescription: 'One of the most budget-accessible destinations for medical education in Central Asia, featuring established state universities and strong Indian student networks.',
    whyStudy: [
      'Extremely economical total cost package suitable for middle-class medical aspirants.',
      'Established history of teaching Indian students with large alumni base practicing in India.',
      'English medium instruction for international students with specialized bilingual clinical mentors.',
      'Direct flights from New Delhi to Bishkek with approximately 3.5 hours flight duration.',
      'Indian mess, celebrations of Indian festivals, and strong senior student mentorship.',
      'Government medical institutions recognized by WHO and compliant with NMC framework.'
    ],
    eligibility: {
      academic: 'Minimum 50% aggregate in PCB in Class 12 (40% for SC/ST/OBC).',
      neet: 'Mandatory NEET qualification score.',
      age: 'Minimum 17 years completed as of 31st December of the admission year.',
      other: 'Medical fitness verification.'
    },
    duration: '5 to 6 Years as per University Curriculum & NMC Norms',
    estimatedCostRange: '₹16 Lakhs – ₹24 Lakhs (Total 5-6 Year Package)',
    averageTuitionPerYear: '₹2.4 Lakhs – ₹3.5 Lakhs / year',
    averageHostelPerYear: '₹35,000 – ₹55,000 / year',
    language: 'English medium instruction',
    intake: 'September – October Intake',
    recognition: ['NMC Guidelines Compliant', 'WHO / WDOMS Listed', 'Ministry of Education & Science Kyrgyzstan'],
    climate: 'Mountainous continental climate, scenic summers, cold snowy winters',
    distanceFromIndia: '3.5 Hours flight from New Delhi to Bishkek',
    flightTime: 'Approx 3.5 hours',
    currency: 'Kyrgyzstani Som (KGS)',
    capital: 'Bishkek',
    universities: [
      {
        name: 'Kyrgyz State Medical Academy (KSMA)',
        city: 'Bishkek',
        established: '1939',
        recognition: 'WHO, NMC Guidelines, Ministry of Health',
        medium: 'English',
        tuitionPerYear: 'Approx ₹3.2 Lakhs/yr',
        hostelPerYear: 'Approx ₹45,000/yr',
        highlights: ['Oldest and highest-ranked medical academy in Kyrgyzstan', 'Extensive clinical hospital bases in Bishkek', 'High alumni count in India']
      },
      {
        name: 'Osh State University (Medical Faculty)',
        city: 'Osh',
        established: '1992',
        recognition: 'WHO, NMC',
        medium: 'English',
        tuitionPerYear: 'Approx ₹2.7 Lakhs/yr',
        hostelPerYear: 'Approx ₹40,000/yr',
        highlights: ['Very large international student community', 'Dedicated campus hostels and Indian dining facilities', 'Low cost of living']
      },
      {
        name: 'International School of Medicine (ISM)',
        city: 'Bishkek',
        established: '2003',
        recognition: 'WHO, NMC',
        medium: 'English',
        tuitionPerYear: 'Approx ₹3.3 Lakhs/yr',
        hostelPerYear: 'Approx ₹50,000/yr',
        highlights: ['Modern infrastructure tailored for international students', 'High clinical interaction', 'Active student welfare council']
      },
      {
        name: 'Jalal-Abad State University (Medical Faculty)',
        city: 'Jalal-Abad',
        established: '1993',
        recognition: 'WHO, NMC',
        medium: 'English',
        tuitionPerYear: 'Approx ₹2.5 Lakhs/yr',
        hostelPerYear: 'Approx ₹35,000/yr',
        highlights: ['Most affordable tuition structure', 'Scenic mountain surroundings', 'Supportive faculty']
      }
    ],
    hostelInfo: 'Furnished hostels with internet connectivity, heating, round-the-clock guards, and separate blocks for male and female students.',
    foodInfo: 'Authentic Indian food with North and South Indian cooks available across all key campus canteens.',
    travelInfo: 'Direct flights from Delhi to Manas International Airport (Bishkek) with smooth group transit arrangements.',
    documentsRequired: [
      'Valid Passport',
      '10th & 12th Mark sheets with apostille',
      'NEET Scorecard',
      'Medical Certificate with Blood Group & HIV report',
      'Passport size photos with white background',
      'University admission letter'
    ],
    admissionProcess: [
      { step: 1, title: 'Profile Evaluation', desc: 'Review 12th marks and NEET score eligibility.' },
      { step: 2, title: 'Admission Letter Issuance', desc: 'Secure direct university provisional admission letter.' },
      { step: 3, title: 'Ministry Clearance & Student Visa', desc: 'Process official student visa through the Kyrgyzstan Embassy in New Delhi.' },
      { step: 4, title: 'Pre-Departure Briefing', desc: 'Currency exchange, baggage guidelines, and batch formation in New Delhi/Kolkata.' },
      { step: 5, title: 'Airport Pick-Up & Hostel Check-in', desc: 'EduMentro coordinators welcome students at Bishkek airport and assist through campus onboarding.' }
    ],
    faqs: [
      {
        question: 'Why is Kyrgyzstan the most affordable MBBS option?',
        answer: 'State subsidies and favorable currency exchange rates keep both university tuition and daily living expenses remarkably economical without sacrificing standard academic syllabi.'
      },
      {
        question: 'Is food and accommodation comfortable for Indian students?',
        answer: 'Yes, with thousands of Indian students studying in Bishkek and Osh, university hostels provide full Indian mess services and comfortable heated accommodation.'
      }
    ],
    status: 'active'
  },
  {
    countryName: 'Nepal',
    slug: 'nepal',
    flag: '🇳🇵',
    heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=80',
    tagline: 'No Visa Required, Same Curriculum & Border Proximity',
    shortDescription: 'Explore premier medical colleges affiliated with Tribhuvan University and Kathmandu University with no passport/visa friction for Indian nationals.',
    whyStudy: ['Identical curriculum and clinical disease patterns to India', 'No visa required for Indian citizens', 'Renowned medical faculties'],
    eligibility: {
      academic: 'Minimum 50% in PCB in Class 12',
      neet: 'Mandatory NEET qualification / MEC Entrance as per Nepal regulations',
      age: 'Minimum 17 years completed'
    },
    duration: '5.5 Years (including internship)',
    estimatedCostRange: '₹45 Lakhs – ₹60 Lakhs',
    averageTuitionPerYear: 'Variable by college',
    averageHostelPerYear: 'Approx ₹70,000/yr',
    language: 'English',
    intake: 'December – January (Subject to MEC Nepal schedule)',
    recognition: ['NMC Compliant', 'WHO Listed', 'NMC Nepal'],
    climate: 'Pleasant to cool temperate',
    distanceFromIndia: 'Direct flight / road connectivity from UP, Bihar, West Bengal',
    flightTime: '1 hr from Kolkata / Delhi',
    currency: 'Nepalese Rupee (NPR)',
    capital: 'Kathmandu',
    universities: [],
    hostelInfo: 'On-campus hostels available.',
    foodInfo: 'North/East Indian food standard.',
    travelInfo: 'Flights and direct road transit.',
    documentsRequired: ['Class 10 & 12 certificates', 'NEET scorecard', 'Voter ID / Indian Passport'],
    admissionProcess: [{ step: 1, title: 'MEC Registration', desc: 'Register for Medical Education Commission (MEC) counselling in Nepal.' }],
    faqs: [{ question: 'Do Indian students need a visa for Nepal?', answer: 'No visa is required for Indian nationals; standard government photo ID / passport is sufficient.' }],
    status: 'coming-soon'
  },
  {
    countryName: 'Georgia',
    slug: 'georgia',
    flag: '🇬🇪',
    heroImage: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1600&q=80',
    tagline: 'European Standard Medical Education & Modern Infrastructure',
    shortDescription: 'High European living standards, modern universities in Tbilisi and Batumi, and cutting-edge simulation laboratories.',
    whyStudy: ['European educational standards', 'High safety ranking in Europe', 'Modern clinical simulation'],
    eligibility: {
      academic: 'Minimum 50% in PCB in 12th',
      neet: 'Mandatory NEET qualification',
      age: '17+ years'
    },
    duration: '6 Years',
    estimatedCostRange: '₹30 Lakhs – ₹45 Lakhs',
    averageTuitionPerYear: 'Approx $4,500 – $6,000 / year',
    averageHostelPerYear: 'Approx $2,500 / year',
    language: 'English',
    intake: 'September / March Intake',
    recognition: ['WHO Listed', 'WFME / ECFMG', 'NMC Guidelines Compliant'],
    climate: 'Subtropical to continental',
    distanceFromIndia: 'Connecting flights via Dubai/Sharjah',
    flightTime: 'Approx 7-8 hours travel time',
    currency: 'Georgian Lari (GEL)',
    capital: 'Tbilisi',
    universities: [],
    hostelInfo: 'Modern apartments and student dorms.',
    foodInfo: 'Indian mess facilities in major university hubs.',
    travelInfo: 'Transit flights via Middle Eastern hubs.',
    documentsRequired: ['Passport', 'Apostilled 10th & 12th marks', 'NEET Scorecard'],
    admissionProcess: [{ step: 1, title: 'Document Translation & Video Interview', desc: 'University conducts profile verification.' }],
    faqs: [{ question: 'Is Georgia in the European Union?', answer: 'Georgia is an EU candidate country located at the intersection of Eastern Europe and Western Asia with European educational benchmarks.' }],
    status: 'coming-soon'
  },
  {
    countryName: 'Kazakhstan',
    slug: 'kazakhstan',
    flag: '🇰🇿',
    heroImage: 'https://images.unsplash.com/photo-1558588942-930faae5a389?auto=format&fit=crop&w=1600&q=80',
    tagline: 'Leading Central Asian Economy & Top Ranked National Medical Universities',
    shortDescription: 'State universities in Almaty, Astana, and Shymkent offering 5-year and 6-year clinical medical curricula.',
    whyStudy: ['Strong economic infrastructure', 'English medium medical programs', 'Direct flights from Delhi'],
    eligibility: { academic: '50% in PCB in 12th', neet: 'Qualified NEET', age: '17+ years' },
    duration: '5 to 6 Years as per University Structure',
    estimatedCostRange: '₹20 Lakhs – ₹28 Lakhs',
    averageTuitionPerYear: 'Approx $3,500 – $4,500 / year',
    averageHostelPerYear: 'Approx $700 / year',
    language: 'English',
    intake: 'September – October',
    recognition: ['WHO Listed', 'NMC Guidelines Compliant'],
    climate: 'Continental',
    distanceFromIndia: 'Direct flight from Delhi to Almaty (3.5 hrs)',
    flightTime: '3.5 hrs',
    currency: 'Kazakhstani Tenge (KZT)',
    capital: 'Astana',
    universities: [],
    hostelInfo: 'University dorms with heating.',
    foodInfo: 'Indian mess in key colleges.',
    travelInfo: 'Direct Air Astana / IndiGo flights.',
    documentsRequired: ['Passport', '10th & 12th apostille', 'NEET result'],
    admissionProcess: [{ step: 1, title: 'Application', desc: 'Direct university registration.' }],
    faqs: [{ question: 'How long is the flight to Kazakhstan?', answer: 'Direct flights from New Delhi to Almaty take only about 3.5 hours.' }],
    status: 'coming-soon'
  },
  {
    countryName: 'Egypt',
    slug: 'egypt',
    flag: '🇪🇬',
    heroImage: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=1600&q=80',
    tagline: 'High Hospital Patient Load & Historic Medical Universities',
    shortDescription: 'World-renowned medical institutions like Cairo University and Ain Shams University with vast clinical case exposures.',
    whyStudy: ['Enormous clinical patient inflow in tertiary hospitals', 'Prestigious faculty members', 'Affordable tuition'],
    eligibility: { academic: '50% in PCB in 12th', neet: 'Qualified NEET', age: '17+ years' },
    duration: '5 Years + 2 Years Clinical Rotations',
    estimatedCostRange: '₹28 Lakhs – ₹38 Lakhs',
    averageTuitionPerYear: 'Approx $5,000 – $6,000 / year',
    averageHostelPerYear: 'Approx $1,200 / year',
    language: 'English',
    intake: 'September – November',
    recognition: ['WHO Listed', 'NMC Guidelines Compliant'],
    climate: 'Warm Mediterranean / Desert',
    distanceFromIndia: '6 hours flight from Mumbai/Delhi',
    flightTime: 'Approx 6 hours',
    currency: 'Egyptian Pound (EGP)',
    capital: 'Cairo',
    universities: [],
    hostelInfo: 'Student accommodations in Cairo and Mansoura.',
    foodInfo: 'Indian cooking facilities and international cafes.',
    travelInfo: 'Direct flights to Cairo.',
    documentsRequired: ['Passport', 'MEA attested 10th & 12th', 'NEET'],
    admissionProcess: [{ step: 1, title: 'Wafideen Portal Registration', desc: 'Egyptian Ministry of Higher Education international portal application.' }],
    faqs: [{ question: 'Why is Egypt famous for medical training?', answer: 'Egyptian university teaching hospitals are among the largest in Africa and the Middle East, offering huge clinical diversity.' }],
    status: 'coming-soon'
  }
];
