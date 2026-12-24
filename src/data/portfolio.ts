export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  details: string;
}

export interface InternshipItem {
  id: string;
  index: string;
  organization: string;
  role: string;
  mentorOrFocus: string;
  date: string;
  location: string;
  category: "Trial Chamber" | "Law Firm" | "Legal Research";
  responsibilities: string[];
}

export interface ResearchItem {
  id: string;
  type: "Independent Research Paper" | "Paper Presentation" | "Paper & PPT Presentation";
  title: string;
  venue: string;
  year: string;
  focusAreas: string[];
}

export interface CompetencyGroup {
  title: string;
  code: string;
  items: string[];
}

export const PROFILE = {
  name: "AVIRAL SRIVASTAVA",
  displayName: "Aviral Srivastava",
  roleLine: "B.A. LL.B. Student (3rd Year) | Legal Research, Litigation & Corporate Intern",
  heroHeadline: "The Law. The Research. The Argument.",
  heroSubtitle: "Legal Research | Litigation | Advocacy",
  locations: "Noida / Delhi / Gurugram / Greater Noida",
  phone: "+91 9219661075",
  phoneHref: "tel:+919219661075",
  email: "aviralsrivastava833@gmail.com",
  emailHref: "mailto:aviralsrivastava833@gmail.com",
  linkedin: "https://www.linkedin.com/in/aviralsrivastava754/",
  linkedinLabel: "linkedin.com/in/aviralsrivastava754",
  existingPortfolio: "https://aviral833.myportfolio.com/",
  existingPortfolioLabel: "aviral833.myportfolio.com",
  cvDownloadPath: "/cv/Aviral_Srivastava_CV.pdf",
  cvDownloadFilename: "Aviral_Srivastava_CV.pdf",
  summary:
    "Third-year B.A. LL.B. student with hands-on trial chamber, law firm, and legal research experience across civil, criminal, commercial, family, and constitutional matters. Winner & Team Lead Researcher of the 2nd Intra Moot Court Competition and Manupatra-certified researcher with demonstrated proficiency in statutory interpretation, precedent compilation, procedural drafting under CPC/CrPC, case briefing, and court registry operations. Seeking judicial, chamber, law firm, corporate, or in-house legal internships.",
};

export const EDUCATION: EducationItem[] = [
  {
    institution: "IIMT University, Meerut",
    degree: "Bachelor of Arts and Bachelor of Laws (B.A. LL.B. Integrated)",
    period: "2024 – 2029",
    location: "Meerut, U.P.",
    details: "3rd Year (Sixth Semester)",
  },
  {
    institution: "Mahatma J.F. Public School, Varanasi (CBSE)",
    degree: "Senior Secondary (Class XII) & Secondary (Class X)",
    period: "2020 – 2024",
    location: "Varanasi, U.P.",
    details: "First Division",
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: "vinay-kumar-chaubey",
    index: "01",
    organization: "Vinay Kumar Chaubey & Associates (Chamber No. 9, District & Sessions Court)",
    role: "Legal Intern",
    mentorOrFocus: "Under Advocate Vinay Kumar Chaubey",
    date: "November 2026",
    location: "Meerut, U.P.",
    category: "Trial Chamber",
    responsibilities: [
      "Assisted in legal research, case file examination, and preparation of concise case briefs across ongoing criminal and civil trial matters.",
      "Drafted procedural applications and bail applications while analyzing relevant statutory provisions and binding judicial precedents.",
      "Observed live district and sessions court proceedings, client consultations, and daily case management workflows.",
    ],
  },
  {
    id: "sahej-uban",
    index: "02",
    organization: "Sahej Uban & Associates (UBAN Law Firm)",
    role: "Legal Intern",
    mentorOrFocus: "Litigation & Legal Research",
    date: "October 2026",
    location: "New Delhi",
    category: "Law Firm",
    responsibilities: [
      "Conducted legal research across civil disputes, family/matrimonial matters, money recovery suits, and criminal proceedings.",
      "Drafted legal notices, procedural applications, affidavits, and written arguments for filing before trial and appellate forums.",
      "Supported court filing and registry compliance procedures; attended live court hearings and client briefing sessions.",
    ],
  },
  {
    id: "civil-court-mirzapur",
    index: "03",
    organization: "Civil Court, Mirzapur",
    role: "Legal Intern",
    mentorOrFocus: "Under Advocate Niraj Kumar Srivastava",
    date: "July 2026",
    location: "Mirzapur, U.P.",
    category: "Trial Chamber",
    responsibilities: [
      "Researched substantive civil and criminal law provisions and prepared structured argument notes and precedent compilations.",
      "Assisted in drafting legal notices, CPC and CrPC procedural applications, affidavits, and written submissions.",
      "Analyzed High Court and Supreme Court judgments to support trial strategy, witness examination, and client briefings.",
    ],
  },
  {
    id: "vedseadus-legal",
    index: "04",
    organization: "Vedseadus Legal",
    role: "Legal Intern",
    mentorOrFocus: "Research & Drafting",
    date: "July 2025",
    location: "Noida, U.P.",
    category: "Legal Research",
    responsibilities: [
      "Researched procedural and substantive legal issues, focusing on criminal procedure including FIR registration and arrest provisions.",
      "Authored analytical legal articles and case commentaries, strengthening statutory issue spotting and structured legal writing.",
    ],
  },
  {
    id: "the-legal-vidya",
    index: "05",
    organization: "The Legal Vidya",
    role: "Legal Intern",
    mentorOrFocus: "Constitutional & Corporate Law Research",
    date: "June 2025",
    location: "Noida, U.P.",
    category: "Legal Research",
    responsibilities: [
      "Conducted statutory and judicial analysis on constitutional and corporate law topics for case-based research assignments.",
      "Developed rigorous legal research methodology, case-law synthesis, and formal legal drafting skills.",
    ],
  },
];

export const MOOT_HONOR = {
  title: "Winner & Team Lead Researcher — 2nd Intra Moot Court Competition",
  period: "2025 – 2026",
  institution: "College of Law, IIMT University",
  recognition: "Awarded Winner's Trophy by the Chancellor & Dean",
  location: "Meerut, U.P.",
  description:
    "Formulated comprehensive constitutional and statutory argument frameworks and drafted appellate-style memorials for both Applicant and Respondent.",
};

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: "dpdp-ai-scraping",
    type: "Independent Research Paper",
    title:
      "Reconciling Web-Scraping for Generative Artificial Intelligence with Informational Privacy: A Critical Analysis of Section 3(c)(ii) of India's Digital Personal Data Protection Act, 2023",
    venue: "Independent Legal Scholarship",
    year: "2025 – 2026",
    focusAreas: ["Data Privacy", "DPDP Act, 2023", "Generative AI"],
  },
  {
    id: "ai-criminal-laws",
    type: "Paper Presentation",
    title: "Artificial Intelligence in the Era of New Criminal Laws",
    venue: "National Conference, College of Law, IIMT University, Meerut",
    year: "2025",
    focusAreas: ["Criminal Law", "Artificial Intelligence", "Procedural Reform"],
  },
  {
    id: "lgbtq-rights",
    type: "Paper & PPT Presentation",
    title:
      "LGBTQ+ Rights: Understanding the Unseen War and Support in Educational Institutions",
    venue: 'National Conference on "From Margins to Mainstream: The Real Journey of LGBTQ+"',
    year: "2025",
    focusAreas: ["Constitutional Rights", "Equality", "Institutional Policy"],
  },
];

export const COMPETENCIES: CompetencyGroup[] = [
  {
    title: "Legal Research & Analysis",
    code: "01",
    items: [
      "Case-law analysis",
      "Precedent compilation",
      "Statutory interpretation",
      "Constitutional law",
      "Corporate & commercial law",
      "Compliance research",
      "Dispute resolution & ADR",
    ],
  },
  {
    title: "Legal Drafting",
    code: "02",
    items: [
      "Legal notices",
      "CPC & CrPC procedural applications",
      "Bail applications",
      "Affidavits",
      "Written arguments",
      "Appellate memorials",
      "Case briefs",
      "Contract analysis",
    ],
  },
  {
    title: "Litigation & Advisory",
    code: "03",
    items: [
      "Trial strategy support",
      "Case file examination",
      "Court filing & registry procedures",
      "Witness examination preparation",
      "Client briefing support",
    ],
  },
  {
    title: "Databases & Tools",
    code: "04",
    items: [
      "Manupatra",
      "SCC Online",
      "Primary statutory and judicial databases",
      "Microsoft Office Suite",
    ],
  },
  {
    title: "Languages",
    code: "05",
    items: [
      "English (Professional Proficiency)",
      "Hindi (Native Proficiency)",
    ],
  },
];

export const CERTIFICATIONS: string[] = [
  "Manupatra Certified Legal Researcher — Online Legal Research",
  "Certificate Course: Sale of Goods Act, 1930",
  "Cybersecurity Law & Practice Course",
  "International Legal Internship Selection Certificate",
];
