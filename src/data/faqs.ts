import { FAQItem } from '../types';

export const FAQS: FAQItem[] = [
  // General & Company
  {
    id: 'faq-1',
    category: 'General',
    popular: true,
    question: 'What services does EduMentro provide?',
    answer: 'EduMentro is a modern education advisory and admission guidance platform with 25+ years of experience. We provide end-to-end support including 1-on-1 career counselling, profile assessment, MBBS admissions in India & Abroad, NEET counselling strategy, documentation & apostille assistance, university shortlisting, student visa facilitation, pre-departure briefings, and transparent parent advisory.'
  },
  {
    id: 'faq-2',
    category: 'General',
    popular: true,
    question: 'How is EduMentro different from standard education consultancies?',
    answer: 'We operate as an Education Intelligence & Decision Platform rather than an aggressive sales broker. We believe education decisions should be informed, not rushed. We never fabricate university recognitions, false seat guarantees, or hidden fees. We actively include parents, share historical cutoff data, provide transparent line-item fee breakdowns, and support students through their entire academic tenure.'
  },
  {
    id: 'faq-3',
    category: 'General',
    popular: false,
    question: 'Where is the EduMentro physical office located, and can we visit in person?',
    answer: 'Our main registered office is located at HA-112, Sector-3, Salt Lake, Kolkata – 700097 (West Bengal, India). We welcome students and parents for in-person counselling sessions from Monday to Saturday (10:00 AM to 7:00 PM). We also offer high-definition video counselling for families outside Kolkata.'
  },
  
  // MBBS Abroad
  {
    id: 'faq-4',
    category: 'MBBS Abroad',
    popular: true,
    question: 'Do you help with MBBS abroad, and which countries do you support?',
    answer: 'Yes, we specialize in verified medical universities across Bangladesh, Russia, Uzbekistan, and Kyrgyzstan. Other destinations such as Nepal, Georgia, Kazakhstan, and Egypt are supported as per current regulatory updates. Every university we recommend is listed on WHO/WDOMS and adheres to National Medical Commission (NMC) Foreign Medical Graduate Licentiate guidelines.'
  },
  {
    id: 'faq-5',
    category: 'MBBS Abroad',
    popular: true,
    question: 'Are foreign medical degrees recognized in India to practice as a doctor?',
    answer: 'Yes. Indian students who complete their medical degree from an NMC-compliant foreign university (with 54+ months of course duration, English medium, 12 months internship, and clinical training) are eligible to appear for the National Exit Test (NExT) / FMGE in India to obtain a permanent license to practice medicine in India.'
  },
  {
    id: 'faq-6',
    category: 'MBBS Abroad',
    popular: true,
    question: 'Is NEET qualification mandatory to study MBBS abroad?',
    answer: 'Yes. As per the National Medical Commission (NMC) regulations, NEET-UG qualification in the year of admission (or as per valid validity rules) is strictly mandatory for any Indian citizen planning to pursue MBBS abroad.'
  },
  {
    id: 'faq-7',
    category: 'MBBS Abroad',
    popular: false,
    question: 'What is the medium of instruction in foreign medical universities?',
    answer: 'All universities recommended by EduMentro offer full English-medium instruction for lectures, textbooks, laboratory sessions, and examinations. In Russia and Central Asia, students are taught basic conversational local language in initial semesters to communicate comfortably with patients during hospital bedside rotations.'
  },
  {
    id: 'faq-8',
    category: 'MBBS Abroad',
    popular: false,
    question: 'What is the typical total investment required for MBBS Abroad?',
    answer: 'Depending on the destination, total 5 to 6-year expenses (inclusive of tuition fees and hostel accommodation) range between ₹16 Lakhs to ₹24 Lakhs for Kyrgyzstan and Uzbekistan, ₹22 Lakhs to ₹38 Lakhs for Russia, and ₹35 Lakhs to ₹45 Lakhs for Bangladesh. Exact costs vary by university.'
  },

  // MBBS in India & NEET Counselling
  {
    id: 'faq-9',
    category: 'MBBS India',
    popular: true,
    question: 'Do you provide MBBS counselling guidance for medical colleges in India?',
    answer: 'Yes. We provide strategic counselling guidance for both All India Quota (MCC 15% Govt & 100% Deemed Universities) and State Quota admissions across West Bengal (WBMCC), Bihar (BCECEB), Assam (DME), Karnataka (KEA), Kerala (CEE), Rajasthan, and other states.'
  },
  {
    id: 'faq-10',
    category: 'MBBS India',
    popular: true,
    question: 'Can you help if my NEET score is not high enough for a government medical college?',
    answer: 'Yes! We conduct a detailed profile and budget review to map your options across semi-government colleges, state private quota seats (lower fees for domicile), open-state private colleges (e.g., Karnataka, Bihar, UP, Rajasthan), Deemed Universities, or accredited MBBS abroad options that match your financial comfort.'
  },
  {
    id: 'faq-11',
    category: 'NEET Counselling',
    popular: false,
    question: 'What is the role of choice-filling strategy during NEET counselling?',
    answer: 'Choice-filling strategy is critical. Many candidates with decent ranks miss out on top colleges or lose security deposits due to incorrect college sequencing, misunderstanding seat upgradation rules between Round 1 and Round 2, or missing mop-up round notifications. EduMentro builds an individualized priority list to maximize your seat upgrade potential.'
  },
  {
    id: 'faq-12',
    category: 'NEET Counselling',
    popular: false,
    question: 'What are Open States in private medical college admissions?',
    answer: 'Open States (such as Karnataka, Bihar, Rajasthan, Uttar Pradesh, and Uttarakhand) allow candidates from other Indian states to apply for private medical college management quota seats without state domicile restrictions.'
  },

  // Documentation & Visa
  {
    id: 'faq-13',
    category: 'Documentation & Visa',
    popular: true,
    question: 'Do you help with documentation, MEA apostille, and student visa?',
    answer: 'Yes. Our dedicated documentation desk coordinates document verification, Ministry of External Affairs (MEA) Apostille stamps, embassy attestations, translation into Russian/Bengali (where required), DGHS Bangladesh equivalence certificate processing, official university invitation letters, and student visa filing.'
  },
  {
    id: 'faq-14',
    category: 'Documentation & Visa',
    popular: false,
    question: 'What primary documents are needed to start the admission process?',
    answer: 'Original Class 10 & 12 Mark sheets and Passing Certificates, NEET Qualifying Scorecard, Valid Indian Passport with at least 18-24 months validity, Birth Certificate, Passport-sized photographs (white background), and a General Medical Fitness Certificate.'
  },

  // Parents & Safety
  {
    id: 'faq-15',
    category: 'Parents & Safety',
    popular: true,
    question: 'How do you ensure the safety and living conditions of students abroad?',
    answer: 'We only partner with established state/government and premier private universities that provide verified on-campus hostels with 24/7 security personnel, electronic entry access, CCTV surveillance, separate floors/blocks for female students, and resident Indian wardens. Furthermore, EduMentro representatives visit campus facilities regularly and maintain direct contact with student batches.'
  },
  {
    id: 'faq-16',
    category: 'Parents & Safety',
    popular: true,
    question: 'Is authentic Indian food available in foreign university hostels?',
    answer: 'Yes. All our primary university campuses in Bangladesh, Russia, Uzbekistan, and Kyrgyzstan feature dedicated Indian mess facilities serving hygienic vegetarian and non-vegetarian Indian meals (dal, rice, roti, sabzi, chicken/fish) cooked by Indian mess staff.'
  },
  {
    id: 'faq-17',
    category: 'Parents & Safety',
    popular: false,
    question: 'Can parents travel with students or visit them during their studies?',
    answer: 'Absolutely. Parents can travel with student batches during initial departure or visit at any time during the semester breaks. We assist parents with visitor visa applications, hotel bookings, and campus orientation tours.'
  },

  // Cost, Loans & Education Financing
  {
    id: 'faq-18',
    category: 'Cost & Loans',
    popular: false,
    question: 'Can students get an education loan for MBBS in India or Abroad?',
    answer: 'Yes. Nationalized and private banks in India (SBI, PNB, Bank of Baroda, HDFC Credila, Axis Bank, etc.) provide education loans for recognized medical and professional courses in India and abroad. EduMentro provides the official admission letter, university fee structure breakdown, and loan assistance documentation required by bank credit officers.'
  },
  {
    id: 'faq-19',
    category: 'Cost & Loans',
    popular: false,
    question: 'Are there any hidden fees or surprise costs?',
    answer: 'EduMentro upholds absolute transparency. Before initiating any application, we provide a written estimate covering university tuition fees, hostel rent, mess charges, visa extension, medical insurance, and documentation charges so that families have zero financial surprises.'
  }
];
