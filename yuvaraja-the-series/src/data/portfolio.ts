/**
 * Central portfolio data — generated from Yuvaraja's resume (Yuvaraja_S_Resume.pdf).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Yuvaraja S',
  displayName: 'Yuvaraja S',
  firstName: 'YUVARAJA',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A YUVARAJA ORIGINAL',
  role: 'Data Scientist',
  tagline: ['Data Science', 'Machine Learning', 'Python & SQL'],
  intro:
    'An M.Sc. Artificial Intelligence & Data Science postgraduate who turns raw data into clear answers — building predictive models, analytics dashboards and SQL analyses with Python, Pandas, Scikit-learn, TensorFlow and Power BI.',
  location: 'Madurai, Tamil Nadu',
  email: 'palanisaravanan950@gmail.com',
  phone: '+91 9786265093',
  links: {
    linkedin: 'https://www.linkedin.com/in/yuvaraja-s-b34b72323',
    github: 'https://github.com/palanisaravanan950-ux',
  },
  resumePdf: 'assets/Yuvaraja_S_Resume.pdf',
  resumeFileName: 'Yuvaraja_S_Resume.pdf',
  portrait: {
    src: 'assets/portrait-720.webp',
    srcSet: 'assets/portrait-420.webp 420w, assets/portrait-720.webp 720w, assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Yuvaraja S',
  },
  interests: ['Data Science', 'Machine Learning', 'Generative AI', 'Data Visualization'],
};

export const education = [
  {
    school: 'Karunya Institute of Technology',
    place: 'Coimbatore',
    degree: 'M.Sc. — Artificial Intelligence & Data Science',
    short: 'M.Sc. AI & DS',
    period: '2024 – 2026',
    score: 'CGPA 7.84',
  },
  {
    school: 'Arul Anandar College',
    place: 'Madurai',
    degree: 'B.Sc. — Computer Science',
    short: 'B.Sc. CS',
    period: '2021 – 2024',
    score: 'CGPA 6.7',
  },
];

export const experience = [
  {
    company: 'Zynofus Technologies Pvt Ltd',
    role: 'Data Science Intern',
    place: 'India',
    period: 'Dec 2025 – Apr 2026',
    certificate: 'certificates/zynofus-internship.pdf',
    points: [
      'Preprocessed datasets and performed exploratory analysis with Python, Pandas and NumPy to identify useful patterns.',
      'Supported machine learning model development and evaluation for predictive analytics.',
      'Created visual summaries in Matplotlib and Excel to communicate findings.',
    ],
  },
  {
    company: 'KaaShiv Infotech',
    role: 'AI Intern',
    place: 'India',
    period: 'Jun 2025 – Jul 2025',
    certificate: undefined as string | undefined,
    points: ['Applied core machine learning concepts while developing AI models for sample projects.'],
  },
];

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
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants' | 'bars';
};

export const projects: Project[] = [
  {
    id: 'churn-intelligence',
    title: 'Customer Churn Intelligence',
    year: 'Internship',
    genre: 'Machine Learning • Classification',
    logline: 'An enterprise app to explore churn patterns, engineer features, and train and explain classification models.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'Feature Engineering'],
    build: [
      'Built an interactive app to inspect customer data, explore churn patterns, engineer features, and train and evaluate classification models.',
      'Handled numeric and categorical data, missing values and class imbalance; added churn explanations plus single-record and batch prediction workflows.',
    ],
    features: [
      'Customer data inspection & churn exploration',
      'Feature engineering for numeric and categorical data',
      'Missing-value and class-imbalance handling',
      'Model training & evaluation',
      'Churn explanations',
      'Single-record & batch predictions',
    ],
    metrics: [
      { value: '2', label: 'prediction modes (single & batch)' },
      { value: 'E2E', label: 'data → model → explanation' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'bars',
  },
  {
    id: 'secure-p2p',
    title: 'Secure P2P File Transfer',
    year: 'Final Semester',
    genre: 'Security • Encryption • Desktop',
    logline: 'A serverless, end-to-end encrypted file-sharing desktop app.',
    stack: ['Python', 'Cryptography', 'Networking', 'Desktop App'],
    build: [
      'Developed a serverless file-sharing desktop app with secure key exchange and end-to-end encryption.',
      'Added integrity checks, resumable transfers, progress tracking and automatic file expiry.',
    ],
    features: [
      'Peer-to-peer, no central server',
      'Secure key exchange',
      'End-to-end encryption',
      'Integrity checks',
      'Resumable transfers with progress tracking',
      'Automatic file expiry',
    ],
    metrics: [
      { value: '0', label: 'servers in the middle' },
      { value: 'E2E', label: 'encrypted transfers' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'shield',
  },
  {
    id: 'hr-analytics',
    title: 'HR Analytics Dashboard',
    year: 'Analytics',
    genre: 'Power BI • Data Visualization',
    logline: 'Workforce insights on attrition, performance and workforce management.',
    stack: ['Power BI', 'Excel', 'Data Analysis'],
    build: [
      'Analyzed employee data to identify trends in attrition, performance and workforce management.',
      'Presented insights through interactive charts and reports to support data-driven decision-making.',
    ],
    features: ['Attrition trends', 'Performance analysis', 'Workforce management insights', 'Interactive charts & reports'],
    metrics: [
      { value: '3', label: 'focus areas: attrition, performance, workforce' },
    ],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'urban-water-sql',
    title: 'Urban Water Services Analysis',
    year: 'MySQL',
    genre: 'SQL • Data Analysis',
    logline: 'District-level analysis of accounts, consumption and repair work across four related tables.',
    stack: ['MySQL', 'CTEs', 'Window Functions', 'Joins'],
    build: [
      'Analyzed 4,000 records across four related tables (customers, service connections, meter readings, work orders) to summarize account status, water consumption and repair work by district.',
      'Wrote joins, subqueries, CTEs, CASE-based usage bands and window functions (ROW_NUMBER, RANK, LAG/LEAD, running totals) to rank readings, compare district averages and measure work-order resolution times.',
      'Ran data-quality checks for duplicate emails and meter IDs, missing values and unmatched IDs.',
    ],
    features: [
      'Joins, subqueries & CTEs',
      'CASE-based usage bands',
      'ROW_NUMBER, RANK, LAG / LEAD, running totals',
      'Work-order resolution times by district',
      'Data-quality checks',
    ],
    metrics: [
      { value: '4,000', label: 'records analyzed' },
      { value: '4', label: 'related tables' },
    ],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'tenants',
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
    id: 'msc',
    title: 'M.Sc. AI & DS',
    org: 'Karunya Institute of Technology',
    detail: 'Postgraduate in Artificial Intelligence & Data Science, 2024 – 2026, with a CGPA of 7.84.',
    laurel: 'Postgraduate',
  },
  {
    id: 'zynofus',
    title: 'Data Science Intern',
    org: 'Zynofus Technologies',
    detail: 'Exploratory analysis, predictive model development and visual reporting, Dec 2025 – Apr 2026. Completion certified by Zynofus HR.',
    laurel: 'Industry Experience',
    link: 'certificates/zynofus-internship.pdf',
  },
  {
    id: 'kaashiv',
    title: 'AI Intern',
    org: 'KaaShiv Infotech',
    detail: 'Developed AI models for sample projects using core machine learning concepts.',
    laurel: 'First Internship',
  },
  {
    id: 'sql',
    title: '4,000 Records',
    org: 'Urban Water Services · SQL',
    detail: 'Four related tables analyzed with CTEs and window functions, plus full data-quality checks.',
    laurel: 'SQL Analysis',
  },
];

export type Certification = { issuer: string; name: string; date?: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'HackerRank', name: 'SQL (Basic)', date: 'Nov 2026', link: 'certificates/sql-basic.pdf' },
  { issuer: 'Analytics Vidhya', name: 'Generative AI with AWS', date: 'Oct 2025', link: 'certificates/generative-ai-aws.pdf' },
  { issuer: 'Analytics Vidhya', name: 'Exploratory Data Analysis with Python & GenAI', date: 'Oct 2025', link: 'certificates/eda-python-genai.pdf' },
  { issuer: 'Analytics Vidhya', name: 'Introduction to AI & ML', date: 'Oct 2025', link: 'certificates/intro-ai-ml.pdf' },
  { issuer: 'Big Data', name: 'Basics of Hadoop' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Python first, SQL always',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'SQL (MySQL)', mono: 'Sq' },
    ],
  },
  {
    id: 'analysis',
    title: 'Analysis & Visualization',
    subtitle: 'From raw data to clear charts',
    skills: [
      { name: 'Pandas', mono: 'Pd' },
      { name: 'NumPy', mono: 'Np' },
      { name: 'Matplotlib', mono: 'Mp' },
      { name: 'Power BI', mono: 'Bi' },
      { name: 'Excel', mono: 'Xl' },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning & AI',
    subtitle: 'Models that predict and explain',
    skills: [
      { name: 'Scikit-learn', mono: 'Sk' },
      { name: 'TensorFlow', mono: 'Tf' },
      { name: 'Deep Learning', mono: 'Dl' },
      { name: 'NLP', mono: 'Nl' },
      { name: 'Generative AI', mono: 'Ga' },
    ],
  },
  {
    id: 'methods',
    title: 'Methods',
    subtitle: 'The craft behind every model',
    skills: [
      { name: 'Data Cleaning', mono: 'Dc' },
      { name: 'Feature Engineering', mono: 'Fe' },
      { name: 'Model Evaluation', mono: 'Me' },
      { name: 'Statistics', mono: 'St' },
      { name: 'EDA', mono: 'Ed' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the experience, projects or certifications on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Python: ['Zynofus Technologies', 'Customer Churn Intelligence', 'EDA with Python & GenAI'],
  'SQL (MySQL)': ['Urban Water Services Analysis', 'HackerRank SQL (Basic)'],
  Pandas: ['Zynofus Technologies', 'Customer Churn Intelligence'],
  NumPy: ['Zynofus Technologies'],
  Matplotlib: ['Zynofus Technologies'],
  'Power BI': ['HR Analytics Dashboard'],
  Excel: ['Zynofus Technologies', 'HR Analytics Dashboard'],
  'Scikit-learn': ['Customer Churn Intelligence'],
  'Generative AI': ['Generative AI with AWS', 'EDA with Python & GenAI'],
  'Data Cleaning': ['Customer Churn Intelligence', 'Urban Water Services Analysis'],
  'Feature Engineering': ['Customer Churn Intelligence'],
  'Model Evaluation': ['Zynofus Technologies', 'Customer Churn Intelligence'],
  EDA: ['Zynofus Technologies', 'EDA with Python & GenAI'],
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
    period: '2021 – 2024',
    synopsis: 'B.Sc. Computer Science at Arul Anandar College, Madurai.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Computer Scientist',
        description: 'Bachelor of Science in Computer Science at Arul Anandar College, Madurai — CGPA 6.7 (67%).',
        tags: ['B.Sc.', 'Computer Science'],
        runtime: '2021 – 2024',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: AI & Data Science',
    period: '2024 – 2026',
    synopsis: 'M.Sc. in Artificial Intelligence & Data Science at Karunya Institute of Technology, Coimbatore.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Postgraduate',
        description: 'Master of Science in Artificial Intelligence & Data Science — CGPA 7.84.',
        tags: ['M.Sc.', 'AI & DS', 'CGPA 7.84'],
        runtime: '2024 – 2026',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The AI Intern',
        description: 'AI Intern at KaaShiv Infotech — applied core machine learning concepts while developing AI models for sample projects.',
        tags: ['Machine Learning', 'AI Models'],
        runtime: 'Jun 2025 – Jul 2025',
        palette: crimson,
      },
      {
        code: 'S02 E03',
        title: 'The Security Build',
        description: 'Final semester project — a serverless, end-to-end encrypted peer-to-peer file transfer desktop app.',
        tags: ['Encryption', 'P2P', 'Desktop'],
        runtime: 'Final semester',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: 'The Data Scientist',
    period: 'Dec 2025 – Apr 2026',
    synopsis: 'Data Science Intern at Zynofus Technologies Private Limited.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Explorer',
        description: 'Preprocessed datasets and performed exploratory analysis with Python, Pandas and NumPy to identify useful patterns.',
        tags: ['Python', 'Pandas', 'NumPy'],
        runtime: 'Zynofus',
        palette: jade,
      },
      {
        code: 'S03 E02',
        title: 'The Modeler',
        description: 'Supported machine learning model development and evaluation for predictive analytics — and built the Customer Churn Intelligence Platform.',
        tags: ['Scikit-learn', 'Predictive Analytics'],
        runtime: 'Zynofus',
        palette: crimson,
      },
      {
        code: 'S03 E03',
        title: 'The Storyteller',
        description: 'Created visual summaries in Matplotlib and Excel to communicate findings.',
        tags: ['Matplotlib', 'Excel'],
        runtime: 'Zynofus',
        palette: amber,
      },
    ],
  },
  {
    number: 4,
    title: 'The Analyst',
    period: 'Projects',
    synopsis: 'Dashboards and SQL — turning business data into decisions.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Dashboard',
        description: 'HR Analytics Dashboard — attrition, performance and workforce trends through interactive charts and reports.',
        tags: ['Power BI', 'Excel'],
        runtime: 'Analytics',
        palette: violet,
      },
      {
        code: 'S04 E02',
        title: 'The Query',
        description: 'Urban Water Services Analysis — 4,000 records, four tables, CTEs and window functions, plus data-quality checks.',
        tags: ['MySQL', 'CTEs', 'Window Functions'],
        runtime: 'MySQL',
        palette: jade,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'Seeking a Data Science or AI role to apply analytical and technical skills.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Ready to bring data preprocessing, feature engineering and model evaluation to a Data Science or AI team.',
        tags: ['Data Science', 'AI', 'Open to work'],
        runtime: 'In production',
        palette: ocean,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary language', title: 'Python', detail: 'Pandas • NumPy • Scikit-learn • TensorFlow', palette: amber },
  { label: 'The ML Original', title: 'Churn Intelligence', detail: 'Feature engineering • explainable predictions', palette: crimson },
  { label: 'Industry role', title: 'Data Science Intern', detail: 'Zynofus Technologies • Dec 2025 – Apr 2026', palette: ocean },
  { label: 'Postgraduate', title: 'M.Sc. AI & DS', detail: 'Karunya Institute of Technology • CGPA 7.84', palette: violet },
  { label: 'SQL depth', title: '4,000 Records', detail: 'CTEs • window functions • data-quality checks', palette: jade },
  { label: 'Security build', title: 'Secure P2P', detail: 'End-to-end encryption • serverless', palette: amber },
  { label: 'Dashboarding', title: 'Power BI', detail: 'HR Analytics Dashboard', palette: crimson },
  { label: 'Certified', title: 'SQL (Basic)', detail: 'HackerRank skill certification', palette: ocean },
  { label: 'First internship', title: 'AI Intern', detail: 'KaaShiv Infotech', palette: jade },
  { label: 'Current focus', title: 'Data Science & AI', detail: 'Open to Data Science and AI roles', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'M.Sc. · AI & Data Science',
    lines: ['Karunya Institute of Technology, Coimbatore', '2024 – 2026'],
    chips: ['CGPA 7.84'],
  },
  {
    kicker: 'Skills',
    title: 'Python first.',
    lines: ['SQL (MySQL) · Pandas, NumPy, Matplotlib', 'Scikit-learn, TensorFlow · Power BI, Excel'],
    chips: ['Python', 'SQL', 'Pandas', 'Scikit-learn', 'TensorFlow', 'Power BI'],
  },
  {
    kicker: 'Experience',
    title: 'The Internship Arc',
    lines: ['Data Science Intern · Zynofus Technologies · Dec 2025 – Apr 2026', 'AI Intern · KaaShiv Infotech · Jun 2025 – Jul 2025', 'EDA · Predictive models · Visual reporting'],
  },
  {
    kicker: 'Projects',
    title: 'Four Originals',
    lines: ['Customer Churn Intelligence — train, explain, predict', 'Secure P2P File Transfer — end-to-end encrypted', 'HR Analytics Dashboard · Urban Water Services SQL'],
  },
  {
    kicker: 'Certified',
    title: '5 Certifications',
    lines: ['HackerRank SQL (Basic) · Generative AI with AWS', 'EDA with Python & GenAI · Intro to AI & ML · Basics of Hadoop'],
  },
  {
    kicker: 'Current mission',
    title: 'Open to work',
    lines: ['Seeking a Data Science or AI role'],
  },
];

export type ProfileId = 'yuvaraja' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'yuvaraja',
    name: 'Yuvaraja',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, experience & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & experience', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Highlights', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
