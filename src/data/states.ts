import { StateInfo } from '../types';

export const STATES: StateInfo[] = [
  {
    stateName: 'West Bengal',
    slug: 'west-bengal',
    capital: 'Kolkata',
    counsellingBody: 'WBMCC (West Bengal Medical Counselling Committee) / Swasthya Bhawan',
    officialWebsite: 'wbmcc.nic.in',
    overview: 'West Bengal is the home state hub for EduMentro with deep ground intelligence across government medical colleges, state quota seats, private colleges (KPC, Jagannath Gupta, IQ City, ICARE, etc.), and management quota counselling.',
    seatCategories: [
      { category: 'State Government 85% Quota', description: 'Reserved for domicile candidates across top premier state colleges (MCK, NRS, RG Kar, CNMC, IPGMER, etc.).', eligibility: 'West Bengal Domicile Certificate (Proforma A1/A2/B) + NEET Qualification' },
      { category: 'State Private College State Quota', description: 'Subsidized fee seats in private medical colleges for domicile students.', eligibility: 'WB Domicile + NEET Rank' },
      { category: 'Private Management 15% / Open Quota', description: 'Open to all-India candidates based on NEET All India Rank.', eligibility: 'NEET Qualification' },
      { category: 'NRI Quota Seats', description: 'Designated seats for genuine NRI / NRI sponsored candidates in private institutions.', eligibility: 'Valid NRI sponsorship documentation + NEET' }
    ],
    keyColleges: [
      { name: 'Medical College Kolkata (MCK)', type: 'Government', city: 'Kolkata', features: ['Oldest medical college in Asia (Est. 1835)', 'Apex tertiary referral hospital', 'Top-tier NEET cutoffs'] },
      { name: 'IPGMER & SSKM Hospital', type: 'Government', city: 'Kolkata', features: ['Centre of Excellence', 'Super-specialty clinical infrastructure'] },
      { name: 'Nil Ratan Sircar Medical College (NRS)', type: 'Government', city: 'Kolkata', features: ['High patient load', 'Extensive postgraduate departments'] },
      { name: 'KPC Medical College & Hospital', type: 'Private', city: 'Jadavpur, Kolkata', features: ['Premier private medical college in Kolkata', 'High clinical footfall', 'Both State & Management quota'] },
      { name: 'IQ City Medical College', type: 'Private', city: 'Durgapur', features: ['Modern multi-specialty 800+ bed hospital', 'Residential campus', 'Excellent diagnostic labs'] },
      { name: 'Jagannath Gupta Institute of Medical Sciences (JIMSH)', type: 'Private', city: 'Budge Budge, Kolkata', features: ['High-tech hospital facility', 'Close to Kolkata metro hub'] }
    ],
    counsellingProcess: [
      { step: 1, title: 'WBMCC Online Registration', desc: 'Register with NEET Roll No., upload domicile documents, and pay counselling fee.' },
      { step: 2, title: 'Physical / Online Document Verification', desc: 'Verification of domicile proforma, caste certificates (if applicable), and 12th marks.' },
      { step: 3, title: 'Choice Filling & Locking', desc: 'Strategically list government and private colleges in exact order of merit, budget, and preference.' },
      { step: 4, title: 'Round 1 / Round 2 / Mop-up Allotment', desc: 'Seat allotment based on merit and choice lock.' },
      { step: 5, title: 'College Reporting & Admission Formalities', desc: 'Fee payment, medical checkup, and original document submission at allotted college.' }
    ],
    eligibilityHighlights: [
      'Domicile criteria strictly enforced for 85% state quota seats.',
      'Unreserved candidates require 50th percentile in NEET; SC/ST/OBC require 40th percentile.',
      'Class 12 PCB aggregate minimum 50% for General (40% for Reserved).'
    ],
    documentsRequired: [
      'NEET Admit Card & Scorecard',
      'Class 10 Admit Card / Birth Certificate',
      'Class 12 Mark sheet & Pass Certificate',
      'West Bengal Domicile Certificate (Proforma A1/A2/B)',
      'Category / Caste Certificate (SC/ST/OBC-A/OBC-B/EWS) if applicable',
      'Valid Photo ID (Aadhaar / Passport / Voter ID)',
      'WBMCC Registration & Verification Slip'
    ],
    faqs: [
      { question: 'Can non-domicile students apply for private medical colleges in West Bengal?', answer: 'Yes, non-domicile students can apply for the Management Quota and NRI seats through the WBMCC counselling portal.' },
      { question: 'What is the counselling support provided by EduMentro in Kolkata?', answer: 'EduMentro provides one-on-one choice filling strategy, document readiness audit, mock rank vs college prediction, and real-time round-by-round seat tracking at our Salt Lake, Kolkata office.' }
    ]
  },
  {
    stateName: 'Bihar',
    slug: 'bihar',
    capital: 'Patna',
    counsellingBody: 'BCECEB (Bihar Combined Entrance Competitive Examination Board) - UGMAC',
    officialWebsite: 'bceceboard.bihar.gov.in',
    overview: 'Complete counselling support for Bihar state quota (UGMAC) across premier government colleges like PMCH, NMCH, DMCH, IGIMS and renowned private medical colleges (KMC Katihar, Mata Gujri Kishanganj, Narayan Medical Sasaram, etc.).',
    seatCategories: [
      { category: 'Bihar State 85% Government Quota', description: 'State domicile candidates through UGMAC counselling.', eligibility: 'Bihar Residential / Domicile + NEET' },
      { category: 'Private Medical Colleges (Open State)', description: 'Bihar private colleges allow students from other states for management and minority seats.', eligibility: 'NEET Qualified (All India)' }
    ],
    keyColleges: [
      { name: 'Patna Medical College (PMCH)', type: 'Government', city: 'Patna', features: ['Historic 1925 institution', 'Massive hospital redevelopment', 'Top state preference'] },
      { name: 'Indira Gandhi Institute of Medical Sciences (IGIMS)', type: 'Government', city: 'Patna', features: ['Autonomous institute of excellence', 'Advanced super-specialties'] },
      { name: 'Katihar Medical College (KMC)', type: 'Private', city: 'Katihar', features: ['Well-established private institution', 'Extensive clinical beds', 'High PG seats'] },
      { name: 'Mata Gujri Memorial Medical College', type: 'Private', city: 'Kishanganj', features: ['Sikh minority institution open to all categories', 'Solid clinical reputation'] }
    ],
    counsellingProcess: [
      { step: 1, title: 'UGMAC Online Application', desc: 'Submit application on BCECEB portal post NEET results.' },
      { step: 2, title: 'State Merit List Publication', desc: 'BCECEB issues state rank list based on All India NEET ranks.' },
      { step: 3, title: 'Choice Filling & Seat Matrix Analysis', desc: 'Select colleges based on cutoff trends and quota types.' },
      { step: 4, title: 'Allotment & Physical Reporting', desc: 'Download allotment letter and report for document verification.' }
    ],
    eligibilityHighlights: ['Domicile required for state government seats.', 'Open seat availability in private institutions for national candidates.'],
    documentsRequired: ['NEET Scorecard', 'Class 10 & 12 certificates', 'Residential certificate', 'Caste certificate (if applicable)', 'UGMAC Allotment letter'],
    faqs: [
      { question: 'Is Bihar an open state for private medical colleges?', answer: 'Yes, students from any Indian state can participate in Bihar UGMAC counselling for private medical college seats.' }
    ]
  },
  {
    stateName: 'Assam',
    slug: 'assam',
    capital: 'Dispur / Guwahati',
    counsellingBody: 'DME Assam (Directorate of Medical Education, Assam)',
    officialWebsite: 'dme.assam.gov.in',
    overview: 'Guidance for Assam state domicile medical aspirants targeting Gauhati Medical College (GMCH), Assam Medical College (Dibrugarh), Silchar Medical College, and new emerging medical colleges across Assam.',
    seatCategories: [
      { category: 'Assam State 85% Quota', description: 'Reserved for permanent residents of Assam with mandatory schooling criteria.', eligibility: 'Assam PRC (Permanent Resident Certificate) + NEET' },
      { category: 'North-East Quota (NEC)', description: 'Designated seats for other North-Eastern states.', eligibility: 'NEC Domicile Certificate' }
    ],
    keyColleges: [
      { name: 'Gauhati Medical College (GMCH)', type: 'Government', city: 'Guwahati', features: ['Premier medical center of North-East India', 'Advanced cardiology & oncology centers'] },
      { name: 'Assam Medical College (AMCH)', type: 'Government', city: 'Dibrugarh', features: ['Historic institution with deep clinical prestige', 'Oldest medical college in NE'] },
      { name: 'Silchar Medical College & Hospital', type: 'Government', city: 'Silchar', features: ['Major tertiary hub for Barak Valley'] }
    ],
    counsellingProcess: [
      { step: 1, title: 'DME Assam Application', desc: 'Online application and document submission on DME Assam portal.' },
      { step: 2, title: 'Offline / Online Counselling Rounds', desc: 'Merit-based verification and college seat allocation.' }
    ],
    eligibilityHighlights: ['Candidate or parents must have resided in Assam for continuous 20 years (or required standard PRC norms).'],
    documentsRequired: ['NEET Scorecard', 'PRC Assam', 'Class 10 & 12 Mark sheets', 'Gap Certificate (if applicable)'],
    faqs: [
      { question: 'Does Assam have private medical colleges?', answer: 'Currently, the majority of seats in Assam are in government medical colleges under DME Assam.' }
    ]
  },
  {
    stateName: 'Karnataka',
    slug: 'karnataka',
    capital: 'Bengaluru',
    counsellingBody: 'KEA (Karnataka Examinations Authority)',
    officialWebsite: 'cetonline.karnataka.gov.in/kea',
    overview: 'Karnataka is India’s largest destination for private medical education, offering premier institutions like St. John’s, Kasturba (KMC Manipal/Mangalore), MS Ramaiah, JSS Mysore, and Kempegowda Institute. KEA conducts counselling for both Karnataka and non-Karnataka open quota candidates.',
    seatCategories: [
      { category: 'KEA Government Quota (G)', description: 'For Karnataka domicile students in Govt and Private colleges at highly subsidised fees.', eligibility: 'Karnataka Domicile / 7 Years Schooling in Karnataka' },
      { category: 'KEA Private Quota (P / Open)', description: 'Open to candidates from ALL OVER INDIA on purely NEET merit.', eligibility: 'NEET Qualification (No Domicile Barrier)' },
      { category: 'KEA Other / Management (Q) & NRI', description: 'Management and NRI quota seats across private colleges.', eligibility: 'NEET Qualified' }
    ],
    keyColleges: [
      { name: 'St. John’s Medical College', type: 'Private', city: 'Bengaluru', features: ['Consistently ranked among Top 15 Medical Colleges in India', 'High clinical ethics & patient load'] },
      { name: 'MS Ramaiah Medical College', type: 'Private', city: 'Bengaluru', features: ['Urban Bengaluru hub', 'World-class hospital infrastructure'] },
      { name: 'Kasturba Medical College (KMC)', type: 'Deemed', city: 'Manipal & Mangalore', features: ['Globally prestigious institution', 'MCC Deemed counselling'] },
      { name: 'Kempegowda Institute of Medical Sciences (KIMS)', type: 'Private', city: 'Bengaluru', features: ['High patient flow', 'Central Bengaluru location'] }
    ],
    counsellingProcess: [
      { step: 1, title: 'KEA Online Registration', desc: 'Non-Karnataka candidates must register under "Open Category" on KEA portal.' },
      { step: 2, title: 'Document Verification', desc: 'KEA online verification & verification slip generation.' },
      { step: 3, title: 'Option Entry (Choice Filling)', desc: 'Strategic priority ranking of private and deemed medical institutions.' },
      { step: 4, title: 'Seat Allotment & Fee Deposition', desc: 'Download allotment order and submit college fees.' }
    ],
    eligibilityHighlights: ['Open to candidates across all Indian states for Private (Open) and Management quota seats.'],
    documentsRequired: ['NEET Scorecard & Admit card', 'Class 10 & 12 Original Mark sheets', 'KEA Verification slip', 'Photo ID & Passport photos'],
    faqs: [
      { question: 'Can students from West Bengal or other states apply to Karnataka private colleges?', answer: 'Yes! Karnataka KEA counselling has a dedicated "Open / Non-Karnataka" quota where any NEET-qualified Indian student can compete on pure merit.' }
    ]
  },
  {
    stateName: 'Kerala',
    slug: 'kerala',
    capital: 'Thiruvananthapuram',
    counsellingBody: 'CEE Kerala (Commissioner for Entrance Examinations)',
    officialWebsite: 'cee.kerala.gov.in',
    overview: 'Kerala boasts top-tier healthcare indicators and renowned medical colleges (GMC Trivandrum, GMC Kozhikode, Amrita, Jubilee Mission, Pushpagiri, Malankara, etc.) with affordable private fee structures regulated by the state fee committee.',
    seatCategories: [
      { category: 'Kerala Domicile (Keralite)', description: 'Government seats and subsidized private college seats.', eligibility: 'Keralite status' },
      { category: 'Non-Keralite Category II (NK II)', description: 'Candidates from other Indian states eligible for private college open seats.', eligibility: 'NEET Qualified' }
    ],
    keyColleges: [
      { name: 'Government Medical College', type: 'Government', city: 'Thiruvananthapuram', features: ['Pioneering public health institution', 'Top state cutoff'] },
      { name: 'Amrita School of Medicine', type: 'Deemed', city: 'Kochi', features: ['Premier tertiary hospital with robotic surgery and organ transplant center'] },
      { name: 'Jubilee Mission Medical College', type: 'Private', city: 'Thrissur', features: ['High clinical exposure', 'Respected academic heritage'] }
    ],
    counsellingProcess: [
      { step: 1, title: 'KEAM Portal Registration', desc: 'Register early (prior to NEET results) on CEE Kerala portal.' },
      { step: 2, title: 'NEET Score Submission', desc: 'Upload NEET roll number and score when portal opens.' },
      { step: 3, title: 'Option Entry & Allotment Rounds', desc: 'Sequential allotment into Govt/Private colleges.' }
    ],
    eligibilityHighlights: ['Very strict early registration window on KEAM portal.'],
    documentsRequired: ['NEET Scorecard', '10th & 12th certificates', 'Nativity certificate (for Keralites)', 'CEE Allotment memo'],
    faqs: [
      { question: 'When should I apply for Kerala counselling?', answer: 'CEE Kerala often opens registration for medical counselling months before NEET results. EduMentro alerts students to ensure deadlines are never missed.' }
    ]
  },
  {
    stateName: 'Punjab',
    slug: 'punjab',
    capital: 'Chandigarh',
    counsellingBody: 'BFUHS (Baba Farid University of Health Sciences, Faridkot)',
    officialWebsite: 'bfuhs.ac.in',
    overview: 'Punjab medical admissions covering prestigious institutions such as DMC Ludhiana, CMC Ludhiana, GMC Amritsar, GMC Patiala, and Adesh University.',
    seatCategories: [
      { category: 'Punjab 85% State Quota', description: 'Reserved for Punjab domicile candidates.', eligibility: 'Punjab Domicile' },
      { category: 'Open / All-India Management Quota', description: 'Available in private universities and colleges.', eligibility: 'NEET Qualified' }
    ],
    keyColleges: [
      { name: 'Dayanand Medical College (DMC)', type: 'Private', city: 'Ludhiana', features: ['One of North India’s top private medical institutions', 'Extensive clinical departments'] },
      { name: 'Christian Medical College (CMC)', type: 'Private', city: 'Ludhiana', features: ['Historic national medical center with rich heritage'] },
      { name: 'Government Medical College', type: 'Government', city: 'Amritsar', features: ['Premier state medical institution'] }
    ],
    counsellingProcess: [{ step: 1, title: 'BFUHS Online Registration', desc: 'Submit application on BFUHS Faridkot portal.' }],
    eligibilityHighlights: ['Domicile mandatory for 85% government and state quota in private institutions.'],
    documentsRequired: ['NEET Scorecard', 'Punjab Domicile', 'Academic certificates'],
    faqs: [{ question: 'Is DMC Ludhiana available for open quota?', answer: 'DMC Ludhiana participates in BFUHS counselling with specific quota divisions.' }]
  },
  {
    stateName: 'Rajasthan',
    slug: 'rajasthan',
    capital: 'Jaipur',
    counsellingBody: 'Rajasthan NEET UG Medical & Dental Admission Board (RUHS Jaipur)',
    officialWebsite: 'rajneetug2024.com',
    overview: 'Counselling guidance for Rajasthan state quota across SMS Medical College Jaipur, SNMC Jodhpur, and private medical colleges (Geetanjali Udaipur, Mahatma Gandhi Jaipur, NIMS Jaipur, Pacific, etc.).',
    seatCategories: [
      { category: 'Rajasthan State 85% Quota', description: 'Govt and Private state quota.', eligibility: 'Rajasthan Domicile' },
      { category: 'Management / Open Seats', description: 'Open to other state students in private medical colleges.', eligibility: 'NEET Qualified' }
    ],
    keyColleges: [
      { name: 'SMS Medical College', type: 'Government', city: 'Jaipur', features: ['One of India’s busiest hospital networks', 'Top NEET cutoff'] },
      { name: 'Mahatma Gandhi Medical College', type: 'Private', city: 'Jaipur', features: ['Renowned super-specialty hospital', 'High clinical exposure'] },
      { name: 'Geetanjali Medical College', type: 'Private', city: 'Udaipur', features: ['Large bed capacity', 'Modern residential campus'] }
    ],
    counsellingProcess: [{ step: 1, title: 'RUHS Portal Registration', desc: 'Online application and choice locking.' }],
    eligibilityHighlights: ['High competition in state government quota seats.'],
    documentsRequired: ['NEET Scorecard', 'Rajasthan Domicile', 'Academic mark sheets'],
    faqs: [{ question: 'Can other state candidates join private colleges in Rajasthan?', answer: 'Yes, private college management seats are available to all-India candidates through RUHS counselling.' }]
  },
  {
    stateName: 'Delhi',
    slug: 'delhi',
    capital: 'New Delhi',
    counsellingBody: 'MCC (All India 15% & Central / Deemed) + DU & IPU Quota',
    officialWebsite: 'mcc.nic.in / ipu.ac.in',
    overview: 'Guidance for Delhi medical colleges (MAMC, VMMC & Safdarjung, Lady Hardinge, UCMS, Dr. RML, Dr. BSA, NDMC) divided between Delhi University (DU 85% internal) and IP University (IPU 85% internal).',
    seatCategories: [
      { category: 'Delhi State 85% Internal Quota', description: 'For students who completed Class 11 & 12 from schools located in Delhi (NCT).', eligibility: '11th & 12th Schooling in Delhi' },
      { category: 'All India 15% Quota', description: 'Open to all Indian candidates through MCC counselling.', eligibility: 'NEET Rank' }
    ],
    keyColleges: [
      { name: 'Maulana Azad Medical College (MAMC)', type: 'Government', city: 'New Delhi', features: ['Top 3 medical college in India', 'Lok Nayak Hospital clinical complex'] },
      { name: 'VMMC & Safdarjung Hospital', type: 'Government', city: 'New Delhi', features: ['Central government institution under IPU'] },
      { name: 'Lady Hardinge Medical College (LHMC)', type: 'Government', city: 'New Delhi', features: ['Prestigious premier medical institution'] }
    ],
    counsellingProcess: [{ step: 1, title: 'MCC Registration', desc: 'Register on MCC for DU/IPU/Central quota.' }],
    eligibilityHighlights: ['Delhi 85% internal quota is based solely on 11th & 12th schooling location, not residential domicile.'],
    documentsRequired: ['NEET Admit & Scorecard', 'Class 11 & 12 School Study Certificates from Delhi'],
    faqs: [{ question: 'Do I need Delhi domicile to get 85% Delhi quota?', answer: 'No residential domicile is required; you must have completed both 11th and 12th grades from a recognized school physically located in Delhi (NCT).' }]
  },
  {
    stateName: 'Odisha',
    slug: 'odisha',
    capital: 'Bhubaneswar',
    counsellingBody: 'OJEE (Odisha Joint Entrance Examination)',
    officialWebsite: 'ojee.nic.in',
    overview: 'Guidance for SCB Medical College Cuttack, MKCG Berhampur, VIMSAR Burla, and top deemed/private institutions like IMS & SUM Hospital, KIMS Bhubaneswar, and Hi-Tech Medical College.',
    seatCategories: [
      { category: 'Odisha 85% State Quota', description: 'For Odisha permanent residents across Govt and Private colleges.', eligibility: 'Odisha Domicile / Resident' },
      { category: 'Deemed University (KIMS & IMS SUM)', description: 'All-India open seats via MCC Deemed counselling.', eligibility: 'NEET Merit' }
    ],
    keyColleges: [
      { name: 'SCB Medical College & Hospital', type: 'Government', city: 'Cuttack', features: ['Premier referral hospital in Eastern India'] },
      { name: 'Kalinga Institute of Medical Sciences (KIMS)', type: 'Deemed', city: 'Bhubaneswar', features: ['Ultra-modern 2600-bed hospital complex', 'Top NIRF ranking'] },
      { name: 'Institute of Medical Sciences & SUM Hospital', type: 'Deemed', city: 'Bhubaneswar', features: ['NABH & NABL accredited super-specialty campus'] }
    ],
    counsellingProcess: [{ step: 1, title: 'OJEE Registration', desc: 'Online registration for state quota seats.' }],
    eligibilityHighlights: ['State domicile needed for government seats; Deemed colleges open nationally via MCC.'],
    documentsRequired: ['NEET Scorecard', 'Odisha Resident Certificate', 'Class 10 & 12 Mark sheets'],
    faqs: [{ question: 'How are admissions conducted for KIMS and SUM Hospital?', answer: 'Admissions to KIMS and IMS & SUM are conducted nationally by MCC under the Deemed University quota.' }]
  },
  {
    stateName: 'Gujarat',
    slug: 'gujarat',
    capital: 'Gandhinagar',
    counsellingBody: 'ACPUGMEC (Admission Committee for Professional Under Graduate Medical Educational Courses)',
    officialWebsite: 'medadmgujarat.org',
    overview: 'Guidance for Gujarat state quota (BJMC Ahmedabad, Baroda Medical College, GMERS colleges) and private institutions (Pramukhswami Medical College Karamsad, Zydus Medical College, Parul Institute).',
    seatCategories: [
      { category: 'Gujarat State 85% Quota', description: 'Strict domicile & 10th/12th schooling criteria in Gujarat.', eligibility: 'Gujarat Domicile & Schooling' },
      { category: 'Management & NRI Quota', description: 'Seats in GMERS and private institutions.', eligibility: 'NEET Merit' }
    ],
    keyColleges: [
      { name: 'B.J. Medical College (BJMC)', type: 'Government', city: 'Ahmedabad', features: ['Civil Hospital complex (one of Asia’s largest)', 'High clinical patient footfall'] },
      { name: 'GMERS Medical Colleges', type: 'Government', city: 'Multiple Cities (Sola, Gotri, Gandhinagar)', features: ['Semi-government subsidized medical institutions'] }
    ],
    counsellingProcess: [{ step: 1, title: 'PIN Purchase & Online Registration', desc: 'Purchase registration PIN and submit application.' }],
    eligibilityHighlights: ['Gujarat enforces strict domicile rules for state quota seats.'],
    documentsRequired: ['NEET Scorecard', 'Gujarat Domicile', 'School Leaving Certificate'],
    faqs: [{ question: 'What is GMERS in Gujarat?', answer: 'GMERS colleges are state society semi-government medical colleges with subsidized fee structures for Gujarat students.' }]
  }
];
