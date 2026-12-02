/**
 * Central portfolio data — customized for SrikeerthiReddy Mandadi.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Keep portfolio facts accurate and aligned with the owner's resume and confirmed details.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Srikeerthi Mandadi',
  displayName: 'Srikeerthi Mandadi',
  firstName: 'SRIKEERTHI',
  seriesTag: 'THE SERIES',
  originalLabel: 'A SRIKEERTHI ORIGINAL',
  role: 'Software Engineer & Full Stack Developer',
  tagline: ['Software Engineer', 'Full Stack Developer', 'AI / ML'],
  intro:
    'A Computer Science undergraduate and software developer building full-stack applications, AI-powered systems, healthcare platforms and intelligent emergency-response solutions using Java, Python, Flutter, React, FastAPI and modern cloud technologies.',
  location: 'India',
  email: 'srikeerthireddy14@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/srikeerthi-reddy-mandadi-449327327',
    github: 'https://github.com/srikeerthi06',
    whatsapp: 'https://wa.me/919347065366',
  },
  resumePdf: '/assets/Srikeerthi_Mandadi_Resume.pdf',
  portrait: {
    src: '/assets/srikeerthi-portrait.jpeg',
    srcSet: '/assets/srikeerthi-portrait.jpeg 1086w',
    alt: 'Portrait of Srikeerthi Mandadi',
  },
  interests: ['Artificial Intelligence', 'Healthcare Technology', 'Emergency Response Systems', 'Real-Time Intelligent Systems'],
};

export const education = [
  {
    school: 'Rajiv Gandhi University of Knowledge Technologies (RGUKT)',
    place: 'RK Valley, Andhra Pradesh',
    degree: 'Bachelor of Technology — Computer Science and Engineering',
    period: '2024 – Present',
    score: '',
  },
  {
    school: 'Rajiv Gandhi University of Knowledge Technologies (RGUKT)',
    place: 'RK Valley, Andhra Pradesh',
    degree: 'Pre-University Course — MPC',
    period: '2022 – 2024',
    score: '',
  },
  {
    school: 'MJPTBCWREIS',
    place: 'Telangana',
    degree: 'Secondary School Certificate',
    period: '2016 – 2022',
    score: '100/100',
  },
];

export type Experience = {
  company: string;
  role: string;
  place: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  /** Public demo, walkthrough, or project presentation link. */
  demoUrl?: string;
  /** Category used by project filters. */
  category?: 'AI / ML' | 'Web Development' | 'Mobile' | 'Healthcare' | 'Robotics' | 'Security';
  /** Public asset path used as the visual cover on project cards. */
  coverImage?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'crashaid',
    title: 'CrashAid – AI-Powered Intelligent Emergency Response System',
    year: '2026',
    genre: 'Flutter • AI • Emergency Response',
    logline: 'A mobile emergency-response application designed to detect crashes and coordinate faster access to help.',
    stack: ['Flutter', 'Dart', 'Firebase', 'Riverpod', 'Gemini API', 'OSRM', 'Overpass API', 'OpenStreetMap', 'SQLite', 'Geolocator', 'Sensors Plus'],
    build: [
      'Developed a Flutter-based emergency response application using accelerometer sensor data and background services for automated crash detection with a 10-second cancellation window.',
      'Implemented intelligent ambulance routing using OSRM and Overpass APIs, ranking hospitals based on driving ETA, distance and emergency suitability, with hazard-aware dynamic rerouting.',
      'Integrated Firebase Realtime Database for live GPS tracking, Cloud Firestore for SOS management, and multi-channel emergency alerts through SMS, WhatsApp and email.',
      'Integrated Gemini API for AI-powered first-aid guidance with offline fallback, voice-triggered SOS, and SQLite containing more than 27,000 offline emergency locations.',
    ],
    features: ['Accelerometer-based crash detection', '10-second alert cancellation', 'Intelligent ambulance routing', 'Live GPS tracking and SOS alerts', 'AI first-aid guidance', '27,000+ offline emergency locations'],
    metrics: [{ value: '27K+', label: 'offline emergency locations' }, { value: '10 sec', label: 'crash alert cancellation window' }],
    category: 'Mobile',
    demoUrl: 'https://vimeo.com/1231106382?fl=ip&fe=ec',
    github: 'https://github.com/srikeerthi06/crashaid.git',
    coverImage: '/assets/projects/crashaid-cover.png',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'shield',
  },
  {
    id: 'secureauth',
    title: 'SecureAuth – Passwordless Authentication Platform',
    year: '2026',
    genre: 'Full Stack • Security • WebAuthn',
    logline: 'A passwordless authentication platform using passkeys and WebAuthn for secure sign-in.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'SimpleWebAuthn', 'JWT', 'bcrypt'],
    build: [
      'Built a full-stack passwordless authentication platform using WebAuthn and SimpleWebAuthn, enabling sign-in with Windows Hello fingerprint, face or PIN instead of passwords.',
      'Developed Node.js and Express APIs for passkey registration and login, supporting multiple passkeys per user with credentials and challenges stored in MongoDB.',
      'Implemented JWT session creation and verification middleware to protect API routes, plus recovery-question setup with bcrypt-hashed answers.',
      'Created the React frontend for registration, login, passkey setup and dashboard using Tailwind CSS, Axios and React Router.',
    ],
    features: ['WebAuthn passkey registration and login', 'Windows Hello authentication', 'Multiple passkeys per user', 'JWT-protected API routes', 'Secure recovery questions'],
    metrics: [],
    category: 'Security',
    demoUrl: 'https://vimeo.com/1250546658',
    github: 'https://github.com/srikeerthi06/SecureAuth.git',
    coverImage: '/assets/projects/secureauth-cover.png',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'shield',
  },
  {
    id: 'drishti',
    title: 'Drishti – AI-Powered Carbon Footprint Tracker & Carbon Coach',
    year: '2026',
    genre: 'AI • Sustainability • Full Stack',
    logline: 'An AI-assisted carbon-footprint platform that tracks activity-based emissions and recommends practical ways to reduce them.',
    stack: ['Python', 'Google Gemini', 'Google ADK', 'FastAPI', 'React.js', 'Tailwind CSS', 'Recharts'],
    build: [
      'Built an AI carbon-footprint platform using Google Gemini and Google ADK, where users log daily activities in natural language through the EcoMind assistant across transport, electricity, food and waste.',
      'Computed emissions with Python calculation tools and configurable emission factors rather than AI-generated numbers, with daily, weekly and monthly summaries.',
      'Developed a React dashboard with Recharts for emission trends and category breakdowns, plus Net Zero goal tracking.',
      'Generated personalized reduction recommendations such as public transport, lower energy use, low-emission food and composting, with estimated CO2 savings.',
    ],
    features: ['Natural-language activity logging', 'Configurable emission factors', 'Daily, weekly and monthly summaries', 'Emission trend dashboard', 'Net Zero goal tracking', 'Personalized CO2 reduction recommendations'],
    metrics: [],
    category: 'AI / ML',
    demoUrl: 'https://www.linkedin.com/posts/srikeerthi-reddy-mandadi-449327327_googledevfest-googleadk-gemini-ugcPost-7522510818681413632-ak75/',
    github: 'https://github.com/srikeerthi06/drishti-carbon-backend.git',
    coverImage: '/assets/projects/drishti-cover.png',
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'voice-fraud-detector',
    title: 'AI Fraud Detector – Voice Classification System',
    year: '2026',
    genre: 'AI • Audio Processing • FastAPI',
    logline: 'A voice-analysis system that classifies audio as AI-generated or human using machine-learning techniques.',
    stack: ['Python', 'FastAPI', 'MFCC', 'Scikit-learn', 'Audio Processing'],
    build: [
      'Designed and deployed a FastAPI-based REST service for real-time AI-generated voice detection.',
      'Processed Base64 audio inputs and extracted MFCC features to train a supervised classification model.',
      'Built a machine-learning model to classify AI-generated and human voices.',
      'Developed an interactive frontend for audio upload and waveform and spectrogram visualization.',
    ],
    features: ['Base64 audio input', 'MFCC feature extraction', 'AI-generated vs human voice classification', 'Waveform and spectrogram visualization'],
    metrics: [],
    category: 'AI / ML',
    github: 'https://github.com/srikeerthi06/frauddetect.git',
    coverImage: '/assets/projects/ai-fraud-detector-cover.png',
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'patient-monitoring',
    title: 'VitalSense – Intelligent Healthcare Monitoring System',
    year: '2026',
    genre: 'Healthcare • IoT • AI',
    logline: 'An AI and IoT healthcare system for real-time patient monitoring, identification and multilingual assistance.',
    stack: ['React.js', 'IoT', 'Face Recognition', 'QR Identification', 'Voice Assistant'],
    build: [
      'Developed an AI and IoT healthcare system for real-time monitoring of patient vital parameters.',
      'Integrated face recognition and QR-based patient identification for secure, contactless access.',
      'Built a multilingual voice assistant supporting English, Telugu and Hindi for symptom interaction.',
      'Created a React dashboard for real-time alerts and patient history tracking.',
    ],
    features: ['Real-time patient vital monitoring', 'Face recognition', 'QR-based patient identification', 'English, Telugu and Hindi voice assistant', 'Alerts and patient history dashboard'],
    metrics: [],
    category: 'Healthcare',
    demoUrl: 'https://www.linkedin.com/posts/srikeerthi-reddy-mandadi-449327327_hackathon-finalist-ai-share-7455811407658266624-WSNp',
    github: 'https://github.com/srikeerthi06/vitalsense.git',
    coverImage: '/assets/projects/healthcare-monitoring-cover.png',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'tenants',
  },
  {
    id: 'swasthyalink',
    title: 'SwasthyaLink – QR-Based Healthcare Record System',
    year: '2026',
    genre: 'Healthcare • QR • OCR • AI',
    logline: 'A QR-based healthcare platform for secure patient record management and easier access to medical information.',
    stack: ['React.js', 'Supabase', 'QR Codes', 'OCR', 'AI Summarization'],
    build: [
      'Developed a QR-based healthcare platform for secure patient record management.',
      'Built role-based dashboards for doctors, patients and administrators.',
      'Integrated OCR for prescription digitization and AI to simplify medical information.',
      'Used React.js and Supabase for data management and role-controlled access.',
    ],
    features: ['QR-based patient records', 'Role-based access', 'Doctor, patient and administrator dashboards', 'Prescription OCR', 'AI-powered medical summaries'],
    metrics: [],
    category: 'Healthcare',
    github: 'https://github.com/Manasa766870/SwastyaLink.git',
    coverImage: '/assets/projects/swasthyalink-cover.png',
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'shield',
  },
  {
    id: 'astra-robot',
    title: 'ASTRA Robot – AI-Powered Robotic Car',
    year: '2026',
    genre: 'Robotics • Computer Vision • AI',
    logline: 'A robotic car supporting voice, gesture and mobile application control with real-time computer vision.',
    stack: ['OpenCV', 'MediaPipe', 'Computer Vision', 'UDP', 'Voice Control', 'Blynk'],
    build: [
      'Developed a robotic car supporting voice, gesture and mobile application-based control.',
      'Implemented real-time hand gesture recognition using OpenCV and MediaPipe.',
      'Integrated multiple control modes, including voice control, Blynk app control and live streaming.',
      'Enabled real-time communication using UDP networking.',
    ],
    features: ['Voice control', 'Hand gesture recognition', 'Blynk mobile app control', 'Live streaming', 'UDP communication'],
    metrics: [],
    category: 'Robotics',
    demoUrl: 'https://www.linkedin.com/posts/srikeerthi-reddy-mandadi-449327327_artificialintelligence-robotics-computervision-activity-7446941953486884864-tWNc',
    github: 'https://github.com/srikeerthi06/ASHA-AI-ROBOT.git',
    coverImage: '/assets/projects/astra-robot-cover.png',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'hackxtreme',
    title: 'National Hackathon Finalist',
    org: 'HACKXTREME’26',
    detail: 'Selected as a finalist among 80 teams from 552 nationwide submissions.',
    laurel: 'Finalist',
  },
  {
    id: 'infinity-hacks',
    title: '6th Place',
    org: 'INFINITY HACKS 2026',
    detail: 'Secured 6th place among 500+ participating teams.',
    laurel: 'Top 6',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  {
    issuer: 'INFINITY HACKS 2026',
    name: 'INFINITY HACKS 2026 — Certificate 1',
    link: 'https://drive.google.com/file/d/1hDXmzh2w6oJGFDzsZktnWX9-db8V8Zla/view?usp=drivesdk',
  },
  {
    issuer: "HACKXTREME’26",
    name: "HACKXTREME’26 — Hackathon Finalist",
    link: 'https://drive.google.com/file/d/19udmRNQAqt4chAjb3dx5SO52L7L40FIw/view?usp=drivesdk',
  },
  {
    issuer: 'INFINITY HACKS 2026',
    name: 'INFINITY HACKS 2026 — Certificate 2',
    link: 'https://drive.google.com/file/d/1o8fl00ue5Opb1qiZJDnxIjfFF6_Ivseh/view?usp=drivesdk',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core programming skills',
    skills: [
      { name: 'Java', mono: 'Jv' },
      { name: 'Python', mono: 'Py' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    subtitle: 'Cross-platform application development',
    skills: [
      { name: 'Flutter', mono: 'Fl' },
      { name: 'Riverpod', mono: 'Rp' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Web interfaces and user experiences',
    skills: [
      { name: 'React.js', mono: 'Re' },
      { name: 'HTML5', mono: 'H5' },
      { name: 'CSS3', mono: 'C3' },
      { name: 'JavaScript', mono: 'Js' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'APIs and server-side development',
    skills: [
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'Firebase', mono: 'Fb' },
      { name: 'REST APIs', mono: 'Ap' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Machine learning and AI integrations',
    skills: [
      { name: 'Scikit-learn', mono: 'Sk' },
      { name: 'XGBoost', mono: 'Xg' },
      { name: 'OpenAI API', mono: 'Oa' },
      { name: 'Google Gemini API', mono: 'Gm' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Data storage and management',
    skills: [
      { name: 'Firebase Realtime Database', mono: 'Fr' },
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'MySQL', mono: 'My' },
      { name: 'SQLite', mono: 'Sq' },
      { name: 'Supabase', mono: 'Sb' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Development tools and integrations',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'OpenCV', mono: 'Cv' },
      { name: 'MediaPipe', mono: 'Mp' },
      { name: 'OpenStreetMap', mono: 'Om' },
      { name: 'VS Code', mono: 'Vs' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Java: ['Programming language'],
  Python: ['AI Fraud Detector – Voice Classification System'],
  Flutter: ['CrashAid – Intelligent Emergency Response System'],
  Riverpod: ['CrashAid – Intelligent Emergency Response System'],
  'React.js': ['AI & IoT Patient Monitoring System'],
  HTML5: ['Frontend development'],
  CSS3: ['Frontend development'],
  JavaScript: ['Frontend development'],
  FastAPI: ['AI Fraud Detector – Voice Classification System'],
  Firebase: ['CrashAid – Intelligent Emergency Response System'],
  'REST APIs': ['Backend integrations'],
  'Scikit-learn': ['AI Fraud Detector – Voice Classification System'],
  XGBoost: ['Machine learning toolkit'],
  'OpenAI API': ['AI integrations'],
  'Google Gemini API': ['CrashAid – Intelligent Emergency Response System'],
  'Firebase Realtime Database': ['CrashAid – Intelligent Emergency Response System'],
  PostgreSQL: ['Database technology'],
  MySQL: ['Database technology'],
  SQLite: ['CrashAid – Intelligent Emergency Response System'],
  Supabase: ['Database and backend platform'],
  Git: ['Development workflow'],
  GitHub: ['Source control and project hosting'],
  OpenCV: ['ASTRA Robot – AI-Powered Robotic Car'],
  MediaPipe: ['ASTRA Robot – AI-Powered Robotic Car'],
  OpenStreetMap: ['CrashAid – Intelligent Emergency Response System'],
  'VS Code': ['Development environment'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2016 – 2024',
    synopsis: 'The academic foundation, from secondary education through the Pre-University Course at RGUKT.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The First Milestone',
        description: 'Completed secondary education at MJPTBCWREIS with a score of 100/100.',
        tags: ['SSC', '100/100'],
        runtime: '2016 – 2022',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'The Next Step',
        description: 'Completed the Pre-University Course in MPC at RGUKT RK Valley.',
        tags: ['PUC', 'MPC'],
        runtime: '2022 – 2024',
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: 'The Engineer',
    period: '2024 – Present',
    synopsis: 'Pursuing Computer Science and Engineering at RGUKT RK Valley.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Computer Science',
        description: 'Building foundations in programming, data structures, algorithms, databases and core computer science.',
        tags: ['B.Tech', 'CSE', 'RGUKT'],
        runtime: '2024 – Present',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: 'Building Intelligent Systems',
    period: '2026',
    synopsis: 'Developing practical applications across healthcare, emergency response, audio AI and robotics.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Emergency Response',
        description: 'CrashAid — crash detection, emergency routing, live location sharing and AI-assisted first-aid guidance.',
        tags: ['Flutter', 'Firebase', 'AI'],
        runtime: '2026',
        palette: crimson,
      },
      {
        code: 'S03 E02',
        title: 'Voice Intelligence',
        description: 'AI Fraud Detector — voice classification using audio features and machine learning.',
        tags: ['Python', 'FastAPI', 'MFCC'],
        runtime: '2026',
        palette: amber,
      },
      {
        code: 'S03 E03',
        title: 'Healthcare Technology',
        description: 'AI & IoT Patient Monitoring and SwasthyaLink — connected patient monitoring and QR-based healthcare records.',
        tags: ['React', 'IoT', 'OCR'],
        runtime: '2026',
        palette: jade,
      },
      {
        code: 'S03 E04',
        title: 'Robotics',
        description: 'ASTRA Robot — voice, gesture and mobile control with real-time computer vision.',
        tags: ['OpenCV', 'MediaPipe', 'UDP'],
        runtime: '2026',
        palette: ocean,
      },
    ],
  },
  {
    number: 4,
    title: 'Recognition',
    period: '2026',
    synopsis: 'National-level hackathon recognition and continued growth as a software engineer.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'HACKXTREME’26',
        description: 'Finalist among 80 teams from 552 nationwide submissions.',
        tags: ['Finalist', 'Hackathon'],
        runtime: '2026',
        palette: violet,
      },
      {
        code: 'S04 E02',
        title: 'INFINITY HACKS',
        description: 'Secured 6th place among 500+ participating teams.',
        tags: ['Top 6', 'Hackathon'],
        runtime: '2026',
        palette: jade,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Emergency response', title: 'CrashAid', detail: 'Crash detection • Intelligent ambulance routing', palette: ocean },
  { label: 'Passwordless security', title: 'SecureAuth', detail: 'WebAuthn • Passkeys • JWT', palette: jade },
  { label: 'Sustainability AI', title: 'Drishti', detail: 'Carbon tracking • AI carbon coach', palette: amber },
  { label: 'Voice AI', title: 'AI Fraud Detector', detail: 'AI-generated voice classification', palette: crimson },
  { label: 'Healthcare', title: 'Patient Monitoring', detail: 'IoT • Face recognition • Voice assistant', palette: jade },
  { label: 'Healthcare records', title: 'SwasthyaLink', detail: 'QR records • OCR • AI summaries', palette: violet },
  { label: 'Robotics', title: 'ASTRA Robot', detail: 'Gesture • Voice • Computer vision', palette: ocean },
  { label: 'Hackathon finalist', title: 'HACKXTREME’26', detail: 'Finalist among 80 teams', palette: crimson },
  { label: 'Hackathon ranking', title: 'INFINITY HACKS', detail: '6th place among 500+ teams', palette: amber },
  { label: 'Current focus', title: 'AI + Full Stack', detail: 'Building useful real-world systems', palette: jade },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Introduction',
    title: 'Software Engineer',
    lines: ['Srikeerthi Mandadi', 'Full Stack Developer · AI & ML'],
    chips: ['Software Engineering', 'Full Stack', 'AI'],
  },
  {
    kicker: 'Education',
    title: 'Computer Science',
    lines: ['B.Tech Computer Science and Engineering', 'RGUKT RK Valley · 2024 – Present'],
    chips: ['B.Tech', 'CSE'],
  },
  {
    kicker: 'Skills',
    title: 'Build across the stack.',
    lines: ['Java · Python · Flutter · React.js · JavaScript', 'FastAPI · Firebase · PostgreSQL · MySQL · Supabase', 'Scikit-learn · XGBoost · OpenAI · Gemini'],
    chips: ['Java', 'Python', 'Flutter', 'React', 'FastAPI', 'AI / ML'],
  },
  {
    kicker: 'Projects',
    title: 'Seven Real-World Builds',
    lines: [
      'CrashAid — intelligent emergency response',
      'SecureAuth — passwordless authentication · Drishti — carbon footprint AI',
      'AI Fraud Detector · Intelligent Healthcare Monitoring',
      'SwasthyaLink — QR healthcare records · ASTRA Robot',
    ],
  },
  {
    kicker: 'Achievements',
    title: 'Hackathon Highlights',
    lines: ['Finalist — HACKXTREME’26', '6th Place — INFINITY HACKS 2026'],
  },
  {
    kicker: 'Current mission',
    title: 'Build what matters.',
    lines: ['AI-powered applications · Healthcare technology', 'Emergency response · Intelligent systems'],
  },
];

/**
 * Content for the How I Work section. These describe a development process,
 * not employment or client experience.
 */
export const workApproach = [
  { number: '01', title: 'Understand the problem', description: 'Clarify the user need, constraints and expected outcome before choosing a technology.', tags: ['Research', 'Requirements', 'Planning'] },
  { number: '02', title: 'Design the system', description: 'Break the solution into components, define data flows and choose a practical architecture.', tags: ['Architecture', 'API design', 'Data modelling'] },
  { number: '03', title: 'Build in iterations', description: 'Develop the core workflow first, then integrate the frontend, backend and intelligent features.', tags: ['Implementation', 'Integration', 'Iteration'] },
  { number: '04', title: 'Test and improve', description: 'Validate important user flows, fix issues and refine usability, reliability and performance.', tags: ['Testing', 'Debugging', 'Improvement'] },
] as const;

export type ProfileId = 'sushmita' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments'  | 'approach' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'sushmita',
    name: 'Srikeerthi',
    blurb: 'My portfolio, projects & journey',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'approach', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks', 'approach'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'approach', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'approach', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & engineering', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Selected highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments`, palette: crimson },
  approach: { nav: 'How I Work', card: 'My Approach', meta: 'Discover • Architect • Develop • Validate • Deploy', palette: jade },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
