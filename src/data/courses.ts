import { CourseInfo } from '../types';

export const COURSES: CourseInfo[] = [
  {
    courseName: 'Engineering & Technology (B.Tech / B.E.)',
    slug: 'engineering',
    category: 'Engineering & Tech',
    degree: 'Bachelor of Technology (B.Tech) / Bachelor of Engineering (B.E.)',
    duration: '4 Years (8 Semesters)',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'Computer Science, AI & ML, Electronics, Mechanical, Civil, and cutting-edge engineering disciplines across top private & state universities.',
    fullOverview: 'Engineering education is undergoing a massive transformation with high demand for Artificial Intelligence, Machine Learning, Data Science, Cyber Security, Robotics, and Cloud Computing alongside core disciplines. EduMentro guides students through JEE Main, state engineering entrances (WBJEE, KCET, COMEDK, MHT-CET), and direct institutional admissions.',
    eligibility: '10+2 with Physics, Mathematics, and Chemistry/Computer Science with minimum 45-50% aggregate.',
    careerOptions: ['Software Development Engineer (SDE)', 'Data Scientist / AI Engineer', 'Cloud Architect', 'Cybersecurity Specialist', 'Product Designer', 'Core Engineering Specialist'],
    industrySectors: ['Information Technology & Software', 'Automotive & Electric Vehicles', 'FinTech & Banking', 'Aerospace & Defence', 'Telecom & Semiconductor'],
    indiaAvailable: true,
    abroadAvailable: true,
    averageStartingPackageEstimate: '₹4.5 Lakhs – ₹18+ Lakhs / annum (depending on institution & domain)',
    keySpecializations: ['Computer Science & Engineering (CSE)', 'AI & Machine Learning (AIML)', 'Data Science', 'Electronics & Communication (ECE)', 'Mechanical Engineering', 'Biotechnology'],
    admissionRoute: 'JEE Main, State Entrances (WBJEE, KCET, COMEDK), University Entrance Tests & Merit Management',
    documentsRequired: ['Class 10 & 12 Mark sheets', 'Entrance Exam Admit & Rank Card', 'Migration Certificate', 'ID Proof & Photos'],
    faqs: [
      { question: 'Which engineering branch has the highest placement potential?', answer: 'Computer Science, AI & ML, Data Science, and specialized branches like Cloud Computing and Cybersecurity currently lead corporate recruitment.' },
      { question: 'Does EduMentro help with WBJEE, COMEDK, and direct admissions?', answer: 'Yes, EduMentro provides complete rank-wise college shortlisting, branch preference guidance, and admission assistance across West Bengal, Karnataka, and national engineering colleges.' }
    ]
  },
  {
    courseName: 'B.Sc. Nursing & GNM',
    slug: 'nursing',
    category: 'Allied Healthcare',
    degree: 'B.Sc. Nursing (4 Years) / GNM - General Nursing & Midwifery (3 Years)',
    duration: 'B.Sc: 4 Years | GNM: 3 Years',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'High-demand healthcare profession offering guaranteed hospital clinical training and worldwide migration opportunities (UK, Germany, Middle East, USA).',
    fullOverview: 'Nursing is among the most resilient, respected, and globally in-demand healthcare careers. Indian-trained nurses with recognized Indian Nursing Council (INC) degrees have fast-track global migration pathways. EduMentro guides female and male aspirants to top INC-approved nursing colleges with attached multi-specialty teaching hospitals in West Bengal, Karnataka, and across India.',
    eligibility: '10+2 with Physics, Chemistry, Biology and English with minimum 45% aggregate (JENPAS UG / State Entrance / Direct Merit).',
    careerOptions: ['Staff Nurse in Multi-Specialty Hospitals', 'Critical Care / ICU Nurse', 'Operation Theatre Specialist Nurse', 'Nursing Officer in Govt AIIMS / Railways / ESIC', 'Overseas Registered Nurse (NHS UK, NCLEX-RN USA, Germany)', 'Nurse Educator / Lecturer'],
    industrySectors: ['Tertiary Hospitals & Healthcare Chains', 'Government Health Services', 'Overseas Healthcare Systems', 'Clinical Research Organizations', 'Home Healthcare & Rehabilitation'],
    indiaAvailable: true,
    abroadAvailable: true,
    averageStartingPackageEstimate: '₹3.0 Lakhs – ₹6.5 Lakhs / annum in India | ₹25 Lakhs – ₹45 Lakhs / annum Overseas',
    keySpecializations: ['Critical Care Nursing', 'Cardiovascular & Thoracic Nursing', 'Oncology Nursing', 'Paediatric & Neonatal Nursing', 'Obstetrics & Gynaecology Nursing'],
    admissionRoute: 'JENPAS UG (West Bengal), State Nursing Entrances, or Direct Merit-Based Admission in INC Recognized Colleges',
    documentsRequired: ['Class 10 & 12 Mark sheets', 'Nursing Entrance Scorecard (where applicable)', 'Medical Fitness Certificate', 'INC Recognition Proof of Allotted College'],
    faqs: [
      { question: 'Is INC (Indian Nursing Council) approval mandatory for colleges?', answer: 'Yes, studying in an INC-approved and State Nursing Council affiliated institution is essential for official registration and future overseas licensing.' },
      { question: 'What are the overseas job opportunities for B.Sc Nursing graduates?', answer: 'Countries like the United Kingdom (NHS), Germany, USA, Australia, and GCC nations actively recruit Indian B.Sc Nursing graduates with attractive compensation packages and permanent residency options.' }
    ]
  },
  {
    courseName: 'Pharmacy (B.Pharm & D.Pharm)',
    slug: 'pharmacy',
    category: 'Allied Healthcare',
    degree: 'Bachelor of Pharmacy (B.Pharm - 4 Years) / Diploma in Pharmacy (D.Pharm - 2 Years)',
    duration: 'B.Pharm: 4 Years | D.Pharm: 2 Years',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'Pharmaceutical sciences, drug formulation, clinical research, quality control, and retail pharmaceutical management.',
    fullOverview: 'India is known as the "Pharmacy of the World". A degree in Pharmacy from a Pharmacy Council of India (PCI) approved college equips graduates for pharmaceutical manufacturing, drug regulation, clinical trials, hospital pharmacy, and retail enterprise.',
    eligibility: '10+2 with Physics, Chemistry, and either Mathematics or Biology with minimum 50% aggregate.',
    careerOptions: ['Quality Assurance / Quality Control Officer', 'Formulation Research & Development (F&D) Scientist', 'Drug Inspector (Govt)', 'Clinical Research Associate (CRA)', 'Medical Representative / Product Manager', 'Licensed Retail & Wholesale Pharmacy Owner'],
    industrySectors: ['Pharmaceutical Manufacturing & R&D', 'Biotechnology & Drug Discovery', 'Clinical Research & Pharmacovigilance', 'Government Food & Drug Administrations', 'Healthcare & Retail Chains'],
    indiaAvailable: true,
    abroadAvailable: true,
    averageStartingPackageEstimate: '₹3.2 Lakhs – ₹7.5 Lakhs / annum',
    keySpecializations: ['Pharmaceutics', 'Pharmacology', 'Pharmaceutical Chemistry', 'Pharmacognosy', 'Clinical Pharmacy'],
    admissionRoute: 'WBJEE, State Pharmacy Entrance or Merit Management in PCI Approved Colleges',
    documentsRequired: ['Class 10 & 12 Mark sheets', 'PCI Approved Institution Verification', 'Identity Documentation'],
    faqs: [
      { question: 'Can I start my own medical shop after B.Pharm / D.Pharm?', answer: 'Yes, both D.Pharm and B.Pharm graduates are eligible for State Pharmacy Council registration to obtain a registered pharmacist license for retail and wholesale drug distribution.' }
    ]
  },
  {
    courseName: 'Bachelor of Physiotherapy (BPT)',
    slug: 'physiotherapy',
    category: 'Allied Healthcare',
    degree: 'Bachelor of Physiotherapy (BPT)',
    duration: '4.5 Years (4 Years Academic + 6 Months Mandatory Rotatory Internship)',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'Physical rehabilitation, sports medicine, musculoskeletal therapy, neuro-rehab, and post-operative recovery.',
    fullOverview: 'Physiotherapy is an autonomous healthcare profession focused on physical therapy, movement science, and functional restoration. With the rise of sedentary lifestyle disorders, sports injuries, and post-surgical rehabilitation, qualified physiotherapists enjoy thriving hospital careers and private clinical practice.',
    eligibility: '10+2 with Physics, Chemistry, and Biology with minimum 50% aggregate.',
    careerOptions: ['Sports Physiotherapist (IPL / Sports Teams / Academies)', 'Clinical Hospital Physiotherapist (ICU & Ortho)', 'Neuro-Rehabilitation Specialist', 'Ergonomic & Occupational Health Consultant', 'Private Clinic / Home Care Consultant'],
    industrySectors: ['Hospitals & Rehabilitation Centers', 'Sports Authorities & Fitness Franchises', 'Geriatric & Paediatric Healthcare', 'Corporate Ergonomics'],
    indiaAvailable: true,
    abroadAvailable: true,
    averageStartingPackageEstimate: '₹3.5 Lakhs – ₹8.0 Lakhs / annum',
    keySpecializations: ['Sports Physiotherapy', 'Orthopaedic & Musculoskeletal', 'Neurological Physiotherapy', 'Cardiopulmonary Rehabilitation'],
    admissionRoute: 'JENPAS UG / State Paramedical Entrance / Merit Admission',
    documentsRequired: ['10th & 12th Mark sheets', 'Medical Fitness Certificate', 'Entrance Scorecard (if applicable)'],
    faqs: [
      { question: 'Is NEET required for BPT in India?', answer: 'In most states and universities, NEET is not mandatory for BPT admissions. State entrance tests like JENPAS UG or university merit criteria are used.' }
    ]
  },
  {
    courseName: 'Hotel & Hospitality Management',
    slug: 'hotel-management',
    category: 'Hospitality & Management',
    degree: 'B.Sc. in Hospitality & Hotel Administration / BHM',
    duration: '3 to 4 Years',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'Global hospitality, luxury resort operations, culinary arts, airline cabin crew, cruise lines, and event management.',
    fullOverview: 'Hospitality management prepares students for leadership in 5-star hotel chains, international airlines, luxury cruise liners, event management companies, and corporate dining franchises with extensive international paid internship programs.',
    eligibility: '10+2 in any stream (Science, Commerce, Arts) with English as a compulsory subject with minimum 45-50% marks.',
    careerOptions: ['Front Office & Guest Relations Manager', 'Food & Beverage (F&B) Director', 'Executive Chef & Culinary Specialist', 'Luxury Cruise Ship Hospitality Officer', 'Airline Flight Steward / Cabin Crew', 'Event & Banquet General Manager'],
    industrySectors: ['Luxury Hotels & Resorts (Marriott, Taj, Oberoi, Hyatt)', 'Airlines & Airport Ground Handling', 'Luxury Ocean Cruise Lines', 'Fine Dining & Quick Service Chains', 'Corporate Event Management'],
    indiaAvailable: true,
    abroadAvailable: true,
    averageStartingPackageEstimate: '₹3.0 Lakhs – ₹7.0 Lakhs in India | International Cruise Lines $1,500 – $3,500/month',
    keySpecializations: ['Culinary Arts & Bakery', 'Food & Beverage Service', 'Front Office Management', 'Housekeeping & Facility Management', 'Hospitality Revenue Management'],
    admissionRoute: 'NCHMCT JEE, University Entrances, or Direct Merit-Based Admission',
    documentsRequired: ['10th & 12th Mark sheets', 'English Proficiency Proof', 'ID Proof & Photographs'],
    faqs: [
      { question: 'Can students from Arts and Commerce streams join Hotel Management?', answer: 'Yes! Hotel Management is open to students from any academic stream (Arts, Commerce, or Science) who have passed 12th with English.' }
    ]
  },
  {
    courseName: 'Polytechnic & Diploma Engineering',
    slug: 'polytechnic',
    category: 'Diploma',
    degree: 'Diploma in Engineering (Mechanical, Civil, Electrical, Computer, Automobile)',
    duration: '3 Years (or 2 Years via Lateral Entry after 12th / ITI)',
    image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'Fast-track practical engineering technical training leading to early industrial jobs or lateral direct entry into 2nd year B.Tech.',
    fullOverview: 'Polytechnic diplomas provide hands-on technical skill building immediately after Class 10 or 12. Graduates can either enter manufacturing and infrastructure industries as Junior Engineers or take lateral admission directly into the 2nd year of B.Tech (JELET route in West Bengal).',
    eligibility: 'Class 10 pass with Mathematics and Science with minimum 35-45% marks (JEXPO / State Polytechnic Entrance / Direct).',
    careerOptions: ['Junior Engineer (Govt & Private)', 'Plant Technical Supervisor', 'Site Engineer (Civil/Electrical)', 'Automation Maintenance Specialist', 'Direct Lateral Entry into 2nd Year B.Tech'],
    industrySectors: ['Manufacturing & Heavy Machinery', 'Construction & Infrastructure', 'Automobile Workshops & Assembly Lines', 'Power Plants & Renewable Energy'],
    indiaAvailable: true,
    abroadAvailable: false,
    averageStartingPackageEstimate: '₹2.2 Lakhs – ₹4.5 Lakhs / annum (plus B.Tech lateral progression)',
    keySpecializations: ['Mechanical Engineering', 'Electrical Engineering', 'Civil Engineering', 'Computer Science & Technology', 'Automobile Engineering'],
    admissionRoute: 'JEXPO (West Bengal), State Polytechnic Entrances, or Direct Merit Admission in AICTE-Approved Colleges',
    documentsRequired: ['Class 10 Admit Card & Mark sheet', 'JEXPO Rank Card (if applicable)', 'Domicile / Photo ID'],
    faqs: [
      { question: 'Can I join B.Tech directly after Polytechnic?', answer: 'Yes! Diploma holders can enter the 2nd year (3rd semester) of B.Tech directly through lateral entry entrance exams like JELET in West Bengal.' }
    ]
  },
  {
    courseName: 'BAMS (Ayurvedic Medicine & Surgery)',
    slug: 'bams',
    category: 'Medical',
    degree: 'Bachelor of Ayurvedic Medicine and Surgery (BAMS)',
    duration: '5.5 Years (4.5 Years Academic + 1 Year Internship)',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'Traditional Ayurvedic and integrated modern medical system recognized by NCISM and the Ministry of AYUSH.',
    fullOverview: 'BAMS is an ancient and integrated medical degree combining traditional Ayurvedic medicine with modern anatomical and pharmacological clinical principles. The Ministry of AYUSH and global wellness tourism have created strong career growth for Ayurvedic medical officers, researchers, and wellness consultants.',
    eligibility: '10+2 with Physics, Chemistry, and Biology with minimum 50% aggregate + Mandatory NEET Qualification.',
    careerOptions: ['Ayurvedic Medical Officer (Govt / AYUSH)', 'Clinical Ayurvedic Physician & Panchakarma Specialist', 'Wellness Resort Medical Director', 'Ayurvedic Drug R&D Specialist (Dabur, Himalaya, Patanjali)', 'Lecturer in Ayurvedic Medical Colleges'],
    industrySectors: ['AYUSH Hospitals & Dispensaries', 'Ayurvedic Pharmaceutical & FMCG Industry', 'Medical Tourism & Panchakarma Spas', 'Clinical Research Centers'],
    indiaAvailable: true,
    abroadAvailable: false,
    averageStartingPackageEstimate: '₹4.0 Lakhs – ₹9.0 Lakhs / annum',
    keySpecializations: ['Kayachikitsa (Internal Medicine)', 'Panchakarma', 'Shalya Tantra (Surgery)', 'Dravyaguna (Pharmacology)', 'Kaumarbhritya (Paediatrics)'],
    admissionRoute: 'NEET UG Counselling through AACCC (All India 15%) and State AYUSH Counselling',
    documentsRequired: ['NEET Scorecard', 'Class 10 & 12 Mark sheets', 'AYUSH Counselling Allotment Memo'],
    faqs: [
      { question: 'Is NEET required for BAMS in India?', answer: 'Yes, NEET qualification is strictly mandatory for admission to all BAMS government and private colleges across India.' }
    ]
  },
  {
    courseName: 'BDS (Bachelor of Dental Surgery)',
    slug: 'bds',
    category: 'Medical',
    degree: 'Bachelor of Dental Surgery (BDS)',
    duration: '5 Years (4 Years Academic + 1 Year Paid Internship)',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'Oral healthcare, dental surgery, prosthodontics, orthodontics, and cosmetic dentistry.',
    fullOverview: 'BDS is the premier recognized undergraduate dental surgery qualification governed by the Dental Council of India (DCI). Dental graduates can establish independent clinics, join hospital dental departments, or pursue master’s specializations (MDS).',
    eligibility: '10+2 with Physics, Chemistry, Biology with minimum 50% aggregate + Mandatory NEET Qualification.',
    careerOptions: ['Dental Surgeon in Tertiary Hospitals', 'Private Dental Clinic Practice', 'Orthodontic & Cosmetic Dentistry Consultant', 'Government Dental Surgeon (Civil / Army Dental Corps)', 'MDS Specialist / Academician'],
    industrySectors: ['Dental Clinics & Chain Networks (Clove Dental, etc.)', 'Multi-Specialty Hospital Dental Wings', 'Army Dental Corps & Public Health', 'Dental Equipment & Implant Manufacturing'],
    indiaAvailable: true,
    abroadAvailable: true,
    averageStartingPackageEstimate: '₹4.0 Lakhs – ₹10.0 Lakhs / annum',
    keySpecializations: ['Orthodontics', 'Oral & Maxillofacial Surgery', 'Prosthodontics', 'Conservative Dentistry & Endodontics', 'Periodontics'],
    admissionRoute: 'NEET UG Counselling via MCC (15% AIQ & Deemed) and State Medical Counselling Boards',
    documentsRequired: ['NEET Scorecard', '10th & 12th Certificates', 'Counselling Verification Memo'],
    faqs: [
      { question: 'What are the opportunities after BDS?', answer: 'Graduates can launch private clinical practices, join multi-specialty dental hospital chains, clear MDS entrances for master’s specialization, or join government health services.' }
    ]
  }
];
