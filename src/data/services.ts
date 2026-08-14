import { ServiceInfo } from '../types';

export const SERVICES: ServiceInfo[] = [
  {
    id: 'career-counselling',
    stepNumber: '01',
    title: 'Career & Course Counselling',
    shortDesc: 'Understand the student’s strengths, passions, academic trajectory, and aspirations through comprehensive 1-on-1 dialogue.',
    problem: 'Students and parents often feel overwhelmed by conflicting information, coaching hype, and unclear career pathways.',
    solution: 'Our senior advisors conduct objective profile assessments, helping identify optimal course paths based on real aptitude, market demand, and student inclination.',
    process: [
      'Comprehensive discovery session with student and parents',
      'Evaluation of academic history, interests, and budget parameters',
      'Clarification of medical, allied healthcare, and engineering career scopes'
    ],
    icon: 'MessageSquareText',
    badge: 'Step 1'
  },
  {
    id: 'profile-assessment',
    stepNumber: '02',
    title: 'Profile Assessment',
    shortDesc: 'Systematic audit of Class 10/12 scores, NEET rank/percentile, category status, and budget alignment.',
    problem: 'Misjudging admission eligibility often leads to missed counselling rounds, inappropriate college choices, or financial strain.',
    solution: 'We conduct a mathematical and regulatory audit of eligibility criteria against current state and international university requirements.',
    process: [
      'Verification of subject marks (PCB / PCM) and category eligibility',
      'NEET score trend benchmarking against historic state cutoffs',
      'Financial feasibility and total cost structure review'
    ],
    icon: 'FileCheck',
    badge: 'Step 2'
  },
  {
    id: 'college-selection',
    stepNumber: '03',
    title: 'Course & College Selection',
    shortDesc: 'Shortlist legitimate, accredited institutions with strong clinical/practical training and verified hostel facilities.',
    problem: 'Aggressive marketing from unverified intermediaries often misleads families into selecting poorly equipped institutions.',
    solution: 'We curate a verified shortlist of institutions evaluating patient bed count, faculty quality, alumni feedback, and regulatory standing.',
    process: [
      'Comparative institutional scorecard analysis',
      'Review of hospital bed occupancy, labs, and faculty track record',
      'Direct interaction with existing Indian student alumni where possible'
    ],
    icon: 'Building2',
    badge: 'Step 3'
  },
  {
    id: 'application-assistance',
    stepNumber: '04',
    title: 'Application Assistance',
    shortDesc: 'Precision guidance across state medical counselling portals, national portals (MCC, KEA, WBMCC), and foreign university registries.',
    problem: 'Complex portal guidelines, rigid deadlines, and intricate choice filling mistakes can invalidate an entire admission year.',
    solution: 'EduMentro’s application desk manages step-by-step registration, strategic choice locking order, and real-time round monitoring.',
    process: [
      'Timely portal registration & PIN generation',
      'Strategic prioritized choice filling tailored to candidate rank',
      'Continuous tracking of seat matrix releases and mop-up schedules'
    ],
    icon: 'Send',
    badge: 'Step 4'
  },
  {
    id: 'documentation-guidance',
    stepNumber: '05',
    title: 'Documentation Guidance',
    shortDesc: 'Organize, verify, notarize, apostille, and translate all mandatory academic, identity, and legal records.',
    problem: 'Minor discrepancies in name spelling, affidavits, or missing apostilles cause last-minute rejection during document verification.',
    solution: 'We maintain exhaustive checklists and handle document verification, DGHS Bangladesh equivalence, MEA apostille, and embassy attestations.',
    process: [
      'Document discrepancy audit against official records',
      'Apostille and Ministry of External Affairs (MEA) attestations',
      'Translation and equivalence certificate facilitation'
    ],
    icon: 'FolderCheck',
    badge: 'Step 5'
  },
  {
    id: 'admission-support',
    stepNumber: '06',
    title: 'Admission Support',
    shortDesc: 'Comprehensive coordination through seat allotment, formal offer letters, tuition fee remittance, and university enrollment.',
    problem: 'Navigating college reporting, fee transfer security, and institutional onboarding can be stressful without on-ground backing.',
    solution: 'We maintain direct institutional desk communication, ensure verified fee receipts, and secure official admission letters.',
    process: [
      'Receipt of official provisional and final admission letters',
      'Guidance on transparent banking fee transfers directly to college accounts',
      'Final seat confirmation and enrollment issuance'
    ],
    icon: 'CheckCircle2',
    badge: 'Step 6'
  },
  {
    id: 'visa-guidance',
    stepNumber: '07',
    title: 'Visa Guidance (Overseas)',
    shortDesc: 'Complete visa dossier compilation, embassy submission, interview preparation, and student visa issuance for study abroad.',
    problem: 'Student visa paperwork for countries like Russia, Bangladesh, Uzbekistan, and Kyrgyzstan requires strict protocol compliance.',
    solution: 'Our dedicated visa desk coordinates invitation letters from ministries of foreign affairs, embassy appointments, and biometric processing.',
    process: [
      'Official immigration invitation letter procurement',
      'Financial sponsorship documentation and medical check clearance',
      'Embassy filing and expedited student visa stamping'
    ],
    icon: 'Plane',
    badge: 'Step 7'
  },
  {
    id: 'pre-departure-support',
    stepNumber: '08',
    title: 'Pre-Departure & On-Ground Support',
    shortDesc: 'Group departures, baggage advice, foreign exchange assistance, airport pickup, and hostel room allotment.',
    problem: 'Students travelling abroad for the first time face anxiety around foreign transit, currency, and hostel settlement.',
    solution: 'EduMentro organizes batched travel with company coordinators, airport reception in destination cities, and on-ground settlement.',
    process: [
      'Pre-departure orientation session for students and parents',
      'Forex card, student SIM card, and luggage compliance briefing',
      'Airport escort, university hostel check-in, and local registration'
    ],
    icon: 'Luggage',
    badge: 'Step 8'
  },
  {
    id: 'parent-counselling',
    stepNumber: '09',
    title: 'Dedicated Parent Counselling',
    shortDesc: 'Specialized transparent sessions for parents focusing on campus security, food arrangements, medical insurance, and total budget.',
    problem: 'Parents bear the emotional and financial responsibility and need honest, grounded answers rather than sales pitches.',
    solution: 'We hold dedicated parent forums answering every question on hostel warden security, CCTV, food mess menus, and emergency protocols.',
    process: [
      'Transparent line-item financial breakdowns without hidden charges',
      'Direct review of campus security and accommodation video tours',
      'Continuous direct communication channels during the academic tenure'
    ],
    icon: 'HeartHandshake',
    badge: 'Parent Trust'
  },
  {
    id: 'neet-counselling',
    stepNumber: '10',
    title: 'NEET Counselling Guidance',
    shortDesc: 'Specialized rank-based predictive strategy for All India (MCC), Deemed Universities, and State quota medical counselling.',
    problem: 'Many students with competitive NEET ranks miss out on premier colleges due to flawed choice sequencing in Round 1 & Round 2.',
    solution: 'Our mathematical counselling model simulates previous 3-year closing rank trends to maximize seat upgrade possibilities.',
    process: [
      'Category & quota specific closing rank trend analysis',
      'Personalized choice list creation for MCC and state portals',
      'Mop-up round and stray vacancy seat matrix strategy'
    ],
    icon: 'Sparkles',
    badge: 'NEET Special'
  }
];
