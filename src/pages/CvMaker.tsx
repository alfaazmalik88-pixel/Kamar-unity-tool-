import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Download,
  Printer,
  Plus,
  Trash2,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Upload,
  Sparkles,
  UserCheck,
  Lock,
  X,
} from 'lucide-react';
import SeoSection from '../components/common/SeoSection';
import WhatsAppShareButton from '../components/common/WhatsAppShareButton';
import TrustBadge from '../components/common/TrustBadge';
import { CV_SEO_DATA } from '../data/toolSeoData';
import { exportHighResolutionPdf } from '../utils/pdfExportEngine';
import {
  startRazorpayCheckout,
  type RazorpayPaymentReceipt,
} from '../utils/razorpayCheckout';

interface CvMakerProps {
  onBack: () => void;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  achievements: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  score: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  techStack: string;
  description: string;
  link: string;
}

export interface DesignerTemplateMeta {
  id: number;
  name: string;
  subtitle: string;
  swatch: string;
  isFree: boolean;
  price: number;
}

export interface CategoryPreset {
  id: string;
  label: string;
  jobTitle: string;
  summary: string;
  skills: string;
  languages: string;
  experiences: ExperienceItem[];
  educations: EducationItem[];
  projects: ProjectItem[];
}

export const CATEGORY_PRESETS: CategoryPreset[] = [
  {
    id: 'fresher',
    label: 'Fresher / Student',
    jobTitle: 'Graduate Executive / Office Associate',
    summary:
      'Proactive and career-oriented graduate with strong skills in computer applications, fast data processing, and business correspondence. Proven track record of academic excellence, team leadership, and fast learning. Seeking a responsible role to apply my analytical abilities, organizational skills, and dedicated work ethic to drive company productivity and support team objectives.',
    skills: 'MS Office (Word, Advanced Excel, PowerPoint), Fast Typing (40+ WPM), Data Entry & Record Keeping, Office Documentation, Email Drafting, Internet Research, MIS Reporting, Team Leadership, Time Management, Problem Solving',
    languages: 'English (Fluent), Hindi (Native)',
    experiences: [
      {
        id: 'exp-f1',
        role: 'Office Administration & Documentation Trainee',
        company: 'Apex Corporate Services & Solutions',
        duration: '2025 – 2026',
        achievements:
          'Managed digital document filing, data entry verification, and official correspondence with 99% accuracy.\nPrepared weekly Excel MIS reports, meeting agendas, and coordinated department presentations.\nAssisted senior executives in client communication and handled office scheduling smoothly.',
      },
      {
        id: 'exp-f2',
        role: 'Academic Projects Lead & Computer Lab Assistant',
        company: 'College IT & Student Academic Dept.',
        duration: '2024 – 2025',
        achievements:
          'Assisted 150+ students in practical computer lab sessions, software installation, and formatting.\nOrganized annual inter-college seminar and handled digital registration records for 500+ participants.\nCreated promotional newsletters, certificates, and student database management sheets.',
      },
    ],
    educations: [
      {
        id: 'edu-f1',
        degree: 'Bachelor Degree (B.Com / B.A. / B.Sc)',
        institution: 'State Central University',
        year: '2025',
        score: '78.4% (First Division)',
      },
      {
        id: 'edu-f2',
        degree: 'Higher Secondary School Certificate (12th)',
        institution: 'State Education Board',
        year: '2022',
        score: '82.6% (Distinction)',
      },
      {
        id: 'edu-f3',
        degree: 'Secondary School Certificate (10th Standard)',
        institution: 'Central Board of Secondary Education (CBSE)',
        year: '2020',
        score: '85.2% (Distinction)',
      },
    ],
    projects: [
      {
        id: 'proj-f1',
        title: 'Advanced Diploma in Computer Applications (ADCA)',
        techStack: 'MS Office Suite, Typing & Internet Operations',
        description: 'Completed 1-year comprehensive diploma covering advanced Excel functions, VLOOKUP, database management, and fast billing with Grade A.',
        link: '',
      },
      {
        id: 'proj-f2',
        title: 'National Typing & Digital Literacy Certification (CCC)',
        techStack: 'English & Hindi Fast Typing (45 WPM)',
        description: 'Certified in commercial document preparation, speed typing, official government e-portal filing, and email etiquette.',
        link: '',
      },
    ],
  },
  {
    id: 'computer_operator',
    label: 'Computer Operator',
    jobTitle: 'Senior Computer Operator & Billing Executive',
    summary:
      'Experienced Computer Operator with 3+ years of expertise in high-speed data entry, Tally invoicing, MS Excel inventory management, and office automation. Adept at handling high volumes of transactions with speed and accuracy, generating daily sales reports, and maintaining organized digital archives.',
    skills: 'Advanced MS Excel (VLOOKUP, Pivot Table), Fast Typing (50 WPM), Tally Prime, GST Billing, e-Way Bill, Email Handling, Scanning & Archiving, Client Invoicing, Hardware & Software Troubleshooting',
    languages: 'English (Professional), Hindi (Native)',
    experiences: [
      {
        id: 'exp-c1',
        role: 'Senior Computer Operator & Billing Lead',
        company: 'Shree Ganesh Enterprises & Traders',
        duration: '2024 – Present',
        achievements:
          'Generate 150+ daily GST invoices, credit notes, and e-Way bills using computer software with zero billing errors.\nMaintain master inventory stock registers, daily collection sheets, and cash reconciliation.\nSupervised 3 junior entry operators and reduced document turnaround time by 35%.',
      },
      {
        id: 'exp-c2',
        role: 'Data Entry Operator & Office Assistant',
        company: 'Vanguard InfoTech Services',
        duration: '2022 – 2024',
        achievements:
          'Processed 400+ daily data records into company CRM and verified physical documents.\nMaintained digital customer files, email communications, and monthly attendance logs.\nGenerated error-free weekly audit reports and handled office equipment upkeep.',
      },
    ],
    educations: [
      {
        id: 'edu-c1',
        degree: 'B.Com + ADCA (Computer Diploma)',
        institution: 'City Commerce College',
        year: '2022',
        score: '76% (First Class)',
      },
      {
        id: 'edu-c2',
        degree: 'Intermediate (12th Standard - Commerce)',
        institution: 'State Education Board',
        year: '2019',
        score: '79%',
      },
      {
        id: 'edu-c3',
        degree: 'High School (10th Standard)',
        institution: 'State Board',
        year: '2017',
        score: '81%',
      },
    ],
    projects: [
      {
        id: 'proj-c1',
        title: 'Office Inventory & Daily Billing Automation Sheet',
        techStack: 'MS Excel (Macros, Formulas) & Tally',
        description: 'Created automated monthly stock and daily sales tracking templates that reduced report generation time by 5 hours every week.',
        link: '',
      },
      {
        id: 'proj-c2',
        title: 'Customer Database Digitization & KYC Project',
        techStack: 'MS Access, Excel & Scanning Tools',
        description: 'Digitized over 5,000 legacy customer physical records into an indexed, searchable digital archive with full backup protection.',
        link: '',
      },
    ],
  },
  {
    id: 'accountant',
    label: 'Accountant / GST',
    jobTitle: 'Senior Accountant & GST Executive',
    summary:
      'Detail-oriented Accountant with 4+ years of hands-on experience in Tally Prime, GST Return Filing (GSTR-1, GSTR-3B, GSTR-9), TDS computation, bank reconciliation, and financial statement finalization. Trusted by management for rigorous ledger auditing, vendor reconciliation, and statutory tax compliance.',
    skills: 'Tally Prime, GST Return Filing, TDS & TCS, e-Way Bill, Bank Reconciliation (BRS), Balance Sheet Preparation, Profit & Loss Scrutiny, Advanced MS Excel, Vendor Ledger Scrutiny, Audit Support',
    languages: 'English (Fluent), Hindi (Native)',
    experiences: [
      {
        id: 'exp-a1',
        role: 'Senior Accountant',
        company: 'Apex Traders & Manufacturing Co.',
        duration: '2023 – Present',
        achievements:
          'Lead end-to-end accounting operations, monthly GST reconciliation (GSTR-2B vs Books), and timely tax return filings.\nPerform monthly bank reconciliations for 6 corporate accounts with average volume exceeding ₹1.5 Cr.\nPrepare trial balance, balance sheet schedules, and liaise with statutory CA auditors for year-end finalization.',
      },
      {
        id: 'exp-a2',
        role: 'Accounts & Billing Executive',
        company: 'Vardhman Commercial Agency',
        duration: '2021 – 2023',
        achievements:
          'Processed daily purchase/sales vouchers, debit/credit notes, and maintained petty cash registers.\nManaged accounts payable/receivable, conducted weekly party payment follow-ups, and reduced overdue credit by 25%.\nIssued e-invoices and e-Way bills complying strictly with GST department guidelines.',
      },
    ],
    educations: [
      {
        id: 'edu-a1',
        degree: 'Master of Commerce (M.Com - Accounting & Finance)',
        institution: 'State Central University',
        year: '2023',
        score: '74% (First Division)',
      },
      {
        id: 'edu-a2',
        degree: 'Bachelor of Commerce (B.Com - Honors)',
        institution: 'Commerce College of Excellence',
        year: '2021',
        score: '78%',
      },
      {
        id: 'edu-a3',
        degree: 'Senior Secondary (12th - Commerce & Maths)',
        institution: 'CBSE Board',
        year: '2018',
        score: '84%',
      },
    ],
    projects: [
      {
        id: 'proj-a1',
        title: 'Comprehensive GST Audit & Input Tax Credit (ITC) Reconciliation',
        techStack: 'Tally Prime, Excel Power Query & GST Portal',
        description: 'Successfully identified and reclaimed ₹4.2 Lakh of unutilized Input Tax Credit across 12 months through detailed GSTR-2B vendor matching.',
        link: '',
      },
      {
        id: 'proj-a2',
        title: 'Certified Tally Prime & Practical Taxation Diploma',
        techStack: 'Tally Academy & Tax Laws',
        description: 'Completed 6-month intensive professional diploma in Corporate Accounting, Payroll Management, and Income Tax deductions.',
        link: '',
      },
    ],
  },
  {
    id: 'teacher',
    label: 'Teacher / Faculty',
    jobTitle: 'Senior School Teacher (TGT / PRT)',
    summary:
      'Passionate and dedicated Educator with 4+ years of teaching experience in Mathematics, Science, and English. Proven track record of boosting student engagement, improving examination pass rates, and creating innovative lesson plans. Skilled in both modern smart-board digital learning and traditional classroom pedagogy.',
    skills: 'Classroom Pedagogy, Lesson Planning & Curriculum Design, Student Mentoring & Counseling, Smart Board & EdTech Tools, Continuous Evaluation, Exam Preparation, Parent-Teacher Communication, Extracurricular Coordination',
    languages: 'English (Fluent), Hindi (Native), Sanskrit (Basic)',
    experiences: [
      {
        id: 'exp-t1',
        role: 'TGT Science & Mathematics Teacher',
        company: 'St. Xavier Public Senior Secondary School',
        duration: '2023 – Present',
        achievements:
          'Taught Mathematics and Science to classes 6th to 10th with a consistent 98%+ board examination pass record.\nDeveloped interactive multimedia lesson plans, practical lab experiments, and weekly diagnostic quizzes.\nMentored 40+ students for national science talent examinations and inter-school academic competitions.',
      },
      {
        id: 'exp-t2',
        role: 'Assistant Teacher & Academic Mentor',
        company: 'Modern Vidya Mandir School',
        duration: '2021 – 2023',
        achievements:
          'Delivered foundational English, Mathematics, and EVS instruction to primary and middle school classes.\nOrganized quarterly parent-teacher meetings, monitored individual learning curves, and provided remedial support.\nCoordinated annual cultural fest, science exhibitions, and inter-house debates.',
      },
    ],
    educations: [
      {
        id: 'edu-t1',
        degree: 'Bachelor of Education (B.Ed - Science & Maths)',
        institution: 'State Teacher Training College',
        year: '2022',
        score: '82.5% (Distinction)',
      },
      {
        id: 'edu-t2',
        degree: 'Bachelor of Science (B.Sc - Mathematics / Physics)',
        institution: 'Government Science College',
        year: '2020',
        score: '76%',
      },
      {
        id: 'edu-t3',
        degree: 'Senior Secondary (12th - Science Stream)',
        institution: 'CBSE Board',
        year: '2017',
        score: '81%',
      },
    ],
    projects: [
      {
        id: 'proj-t1',
        title: 'Central Teacher Eligibility Test (CTET) Qualified',
        techStack: 'CBSE Teacher Certification',
        description: 'Qualified both Paper I (Primary) and Paper II (Upper Primary) in first attempt with top percentile marks.',
        link: '',
      },
      {
        id: 'proj-t2',
        title: 'Digital Classroom & Smart Board Pedagogy Certificate',
        techStack: 'Google Classroom, DIKSHA & Audio-Visual Teaching',
        description: 'Certified in integrating digital learning software and animated concept modules into daily school curricula.',
        link: '',
      },
    ],
  },
  {
    id: 'sales',
    label: 'Sales & Marketing',
    jobTitle: 'Senior Sales & Business Development Executive',
    summary:
      'Dynamic and revenue-focused Sales Executive with 3+ years of experience in retail showroom management, institutional sales, lead generation, and client relationship management. Consistently surpassed quarterly sales quotas by 25%+ through active relationship building, product demonstrations, and strategic upselling.',
    skills: 'B2B & B2C Sales, Showroom Operations, Client Relationship Management (CRM), Product Demonstration, Lead Generation, Price Negotiation, Sales Target Achievement, Cold Calling & Field Visits, Retail POS Billing',
    languages: 'English (Professional), Hindi (Native)',
    experiences: [
      {
        id: 'exp-s1',
        role: 'Senior Sales Executive & Team Lead',
        company: 'City Mart Retail Showroom Ltd.',
        duration: '2023 – Present',
        achievements:
          'Attended 120+ daily footfall customers, conducted persuasive product demos, and expanded monthly sales by 30%.\nManaged showroom display arrangements, seasonal campaign promotions, and resolved client queries with 98% satisfaction.\nMentored a team of 4 junior sales associates and streamlined counter billing procedures.',
      },
      {
        id: 'exp-s2',
        role: 'Business Development & Field Sales Officer',
        company: 'Apex Consumer Goods Distribution',
        duration: '2021 – 2023',
        achievements:
          'Acquired 45+ new retail accounts across regional territory and maintained daily distributor order logs.\nAchieved 115% of annual sales target and received Best Field Executive award for consecutive quarters.\nConducted weekly market surveys, competitor pricing checks, and prepared monthly performance reports.',
      },
    ],
    educations: [
      {
        id: 'edu-s1',
        degree: 'Bachelor of Business Administration (BBA - Marketing)',
        institution: 'National Institute of Management',
        year: '2021',
        score: '75%',
      },
      {
        id: 'edu-s2',
        degree: 'Higher Secondary (12th Standard - Commerce)',
        institution: 'State Education Board',
        year: '2018',
        score: '78%',
      },
      {
        id: 'edu-s3',
        degree: 'Secondary School (10th Standard)',
        institution: 'CBSE Board',
        year: '2016',
        score: '80%',
      },
    ],
    projects: [
      {
        id: 'proj-s1',
        title: 'Star Performer of the Year Award (Festive Mega Campaign)',
        techStack: 'Retail Sales & Client Retention',
        description: 'Recognized by Regional Sales Director for achieving highest counter conversions and ₹35 Lakh revenue during Diwali festive sale.',
        link: '',
      },
      {
        id: 'proj-s2',
        title: 'Customer Relationship & Modern Sales Strategy Certificate',
        techStack: 'Salesforce CRM, Consultative Selling',
        description: 'Completed 3-month advanced certification in customer retention strategies, objection handling, and high-value closing.',
        link: '',
      },
    ],
  },
  {
    id: 'technician',
    label: 'ITI / Technician',
    jobTitle: 'Senior Electrical Supervisor & Maintenance Technician (ITI)',
    summary:
      'Certified and licensed Electrical Technician (ITI) with 4+ years of industrial and commercial experience in 3-phase machinery, control panels, wiring installation, solar inverters, and emergency maintenance. Proven commitment to 100% workplace safety compliance, preventive maintenance, and rapid troubleshooting.',
    skills: 'Electrical Wiring (Domestic & Industrial), Control Panel Maintenance, 3-Phase Motors, Solar Inverter & Battery Setup, CCTV Installation, DG Set Upkeep, Preventive Maintenance, Multimeter Diagnostics, Safety Protocols',
    languages: 'English (Working), Hindi (Native)',
    experiences: [
      {
        id: 'exp-i1',
        role: 'Senior Maintenance Technician',
        company: 'Apex Industrial Works & Manufacturing',
        duration: '2023 – Present',
        achievements:
          'Execute scheduled preventive maintenance of 50+ industrial motors, distribution switchboards, and air compressors.\nReduced plant electrical downtime by 40% through proactive thermography testing and regular cable harness servicing.\nEnsure total compliance with Indian Electricity Rules and zero safety lost-time incidents across 24 consecutive months.',
      },
      {
        id: 'exp-i2',
        role: 'Electrical & Panel Technician',
        company: 'Vanguard Engineering Services',
        duration: '2021 – 2023',
        achievements:
          'Installed commercial electrical conduit systems, sub-metering panels, and earthing pits for commercial complexes.\nCarried out residential solar on-grid inverter installations and commercial CCTV surveillance network cabling.\nResponded to emergency power backup breakdowns and restored generator connectivity within tight SLA limits.',
      },
    ],
    educations: [
      {
        id: 'edu-i1',
        degree: 'ITI Diploma (Electrician Trade - 2 Years NCVT)',
        institution: 'Government Industrial Training Institute (ITI)',
        year: '2021',
        score: '84.6% (First Class with Distinction)',
      },
      {
        id: 'edu-i2',
        degree: 'Senior Secondary (12th Standard - Science/Vocational)',
        institution: 'State Education Board',
        year: '2019',
        score: '72%',
      },
      {
        id: 'edu-i3',
        degree: 'High School (10th Standard)',
        institution: 'State Board',
        year: '2017',
        score: '75%',
      },
    ],
    projects: [
      {
        id: 'proj-i1',
        title: 'Commercial Rooftop Solar & Inverter Installation Project',
        techStack: 'Solar PV Panels, 15kW Inverter, Net Metering',
        description: 'Successfully supervised installation of 15kW commercial solar rooftop plant with complete earthing, ACDB/DCDB boxes, and grid safety sync.',
        link: '',
      },
      {
        id: 'proj-i2',
        title: 'Industrial Automation & Control Wiring Certification',
        techStack: 'Relays, Contactors, Star-Delta Starters',
        description: 'Certified in reading complex electrical schematics, assembling control boards, and testing motor starter protection circuits.',
        link: '',
      },
    ],
  },
  {
    id: 'medical',
    label: 'Medical / Nurse',
    jobTitle: 'Senior Staff Nurse / Clinical Healthcare Executive',
    summary:
      'Compassionate and registered Healthcare Professional with 3+ years of clinical nursing experience in multi-specialty hospitals. Skilled in emergency triage, patient vitals monitoring, medication administration, ICU/ward management, and patient counseling. Dedicated to delivering empathetic, high-standard patient care.',
    skills: 'Patient Care & Nursing Ethics, Vitals Monitoring, IV Cannulation & Fluid Therapy, Emergency First Aid & Triage, Medication Administration, Infection Control Protocols, Electronic Health Records (EHR), Pre & Post-Operative Care',
    languages: 'English (Professional), Hindi (Native)',
    experiences: [
      {
        id: 'exp-m1',
        role: 'Staff Nurse (Inpatient & General Ward)',
        company: 'City Care Multispeciality Hospital',
        duration: '2023 – Present',
        achievements:
          'Deliver round-the-clock nursing care to 25+ admitted patients, administer scheduled medications, and monitor vital parameters.\nAssist attending physicians and surgeons during daily ward rounds, wound dressings, and emergency interventions.\nMaintain sterile ward environment complying strictly with NABH hospital infection control guidelines.',
      },
      {
        id: 'exp-m2',
        role: 'Nursing Trainee & OPD Assistant',
        company: 'LifeLine Medical Center & Polyclinic',
        duration: '2021 – 2023',
        achievements:
          'Recorded patient triage histories, blood pressure, sugar readings, and prepared patients for clinical consultations.\nHandled vaccination schedules, phlebotomy, basic surgical dressing, and patient discharge counseling.\nMaintained accurate electronic patient admission registers and daily pharmacy consumable logs.',
      },
    ],
    educations: [
      {
        id: 'edu-m1',
        degree: 'General Nursing & Midwifery (GNM / B.Sc Nursing)',
        institution: 'State Nursing & Medical Sciences College',
        year: '2021',
        score: '81.4% (First Division)',
      },
      {
        id: 'edu-m2',
        degree: 'Senior Secondary (12th Standard - Biology & Chemistry)',
        institution: 'State Education Board',
        year: '2018',
        score: '78%',
      },
      {
        id: 'edu-m3',
        degree: 'Secondary School (10th Standard)',
        institution: 'CBSE Board',
        year: '2016',
        score: '82%',
      },
    ],
    projects: [
      {
        id: 'proj-m1',
        title: 'Basic Life Support (BLS) & CPR Provider Certification',
        techStack: 'American Heart Association (AHA) Standards',
        description: 'Certified in adult and pediatric cardiopulmonary resuscitation, automated external defibrillator (AED) operation, and emergency airway management.',
        link: '',
      },
      {
        id: 'proj-m2',
        title: 'Infection Prevention & Patient Safety Protocol Workshop',
        techStack: 'Hospital Quality Assurance Standards',
        description: 'Completed specialized training on biomedical waste segregation, surgical sterilization, and preventing hospital-acquired infections.',
        link: '',
      },
    ],
  },
  {
    id: 'driver_security',
    label: 'Driver / Security',
    jobTitle: 'Executive Driver & Corporate Fleet Supervisor',
    summary:
      'Reliable, highly disciplined, and punctual professional with 6+ years of accident-free driving experience for senior corporate executives and commercial transport fleets. Possesses a valid commercial license (LMV/HMV), flawless service history, extensive knowledge of city routes/highways, and strict commitment to vehicle maintenance.',
    skills: 'Commercial Driving (LMV / HMV), GPS Navigation, Defensive Driving, Routine Vehicle Maintenance, VIP Protocol & Discretion, Fuel Log & Mileage Management, Visitor Security Screening, Punctuality & Dedication',
    languages: 'English (Basic), Hindi (Native)',
    experiences: [
      {
        id: 'exp-d1',
        role: 'Executive Corporate Driver & Fleet In-charge',
        company: 'Metro Corporate Travels & Logistics',
        duration: '2022 – Present',
        achievements:
          'Chauffeur senior corporate directors and international delegates across city and inter-state routes with 100% on-time record.\nConduct regular vehicle inspections, oil/tire pressure checks, and schedule preventive service appointments.\nMaintained clean zero-accident, zero-traffic violation record across 1,50,000+ kilometers driven.',
      },
      {
        id: 'exp-d2',
        role: 'Commercial Vehicle Driver & Security Associate',
        company: 'Vardhman Secure Transport Services',
        duration: '2019 – 2022',
        achievements:
          'Operated commercial transport vans, performed daily material pickups, airport transfers, and parcel deliveries.\nMaintained daily kilometer logbooks, toll receipts, and fuel expense vouchers with complete transparency.\nAssisted security team with facility gate passes, vehicle bag checks, and parking coordination.',
      },
    ],
    educations: [
      {
        id: 'edu-d1',
        degree: 'Senior Secondary School (12th Standard)',
        institution: 'State Education Board',
        year: '2018',
        score: '68%',
      },
      {
        id: 'edu-d2',
        degree: 'High School Certificate (10th Standard)',
        institution: 'Government High School',
        year: '2016',
        score: '72%',
      },
    ],
    projects: [
      {
        id: 'proj-d1',
        title: 'Valid Commercial Driving License (LMV / Transport) & Clean Police Verification',
        techStack: 'Government RTO & Police Verified',
        description: 'Holds valid permanent commercial license with endorsements and updated official police verification certificate.',
        link: '',
      },
      {
        id: 'proj-d2',
        title: 'Defensive Driving & Emergency First Aid Training',
        techStack: 'Road Safety Institute Standards',
        description: 'Certified in highway night driving protocols, emergency breakdown safety, tire change, and basic first aid handling.',
        link: '',
      },
    ],
  },
  {
    id: 'it_developer',
    label: 'Software / IT',
    jobTitle: 'Full-Stack Software Engineer',
    summary:
      'Results-driven Full-Stack Software Engineer with 3+ years of experience in architecting responsive web applications, robust REST APIs, and modern database architectures. Proficient in React, TypeScript, Node.js, Next.js, and PostgreSQL. Passionate about writing clean, maintainable code and delivering high-performance user experiences.',
    skills: 'JavaScript, TypeScript, React.js, Next.js, Node.js, Express, PostgreSQL, MongoDB, Tailwind CSS, REST APIs, Git & GitHub, Docker, AWS (S3, EC2), CI/CD Pipelines, Agile/Scrum',
    languages: 'English (Fluent), Hindi (Native)',
    experiences: [
      {
        id: 'exp-it1',
        role: 'Senior Full-Stack Developer',
        company: 'TechNova Solutions Pvt. Ltd.',
        duration: '2023 – Present',
        achievements:
          'Architected and deployed customer billing portal handling 50,000+ monthly active users, improving page load speeds by 42%.\nBuilt scalable REST microservices in Node.js/TypeScript with JWT authentication, rate limiting, and PostgreSQL integration.\nMentored 3 junior developers, conducted code reviews, and established automated end-to-end testing pipelines.',
      },
      {
        id: 'exp-it2',
        role: 'Frontend Web Developer',
        company: 'Innovate Digital Agency',
        duration: '2021 – 2023',
        achievements:
          'Developed 15+ responsive client websites using React.js, Tailwind CSS, and headless CMS integrations with 99.9% uptime.\nIntegrated third-party payment gateways (Razorpay, Stripe) and analytics dashboards with real-time charts.\nCollaborated closely with UI/UX designers to translate Figma mockups into pixel-perfect, accessible web interfaces.',
      },
    ],
    educations: [
      {
        id: 'edu-it1',
        degree: 'Bachelor of Technology (B.Tech - Computer Science & Engineering)',
        institution: 'National Institute of Technology',
        year: '2021',
        score: '8.7 CGPA (First Class with Distinction)',
      },
      {
        id: 'edu-it2',
        degree: 'Senior Secondary (12th - Physics, Chemistry, Maths)',
        institution: 'CBSE Board',
        year: '2017',
        score: '88.4%',
      },
      {
        id: 'edu-it3',
        degree: 'High School (10th Standard)',
        institution: 'CBSE Board',
        year: '2015',
        score: '9.4 CGPA',
      },
    ],
    projects: [
      {
        id: 'proj-it1',
        title: 'GST Billing & Khata Cloud Management System',
        techStack: 'React, TypeScript, Node.js, PostgreSQL, jsPDF',
        description: 'Full-featured enterprise accounting application enabling automated multi-tier tax invoices, inventory tracking, and one-click PDF generation.',
        link: 'github.com/rahulkumar/gst-khata-cloud',
      },
      {
        id: 'proj-it2',
        title: 'Real-Time Collaborative Document Workspace',
        techStack: 'Next.js, WebSockets, Tailwind CSS, Redis',
        description: 'Created a collaborative rich-text editor with live multi-user cursor tracking, version history, and role-based permissions.',
        link: 'github.com/rahulkumar/realtime-doc-workspace',
      },
    ],
  },
];

// Design 1 is Simple Black & White ATS (100% FREE); Designs 2 to 20 are Paid Colorful Designer Templates (₹19)
export const DESIGNER_TEMPLATES: DesignerTemplateMeta[] = [
  { id: 1, name: 'Design 1 (FREE)', subtitle: 'Simple Plain B&W ATS (Free)', swatch: '#111827', isFree: true, price: 0 },
  { id: 2, name: 'Design 2 (₹19)', subtitle: 'Navy Left Sidebar', swatch: '#0f172a', isFree: false, price: 19 },
  { id: 3, name: 'Design 3 (₹19)', subtitle: 'Emerald Right Sidebar', swatch: '#065f46', isFree: false, price: 19 },
  { id: 4, name: 'Design 4 (₹19)', subtitle: 'Crimson Timeline', swatch: '#be123c', isFree: false, price: 19 },
  { id: 5, name: 'Design 5 (₹19)', subtitle: 'Violet Bento Cards', swatch: '#5b21b6', isFree: false, price: 19 },
  { id: 6, name: 'Design 6 (₹19)', subtitle: 'Amber Numbered', swatch: '#d97706', isFree: false, price: 19 },
  { id: 7, name: 'Design 7 (₹19)', subtitle: 'Royal Serif Luxury', swatch: '#0f766e', isFree: false, price: 19 },
  { id: 8, name: 'Design 8 (₹19)', subtitle: 'Magenta Spotlight', swatch: '#a21caf', isFree: false, price: 19 },
  { id: 9, name: 'Design 9 (₹19)', subtitle: 'Cyan 50/50 Split', swatch: '#0891b2', isFree: false, price: 19 },
  { id: 10, name: 'Design 10 (₹19)', subtitle: 'Orange Top + Rail', swatch: '#c2410c', isFree: false, price: 19 },
  { id: 11, name: 'Design 11 (₹19)', subtitle: 'Green Box Grid', swatch: '#15803d', isFree: false, price: 19 },
  { id: 12, name: 'Design 12 (₹19)', subtitle: 'Pink Floating Card', swatch: '#be185d', isFree: false, price: 19 },
  { id: 13, name: 'Design 13 (₹19)', subtitle: 'Sky Center Spine', swatch: '#0284c7', isFree: false, price: 19 },
  { id: 14, name: 'Design 14 (₹19)', subtitle: 'Olive Skill Bars', swatch: '#3f6212', isFree: false, price: 19 },
  { id: 15, name: 'Design 15 (₹19)', subtitle: 'Purple Classic CV', swatch: '#6b21a8', isFree: false, price: 19 },
  { id: 16, name: 'Design 16 (₹19)', subtitle: 'Red Magazine Pro', swatch: '#dc2626', isFree: false, price: 19 },
  { id: 17, name: 'Design 17 (₹19)', subtitle: 'Gold Executive', swatch: '#ca8a04', isFree: false, price: 19 },
  { id: 18, name: 'Design 18 (₹19)', subtitle: 'Royal Gold Frame', swatch: '#1e293b', isFree: false, price: 19 },
  { id: 19, name: 'Design 19 (₹19)', subtitle: 'Teal Side Ribbon', swatch: '#0d9488', isFree: false, price: 19 },
  { id: 20, name: 'Design 20 (₹19)', subtitle: 'Coral Sunset Pro', swatch: '#e11d48', isFree: false, price: 19 },
];

export default function CvMaker({ onBack }: CvMakerProps) {
  const [selectedTemplateId, setSelectedTemplateId] = useState<number>(1);
  const [unlockedTemplates, setUnlockedTemplates] = useState<number[]>([1]);
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);
  const [paymentError, setPaymentError] = useState<string>('');
  const [paymentReceipt, setPaymentReceipt] = useState<RazorpayPaymentReceipt | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('fresher');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [previewScale, setPreviewScale] = useState<number>(1);
  const [sheetHeight, setSheetHeight] = useState<number>(1123);
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const scaleWrapperRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const checkoutAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const updateScale = () => {
      if (previewContainerRef.current) {
        const w = previewContainerRef.current.clientWidth;
        if (w > 0 && w < 794) {
          setPreviewScale(w / 794);
        } else {
          setPreviewScale(1);
        }
      }
      if (sheetRef.current) {
        setSheetHeight(Math.max(1123, sheetRef.current.scrollHeight || 1123));
      }
    };
    updateScale();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateScale);
      if (previewContainerRef.current) ro.observe(previewContainerRef.current);
      if (sheetRef.current) ro.observe(sheetRef.current);
    }
    window.addEventListener('resize', updateScale);
    return () => {
      window.removeEventListener('resize', updateScale);
      ro?.disconnect();
    };
  }, [selectedTemplateId, mobileTab]);

  const [fullName, setFullName] = useState('Rahul Kumar');
  const [jobTitle, setJobTitle] = useState(CATEGORY_PRESETS[0].jobTitle);
  const [email, setEmail] = useState('rahul.kumar@gmail.com');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [location, setLocation] = useState('New Delhi, India');
  const [portfolio, setPortfolio] = useState('linkedin.com/in/rahul-kumar');
  const [photoDataUrl, setPhotoDataUrl] = useState<string>('');
  const [summary, setSummary] = useState(CATEGORY_PRESETS[0].summary);
  const [skills, setSkills] = useState(CATEGORY_PRESETS[0].skills);
  const [languages, setLanguages] = useState(CATEGORY_PRESETS[0].languages);
  const [experiences, setExperiences] = useState<ExperienceItem[]>(CATEGORY_PRESETS[0].experiences);
  const [educations, setEducations] = useState<EducationItem[]>(CATEGORY_PRESETS[0].educations);
  const [projects, setProjects] = useState<ProjectItem[]>(CATEGORY_PRESETS[0].projects);

  const activeMeta =
    DESIGNER_TEMPLATES.find((t) => t.id === selectedTemplateId) || DESIGNER_TEMPLATES[0];

  const isUnlocked = activeMeta.isFree || unlockedTemplates.includes(activeMeta.id);

  const handleSelectCategory = (preset: CategoryPreset) => {
    setSelectedCategoryId(preset.id);
    setJobTitle(preset.jobTitle);
    setSummary(preset.summary);
    setSkills(preset.skills);
    setLanguages(preset.languages);
    setExperiences(preset.experiences.map((e) => ({ ...e })));
    setEducations(preset.educations.map((e) => ({ ...e })));
    setProjects(preset.projects.map((p) => ({ ...p })));
  };

  const handlePrevTemplate = () => {
    setSelectedTemplateId((prev) => (prev <= 1 ? 20 : prev - 1));
  };

  const handleNextTemplate = () => {
    setSelectedTemplateId((prev) => (prev >= 20 ? 1 : prev + 1));
  };

  const skillList = skills
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const languageList = languages
    .split(',')
    .map((l) => l.trim())
    .filter(Boolean);

  const initials =
    fullName
      .trim()
      .split(/\s+/)
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'CV';

  const getBullets = (text: string) =>
    text
      .split('\n')
      .map((b) => b.trim())
      .filter(Boolean);

  const scrollTemplates = (dir: 'left' | 'right') => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: dir === 'left' ? -260 : 260,
        behavior: 'smooth',
      });
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setPhotoDataUrl(ev.target.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const addExperience = () =>
    setExperiences((prev) => [
      ...prev,
      {
        id: 'exp-' + Date.now(),
        role: 'Job Role / Designation',
        company: 'Company / Organization Name',
        duration: '2024 – Present',
        achievements: 'Handled daily operations responsibly and achieved key targets.',
      },
    ]);
  const removeExperience = (id: string) =>
    setExperiences((prev) => prev.filter((item) => item.id !== id));
  const updateExperience = (id: string, field: keyof ExperienceItem, value: string) =>
    setExperiences((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );

  const addProject = () =>
    setProjects((prev) => [
      ...prev,
      {
        id: 'proj-' + Date.now(),
        title: 'Certificate / Achievement / Project',
        techStack: 'Details',
        description: 'Completed certification or special achievement.',
        link: '',
      },
    ]);
  const removeProject = (id: string) =>
    setProjects((prev) => prev.filter((item) => item.id !== id));
  const updateProject = (id: string, field: keyof ProjectItem, value: string) =>
    setProjects((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );

  const addEducation = () =>
    setEducations((prev) => [
      ...prev,
      {
        id: 'edu-' + Date.now(),
        degree: '10th / 12th / Degree / Diploma',
        institution: 'Board / University / Institute',
        year: '2024',
        score: '75%',
      },
    ]);
  const removeEducation = (id: string) =>
    setEducations((prev) => prev.filter((item) => item.id !== id));
  const updateEducation = (id: string, field: keyof EducationItem, value: string) =>
    setEducations((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );

  const handleClear = () => {
    setFullName('');
    setJobTitle('');
    setEmail('');
    setPhone('');
    setLocation('');
    setPortfolio('');
    setPhotoDataUrl('');
    setSummary('');
    setSkills('');
    setLanguages('');
    setExperiences([]);
    setProjects([]);
    setEducations([]);
  };

  // Uncut Full-A4 PDF Capture (Locked 794px x 1123px)
  const executePdfDownload = async () => {
    if (!sheetRef.current) return;
    setIsGeneratingPdf(true);

    try {
      const safeName =
        (fullName || 'cv')
          .toLowerCase()
          .replace(/[^a-z0-9-_]+/g, '-')
          .replace(/^-|-$/g, '') || 'cv';

      await exportHighResolutionPdf({
        element: sheetRef.current,
        fileName: `${safeName}-design-${selectedTemplateId}.pdf`,
        backgroundColor: '#ffffff',
        targetWidthPx: 794,
        fitSinglePageA4: true,
      });
    } catch {
      window.print();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleDownloadClick = () => {
    if (!isUnlocked) {
      setPaymentError('');
      setPaymentReceipt(null);
      setShowPaymentModal(true);
      return;
    }
    executePdfDownload();
  };

  const handleClosePaymentModal = () => {
    if (checkoutAbortRef.current) {
      checkoutAbortRef.current.abort();
      checkoutAbortRef.current = null;
    }
    setIsProcessingPayment(false);
    setPaymentError('');
    setShowPaymentModal(false);
    if (paymentReceipt) {
      setPaymentReceipt(null);
    }
  };

  const handleConfirmPayment = async () => {
    if (checkoutAbortRef.current) {
      checkoutAbortRef.current.abort();
    }
    const controller = new AbortController();
    checkoutAbortRef.current = controller;

    setPaymentError('');
    setIsProcessingPayment(true);

    await startRazorpayCheckout({
      amountInr: 19,
      productName: `Resume / CV PDF — ${activeMeta.name}`,
      description: 'Designer ATS Resume Watermark-Free High-Resolution PDF',
      signal: controller.signal,
      onSuccess: (receipt) => {
        checkoutAbortRef.current = null;
        setIsProcessingPayment(false);
        setPaymentReceipt(receipt);
        setMobileTab('preview');
        setUnlockedTemplates((prev) =>
          prev.includes(selectedTemplateId) ? prev : [...prev, selectedTemplateId]
        );
        setTimeout(() => {
          executePdfDownload();
        }, 250);
      },
      onDismiss: () => {
        checkoutAbortRef.current = null;
        setIsProcessingPayment(false);
      },
      onError: (message) => {
        checkoutAbortRef.current = null;
        setIsProcessingPayment(false);
        setPaymentError(message);
      },
    });
  };

  const renderPhotoCircle = (sizePx: number, borderColor: string, bgColor: string, textColor = '#ffffff') => (
    <div
      style={{
        width: `${sizePx}px`,
        height: `${sizePx}px`,
        borderRadius: '50%',
        border: `3px solid ${borderColor}`,
        backgroundColor: bgColor,
        color: textColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 800,
        fontSize: `${Math.round(sizePx * 0.34)}px`,
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      {photoDataUrl ? (
        <img
          src={photoDataUrl}
          alt={fullName}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );

  // ============================================================================
  // 20 UNCUT A4 DESIGNER TEMPLATES (794px EXACT WIDTH, ZERO OVERFLOW)
  // ============================================================================
  const renderUniqueDesignerTemplate = () => {
    switch (selectedTemplateId) {
      // ------------------------------------------------------------------------
      // DESIGN 1 (FREE): 100% PLAIN BLACK & WHITE ATS STANDARD
      // ------------------------------------------------------------------------
      case 1:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff', padding: '32px 36px', color: '#000000', fontFamily: 'Arial, Helvetica, sans-serif' }}>
            <div style={{ borderBottom: '2px solid #000000', paddingBottom: '12px', marginBottom: '16px' }}>
              <div role="heading" aria-level={2} style={{ fontSize: '25px', fontWeight: 700, textTransform: 'uppercase' }}>{fullName || 'Your Name'}</div>
              <div style={{ fontSize: '13.5px', fontWeight: 700, marginTop: '3px' }}>{jobTitle}</div>
              <div style={{ fontSize: '12px', marginTop: '5px' }}>
                {[phone, email, location, portfolio].filter(Boolean).join('  |  ')}
              </div>
            </div>

            {summary && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid #000000', paddingBottom: '2px', marginBottom: '6px' }}>Career Objective / Summary</div>
                <p style={{ fontSize: '12px', lineHeight: 1.55 }}>{summary}</p>
              </div>
            )}

            {skillList.length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid #000000', paddingBottom: '2px', marginBottom: '6px' }}>Core Skills</div>
                <p style={{ fontSize: '12px', lineHeight: 1.55 }}>{skillList.join(', ')}</p>
              </div>
            )}

            {experiences.length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid #000000', paddingBottom: '2px', marginBottom: '8px' }}>Work Experience</div>
                {experiences.map((exp) => (
                  <div key={exp.id} style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', fontWeight: 700 }}>
                      <span>{exp.role} — {exp.company}</span>
                      <span>{exp.duration}</span>
                    </div>
                    <ul style={{ paddingLeft: '18px', fontSize: '12px', lineHeight: 1.55, marginTop: '4px' }}>
                      {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {projects.length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid #000000', paddingBottom: '2px', marginBottom: '8px' }}>Certificates & Achievements</div>
                {projects.map((p) => (
                  <div key={p.id} style={{ marginBottom: '8px', fontSize: '12px' }}>
                    <strong>{p.title}</strong> ({p.techStack})
                    <div>{p.description}</div>
                  </div>
                ))}
              </div>
            )}

            {educations.length > 0 && (
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid #000000', paddingBottom: '2px', marginBottom: '8px' }}>Education & Languages</div>
                {educations.map((e) => (
                  <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '5px' }}>
                    <span><strong>{e.degree}</strong>, {e.institution}</span>
                    <span>{e.year} ({e.score})</span>
                  </div>
                ))}
                {languageList.length > 0 && <div style={{ fontSize: '12px', marginTop: '8px' }}><strong>Languages:</strong> {languageList.join(', ')}</div>}
              </div>
            )}

            {/* Standard Personal Details & Declaration (Fills entire A4 professionally) */}
            <div style={{ marginTop: '18px', paddingTop: '10px', borderTop: '1px solid #000000' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid #000000', paddingBottom: '2px', marginBottom: '8px' }}>Personal Profile &amp; Declaration</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', fontSize: '11.5px', marginBottom: '8px', lineHeight: 1.5 }}>
                <div>• <strong>Father's Name:</strong> Sh. Rakesh Kumar</div>
                <div>• <strong>Date of Birth:</strong> 15th August 2000</div>
                <div>• <strong>Gender / Status:</strong> Male / Unmarried</div>
                <div>• <strong>Nationality:</strong> Indian</div>
              </div>

              <div style={{ fontSize: '11px', color: '#111827', marginTop: '6px', lineHeight: 1.45, fontStyle: 'italic' }}>
                I hereby declare that all the information furnished in this curriculum vitae is true, complete, and correct to the best of my knowledge and belief.
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '18px', fontSize: '11.5px' }}>
                <div>
                  <div><strong>Place:</strong> {location || 'New Delhi'}</div>
                  <div><strong>Date:</strong> {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ width: '130px', borderBottom: '1px solid #000000', marginBottom: '4px' }} />
                  <strong>({fullName || 'Candidate Signature'})</strong>
                </div>
              </div>
            </div>
          </div>
        );

      // ------------------------------------------------------------------------
      // DESIGN 2 (₹19): NAVY LEFT SIDEBAR (33% / 67%)
      // ------------------------------------------------------------------------
      case 2:
        return (
          <div style={{ display: 'grid', gridTemplateColumns: '260px 534px', minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff' }}>
            <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', padding: '26px 18px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                {renderPhotoCircle(84, '#38bdf8', '#1e293b', '#38bdf8')}
                <div role="heading" aria-level={2} style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff', marginTop: '12px', marginBottom: '4px' }}>{fullName || 'Your Name'}</div>
                <div style={{ fontSize: '12px', color: '#38bdf8', fontWeight: 600 }}>{jobTitle}</div>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', letterSpacing: '1px', textTransform: 'uppercase', borderBottom: '1px solid #334155', paddingBottom: '5px', marginBottom: '8px' }}>Contact</div>
                <div style={{ fontSize: '11.5px', lineHeight: 1.7, color: '#e2e8f0', wordBreak: 'break-word' }}>
                  {phone && <div>☎ {phone}</div>}
                  {email && <div>✉ {email}</div>}
                  {location && <div>⌖ {location}</div>}
                  {portfolio && <div>⌘ {portfolio}</div>}
                </div>
              </div>

              {skillList.length > 0 && (
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', letterSpacing: '1px', textTransform: 'uppercase', borderBottom: '1px solid #334155', paddingBottom: '5px', marginBottom: '8px' }}>Skills</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {skillList.map((s, i) => (
                      <span key={i} style={{ backgroundColor: '#1e293b', border: '1px solid #38bdf8', color: '#e0f2fe', padding: '3px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {languageList.length > 0 && (
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', letterSpacing: '1px', textTransform: 'uppercase', borderBottom: '1px solid #334155', paddingBottom: '5px', marginBottom: '8px' }}>Languages</div>
                  {languageList.map((l, i) => (
                    <div key={i} style={{ fontSize: '11.5px', color: '#cbd5e1', marginBottom: '4px' }}>• {l}</div>
                  ))}
                </div>
              )}

              {educations.length > 0 && (
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', letterSpacing: '1px', textTransform: 'uppercase', borderBottom: '1px solid #334155', paddingBottom: '5px', marginBottom: '8px' }}>Education</div>
                  {educations.map((edu) => (
                    <div key={edu.id} style={{ marginBottom: '10px', fontSize: '11.5px' }}>
                      <div style={{ fontWeight: 700, color: '#ffffff' }}>{edu.degree}</div>
                      <div style={{ color: '#94a3b8' }}>{edu.institution}</div>
                      <div style={{ color: '#38bdf8', fontSize: '11px' }}>{edu.year} · {edu.score}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ padding: '26px 24px', boxSizing: 'border-box', color: '#1e293b', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {summary && (
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', borderBottom: '2px solid #0284c7', paddingBottom: '4px', marginBottom: '8px' }}>Career Objective / Profile</h3>
                  <p style={{ fontSize: '12.5px', lineHeight: 1.6, color: '#334155' }}>{summary}</p>
                </div>
              )}

              {experiences.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', borderBottom: '2px solid #0284c7', paddingBottom: '4px', marginBottom: '10px' }}>Work Experience</h3>
                  {experiences.map((exp) => (
                    <div key={exp.id} style={{ marginBottom: '14px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <strong style={{ fontSize: '13.5px', color: '#0f172a' }}>{exp.role}</strong>
                        <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#0284c7' }}>{exp.duration}</span>
                      </div>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', marginBottom: '5px' }}>{exp.company}</div>
                      <ul style={{ paddingLeft: '16px', fontSize: '12px', lineHeight: 1.55, color: '#334155' }}>
                        {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {projects.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', borderBottom: '2px solid #0284c7', paddingBottom: '4px', marginBottom: '10px' }}>Certificates & Highlights</h3>
                  {projects.map((p) => (
                    <div key={p.id} style={{ marginBottom: '12px', padding: '10px', backgroundColor: '#f8fafc', borderLeft: '3px solid #0284c7', borderRadius: '4px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <strong style={{ fontSize: '13px', color: '#0f172a' }}>{p.title}</strong>
                        <span style={{ fontSize: '11px', color: '#0284c7', fontWeight: 700 }}>{p.techStack}</span>
                      </div>
                      <p style={{ fontSize: '12px', color: '#475569', marginTop: '4px' }}>{p.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      // ------------------------------------------------------------------------
      // DESIGN 3 (₹19): EMERALD RIGHT SIDEBAR
      // ------------------------------------------------------------------------
      case 3:
        return (
          <div style={{ display: 'grid', gridTemplateColumns: '534px 260px', minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff' }}>
            <div style={{ padding: '26px 24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={{ borderBottom: '3px solid #059669', paddingBottom: '12px' }}>
                <div role="heading" aria-level={2} style={{ fontSize: '26px', fontWeight: 900, color: '#064e3b' }}>{fullName || 'Your Name'}</div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#059669', marginTop: '2px' }}>{jobTitle}</div>
                {summary && <p style={{ fontSize: '12px', color: '#374151', marginTop: '8px', lineHeight: 1.55 }}>{summary}</p>}
              </div>

              {experiences.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#065f46', textTransform: 'uppercase', marginBottom: '10px' }}>Work Experience</h3>
                  {experiences.map((exp) => (
                    <div key={exp.id} style={{ marginBottom: '14px', paddingLeft: '12px', borderLeft: '3px solid #10b981' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <strong style={{ fontSize: '13.5px', color: '#111827' }}>{exp.role}</strong>
                        <span style={{ fontSize: '11px', backgroundColor: '#ecfdf5', color: '#047857', padding: '2px 8px', borderRadius: '10px', fontWeight: 700 }}>{exp.duration}</span>
                      </div>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: '#059669', marginBottom: '4px' }}>{exp.company}</div>
                      <ul style={{ paddingLeft: '16px', fontSize: '12px', color: '#374151', lineHeight: 1.5 }}>
                        {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {projects.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#065f46', textTransform: 'uppercase', marginBottom: '10px' }}>Certificates & Highlights</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    {projects.map((p) => (
                      <div key={p.id} style={{ border: '1px solid #a7f3d0', backgroundColor: '#f0fdf4', padding: '10px', borderRadius: '8px' }}>
                        <strong style={{ fontSize: '12.5px', color: '#064e3b', display: 'block' }}>{p.title}</strong>
                        <span style={{ fontSize: '10.5px', color: '#059669', fontWeight: 700 }}>{p.techStack}</span>
                        <p style={{ fontSize: '11.5px', color: '#374151', marginTop: '4px' }}>{p.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div style={{ backgroundColor: '#064e3b', color: '#ecfdf5', padding: '26px 18px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                {renderPhotoCircle(84, '#34d399', '#047857', '#ffffff')}
              </div>

              <div style={{ backgroundColor: '#065f46', padding: '12px', borderRadius: '8px', fontSize: '11.5px', lineHeight: 1.7, wordBreak: 'break-word' }}>
                <div style={{ fontWeight: 800, color: '#6ee7b7', textTransform: 'uppercase', marginBottom: '6px', fontSize: '11px' }}>Direct Contact</div>
                {phone && <div>{phone}</div>}
                {email && <div>{email}</div>}
                {location && <div>{location}</div>}
                {portfolio && <div>{portfolio}</div>}
              </div>

              {skillList.length > 0 && (
                <div>
                  <div style={{ fontWeight: 800, color: '#6ee7b7', textTransform: 'uppercase', marginBottom: '8px', fontSize: '11px' }}>Skills</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {skillList.map((s, i) => (
                      <span key={i} style={{ backgroundColor: '#047857', color: '#ffffff', padding: '3px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 600 }}>{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {educations.length > 0 && (
                <div>
                  <div style={{ fontWeight: 800, color: '#6ee7b7', textTransform: 'uppercase', marginBottom: '8px', fontSize: '11px' }}>Education</div>
                  {educations.map((e) => (
                    <div key={e.id} style={{ marginBottom: '10px', fontSize: '11.5px' }}>
                      <div style={{ fontWeight: 700, color: '#ffffff' }}>{e.degree}</div>
                      <div style={{ color: '#a7f3d0' }}>{e.institution}</div>
                      <div style={{ color: '#6ee7b7', fontSize: '11px' }}>{e.year} ({e.score})</div>
                    </div>
                  ))}
                </div>
              )}

              {languageList.length > 0 && (
                <div>
                  <div style={{ fontWeight: 800, color: '#6ee7b7', textTransform: 'uppercase', marginBottom: '6px', fontSize: '11px' }}>Languages</div>
                  {languageList.map((l, i) => <div key={i} style={{ fontSize: '11.5px' }}>• {l}</div>)}
                </div>
              )}
            </div>
          </div>
        );

      // ------------------------------------------------------------------------
      // DESIGN 4 (₹19): CRIMSON MILESTONE TIMELINE
      // ------------------------------------------------------------------------
      case 4:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff' }}>
            <div style={{ backgroundColor: '#be123c', color: '#ffffff', padding: '26px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div role="heading" aria-level={2} style={{ fontSize: '28px', fontWeight: 900 }}>{fullName || 'Your Name'}</div>
                <div style={{ fontSize: '14px', color: '#fecdd3', fontWeight: 600, marginTop: '2px' }}>{jobTitle}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '11.5px', color: '#ffe4e6', marginTop: '10px' }}>
                  {phone && <span>☎ {phone}</span>}
                  {email && <span>✉ {email}</span>}
                  {location && <span>⌖ {location}</span>}
                </div>
              </div>
              {renderPhotoCircle(78, '#fda4af', '#9f1239', '#ffffff')}
            </div>

            <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {summary && (
                <div style={{ backgroundColor: '#fff1f2', borderLeft: '4px solid #be123c', padding: '12px 16px', borderRadius: '0 8px 8px 0', fontSize: '12.5px', color: '#881337', lineHeight: 1.55 }}>
                  {summary}
                </div>
              )}

              {experiences.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#be123c', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>Work Experience Timeline</h3>
                  <div style={{ borderLeft: '2px solid #f43f5e', marginLeft: '8px', paddingLeft: '18px' }}>
                    {experiences.map((exp) => (
                      <div key={exp.id} style={{ position: 'relative', marginBottom: '16px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#be123c', border: '2px solid #ffffff', position: 'absolute', left: '-25px', top: '4px' }} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontSize: '14px', color: '#0f172a' }}>{exp.role}</strong>
                          <span style={{ backgroundColor: '#ffe4e6', color: '#be123c', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700 }}>{exp.duration}</span>
                        </div>
                        <div style={{ fontSize: '12px', fontWeight: 700, color: '#e11d48', marginBottom: '4px' }}>{exp.company}</div>
                        <ul style={{ paddingLeft: '16px', fontSize: '12px', color: '#334155', lineHeight: 1.5 }}>
                          {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {projects.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#be123c', textTransform: 'uppercase', marginBottom: '8px' }}>Certificates & Highlights</h3>
                    {projects.map((p) => (
                      <div key={p.id} style={{ marginBottom: '10px', border: '1px solid #fecdd3', padding: '10px', borderRadius: '6px' }}>
                        <strong style={{ fontSize: '12.5px', color: '#0f172a' }}>{p.title}</strong>
                        <div style={{ fontSize: '11px', color: '#be123c', fontWeight: 700 }}>{p.techStack}</div>
                        <p style={{ fontSize: '11.5px', color: '#475569', marginTop: '3px' }}>{p.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {educations.length > 0 && (
                    <div>
                      <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#be123c', textTransform: 'uppercase', marginBottom: '8px' }}>Education</h3>
                      {educations.map((e) => (
                        <div key={e.id} style={{ marginBottom: '8px', fontSize: '12px' }}>
                          <strong style={{ color: '#0f172a' }}>{e.degree}</strong>
                          <div style={{ color: '#475569' }}>{e.institution}</div>
                          <div style={{ color: '#be123c', fontWeight: 700, fontSize: '11px' }}>{e.year} · {e.score}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {skillList.length > 0 && (
                    <div>
                      <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#be123c', textTransform: 'uppercase', marginBottom: '8px' }}>Skills</h3>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                        {skillList.map((s, i) => (
                          <span key={i} style={{ backgroundColor: '#be123c', color: '#ffffff', padding: '3px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>{s}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      // ------------------------------------------------------------------------
      // DESIGN 5 (₹19): VIOLET BENTO DASHBOARD
      // ------------------------------------------------------------------------
      case 5:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#f5f3ff', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ backgroundColor: '#4c1d95', color: '#ffffff', borderRadius: '14px', padding: '22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {renderPhotoCircle(72, '#c4b5fd', '#6d28d9', '#ffffff')}
                <div>
                  <div role="heading" aria-level={2} style={{ fontSize: '24px', fontWeight: 900 }}>{fullName || 'Your Name'}</div>
                  <div style={{ fontSize: '13px', color: '#ddd6fe', fontWeight: 600 }}>{jobTitle}</div>
                </div>
              </div>
              <div style={{ fontSize: '11px', textAlign: 'right', color: '#ede9fe', lineHeight: 1.6 }}>
                {phone && <div>{phone}</div>}
                {email && <div>{email}</div>}
                {location && <div>{location}</div>}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '14px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '16px', border: '1px solid #ddd6fe' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#6d28d9', textTransform: 'uppercase', marginBottom: '6px' }}>Profile Summary</div>
                <p style={{ fontSize: '12px', color: '#334155', lineHeight: 1.55 }}>{summary}</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '16px', border: '1px solid #ddd6fe' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#6d28d9', textTransform: 'uppercase', marginBottom: '6px' }}>Languages</div>
                {languageList.map((l, i) => <div key={i} style={{ fontSize: '12px', fontWeight: 600, color: '#4c1d95', marginBottom: '4px' }}>• {l}</div>)}
              </div>
            </div>

            {experiences.length > 0 && (
              <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '18px', border: '1px solid #ddd6fe' }}>
                <div style={{ fontSize: '12px', fontWeight: 800, color: '#6d28d9', textTransform: 'uppercase', marginBottom: '10px' }}>Work Experience</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {experiences.map((exp) => (
                    <div key={exp.id} style={{ backgroundColor: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: '10px', padding: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <strong style={{ fontSize: '13.5px', color: '#2e1065' }}>{exp.role} · {exp.company}</strong>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#6d28d9' }}>{exp.duration}</span>
                      </div>
                      <ul style={{ paddingLeft: '16px', fontSize: '11.8px', color: '#334155', marginTop: '5px', lineHeight: 1.5 }}>
                        {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              {projects.length > 0 && (
                <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '16px', border: '1px solid #ddd6fe' }}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#6d28d9', textTransform: 'uppercase', marginBottom: '8px' }}>Certificates & Highlights</div>
                  {projects.map((p) => (
                    <div key={p.id} style={{ marginBottom: '10px', paddingBottom: '8px', borderBottom: '1px solid #f3e8ff' }}>
                      <strong style={{ fontSize: '12.5px', color: '#2e1065' }}>{p.title}</strong>
                      <div style={{ fontSize: '11px', color: '#7c3aed', fontWeight: 700 }}>{p.techStack}</div>
                      <p style={{ fontSize: '11.5px', color: '#475569', marginTop: '2px' }}>{p.description}</p>
                    </div>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '16px', border: '1px solid #ddd6fe' }}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#6d28d9', textTransform: 'uppercase', marginBottom: '8px' }}>Skills</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {skillList.map((s, i) => (
                      <span key={i} style={{ backgroundColor: '#6d28d9', color: '#ffffff', padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: 600 }}>{s}</span>
                    ))}
                  </div>
                </div>
                <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '16px', border: '1px solid #ddd6fe' }}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#6d28d9', textTransform: 'uppercase', marginBottom: '8px' }}>Education</div>
                  {educations.map((e) => (
                    <div key={e.id} style={{ marginBottom: '6px', fontSize: '11.5px' }}>
                      <strong style={{ color: '#2e1065' }}>{e.degree}</strong> — {e.institution} ({e.year} · {e.score})
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      // ------------------------------------------------------------------------
      // DESIGN 6 (₹19): AMBER NUMBERED PAMPHLET
      // ------------------------------------------------------------------------
      case 6:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff' }}>
            <div style={{ backgroundColor: '#d97706', color: '#ffffff', padding: '26px 28px' }}>
              <div role="heading" aria-level={2} style={{ fontSize: '28px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px' }}>{fullName || 'Your Name'}</div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#fef3c7', marginTop: '2px' }}>{jobTitle}</div>
            </div>
            <div style={{ backgroundColor: '#1e293b', color: '#fde68a', padding: '10px 28px', display: 'flex', flexWrap: 'wrap', gap: '18px', fontSize: '11.5px', fontWeight: 600 }}>
              {phone && <span>{phone}</span>}
              {email && <span>{email}</span>}
              {location && <span>{location}</span>}
              {portfolio && <span>{portfolio}</span>}
            </div>

            <div style={{ padding: '24px 28px', boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '63% 34%', gap: '3%' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {summary && (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <span style={{ backgroundColor: '#d97706', color: '#ffffff', fontWeight: 900, fontSize: '11px', padding: '2px 7px', borderRadius: '4px' }}>01</span>
                      <h3 style={{ fontSize: '14px', fontWeight: 800, color: '#78350f', textTransform: 'uppercase' }}>About Me</h3>
                    </div>
                    <p style={{ fontSize: '12px', color: '#334155', lineHeight: 1.6 }}>{summary}</p>
                  </div>
                )}

                {experiences.length > 0 && (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                      <span style={{ backgroundColor: '#d97706', color: '#ffffff', fontWeight: 900, fontSize: '11px', padding: '2px 7px', borderRadius: '4px' }}>02</span>
                      <h3 style={{ fontSize: '14px', fontWeight: 800, color: '#78350f', textTransform: 'uppercase' }}>Work Experience</h3>
                    </div>
                    {experiences.map((exp) => (
                      <div key={exp.id} style={{ marginBottom: '14px', paddingBottom: '10px', borderBottom: '1px dashed #fcd34d' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <strong style={{ fontSize: '13.5px', color: '#0f172a' }}>{exp.role}</strong>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: '#b45309' }}>{exp.duration}</span>
                        </div>
                        <div style={{ fontSize: '12px', fontWeight: 600, color: '#d97706', marginBottom: '4px' }}>{exp.company}</div>
                        <ul style={{ paddingLeft: '16px', fontSize: '12px', color: '#334155', lineHeight: 1.5 }}>
                          {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {projects.length > 0 && (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                      <span style={{ backgroundColor: '#d97706', color: '#ffffff', fontWeight: 900, fontSize: '11px', padding: '2px 7px', borderRadius: '4px' }}>03</span>
                      <h3 style={{ fontSize: '14px', fontWeight: 800, color: '#78350f', textTransform: 'uppercase' }}>Highlights</h3>
                    </div>
                    {projects.map((p) => (
                      <div key={p.id} style={{ marginBottom: '10px' }}>
                        <strong style={{ fontSize: '12.5px', color: '#0f172a' }}>{p.title}</strong> ({p.techStack})
                        <p style={{ fontSize: '11.5px', color: '#475569' }}>{p.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fde68a', borderRadius: '10px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#92400e', textTransform: 'uppercase', marginBottom: '8px' }}>04 · Skills</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {skillList.map((s, i) => (
                      <span key={i} style={{ backgroundColor: '#d97706', color: '#ffffff', padding: '3px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#92400e', textTransform: 'uppercase', marginBottom: '8px' }}>05 · Education</div>
                  {educations.map((e) => (
                    <div key={e.id} style={{ marginBottom: '10px', fontSize: '11.5px' }}>
                      <strong style={{ color: '#78350f', display: 'block' }}>{e.degree}</strong>
                      <div>{e.institution}</div>
                      <div style={{ color: '#b45309', fontWeight: 700 }}>{e.year} · {e.score}</div>
                    </div>
                  ))}
                </div>
                {languageList.length > 0 && (
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 800, color: '#92400e', textTransform: 'uppercase', marginBottom: '6px' }}>06 · Languages</div>
                    {languageList.map((l, i) => <div key={i} style={{ fontSize: '11.5px', color: '#78350f' }}>• {l}</div>)}
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      // ------------------------------------------------------------------------
      // DESIGN 7 (₹19): ROYAL SERIF LUXURY
      // ------------------------------------------------------------------------
      case 7:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#fafaf9', padding: '32px 36px', fontFamily: 'Georgia, serif', color: '#1c1917' }}>
            <div style={{ textAlign: 'center', borderBottom: '3px double #0f766e', paddingBottom: '16px', marginBottom: '20px' }}>
              <div role="heading" aria-level={2} style={{ fontSize: '28px', fontWeight: 700, color: '#134e4a', letterSpacing: '1.5px', textTransform: 'uppercase' }}>{fullName || 'Your Name'}</div>
              <div style={{ fontSize: '14px', fontStyle: 'italic', color: '#0f766e', marginTop: '4px' }}>{jobTitle}</div>
              <div style={{ fontSize: '11.5px', color: '#57534e', marginTop: '8px', fontFamily: 'sans-serif' }}>
                {[phone, email, location, portfolio].filter(Boolean).join('   ◆   ')}
              </div>
            </div>

            {summary && (
              <p style={{ textAlign: 'center', fontStyle: 'italic', fontSize: '13px', lineHeight: 1.65, color: '#44403c', marginBottom: '22px', padding: '0 20px' }}>
                “{summary}”
              </p>
            )}

            {experiences.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ textAlign: 'center', fontSize: '13px', fontWeight: 700, color: '#0f766e', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '12px' }}>Work Experience</h3>
                {experiences.map((exp) => (
                  <div key={exp.id} style={{ marginBottom: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '14px' }}>
                      <span>{exp.role}, <em style={{ color: '#0f766e' }}>{exp.company}</em></span>
                      <span style={{ fontSize: '12px', fontFamily: 'sans-serif', color: '#57534e' }}>{exp.duration}</span>
                    </div>
                    <ul style={{ paddingLeft: '18px', fontSize: '12.2px', lineHeight: 1.6, marginTop: '4px', color: '#292524' }}>
                      {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {projects.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ textAlign: 'center', fontSize: '13px', fontWeight: 700, color: '#0f766e', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '12px' }}>Achievements & Certificates</h3>
                {projects.map((p) => (
                  <div key={p.id} style={{ marginBottom: '10px', fontSize: '12.2px' }}>
                    <strong>{p.title}</strong> — <em style={{ color: '#0f766e' }}>{p.techStack}</em>: {p.description}
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div>
                <h3 style={{ fontSize: '12px', fontWeight: 700, color: '#0f766e', textTransform: 'uppercase', letterSpacing: '1.5px', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '8px' }}>Education</h3>
                {educations.map((e) => (
                  <div key={e.id} style={{ marginBottom: '8px', fontSize: '12px' }}>
                    <strong>{e.degree}</strong>, {e.institution} ({e.year} · {e.score})
                  </div>
                ))}
              </div>
              <div>
                <h3 style={{ fontSize: '12px', fontWeight: 700, color: '#0f766e', textTransform: 'uppercase', letterSpacing: '1.5px', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '8px' }}>Skills & Languages</h3>
                <div style={{ fontSize: '12px', lineHeight: 1.6 }}>{skillList.join(' • ')}</div>
                {languageList.length > 0 && <div style={{ fontSize: '12px', marginTop: '6px' }}><strong>Languages:</strong> {languageList.join(', ')}</div>}
              </div>
            </div>
          </div>
        );

      case 8:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff' }}>
            <div style={{ backgroundColor: '#18181b', color: '#ffffff', padding: '24px 28px', borderBottom: '4px solid #d946ef' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '11px', fontFamily: 'monospace', color: '#f0abfc' }}>PROFESSIONAL RESUME</div>
                  <div role="heading" aria-level={2} style={{ fontSize: '26px', fontWeight: 900, marginTop: '2px' }}>{fullName || 'Your Name'}</div>
                  <div style={{ fontSize: '13.5px', color: '#e879f9', fontWeight: 700 }}>{jobTitle}</div>
                </div>
                <div style={{ fontFamily: 'monospace', fontSize: '11px', color: '#d4d4d8', textAlign: 'right', lineHeight: 1.6 }}>
                  {phone && <div>{phone}</div>}
                  {email && <div>{email}</div>}
                  {location && <div style={{ color: '#f0abfc' }}>{location}</div>}
                </div>
              </div>
              {skillList.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '14px' }}>
                  {skillList.map((s, i) => (
                    <span key={i} style={{ backgroundColor: '#27272a', border: '1px solid #a21caf', color: '#f5d0fe', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontFamily: 'monospace' }}>{s}</span>
                  ))}
                </div>
              )}
            </div>

            <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {summary && <p style={{ fontSize: '12.5px', color: '#3f3f46', lineHeight: 1.55 }}>{summary}</p>}

              {projects.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#a21caf', textTransform: 'uppercase', marginBottom: '10px' }}>Highlights & Certifications</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    {projects.map((p) => (
                      <div key={p.id} style={{ backgroundColor: '#fdf4ff', border: '1px solid #f0abfc', borderRadius: '8px', padding: '12px' }}>
                        <strong style={{ fontSize: '13px', color: '#4a044e', display: 'block' }}>{p.title}</strong>
                        <span style={{ fontSize: '10.5px', fontFamily: 'monospace', color: '#a21caf', fontWeight: 700 }}>{p.techStack}</span>
                        <p style={{ fontSize: '11.5px', color: '#3f3f46', marginTop: '5px' }}>{p.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {experiences.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#a21caf', textTransform: 'uppercase', marginBottom: '10px' }}>Work Experience</h3>
                  {experiences.map((exp) => (
                    <div key={exp.id} style={{ marginBottom: '14px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <strong style={{ fontSize: '13.5px', color: '#18181b' }}>{exp.role} · {exp.company}</strong>
                        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#a21caf', fontWeight: 700 }}>{exp.duration}</span>
                      </div>
                      <ul style={{ paddingLeft: '16px', fontSize: '12px', color: '#3f3f46', marginTop: '4px', lineHeight: 1.5 }}>
                        {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {educations.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#a21caf', textTransform: 'uppercase', marginBottom: '8px' }}>Education</h3>
                  {educations.map((e) => (
                    <div key={e.id} style={{ fontSize: '12px', marginBottom: '4px' }}>
                      <strong>{e.degree}</strong> — {e.institution} ({e.year} · {e.score})
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 9:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff', display: 'flex', flexDirection: 'column' }}>
            <div style={{ backgroundColor: '#0e7490', color: '#ffffff', padding: '24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div role="heading" aria-level={2} style={{ fontSize: '26px', fontWeight: 900 }}>{fullName || 'Your Name'}</div>
                <div style={{ fontSize: '13.5px', color: '#a5f3fc', fontWeight: 600 }}>{jobTitle}</div>
              </div>
              <div style={{ fontSize: '11.5px', textAlign: 'right', color: '#ecfeff', lineHeight: 1.6 }}>
                {phone && <div>{phone}</div>}
                {email && <div>{email}</div>}
                {location && <div>{location}</div>}
              </div>
            </div>

            {summary && (
              <div style={{ backgroundColor: '#ecfeff', padding: '12px 28px', fontSize: '12px', color: '#164e63', borderBottom: '1px solid #a5f3fc' }}>
                {summary}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '50% 50%', flex: 1 }}>
              <div style={{ padding: '22px 24px', boxSizing: 'border-box', borderRight: '2px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0e7490', textTransform: 'uppercase', marginBottom: '10px' }}>Work Experience</h3>
                {experiences.map((exp) => (
                  <div key={exp.id} style={{ marginBottom: '14px' }}>
                    <strong style={{ fontSize: '13px', color: '#0f172a', display: 'block' }}>{exp.role}</strong>
                    <div style={{ fontSize: '11.5px', color: '#0e7490', fontWeight: 700 }}>{exp.company} | {exp.duration}</div>
                    <ul style={{ paddingLeft: '15px', fontSize: '11.5px', color: '#334155', marginTop: '4px', lineHeight: 1.5 }}>
                      {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                ))}

                <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0e7490', textTransform: 'uppercase', marginTop: '18px', marginBottom: '8px' }}>Education</h3>
                {educations.map((e) => (
                  <div key={e.id} style={{ marginBottom: '8px', fontSize: '11.5px' }}>
                    <strong style={{ color: '#0f172a' }}>{e.degree}</strong>
                    <div style={{ color: '#475569' }}>{e.institution} ({e.year} · {e.score})</div>
                  </div>
                ))}
              </div>

              <div style={{ padding: '22px 24px', boxSizing: 'border-box' }}>
                <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0e7490', textTransform: 'uppercase', marginBottom: '10px' }}>Highlights & Certificates</h3>
                {projects.map((p) => (
                  <div key={p.id} style={{ marginBottom: '12px', backgroundColor: '#f8fafc', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                    <strong style={{ fontSize: '12.5px', color: '#0f172a' }}>{p.title}</strong>
                    <div style={{ fontSize: '11px', color: '#0e7490', fontWeight: 700 }}>{p.techStack}</div>
                    <p style={{ fontSize: '11.5px', color: '#475569', marginTop: '3px' }}>{p.description}</p>
                  </div>
                ))}

                <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0e7490', textTransform: 'uppercase', marginTop: '16px', marginBottom: '8px' }}>Skills</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {skillList.map((s, i) => (
                    <span key={i} style={{ backgroundColor: '#0e7490', color: '#ffffff', padding: '3px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>{s}</span>
                  ))}
                </div>

                {languageList.length > 0 && (
                  <>
                    <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0e7490', textTransform: 'uppercase', marginTop: '16px', marginBottom: '6px' }}>Languages</h3>
                    <div style={{ fontSize: '12px', color: '#334155' }}>{languageList.join(' • ')}</div>
                  </>
                )}
              </div>
            </div>
          </div>
        );

      case 10:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff', display: 'flex', flexDirection: 'column' }}>
            <div style={{ backgroundColor: '#c2410c', color: '#ffffff', padding: '24px 28px', display: 'flex', alignItems: 'center', gap: '18px' }}>
              {renderPhotoCircle(74, '#fed7aa', '#9a3412', '#ffffff')}
              <div>
                <div role="heading" aria-level={2} style={{ fontSize: '26px', fontWeight: 900 }}>{fullName || 'Your Name'}</div>
                <div style={{ fontSize: '14px', color: '#ffedd5', fontWeight: 600 }}>{jobTitle}</div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '250px 544px', flex: 1 }}>
              <div style={{ backgroundColor: '#fff7ed', padding: '22px 18px', boxSizing: 'border-box', borderRight: '1px solid #fed7aa', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#9a3412', textTransform: 'uppercase', marginBottom: '6px' }}>Contact</div>
                  <div style={{ fontSize: '11.5px', color: '#7c2d12', lineHeight: 1.65, wordBreak: 'break-word' }}>
                    {phone && <div>{phone}</div>}
                    {email && <div>{email}</div>}
                    {location && <div>{location}</div>}
                    {portfolio && <div>{portfolio}</div>}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#9a3412', textTransform: 'uppercase', marginBottom: '6px' }}>Skills</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {skillList.map((s, i) => (
                      <span key={i} style={{ backgroundColor: '#ea580c', color: '#ffffff', padding: '3px 7px', borderRadius: '4px', fontSize: '10.5px', fontWeight: 600 }}>{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#9a3412', textTransform: 'uppercase', marginBottom: '6px' }}>Education</div>
                  {educations.map((e) => (
                    <div key={e.id} style={{ marginBottom: '8px', fontSize: '11.5px', color: '#7c2d12' }}>
                      <strong>{e.degree}</strong>
                      <div>{e.institution}</div>
                      <div style={{ fontSize: '10.5px', fontWeight: 700 }}>{e.year} · {e.score}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ padding: '22px 24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {summary && (
                  <div>
                    <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#c2410c', textTransform: 'uppercase', marginBottom: '6px' }}>Profile</h3>
                    <p style={{ fontSize: '12px', color: '#334155', lineHeight: 1.55 }}>{summary}</p>
                  </div>
                )}
                {experiences.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#c2410c', textTransform: 'uppercase', marginBottom: '8px' }}>Experience</h3>
                    {experiences.map((exp) => (
                      <div key={exp.id} style={{ marginBottom: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <strong style={{ fontSize: '13px', color: '#0f172a' }}>{exp.role}</strong>
                          <span style={{ fontSize: '11px', color: '#c2410c', fontWeight: 700 }}>{exp.duration}</span>
                        </div>
                        <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#64748b' }}>{exp.company}</div>
                        <ul style={{ paddingLeft: '16px', fontSize: '11.8px', color: '#334155', marginTop: '4px' }}>
                          {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
                {projects.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#c2410c', textTransform: 'uppercase', marginBottom: '8px' }}>Certificates & Highlights</h3>
                    {projects.map((p) => (
                      <div key={p.id} style={{ marginBottom: '8px', fontSize: '12px' }}>
                        <strong style={{ color: '#0f172a' }}>{p.title}</strong> ({p.techStack}) — {p.description}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 11:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff', padding: '18px' }}>
            <div style={{ border: '2px solid #0f172a', minHeight: '1085px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '62% 38%', borderBottom: '2px solid #0f172a' }}>
                <div style={{ padding: '20px', borderRight: '2px solid #0f172a' }}>
                  <div style={{ display: 'inline-block', backgroundColor: '#15803d', color: '#ffffff', fontSize: '10px', fontWeight: 800, padding: '2px 8px', textTransform: 'uppercase', marginBottom: '6px' }}>Curriculum Vitae</div>
                  <div role="heading" aria-level={2} style={{ fontSize: '26px', fontWeight: 900, color: '#0f172a' }}>{fullName || 'Your Name'}</div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#15803d' }}>{jobTitle}</div>
                </div>
                <div style={{ padding: '20px', backgroundColor: '#f0fdf4', fontSize: '11px', lineHeight: 1.7, color: '#14532d', fontFamily: 'monospace', wordBreak: 'break-word' }}>
                  {phone && <div>PHONE: {phone}</div>}
                  {email && <div>EMAIL: {email}</div>}
                  {location && <div>CITY: {location}</div>}
                </div>
              </div>

              {summary && (
                <div style={{ padding: '14px 20px', borderBottom: '2px solid #0f172a', fontSize: '12px', color: '#1e293b' }}>
                  <strong style={{ color: '#15803d', textTransform: 'uppercase' }}>Summary: </strong>{summary}
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '60% 40%', flex: 1 }}>
                <div style={{ padding: '18px 20px', borderRight: '2px solid #0f172a' }}>
                  <div style={{ backgroundColor: '#0f172a', color: '#ffffff', fontSize: '11px', fontWeight: 800, padding: '4px 10px', textTransform: 'uppercase', marginBottom: '12px' }}>Work Experience</div>
                  {experiences.map((exp) => (
                    <div key={exp.id} style={{ marginBottom: '14px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '13px' }}>
                        <span>{exp.role}</span>
                        <span style={{ color: '#15803d' }}>{exp.duration}</span>
                      </div>
                      <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>{exp.company}</div>
                      <ul style={{ paddingLeft: '16px', fontSize: '11.8px', color: '#334155', lineHeight: 1.5 }}>
                        {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>

                <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <div style={{ backgroundColor: '#15803d', color: '#ffffff', fontSize: '11px', fontWeight: 800, padding: '4px 10px', textTransform: 'uppercase', marginBottom: '8px' }}>Highlights</div>
                    {projects.map((p) => (
                      <div key={p.id} style={{ marginBottom: '10px', fontSize: '11.5px' }}>
                        <strong>{p.title}</strong> [{p.techStack}]
                        <div style={{ color: '#475569' }}>{p.description}</div>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div style={{ backgroundColor: '#0f172a', color: '#ffffff', fontSize: '11px', fontWeight: 800, padding: '4px 10px', textTransform: 'uppercase', marginBottom: '8px' }}>Skills</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                      {skillList.map((s, i) => (
                        <span key={i} style={{ border: '1px solid #0f172a', padding: '2px 7px', fontSize: '10.5px', fontWeight: 700 }}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ backgroundColor: '#15803d', color: '#ffffff', fontSize: '11px', fontWeight: 800, padding: '4px 10px', textTransform: 'uppercase', marginBottom: '8px' }}>Education</div>
                    {educations.map((e) => (
                      <div key={e.id} style={{ fontSize: '11.5px', marginBottom: '6px' }}>
                        <strong>{e.degree}</strong> — {e.institution} ({e.year})
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 12:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#fff1f2' }}>
            <div style={{ backgroundColor: '#be185d', height: '95px' }} />
            <div style={{ padding: '0 26px 26px 26px', marginTop: '-55px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '14px', padding: '20px 24px', border: '2px solid #f472b6', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  {renderPhotoCircle(74, '#be185d', '#fdf2f8', '#be185d')}
                  <div>
                    <div role="heading" aria-level={2} style={{ fontSize: '24px', fontWeight: 900, color: '#831843' }}>{fullName || 'Your Name'}</div>
                    <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#db2777' }}>{jobTitle}</div>
                  </div>
                </div>
                <div style={{ fontSize: '11px', color: '#9d174d', textAlign: 'right', lineHeight: 1.6 }}>
                  {phone && <div>{phone}</div>}
                  {email && <div>{email}</div>}
                  {location && <div>{location}</div>}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '14px', padding: '22px', border: '1px solid #fbcfe8', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {summary && <p style={{ fontSize: '12px', color: '#475569', lineHeight: 1.6 }}>{summary}</p>}

                {experiences.length > 0 && (
                  <div>
                    <div style={{ backgroundColor: '#fdf2f8', color: '#be185d', padding: '5px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '10px' }}>Experience</div>
                    {experiences.map((exp) => (
                      <div key={exp.id} style={{ marginBottom: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <strong style={{ fontSize: '13px', color: '#831843' }}>{exp.role} · {exp.company}</strong>
                          <span style={{ fontSize: '11px', color: '#db2777', fontWeight: 700 }}>{exp.duration}</span>
                        </div>
                        <ul style={{ paddingLeft: '16px', fontSize: '11.8px', color: '#334155', marginTop: '4px' }}>
                          {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {projects.length > 0 && (
                  <div>
                    <div style={{ backgroundColor: '#fdf2f8', color: '#be185d', padding: '5px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '10px' }}>Certificates & Highlights</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      {projects.map((p) => (
                        <div key={p.id} style={{ border: '1px solid #fbcfe8', borderRadius: '8px', padding: '10px' }}>
                          <strong style={{ fontSize: '12px', color: '#831843' }}>{p.title}</strong>
                          <div style={{ fontSize: '10.5px', color: '#db2777', fontWeight: 700 }}>{p.techStack}</div>
                          <p style={{ fontSize: '11px', color: '#475569', marginTop: '3px' }}>{p.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <div style={{ backgroundColor: '#fdf2f8', color: '#be185d', padding: '5px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px' }}>Skills</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                      {skillList.map((s, i) => (
                        <span key={i} style={{ backgroundColor: '#be185d', color: '#ffffff', padding: '3px 8px', borderRadius: '12px', fontSize: '10.5px', fontWeight: 600 }}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ backgroundColor: '#fdf2f8', color: '#be185d', padding: '5px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px' }}>Education</div>
                    {educations.map((e) => (
                      <div key={e.id} style={{ fontSize: '11.5px', marginBottom: '6px' }}>
                        <strong>{e.degree}</strong> — {e.institution} ({e.year})
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 13:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff', padding: '28px' }}>
            <div style={{ textAlign: 'center', backgroundColor: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: '12px', padding: '20px', marginBottom: '22px' }}>
              <div role="heading" aria-level={2} style={{ fontSize: '26px', fontWeight: 900, color: '#0c4a6e' }}>{fullName || 'Your Name'}</div>
              <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#0284c7', marginTop: '2px' }}>{jobTitle}</div>
              <div style={{ fontSize: '11.5px', color: '#0369a1', marginTop: '6px' }}>
                {[phone, email, location, portfolio].filter(Boolean).join('  •  ')}
              </div>
              {summary && <p style={{ fontSize: '12px', color: '#334155', marginTop: '10px', lineHeight: 1.5 }}>{summary}</p>}
            </div>

            {experiences.map((exp) => (
              <div key={exp.id} style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '16px', marginBottom: '16px' }}>
                <div style={{ textAlign: 'right', paddingRight: '14px', borderRight: '3px solid #0284c7' }}>
                  <strong style={{ fontSize: '12.5px', color: '#0c4a6e', display: 'block' }}>{exp.company}</strong>
                  <span style={{ fontSize: '11px', color: '#0284c7', fontWeight: 700 }}>{exp.duration}</span>
                </div>
                <div>
                  <strong style={{ fontSize: '13.5px', color: '#0f172a' }}>{exp.role}</strong>
                  <ul style={{ paddingLeft: '16px', fontSize: '12px', color: '#334155', marginTop: '4px', lineHeight: 1.5 }}>
                    {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              </div>
            ))}

            {projects.map((p) => (
              <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '16px', marginBottom: '12px' }}>
                <div style={{ textAlign: 'right', paddingRight: '14px', borderRight: '3px solid #38bdf8' }}>
                  <strong style={{ fontSize: '12px', color: '#0369a1', display: 'block' }}>HIGHLIGHT</strong>
                  <span style={{ fontSize: '10.5px', color: '#0284c7' }}>{p.techStack}</span>
                </div>
                <div>
                  <strong style={{ fontSize: '13px', color: '#0f172a' }}>{p.title}</strong>
                  <p style={{ fontSize: '11.8px', color: '#475569' }}>{p.description}</p>
                </div>
              </div>
            ))}

            <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '16px', marginTop: '16px' }}>
              <div style={{ textAlign: 'right', paddingRight: '14px', borderRight: '3px solid #0284c7', fontWeight: 800, fontSize: '12px', color: '#0c4a6e' }}>
                EDUCATION & SKILLS
              </div>
              <div>
                {educations.map((e) => (
                  <div key={e.id} style={{ fontSize: '12px', marginBottom: '6px' }}>
                    <strong>{e.degree}</strong> — {e.institution} ({e.year} · {e.score})
                  </div>
                ))}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '8px' }}>
                  {skillList.map((s, i) => (
                    <span key={i} style={{ backgroundColor: '#0284c7', color: '#ffffff', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 14:
        return (
          <div style={{ display: 'grid', gridTemplateColumns: '265px 529px', minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff' }}>
            <div style={{ backgroundColor: '#1a2e05', color: '#f7fee7', padding: '26px 18px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div>
                <div role="heading" aria-level={2} style={{ fontSize: '22px', fontWeight: 900, color: '#bef264' }}>{fullName || 'Your Name'}</div>
                <div style={{ fontSize: '12px', color: '#ecfccb', marginTop: '2px' }}>{jobTitle}</div>
              </div>

              <div style={{ fontSize: '11px', lineHeight: 1.7, color: '#d9f99d', wordBreak: 'break-word' }}>
                {phone && <div>• {phone}</div>}
                {email && <div>• {email}</div>}
                {location && <div>• {location}</div>}
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#bef264', textTransform: 'uppercase', marginBottom: '8px' }}>Skills</div>
                {skillList.map((s, i) => (
                  <div key={i} style={{ marginBottom: '7px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '2px' }}>
                      <span>{s}</span>
                      <span style={{ color: '#bef264' }}>{95 - (i % 4) * 5}%</span>
                    </div>
                    <div style={{ height: '5px', backgroundColor: '#365314', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ width: `${95 - (i % 4) * 5}%`, height: '100%', backgroundColor: '#84cc16' }} />
                    </div>
                  </div>
                ))}
              </div>

              {languageList.length > 0 && (
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#bef264', textTransform: 'uppercase', marginBottom: '6px' }}>Languages</div>
                  {languageList.map((l, i) => <div key={i} style={{ fontSize: '11.5px' }}>• {l}</div>)}
                </div>
              )}
            </div>

            <div style={{ padding: '26px 24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {summary && (
                <div style={{ backgroundColor: '#f7fee7', border: '1px solid #bef264', padding: '12px', borderRadius: '8px', fontSize: '12px', color: '#1a2e05' }}>
                  {summary}
                </div>
              )}

              <div>
                <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#3f6212', textTransform: 'uppercase', marginBottom: '10px' }}>Work Experience</h3>
                {experiences.map((exp) => (
                  <div key={exp.id} style={{ marginBottom: '14px' }}>
                    <div style={{ backgroundColor: '#ecfccb', padding: '5px 10px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '12.5px', color: '#1a2e05' }}>
                      <span>{exp.role} — {exp.company}</span>
                      <span>{exp.duration}</span>
                    </div>
                    <ul style={{ paddingLeft: '16px', fontSize: '11.8px', color: '#334155', marginTop: '6px', lineHeight: 1.5 }}>
                      {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                ))}
              </div>

              <div>
                <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#3f6212', textTransform: 'uppercase', marginBottom: '8px' }}>Education & Certificates</h3>
                {projects.map((p) => (
                  <div key={p.id} style={{ marginBottom: '8px', fontSize: '12px' }}>
                    <strong style={{ color: '#1a2e05' }}>{p.title}</strong> ({p.techStack}) — {p.description}
                  </div>
                ))}
                {educations.map((e) => (
                  <div key={e.id} style={{ marginTop: '8px', fontSize: '12px', color: '#3f6212', fontWeight: 700 }}>
                    🎓 {e.degree} — {e.institution} ({e.year} · {e.score})
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 15:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff' }}>
            <div style={{ height: '10px', backgroundColor: '#6b21a8' }} />
            <div style={{ padding: '26px 32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '2px solid #6b21a8', paddingBottom: '12px', marginBottom: '18px' }}>
                <div>
                  <div role="heading" aria-level={2} style={{ fontSize: '26px', fontWeight: 900, color: '#3b0764' }}>{fullName || 'Your Name'}</div>
                  <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#7e22ce' }}>{jobTitle}</div>
                </div>
                <div style={{ fontSize: '11px', color: '#581c87', textAlign: 'right' }}>
                  <div>{phone} · {email}</div>
                  <div>{location}</div>
                </div>
              </div>

              {summary && <p style={{ fontSize: '12px', color: '#334155', marginBottom: '18px', lineHeight: 1.6 }}>{summary}</p>}

              <div style={{ fontSize: '12px', fontWeight: 800, color: '#6b21a8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>Education</div>
              {educations.map((e) => (
                <div key={e.id} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', marginBottom: '10px', fontSize: '12px' }}>
                  <div style={{ fontWeight: 700, color: '#7e22ce' }}>{e.year}</div>
                  <div>
                    <strong>{e.degree}</strong>, {e.institution} — <span style={{ fontWeight: 700 }}>{e.score}</span>
                  </div>
                </div>
              ))}

              <div style={{ fontSize: '12px', fontWeight: 800, color: '#6b21a8', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '18px', marginBottom: '10px' }}>Work Experience</div>
              {experiences.map((exp) => (
                <div key={exp.id} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', marginBottom: '14px', fontSize: '12px' }}>
                  <div style={{ fontWeight: 700, color: '#7e22ce' }}>{exp.duration}</div>
                  <div>
                    <strong style={{ fontSize: '13px', color: '#0f172a' }}>{exp.role}</strong> — <em>{exp.company}</em>
                    <ul style={{ paddingLeft: '16px', marginTop: '4px', color: '#334155', lineHeight: 1.5 }}>
                      {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                </div>
              ))}

              <div style={{ fontSize: '12px', fontWeight: 800, color: '#6b21a8', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '18px', marginBottom: '10px' }}>Certificates & Highlights</div>
              {projects.map((p) => (
                <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', marginBottom: '10px', fontSize: '12px' }}>
                  <div style={{ fontWeight: 700, color: '#7e22ce', fontSize: '11px' }}>{p.techStack}</div>
                  <div>
                    <strong>{p.title}</strong>: {p.description}
                  </div>
                </div>
              ))}

              <div style={{ fontSize: '12px', fontWeight: 800, color: '#6b21a8', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '18px', marginBottom: '6px' }}>Skills & Languages</div>
              <div style={{ fontSize: '12px', color: '#334155' }}>{skillList.join(' · ')} | {languageList.join(', ')}</div>
            </div>
          </div>
        );

      case 16:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff', padding: '24px 28px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '16px', borderBottom: '4px solid #dc2626', paddingBottom: '16px', marginBottom: '18px' }}>
              <div>
                <div role="heading" aria-level={2} style={{ fontSize: '24px', fontWeight: 900, color: '#991b1b', textTransform: 'uppercase' }}>{fullName || 'Your Name'}</div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#dc2626' }}>{jobTitle}</div>
              </div>
              {renderPhotoCircle(70, '#dc2626', '#fef2f2', '#991b1b')}
              <div style={{ textAlign: 'right', fontSize: '11px', color: '#475569', lineHeight: 1.6 }}>
                {phone && <div>{phone}</div>}
                {email && <div>{email}</div>}
                {location && <div>{location}</div>}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '63% 34%', gap: '3%' }}>
              <div>
                {summary && <p style={{ fontSize: '12px', color: '#334155', marginBottom: '16px', lineHeight: 1.55 }}>{summary}</p>}
                <h3 style={{ backgroundColor: '#dc2626', color: '#ffffff', padding: '4px 10px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '10px' }}>Experience</h3>
                {experiences.map((exp) => (
                  <div key={exp.id} style={{ marginBottom: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '13px' }}>
                      <span>{exp.role}</span>
                      <span style={{ color: '#dc2626', fontSize: '11px' }}>{exp.duration}</span>
                    </div>
                    <div style={{ fontSize: '11.5px', color: '#64748b', fontWeight: 600 }}>{exp.company}</div>
                    <ul style={{ paddingLeft: '16px', fontSize: '11.8px', color: '#334155', marginTop: '4px' }}>
                      {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <h3 style={{ backgroundColor: '#991b1b', color: '#ffffff', padding: '4px 10px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px' }}>Skills</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {skillList.map((s, i) => (
                      <span key={i} style={{ backgroundColor: '#fef2f2', border: '1px solid #fca5a5', color: '#991b1b', padding: '2px 7px', borderRadius: '4px', fontSize: '11px', fontWeight: 700 }}>{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 style={{ backgroundColor: '#991b1b', color: '#ffffff', padding: '4px 10px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px' }}>Highlights</h3>
                  {projects.map((p) => (
                    <div key={p.id} style={{ marginBottom: '10px', fontSize: '11.5px' }}>
                      <strong style={{ color: '#991b1b' }}>{p.title}</strong>
                      <div style={{ color: '#475569' }}>{p.description}</div>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 style={{ backgroundColor: '#991b1b', color: '#ffffff', padding: '4px 10px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px' }}>Education</h3>
                  {educations.map((e) => (
                    <div key={e.id} style={{ fontSize: '11.5px', marginBottom: '6px' }}>
                      <strong>{e.degree}</strong>
                      <div>{e.institution} ({e.year})</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 17:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff' }}>
            <div style={{ backgroundColor: '#1c1917', color: '#ffffff', padding: '22px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div role="heading" aria-level={2} style={{ fontSize: '26px', fontWeight: 900, color: '#facc15' }}>{fullName || 'Your Name'}</div>
                <div style={{ fontSize: '13px', color: '#fef08a', fontWeight: 600 }}>{jobTitle}</div>
              </div>
              <div style={{ fontSize: '11px', color: '#e7e5e4', textAlign: 'right' }}>
                <div>{phone} | {email}</div>
                <div>{location}</div>
              </div>
            </div>

            <div style={{ backgroundColor: '#fefce8', borderBottom: '2px solid #eab308', padding: '10px 28px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {skillList.map((s, i) => (
                <span key={i} style={{ backgroundColor: '#ca8a04', color: '#ffffff', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700 }}>{s}</span>
              ))}
            </div>

            <div style={{ padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {summary && <p style={{ fontSize: '12px', color: '#334155', lineHeight: 1.55 }}>{summary}</p>}

              <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#854d0e', textTransform: 'uppercase', borderBottom: '2px solid #ca8a04', paddingBottom: '4px' }}>Experience</h3>
              {experiences.map((exp) => (
                <div key={exp.id} style={{ border: '1px solid #fde047', backgroundColor: '#fefce8', padding: '12px', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong style={{ fontSize: '13px', color: '#1c1917' }}>{exp.role} · {exp.company}</strong>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#a16207' }}>{exp.duration}</span>
                  </div>
                  <ul style={{ paddingLeft: '16px', fontSize: '11.8px', color: '#334155', marginTop: '4px' }}>
                    {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              ))}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#854d0e', textTransform: 'uppercase', borderBottom: '2px solid #ca8a04', paddingBottom: '4px', marginBottom: '8px' }}>Highlights</h3>
                  {projects.map((p) => (
                    <div key={p.id} style={{ marginBottom: '8px', fontSize: '11.8px' }}>
                      <strong>{p.title}</strong> ({p.techStack}) — {p.description}
                    </div>
                  ))}
                </div>
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#854d0e', textTransform: 'uppercase', borderBottom: '2px solid #ca8a04', paddingBottom: '4px', marginBottom: '8px' }}>Education & Languages</h3>
                  {educations.map((e) => (
                    <div key={e.id} style={{ marginBottom: '6px', fontSize: '11.8px' }}>
                      <strong>{e.degree}</strong> — {e.institution} ({e.year} · {e.score})
                    </div>
                  ))}
                  {languageList.length > 0 && <div style={{ fontSize: '11.8px', marginTop: '6px' }}><strong>Languages:</strong> {languageList.join(', ')}</div>}
                </div>
              </div>
            </div>
          </div>
        );

      case 18:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff', padding: '14px' }}>
            <div style={{ border: '3px solid #d97706', padding: '4px', minHeight: '1085px', boxSizing: 'border-box' }}>
              <div style={{ border: '1px solid #f59e0b', minHeight: '1070px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
                <div style={{ backgroundColor: '#0f172a', color: '#ffffff', padding: '24px 28px', textAlign: 'center', borderBottom: '3px solid #f59e0b' }}>
                  <div role="heading" aria-level={2} style={{ fontSize: '28px', fontWeight: 900, color: '#fbbf24', letterSpacing: '1px', textTransform: 'uppercase' }}>{fullName || 'Your Name'}</div>
                  <div style={{ fontSize: '13.5px', color: '#fde68a', fontWeight: 600, marginTop: '3px' }}>{jobTitle}</div>
                  <div style={{ fontSize: '11px', color: '#cbd5e1', marginTop: '8px' }}>
                    {[phone, email, location, portfolio].filter(Boolean).join('   |   ')}
                  </div>
                </div>

                <div style={{ padding: '22px 26px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {summary && <p style={{ fontSize: '12px', color: '#334155', textAlign: 'center', lineHeight: 1.55 }}>{summary}</p>}

                  <div>
                    <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', borderBottom: '2px solid #f59e0b', paddingBottom: '4px', marginBottom: '10px' }}>Work Experience</h3>
                    {experiences.map((exp) => (
                      <div key={exp.id} style={{ marginBottom: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '13px' }}>
                          <span style={{ color: '#0f172a' }}>{exp.role} — {exp.company}</span>
                          <span style={{ color: '#b45309' }}>{exp.duration}</span>
                        </div>
                        <ul style={{ paddingLeft: '16px', fontSize: '11.8px', color: '#334155', marginTop: '4px' }}>
                          {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', borderBottom: '2px solid #f59e0b', paddingBottom: '4px', marginBottom: '10px' }}>Highlights & Certificates</h3>
                    {projects.map((p) => (
                      <div key={p.id} style={{ marginBottom: '8px', fontSize: '12px' }}>
                        <strong>{p.title}</strong> ({p.techStack}) — {p.description}
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', borderBottom: '2px solid #f59e0b', paddingBottom: '4px', marginBottom: '8px' }}>Education</h3>
                      {educations.map((e) => (
                        <div key={e.id} style={{ fontSize: '11.8px', marginBottom: '6px' }}>
                          <strong>{e.degree}</strong>, {e.institution} ({e.year} · {e.score})
                        </div>
                      ))}
                    </div>
                    <div>
                      <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', borderBottom: '2px solid #f59e0b', paddingBottom: '4px', marginBottom: '8px' }}>Skills</h3>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                        {skillList.map((s, i) => (
                          <span key={i} style={{ backgroundColor: '#0f172a', color: '#fbbf24', padding: '2px 8px', borderRadius: '4px', fontSize: '10.5px', fontWeight: 700 }}>{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 19:
        return (
          <div style={{ display: 'grid', gridTemplateColumns: '36px 758px', minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff' }}>
            <div style={{ backgroundColor: '#0d9488' }} />
            <div style={{ padding: '26px 28px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #0d9488', paddingBottom: '14px' }}>
                <div>
                  <div role="heading" aria-level={2} style={{ fontSize: '28px', fontWeight: 900, color: '#134e4a' }}>{fullName || 'Your Name'}</div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#0d9488' }}>{jobTitle}</div>
                  <div style={{ fontSize: '11.5px', color: '#475569', marginTop: '6px' }}>
                    {[phone, email, location, portfolio].filter(Boolean).join('  •  ')}
                  </div>
                </div>
                {renderPhotoCircle(74, '#0d9488', '#f0fdfa', '#0f766e')}
              </div>

              {summary && (
                <div style={{ backgroundColor: '#f0fdfa', padding: '12px 16px', borderRadius: '8px', fontSize: '12px', color: '#134e4a' }}>
                  {summary}
                </div>
              )}

              <div>
                <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0f766e', textTransform: 'uppercase', marginBottom: '10px' }}>Work Experience</h3>
                {experiences.map((exp) => (
                  <div key={exp.id} style={{ marginBottom: '12px', padding: '12px', border: '1px solid #99f6e4', borderRadius: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '13px' }}>
                      <span style={{ color: '#134e4a' }}>{exp.role} · {exp.company}</span>
                      <span style={{ color: '#0d9488' }}>{exp.duration}</span>
                    </div>
                    <ul style={{ paddingLeft: '16px', fontSize: '11.8px', color: '#334155', marginTop: '5px' }}>
                      {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0f766e', textTransform: 'uppercase', marginBottom: '8px' }}>Highlights</h3>
                  {projects.map((p) => (
                    <div key={p.id} style={{ marginBottom: '8px', fontSize: '11.8px' }}>
                      <strong style={{ color: '#134e4a' }}>{p.title}</strong> ({p.techStack}) — {p.description}
                    </div>
                  ))}
                </div>
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0f766e', textTransform: 'uppercase', marginBottom: '8px' }}>Education & Skills</h3>
                  {educations.map((e) => (
                    <div key={e.id} style={{ fontSize: '11.8px', marginBottom: '6px' }}>
                      <strong>{e.degree}</strong> — {e.institution} ({e.year})
                    </div>
                  ))}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '8px' }}>
                    {skillList.map((s, i) => (
                      <span key={i} style={{ backgroundColor: '#0d9488', color: '#ffffff', padding: '2px 8px', borderRadius: '10px', fontSize: '10.5px', fontWeight: 600 }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 20:
      default:
        return (
          <div style={{ minHeight: '1123px', width: '100%', boxSizing: 'border-box', backgroundColor: '#ffffff' }}>
            <div style={{ background: 'linear-gradient(135deg, #e11d48 0%, #ea580c 100%)', color: '#ffffff', padding: '28px', borderBottomLeftRadius: '28px', borderBottomRightRadius: '28px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '3px 10px', borderRadius: '12px', fontSize: '10.5px', fontWeight: 800, textTransform: 'uppercase' }}>Professional Resume</span>
                  <div role="heading" aria-level={2} style={{ fontSize: '30px', fontWeight: 900, marginTop: '6px' }}>{fullName || 'Your Name'}</div>
                  <div style={{ fontSize: '14px', color: '#ffe4e6', fontWeight: 700 }}>{jobTitle}</div>
                </div>
                {renderPhotoCircle(80, '#ffffff', '#be123c', '#ffffff')}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '14px', fontSize: '11px' }}>
                {[phone, email, location, portfolio].filter(Boolean).map((c, i) => (
                  <span key={i} style={{ backgroundColor: 'rgba(0,0,0,0.22)', padding: '4px 10px', borderRadius: '6px' }}>{c}</span>
                ))}
              </div>
            </div>

            <div style={{ padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {summary && <p style={{ fontSize: '12.5px', color: '#334155', lineHeight: 1.6 }}>{summary}</p>}

              {projects.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#e11d48', textTransform: 'uppercase', marginBottom: '8px' }}>Highlights & Certificates</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    {projects.map((p) => (
                      <div key={p.id} style={{ backgroundColor: '#fff1f2', border: '1px solid #fecdd3', borderRadius: '10px', padding: '12px' }}>
                        <strong style={{ fontSize: '13px', color: '#881337' }}>{p.title}</strong>
                        <div style={{ fontSize: '10.5px', color: '#e11d48', fontWeight: 700 }}>{p.techStack}</div>
                        <p style={{ fontSize: '11.5px', color: '#475569', marginTop: '4px' }}>{p.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {experiences.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#e11d48', textTransform: 'uppercase', marginBottom: '8px' }}>Work Experience</h3>
                  {experiences.map((exp) => (
                    <div key={exp.id} style={{ marginBottom: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '13px' }}>
                        <span style={{ color: '#0f172a' }}>{exp.role} · {exp.company}</span>
                        <span style={{ color: '#ea580c' }}>{exp.duration}</span>
                      </div>
                      <ul style={{ paddingLeft: '16px', fontSize: '11.8px', color: '#334155', marginTop: '4px' }}>
                        {getBullets(exp.achievements).map((b, i) => <li key={i}>{b}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#e11d48', textTransform: 'uppercase', marginBottom: '6px' }}>Education</h3>
                  {educations.map((e) => (
                    <div key={e.id} style={{ fontSize: '11.8px', marginBottom: '6px' }}>
                      <strong>{e.degree}</strong> — {e.institution} ({e.year} · {e.score})
                    </div>
                  ))}
                </div>
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#e11d48', textTransform: 'uppercase', marginBottom: '6px' }}>Skills & Languages</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {skillList.map((s, i) => (
                      <span key={i} style={{ backgroundColor: '#e11d48', color: '#ffffff', padding: '2px 8px', borderRadius: '6px', fontSize: '10.5px', fontWeight: 600 }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', padding: '14px', color: '#334155' }}>
      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        style={{ display: 'none' }}
      />

      {/* Razorpay Standard Checkout Modal for ₹19 Premium Colorful Templates */}
      {showPaymentModal && (
        <div
          onClick={handleClosePaymentModal}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            backgroundColor: 'rgba(15, 23, 42, 0.78)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              maxWidth: '420px',
              width: '100%',
              padding: '24px',
              boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles className="w-5 h-5 text-amber-500" />
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
                  {paymentReceipt ? 'Payment Successful!' : 'Unlock CV Template — ₹19 (Paid)'}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                title="Close"
                onClick={handleClosePaymentModal}
                style={{
                  background: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '6px',
                  cursor: 'pointer',
                  color: '#475569',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {paymentReceipt ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div
                  style={{
                    backgroundColor: '#ecfdf5',
                    border: '1px solid #6ee7b7',
                    borderRadius: '12px',
                    padding: '14px',
                    fontSize: '12.5px',
                    color: '#065f46',
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: '14px', marginBottom: '6px' }}>
                    ✓ Payment Verified — Clean Resume PDF Download Started
                  </div>
                  <div>
                    <strong>Payment ID:</strong>{' '}
                    <span style={{ fontFamily: 'monospace', fontWeight: 700 }}>
                      {paymentReceipt.paymentId}
                    </span>
                  </div>
                  {paymentReceipt.orderId && (
                    <div>
                      <strong>Order ID:</strong>{' '}
                      <span style={{ fontFamily: 'monospace' }}>{paymentReceipt.orderId}</span>
                    </div>
                  )}
                  <div>
                    <strong>Amount Paid:</strong> ₹{paymentReceipt.amountInr} INR
                  </div>
                  <div>
                    <strong>Date:</strong> {paymentReceipt.paidAt}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={isGeneratingPdf}
                  onClick={executePdfDownload}
                  style={{
                    width: '100%',
                    padding: '11px',
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '13px',
                    fontWeight: 800,
                    cursor: isGeneratingPdf ? 'not-allowed' : 'pointer',
                  }}
                >
                  {isGeneratingPdf ? 'Preparing PDF...' : 'Download Clean Resume PDF Again'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowPaymentModal(false);
                    setPaymentReceipt(null);
                  }}
                  style={{
                    width: '100%',
                    padding: '11px',
                    backgroundColor: '#0f172a',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '13px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div
                  style={{
                    backgroundColor: '#fffbeb',
                    border: '1px solid #fde68a',
                    borderRadius: '10px',
                    padding: '12px',
                    marginBottom: '14px',
                    fontSize: '12.5px',
                    color: '#78350f',
                  }}
                >
                  <strong>Selected Template:</strong> {activeMeta.name} — {activeMeta.subtitle}
                  <div style={{ marginTop: '6px' }}>
                    • <strong>Design 1 (Simple B&amp;W ATS)</strong> is <strong>100% FREE (₹0)</strong>.
                    <br />• All 19 Colorful Designer Templates are <strong>₹19 Only</strong> via Razorpay (no login required).
                  </div>
                </div>

                {paymentError && (
                  <div
                    style={{
                      backgroundColor: '#fef2f2',
                      border: '1px solid #fecaca',
                      borderRadius: '10px',
                      padding: '10px 12px',
                      marginBottom: '12px',
                      fontSize: '12px',
                      color: '#b91c1c',
                      fontWeight: 600,
                    }}
                  >
                    {paymentError}
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button
                    type="button"
                    disabled={isProcessingPayment}
                    onClick={handleConfirmPayment}
                    style={{
                      width: '100%',
                      padding: '12px',
                      backgroundColor: isProcessingPayment ? '#64748b' : '#16a34a',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '10px',
                      fontSize: '14px',
                      fontWeight: 800,
                      cursor: isProcessingPayment ? 'not-allowed' : 'pointer',
                    }}
                  >
                    {isProcessingPayment
                      ? 'Opening Razorpay Checkout...'
                      : 'Pay ₹19 & Download PDF Now'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (checkoutAbortRef.current) {
                        checkoutAbortRef.current.abort();
                        checkoutAbortRef.current = null;
                      }
                      setIsProcessingPayment(false);
                      setPaymentError('');
                      setSelectedTemplateId(1);
                      setShowPaymentModal(false);
                    }}
                    style={{
                      width: '100%',
                      padding: '10px',
                      backgroundColor: '#f1f5f9',
                      color: '#0f172a',
                      border: '1px solid #cbd5e1',
                      borderRadius: '10px',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Switch to Free Simple B&amp;W Template (₹0)
                  </button>
                  <button
                    type="button"
                    onClick={handleClosePaymentModal}
                    style={{
                      width: '100%',
                      padding: '10px',
                      backgroundColor: '#ffffff',
                      color: '#475569',
                      border: '1px solid #cbd5e1',
                      borderRadius: '10px',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Close / Continue Editing
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Simple Top Header */}
      <div
        className="no-print"
        style={{
          maxWidth: '1360px',
          margin: '0 auto 14px auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '10px',
          backgroundColor: '#1e293b',
          padding: '10px 16px',
          borderRadius: '12px',
          border: '1px solid #334155',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={onBack}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 14px',
              backgroundColor: '#0f172a',
              color: '#f8fafc',
              border: '1px solid #475569',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            Home
          </button>
          <div>
            <h1 style={{ fontSize: '17px', fontWeight: 800, color: '#ffffff' }}>
              Pro CV &amp; Resume Builder (Free Simple B&amp;W + 19 Colorful Designs @ ₹19)
            </h1>
            <p style={{ fontSize: '11.5px', color: '#94a3b8' }}>
              Simple Plain B&amp;W ATS Template is 100% Free • All 19 Colorful Designer Templates @ ₹19
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleClear}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 12px',
            backgroundColor: '#334155',
            color: '#f8fafc',
            border: 'none',
            borderRadius: '8px',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Clear All
        </button>
      </div>

      {/* Mobile Sticky View Switcher (Edit Resume vs Live A4 Preview & PDF) */}
      <div className="lg:hidden sticky top-16 z-30 no-print max-w-[1360px] mx-auto mb-3">
        <div className="grid grid-cols-2 gap-1.5 bg-slate-900/95 backdrop-blur-md p-1.5 rounded-xl border border-sky-500/60 shadow-lg">
          <button
            type="button"
            onClick={() => setMobileTab('edit')}
            className={`py-2.5 px-3 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
              mobileTab === 'edit'
                ? 'bg-sky-500 text-slate-950 shadow-xs'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            ✏️ Edit Details
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('preview')}
            className={`py-2.5 px-3 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
              mobileTab === 'preview'
                ? 'bg-sky-500 text-slate-950 shadow-xs'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            👁️ Live Preview &amp; PDF
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-[410px_1fr] gap-5 max-w-[1360px] mx-auto items-start">
        {/* LEFT EASY FORM */}
        <div
          className={`no-print lg:max-h-[90vh] lg:overflow-y-auto ${
            mobileTab === 'preview' ? 'hidden lg:block' : 'block'
          }`}
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            padding: '16px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
          }}
        >
          {/* STEP 1: 1-CLICK CATEGORY SELECTOR */}
          <div
            style={{
              backgroundColor: '#eff6ff',
              border: '1px solid #bfdbfe',
              borderRadius: '10px',
              padding: '12px',
              marginBottom: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#1e3a8a', textTransform: 'uppercase' }}>
                Step 1: Select Job Category (1-Click Auto Fill)
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
              {CATEGORY_PRESETS.map((cat) => {
                const isSelected = cat.id === selectedCategoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat)}
                    style={{
                      padding: '7px 8px',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      borderRadius: '7px',
                      border: isSelected ? '2px solid #2563eb' : '1px solid #cbd5e1',
                      backgroundColor: isSelected ? '#2563eb' : '#ffffff',
                      color: isSelected ? '#ffffff' : '#1e293b',
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 2: PERSONAL INFO */}
          <TrustBadge className="mb-3" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <UserCheck className="w-4 h-4 text-emerald-600" />
              Step 2: Personal Information
            </span>
            <button
              type="button"
              onClick={() => photoInputRef.current?.click()}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '5px 10px',
                fontSize: '11.5px',
                fontWeight: 700,
                backgroundColor: '#ecfdf5',
                color: '#047857',
                border: '1px solid #6ee7b7',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              <Upload className="w-3.5 h-3.5" />
              {photoDataUrl ? 'Change Photo' : 'Upload Photo'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#334155', marginBottom: '3px' }}>
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Rahul Kumar"
                style={{ width: '100%', padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: '7px', fontSize: '13px', fontWeight: 600 }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#334155', marginBottom: '3px' }}>
                Job Title / Role
              </label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. Computer Operator / Teacher / Sales Executive"
                style={{ width: '100%', padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: '7px', fontSize: '13px' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#334155', marginBottom: '3px' }}>
                  Phone Number
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{ width: '100%', padding: '7px 10px', border: '1px solid #cbd5e1', borderRadius: '7px', fontSize: '12.5px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#334155', marginBottom: '3px' }}>
                  City / Address
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  style={{ width: '100%', padding: '7px 10px', border: '1px solid #cbd5e1', borderRadius: '7px', fontSize: '12.5px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#334155', marginBottom: '3px' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: '100%', padding: '7px 10px', border: '1px solid #cbd5e1', borderRadius: '7px', fontSize: '12px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#334155', marginBottom: '3px' }}>
                  Languages
                </label>
                <input
                  type="text"
                  value={languages}
                  onChange={(e) => setLanguages(e.target.value)}
                  style={{ width: '100%', padding: '7px 10px', border: '1px solid #cbd5e1', borderRadius: '7px', fontSize: '12px' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#334155', marginBottom: '3px' }}>
                Skills (Comma-separated)
              </label>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                style={{ width: '100%', padding: '7px 10px', border: '1px solid #cbd5e1', borderRadius: '7px', fontSize: '12px' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#334155', marginBottom: '3px' }}>
                Career Objective / Summary
              </label>
              <textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                style={{ width: '100%', padding: '7px 10px', border: '1px solid #cbd5e1', borderRadius: '7px', fontSize: '12px', height: '58px' }}
              />
            </div>
          </div>

          {/* STEP 3: EDUCATION */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '16px 0 8px 0' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase' }}>
              Step 3: Education
            </span>
            <button type="button" onClick={addEducation} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '4px 8px', fontSize: '11px', fontWeight: 700, backgroundColor: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer' }}>
              <Plus className="w-3 h-3" /> Add Education
            </button>
          </div>
          {educations.map((e) => (
            <div key={e.id} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '9px', marginBottom: '8px', backgroundColor: '#f8fafc' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '6px', marginBottom: '5px' }}>
                <input type="text" value={e.degree} onChange={(ev) => updateEducation(e.id, 'degree', ev.target.value)} placeholder="Degree / Class" style={{ width: '100%', padding: '5px 8px', border: '1px solid #cbd5e1', borderRadius: '5px', fontSize: '12px', fontWeight: 700 }} />
                <button type="button" onClick={() => removeEducation(e.id)} style={{ color: '#dc2626', border: 'none', background: 'none', cursor: 'pointer' }}><Trash2 className="w-4 h-4" /></button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.8fr 0.8fr', gap: '5px' }}>
                <input type="text" value={e.institution} onChange={(ev) => updateEducation(e.id, 'institution', ev.target.value)} placeholder="Board / University" style={{ width: '100%', padding: '5px 7px', border: '1px solid #cbd5e1', borderRadius: '5px', fontSize: '11.5px' }} />
                <input type="text" value={e.year} onChange={(ev) => updateEducation(e.id, 'year', ev.target.value)} placeholder="Year" style={{ width: '100%', padding: '5px 7px', border: '1px solid #cbd5e1', borderRadius: '5px', fontSize: '11.5px' }} />
                <input type="text" value={e.score} onChange={(ev) => updateEducation(e.id, 'score', ev.target.value)} placeholder="% / CGPA" style={{ width: '100%', padding: '5px 7px', border: '1px solid #cbd5e1', borderRadius: '5px', fontSize: '11.5px' }} />
              </div>
            </div>
          ))}

          {/* STEP 4: EXPERIENCE */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '16px 0 8px 0' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase' }}>
              Step 4: Work Experience
            </span>
            <button type="button" onClick={addExperience} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '4px 8px', fontSize: '11px', fontWeight: 700, backgroundColor: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer' }}>
              <Plus className="w-3 h-3" /> Add Experience
            </button>
          </div>
          {experiences.map((exp) => (
            <div key={exp.id} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '9px', marginBottom: '8px', backgroundColor: '#f8fafc' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '6px', marginBottom: '5px' }}>
                <input type="text" value={exp.role} onChange={(e) => updateExperience(exp.id, 'role', e.target.value)} placeholder="Job Title / Role" style={{ width: '100%', padding: '5px 8px', border: '1px solid #cbd5e1', borderRadius: '5px', fontSize: '12px', fontWeight: 700 }} />
                <button type="button" onClick={() => removeExperience(exp.id)} style={{ color: '#dc2626', border: 'none', background: 'none', cursor: 'pointer' }}><Trash2 className="w-4 h-4" /></button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', marginBottom: '5px' }}>
                <input type="text" value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} placeholder="Company / Organization" style={{ width: '100%', padding: '5px 8px', border: '1px solid #cbd5e1', borderRadius: '5px', fontSize: '11.5px' }} />
                <input type="text" value={exp.duration} onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)} placeholder="2023 – Present" style={{ width: '100%', padding: '5px 8px', border: '1px solid #cbd5e1', borderRadius: '5px', fontSize: '11.5px' }} />
              </div>
              <textarea value={exp.achievements} onChange={(e) => updateExperience(exp.id, 'achievements', e.target.value)} placeholder="Responsibilities & Achievements" style={{ width: '100%', padding: '5px 8px', border: '1px solid #cbd5e1', borderRadius: '5px', fontSize: '11.5px', height: '48px' }} />
            </div>
          ))}

          {/* STEP 5: CERTIFICATES / PROJECTS */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '16px 0 8px 0' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase' }}>
              Step 5: Certificates & Projects
            </span>
            <button type="button" onClick={addProject} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '4px 8px', fontSize: '11px', fontWeight: 700, backgroundColor: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer' }}>
              <Plus className="w-3 h-3" /> Add Item
            </button>
          </div>
          {projects.map((p) => (
            <div key={p.id} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '9px', marginBottom: '8px', backgroundColor: '#f8fafc' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '6px', marginBottom: '5px' }}>
                <input type="text" value={p.title} onChange={(e) => updateProject(p.id, 'title', e.target.value)} placeholder="Certificate / Project Name" style={{ width: '100%', padding: '5px 8px', border: '1px solid #cbd5e1', borderRadius: '5px', fontSize: '12px', fontWeight: 700 }} />
                <button type="button" onClick={() => removeProject(p.id)} style={{ color: '#dc2626', border: 'none', background: 'none', cursor: 'pointer' }}><Trash2 className="w-4 h-4" /></button>
              </div>
              <input type="text" value={p.techStack} onChange={(e) => updateProject(p.id, 'techStack', e.target.value)} placeholder="Category / Subject" style={{ width: '100%', padding: '5px 8px', border: '1px solid #cbd5e1', borderRadius: '5px', fontSize: '11.5px', marginBottom: '5px' }} />
              <textarea value={p.description} onChange={(e) => updateProject(p.id, 'description', e.target.value)} placeholder="Short description" style={{ width: '100%', padding: '5px 8px', border: '1px solid #cbd5e1', borderRadius: '5px', fontSize: '11.5px', height: '42px' }} />
            </div>
          ))}
        </div>

        {/* RIGHT PREVIEW PANE */}
        <div
          className={`flex-col items-center w-full ${
            mobileTab === 'edit' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Unified Preview Control Bar */}
          <div
            className="no-print"
            style={{
              width: '100%',
              maxWidth: '794px',
              backgroundColor: '#1e293b',
              border: '2px solid #38bdf8',
              borderRadius: '14px',
              padding: '12px 16px',
              marginBottom: '12px',
              color: '#ffffff',
              boxShadow: '0 8px 25px rgba(0,0,0,0.4)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  onClick={handlePrevTemplate}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '8px 12px',
                    backgroundColor: '#0f172a',
                    color: '#38bdf8',
                    border: '1px solid #38bdf8',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Prev
                </button>

                <div
                  style={{
                    backgroundColor: activeMeta.swatch,
                    color: '#ffffff',
                    padding: '7px 14px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>{activeMeta.name}: {activeMeta.subtitle}</span>
                  {activeMeta.isFree ? (
                    <span style={{ backgroundColor: '#16a34a', padding: '1px 7px', borderRadius: '6px', fontSize: '10.5px' }}>FREE</span>
                  ) : isUnlocked ? (
                    <span style={{ backgroundColor: '#16a34a', padding: '1px 7px', borderRadius: '6px', fontSize: '10.5px' }}>UNLOCKED</span>
                  ) : (
                    <span style={{ backgroundColor: '#d97706', padding: '1px 7px', borderRadius: '6px', fontSize: '10.5px' }}>₹19</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleNextTemplate}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '8px 12px',
                    backgroundColor: '#0f172a',
                    color: '#38bdf8',
                    border: '1px solid #38bdf8',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Direct Download & Print Buttons right on the Preview Bar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  disabled={isGeneratingPdf}
                  onClick={handleDownloadClick}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '9px 18px',
                    backgroundColor: isUnlocked ? '#16a34a' : '#d97706',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '9px',
                    fontSize: '13px',
                    fontWeight: 900,
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  }}
                >
                  {isUnlocked ? <Download className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  {isGeneratingPdf
                    ? 'Downloading...'
                    : activeMeta.isFree
                    ? 'Download Free CV PDF'
                    : isUnlocked
                    ? 'Download Clean CV PDF'
                    : 'Unlock & Download PDF (₹19)'}
                </button>

                {isUnlocked && (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '9px 12px',
                      backgroundColor: '#334155',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '9px',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <Printer className="w-4 h-4" />
                    Print
                  </button>
                )}
              </div>
            </div>

            {/* Smooth Range Slider + Scrollable 20 Design Strip */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#38bdf8', whiteSpace: 'nowrap' }}>
                Slide Design (1–20):
              </span>
              <input
                type="range"
                min={1}
                max={20}
                value={selectedTemplateId}
                onChange={(e) => setSelectedTemplateId(Number(e.target.value))}
                style={{ width: '100%', cursor: 'pointer', accentColor: '#38bdf8' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button
                type="button"
                onClick={() => scrollTemplates('left')}
                style={{
                  padding: '5px',
                  backgroundColor: '#0f172a',
                  color: '#ffffff',
                  border: '1px solid #475569',
                  borderRadius: '6px',
                  cursor: 'pointer',
                }}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div
                ref={sliderRef}
                style={{
                  display: 'flex',
                  gap: '6px',
                  overflowX: 'auto',
                  paddingBottom: '2px',
                  scrollBehavior: 'smooth',
                }}
              >
                {DESIGNER_TEMPLATES.map((tpl) => {
                  const isSel = tpl.id === selectedTemplateId;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setSelectedTemplateId(tpl.id)}
                      style={{
                        padding: '5px 11px',
                        borderRadius: '7px',
                        border: isSel ? '2px solid #38bdf8' : '1px solid #475569',
                        backgroundColor: isSel ? tpl.swatch : '#0f172a',
                        color: '#ffffff',
                        fontSize: '11px',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      {tpl.name}: {tpl.subtitle}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => scrollTemplates('right')}
                style={{
                  padding: '5px',
                  backgroundColor: '#0f172a',
                  color: '#ffffff',
                  border: '1px solid #475569',
                  borderRadius: '6px',
                  cursor: 'pointer',
                }}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Uncut Exact A4 Resume Sheet (794px x 1123px) with Exact Mobile Fit & Zero Overflow */}
          <div
            ref={previewContainerRef}
            className="a4-preview-outer w-full max-w-[794px] overflow-hidden flex justify-center"
            onContextMenu={(e) => e.preventDefault()}
            onCopy={(e) => e.preventDefault()}
            onCut={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          >
            <div
              style={{
                width: `${Math.floor(794 * previewScale)}px`,
                height: `${Math.ceil(Math.max(1123, sheetHeight) * previewScale)}px`,
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <div
                ref={scaleWrapperRef}
                className="a4-preview-scaler"
                style={{
                  width: '794px',
                  minWidth: '794px',
                  transform: previewScale < 1 ? `scale(${previewScale})` : 'none',
                  transformOrigin: 'top left',
                }}
              >
                <div
                  ref={sheetRef}
                  className="resume-sheet a4-print-sheet"
                  onContextMenu={(e) => e.preventDefault()}
                  onCopy={(e) => e.preventDefault()}
                  onCut={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                  style={{
                    width: '794px',
                    minWidth: '794px',
                    minHeight: '1123px',
                    backgroundColor: '#ffffff',
                    boxShadow: '0 4px 30px rgba(0,0,0,0.5)',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    position: 'relative',
                    boxSizing: 'border-box',
                    userSelect: 'none',
                    WebkitUserSelect: 'none',
                  }}
                >
                  {renderUniqueDesignerTemplate()}
                  {!isUnlocked && (
                    <div
                      ref={watermarkRef}
                      data-watermark="true"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 35,
                        pointerEvents: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'space-around',
                        padding: '70px 0',
                        backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      }}
                    >
                      {[0, 1, 2].map((idx) => (
                        <div
                          key={idx}
                          style={{
                            transform: 'rotate(-32deg)',
                            fontSize: '32px',
                            fontWeight: 900,
                            letterSpacing: '5px',
                            color: 'rgba(15, 23, 42, 0.18)',
                            textTransform: 'uppercase',
                            border: '4px dashed rgba(15, 23, 42, 0.24)',
                            padding: '12px 36px',
                            borderRadius: '12px',
                            textAlign: 'center',
                            whiteSpace: 'nowrap',
                            backgroundColor: 'rgba(255, 255, 255, 0.45)',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
                          }}
                        >
                          PREVIEW ONLY • UNLOCK FOR ₹19
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="no-print w-full max-w-[794px] mt-3 space-y-2.5">
            <button
              type="button"
              disabled={isGeneratingPdf}
              onClick={handleDownloadClick}
              className={`w-full py-3 px-4 rounded-xl font-extrabold text-sm text-white flex items-center justify-center gap-2 shadow-md active:scale-[0.99] transition cursor-pointer disabled:opacity-60 ${
                isUnlocked
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-amber-600 hover:bg-amber-700'
              }`}
            >
              {isUnlocked ? <Download className="w-4 h-4 shrink-0" /> : <Lock className="w-4 h-4 shrink-0" />}
              <span>
                {isGeneratingPdf
                  ? 'Downloading...'
                  : activeMeta.isFree
                  ? 'Download Free CV PDF'
                  : isUnlocked
                  ? 'Download Clean CV PDF'
                  : 'Unlock & Download PDF (₹19)'}
              </span>
            </button>

            <WhatsAppShareButton fullWidth />
          </div>
        </div>
      </div>
      {/* Dedicated 50 Blogs, FAQs & AdSense for CV Maker */}
      <div className="max-w-6xl mx-auto px-4 pb-12 w-full">
        <SeoSection data={CV_SEO_DATA} />
      </div>
    </div>
  );
}
