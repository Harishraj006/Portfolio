/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Harishraj V', // shown in navbar, footer, hero, about
  pageTitle: 'Harishraj V – Software Developer', // browser tab title
  role: 'Software Developer', // footer subtitle
  email: 'harishraj06v@gmail.com', // fixed typo from "gmail..com"
  phone: '6382186561', // shown on Call & WhatsApp cards
  whatsappPhone: '916382186561', // digits with country code for wa.me / tel links
  whatsappMessage: 'Hi Harishraj, I visited your portfolio and would like to get in touch.',
  resumeUrl: '/Harishraj_V_Resume.pdf',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'SOFTWARE DEVELOPER • FULL-STACK & BACKEND',
  headline: 'HARISHRAJ V', // big text, use CAPS
  roles: ['FULL-STACK DEVELOPER', 'BACKEND ENGINEER'] as [string, string],
  tagline: 'I build fast, reliable web applications, from React interfaces to Node.js APIs and databases.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red-bg.jpg', // 1920x1080, subject on the RIGHT side
  imageAlt: 'Portrait of Harishraj V',
  imagePosition: '69% center', // CSS object-position fallback
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'I CREATE WEBSITES AND EDIT VIDEOS WITH A CYBERSECURITY MINDSET',
  redWords: ['WEBSITES', 'CYBERSECURITY'], // words highlighted in red
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'Software Developer · Full-Stack · Backend',
  portrait: '/media/profile.webp', // 4:5 portrait photo
  portraitAlt: 'Portrait of Harishraj V',
  portraitCaption: 'Software Developer', // small red text under the name on the photo
  paragraphs: [
    'I’m a Computer Science undergraduate at Kongu Engineering College (CGPA 8.04) focused on building fast, dependable full-stack web applications and clean backend APIs.',
    'From AuraSync and conflict-free scheduling systems to Sentinel AI (2nd Prize at CSE Ideathon), I enjoy turning ideas into practical software—alongside crafting websites and editing videos.',
  ],
  focus: ['Full-Stack Web Applications', 'Backend & REST APIs', 'AI & Cybersecurity'],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/Harishraj006' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/harishraj-v-91342b325/' },
] as const;

/* ───────────── 6. TECH STACK STRIP (logos) ─────────────
 * Built-in logos: React, JavaScript, Python, FastAPI, PostgreSQL, Supabase,
 * SQLite, Three.js, GSAP, Node.js, Express.js, Java, MySQL, MongoDB.
 * Any other name still shows as a lettered badge. */
export const TECH_STACK: string[] = [
  'React',
  'JavaScript',
  'Python',
  'PostgreSQL',
  'Supabase',
  'Node.js',
  'Express.js',
  'Java',
  'MySQL',
  'MongoDB',
];

/* ───────────── 7. PROJECTS ─────────────
 * Thumbnails: put project-<n>-1.jpg, -2.jpg, -3.jpg in /public/assets/thumbnails/
 * (card cycles through 1-3). Set poster to the "-1.jpg" file.
 * Add liveUrl / repoUrl to show "View Live" / "View Code" buttons.
 * 6 or 9 projects fill the 3D grid best. */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'sentinel-ai',
    kind: 'software',
    title: 'Sentinel AI',
    subtitle: 'Offline-first ML endpoint detection for Windows',
    category: 'AI · Cybersecurity',
    poster: '/assets/thumbnails/project-1-1.jpg',
    description:
      'A privacy-focused Endpoint Detection and Response system that runs fully offline. It monitors Windows processes, baselines normal behaviour and flags malware and insider threats with ONNX models, then responds automatically. Won 2nd Prize among 119 teams at the CSE Ideathon as Team DRACO 2.0.',
    tags: ['Python', 'ONNX', 'Cybersecurity', 'AI'],
    liveUrl: 'https://sentinel-ai-lemon-five.vercel.app/',
    repoUrl: 'https://github.com/JAYASURYA-KK/sentinel_ai',
  },
  {
    id: 'timetable-management-system',
    kind: 'software',
    title: 'Timetable Management System',
    subtitle: 'MERN app that prevents scheduling clashes',
    category: 'Full-Stack Web',
    poster: '/assets/thumbnails/project-2-1.jpg',
    description:
      'A scheduling system that models faculty timetables and class and lab allocations, replacing a manual, error-prone process. I built the REST API and the conflict-detection logic that blocks overlapping slots automatically.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    repoUrl: 'https://github.com/Harishraj006/FSD_PROJECT',
  },
  {
    id: 'railway-reservation-system',
    kind: 'software',
    title: 'Railway Reservation System',
    subtitle: 'Train booking with admin and user dashboards',
    category: 'Full-Stack Web',
    poster: '/assets/thumbnails/project-3-1.jpg',
    description:
      'A complete train reservation and booking management system with separate admin and user dashboards, both backed by full CRUD operations. Built with PHP and MySQL on an HTML, CSS and JavaScript front end.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'HTML & CSS'],
    repoUrl: 'https://github.com/Harishraj006/Railway-reservation-system',
  },
  {
    id: 'traceguard-ai',
    kind: 'software',
    title: 'TraceGuard AI',
    subtitle: 'Passive AI threat detection for network traffic',
    category: 'AI · Cybersecurity',
    poster: '/assets/thumbnails/project-4-1.jpg',
    description:
      'An AI-based passive threat intelligence system that analyses unidirectional IP traffic. It detects DDoS, C2, DGA/DNS abuse, encrypted threats, reconnaissance and data exfiltration using machine learning.',
    tags: ['Python', 'Machine Learning', 'Network Security'],
    repoUrl: 'https://github.com/Harishraj006/Trace-Guard-AI',
  },
  {
    id: 'buy-or-wait',
    kind: 'software',
    title: 'Buy or Wait',
    subtitle: 'Evidence-based purchase decision assistant',
    category: 'AI · Full-Stack Web',
    poster: '/assets/thumbnails/project-5-1.jpg',
    description:
      'Built for HackerRank Orchestrate to help decide whether to buy now or wait. It runs 90-day cash-flow forecasts, compares payment plans and saves each analysis in an interactive React dashboard.',
    tags: ['Python', 'React', 'AI'],
    liveUrl: 'https://hackerrank-orchestrate-sept-edition.vercel.app/',
    repoUrl: 'https://github.com/Harishraj006/Hackerrank_Orchestrate_sept_edition_buy-or-wait',
  },
  {
    id: 'aurasync',
    kind: 'software',
    title: 'AuraSync',
    subtitle: 'Real-time productivity dashboard with live sync',
    category: 'Full-Stack Web',
    poster: '/assets/thumbnails/project-6-1.jpg',
    description:
      'A productivity tracker built around a 16-hour slot matrix, with Google OAuth sign-in, live data sync and a gamified leaderboard. I built the React front end, the Express API and the Supabase (PostgreSQL) data layer, and deployed it on Vercel.',
    tags: ['React.js', 'Node.js', 'Supabase', 'Google OAuth'],
    liveUrl: 'https://aura-sync-chi.vercel.app',
    repoUrl: 'https://github.com/Harishraj006/AuraSync',
  },
];

/* ───────────── 7b. CERTIFICATES ─────────────
 * PDFs live in /public/certificates/, preview thumbnails in /public/assets/certificates/. */
export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  category: string;
  date: string;
  subtitle: string;
  description: string;
  pdfUrl: string;
  thumbnail: string;
  credentialId?: string;
  tags?: string[];
}

export const CERTIFICATES: Certificate[] = [
  {
    id: 'ibm-ai-fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    category: 'AI & Credly Badge',
    date: 'Feb 2026',
    subtitle: 'Verified Credly Digital Credential · IBM',
    description:
      'Official IBM SkillsBuild credential recognizing foundational mastery of Artificial Intelligence concepts, machine learning workflows, and real-world AI applications.',
    credentialId: 'Credly: ab43970f-6dba-454d-90ba-72e68ff12d03',
    pdfUrl: '/certificates/IBM_AI_Fundamentals.pdf',
    thumbnail: '/assets/certificates/ibm-ai.jpg',
    tags: ['IBM SkillsBuild', 'Artificial Intelligence', 'Credly Verified'],
  },
  {
    id: 'fortinet-cybersecurity',
    title: 'Fortinet Cybersecurity Suite',
    issuer: 'Fortinet Training Institute',
    category: 'Cybersecurity',
    date: 'Sep 2026',
    subtitle: 'NGFW, Cloud Fundamentals & FortiGate 7.6 Operator',
    description:
      '3-certificate bundle from Fortinet Training Institute covering Introduction to Next Generation Firewall 1.0, Cybersecurity and Cloud Fundamentals 1.0, and FortiGate 7.6 Operator Self-Paced.',
    pdfUrl: '/certificates/fortinet-cybersecurity-certificates.pdf',
    thumbnail: '/assets/certificates/fortinet.jpg',
    tags: ['Next-Gen Firewall', 'Cloud Security', 'FortiGate 7.6'],
  },
  {
    id: 'nasscom-data-processing',
    title: 'Data Processing & Visualisation',
    issuer: 'FutureSkills Prime · SSC NASSCOM & Accenture',
    category: 'Data & AI',
    date: 'Oct 2025',
    subtitle: 'Level 2 – AI Ready of AI ASCEND by Accenture',
    description:
      'Certificate of Participation in Data processing and visualisation (Level 2 – AI Ready of AI ASCEND) by Accenture, aligned to SSC NASSCOM Competency Standards and Government-approved curriculum.',
    credentialId: 'FSP/2025/11/5306775',
    pdfUrl: '/certificates/nasscom-data-processing-visualisation.pdf',
    thumbnail: '/assets/certificates/nasscom.jpg',
    tags: ['Data Processing', 'Visualisation', 'AI Ready'],
  },
  {
    id: 'hackerrank-java-basic',
    title: 'Java (Basic) Skill Certification',
    issuer: 'HackerRank',
    category: 'Skill Assessment',
    date: 'Sep 2026',
    subtitle: 'Passed HackerRank Skill Certification Test',
    description:
      'Earned by passing the timed HackerRank Java (Basic) skill certification assessment covering object-oriented programming, data structures, and core Java problem solving.',
    credentialId: '12E9AC3C2B23',
    pdfUrl: '/certificates/java_basic%20certificate_HACKERRANK.pdf',
    thumbnail: '/assets/certificates/hackerrank-java.jpg',
    tags: ['Java', 'HackerRank', 'Skill Test'],
  },
  {
    id: 'infosys-dbms-part1',
    title: 'Database Management System Part - 1',
    issuer: 'Infosys Springboard',
    category: 'Databases',
    date: 'Apr 2026',
    subtitle: 'Course Completion · Verified on OnWingspan',
    description:
      'Completed Infosys Springboard’s Database Management System Part - 1 course covering relational models, SQL querying, normalization, and database design.',
    pdfUrl: '/certificates/infosys_dbms_part1.pdf',
    thumbnail: '/assets/certificates/infosys-dbms.jpg',
    tags: ['DBMS', 'SQL', 'Infosys Springboard'],
  },
  {
    id: 'infosys-cpp',
    title: 'Programming Using C++',
    issuer: 'Infosys Springboard',
    category: 'Programming',
    date: 'May 2025',
    subtitle: 'Course Completion · Verified on OnWingspan',
    description:
      'Completed Infosys Springboard’s Programming Using C++ course covering object-oriented programming, memory fundamentals, and algorithmic coding.',
    pdfUrl: '/certificates/c++_infosys_certificate.pdf',
    thumbnail: '/assets/certificates/infosys-cpp.jpg',
    tags: ['C++', 'OOP', 'Infosys Springboard'],
  },
  {
    id: 'infosys-agile-design',
    title: 'Agile Software Projects: Software Design',
    issuer: 'Infosys Springboard',
    category: 'Software Design',
    date: 'Aug 2026',
    subtitle: 'Course Completion · Certificate #1371751',
    description:
      'Completed Infosys Springboard’s Agile Software Projects: Software Design course focused on modular architecture and iterative software engineering practices.',
    credentialId: '1371751',
    pdfUrl: '/certificates/Agile%20Software%20Projects_%20Software%20Design.pdf',
    thumbnail: '/assets/certificates/infosys-agile.jpg',
    tags: ['Agile', 'Software Design', 'Architecture'],
  },
  {
    id: 'mathworks-simulink',
    title: 'Simulink Onramp',
    issuer: 'MathWorks Training Services',
    category: 'Simulation',
    date: 'May 2025',
    subtitle: '100% Completion · Self-Paced Training Course',
    description:
      'Completed 100% of the self-paced Simulink Onramp training course by MathWorks Training Services, covering block-diagram modeling and dynamic system simulation.',
    pdfUrl: '/certificates/matlab-simulink-onramp.pdf',
    thumbnail: '/assets/certificates/matlab.jpg',
    tags: ['MATLAB', 'Simulink', 'Modeling'],
  },
  {
    id: 'kec-leetcode',
    title: 'LeetCode Problem Solving',
    issuer: 'Kongu Engineering College',
    category: 'DSA & Coding',
    date: 'Feb 2026',
    subtitle: '30-hour Non-Formal Course · Department of CSE',
    description:
      'Completed the 30-hour non-formal course on LeetCode Problem Solving offered by the Department of CSE during the 2025–26 academic year (29.12.2025 to 06.02.2026).',
    pdfUrl: '/certificates/leetcode-problem-solving.pdf',
    thumbnail: '/assets/certificates/leetcode.jpg',
    tags: ['LeetCode', 'DSA', 'Problem Solving'],
  },
  {
    id: 'kec-flutter',
    title: 'Mobile App Development Using Flutter',
    issuer: 'Kongu Engineering College',
    category: 'Mobile Dev',
    date: 'Sep 2025',
    subtitle: '30-hour Non-Formal Course · Department of CSE',
    description:
      'Completed the 30-hour non-formal course on Mobile Application Development Using Flutter offered by the Department of CSE during the 2025–26 academic year (04.08.2025 to 16.09.2025).',
    pdfUrl: '/certificates/flutter-mobile-app-development.pdf',
    thumbnail: '/assets/certificates/flutter.jpg',
    tags: ['Flutter', 'Mobile Apps', '30 Hours'],
  },
];

/* ───────────── 8. SERVICES & PRICING ─────────────
 * NOTE: prices below are placeholders – replace with your real rates. */
export const SERVICES_PRICING = [
  { id: 'service-1', title: 'Portfolio Website', priceLabel: 'Starts from', price: '₹2,999', featured: true },
  { id: 'service-2', title: 'Business / Landing Page', priceLabel: 'Starts from', price: '₹4,999', featured: false },
  { id: 'service-4', title: 'Video Editing', priceLabel: 'Starts from', price: '₹999', featured: false },
  { id: 'service-5', title: 'Website Fixes & Maintenance', priceLabel: 'Starts from', price: '₹499', featured: false },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 6, suffix: '+', label: 'Projects Built' },
  { id: 'stat-2', value: 15, suffix: '+', label: 'Technologies' },
  { id: 'stat-3', value: 4, suffix: '', label: 'Services Offered' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappPhone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
