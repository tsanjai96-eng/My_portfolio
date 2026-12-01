/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'T. Sanjai', // shown in navbar, footer, hero, about
  pageTitle: 'T. Sanjai – AI and Full-Stack Engineer', // browser tab title
  role: 'AI Engineer · Full-Stack Developer · Cloud Engineer', // footer subtitle
  email: 'tsanjai96@gmail.com',
  // digits only, with country code, no + or spaces (e.g. 919876543210)
  phone: '917339107400',
  whatsappMessage: 'Hi, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'AI ENGINEERING • FULL-STACK DEVELOPMENT • CLOUD',
  headline: 'SANJAI T', // big text, use CAPS
  roles: ['AI ENGINEER', 'FULL-STACK DEVELOPER'] as [string, string],
  tagline: 'I design intelligent applications, scalable web products, and cloud-ready solutions that transform real-world ideas into reliable experiences.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-sanjai.jpg', // 1920x1080, subject on the RIGHT side
  imageAlt: 'Portrait of T. Sanjai',
  imagePosition: '69% center', // CSS object-position fallback
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'BUILDING INTELLIGENT SOLUTIONS WITH CODE',
  redWords: ['INTELLIGENT', 'SOLUTIONS'], // words highlighted in red
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'AI Engineering · Full-Stack Development · Cloud',
  portrait: '/media/profile.jpg', // 4:5 portrait photo
  portraitAlt: 'Portrait of T. Sanjai',
  portraitCaption: 'AI & Full-Stack Engineer', // small red text under the name on the photo
  paragraphs: [
    'I am Sanjai T, an Information Technology student and aspiring AI Engineer focused on building practical applications across Artificial Intelligence, Machine Learning, Full-Stack Development, and Cloud Engineering.',
    'I approach every project with curiosity, disciplined problem-solving, and an emphasis on useful outcomes. From document-aware AI assistants and disaster response platforms to forecasting and explainable medical models, I aim to create technology that is clear, secure, scalable, and meaningful.',
  ],
  education: {
    degree: 'B.Tech in Information Technology',
    status: 'Undergraduate Student',
    interest: 'AI · Machine Learning · Full-Stack Development · Cloud',
  },
  technologies: ['Python', 'JavaScript', 'React', 'FastAPI', 'Machine Learning', 'AWS'],
  focus: ['Artificial Intelligence', 'Full-Stack Development', 'Cloud & DevOps'],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/tsanjai96-eng' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/sanjai-t-0593b83b2' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (6 cards look best) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'Artificial Intelligence', category: 'LLMs · Machine Learning · LangChain', level: 'Developing' },
  { name: 'Python Development', category: 'FastAPI · TensorFlow · Data Processing', level: 'Developing' },
  { name: 'Full-Stack Development', category: 'React · JavaScript · Node.js', level: 'Developing' },
  { name: 'Frontend & UI', category: 'HTML · CSS · React', level: 'Proficient' },
  { name: 'Cloud & DevOps', category: 'AWS · Docker · Jenkins · Linux', level: 'Developing' },
  { name: 'Databases & Git', category: 'SQL · Git · GitHub', level: 'Developing' },
];

/* ───────────── 6b. TECH STACK STRIP (logos under the skills) ─────────────
 * Use names with a built-in logo: React, JavaScript, Python, FastAPI, PostgreSQL,
 * Supabase, SQLite, Three.js, GSAP. Any other name still shows as a lettered badge. */
export const TECH_STACK: string[] = ['React', 'JavaScript', 'Python', 'FastAPI', 'SQLite', 'Three.js'];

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
    id: 'documind-ai',
    kind: 'software',
    title: 'DocuMind AI',
    subtitle: 'AI-Powered Document Chatbot',
    category: 'Artificial Intelligence',
    poster: '/assets/thumbnails/project-1-1.jpg',
    description: 'Built an AI document assistant that extracts knowledge from PDF, DOCX, TXT, and scanned files, enabling accurate source-grounded conversations and reducing repetitive information retrieval.',
    tags: ['Python', 'FastAPI', 'OCR', 'LLMs'],
  },
  {
    id: 'resqai',
    kind: 'software',
    title: 'ResQAI',
    subtitle: 'AI-Powered Disaster Management Platform',
    category: 'Machine Learning',
    poster: '/assets/thumbnails/project-2-1.jpg',
    description: 'Designed a multilingual emergency platform that combines risk prediction, early warnings, and clear response guidance to improve communication during natural disasters.',
    tags: ['Python', 'FastAPI', 'React', 'SQLite'],
  },
  {
    id: 'weather-ai',
    kind: 'software',
    title: 'Weather AI',
    subtitle: 'AI-Based Weather Forecasting System',
    category: 'Data Science',
    poster: '/assets/thumbnails/project-3-1.jpg',
    description: 'Developed a hybrid weather forecasting application that combines historical observations, live API data, numerical forecasts, and XGBoost modeling for more informed predictions.',
    tags: ['Python', 'FastAPI', 'XGBoost', 'React'],
    repoUrl: 'https://github.com/tsanjai96-eng/WeatherForcasting_AI',
  },
  {
    id: 'ai-email-assistant',
    kind: 'software',
    title: 'AI Email Assistant',
    subtitle: 'Intelligent Email Automation',
    category: 'Workflow Automation',
    poster: '/assets/thumbnails/project-4-1.jpg',
    description: 'Created an automation workflow that classifies incoming emails, detects urgency, drafts contextual replies, and records activity to reduce repetitive communication work.',
    tags: ['n8n', 'Gemini AI', 'Gmail API', 'Google Sheets'],
  },
  {
    id: 'chest-xray-xai',
    kind: 'software',
    title: 'Chest X-Ray XAI',
    subtitle: 'Explainable AI for Medical Imaging',
    category: 'Computer Vision',
    poster: '/assets/thumbnails/project-5-1.jpg',
    description: 'Built an explainable medical imaging pipeline using TensorFlow and ResNet to classify chest X-rays, with Grad-CAM heatmaps that help users understand model predictions.',
    tags: ['Python', 'TensorFlow', 'ResNet', 'Grad-CAM'],
  },
  {
    id: 'cloud-devops-lab',
    kind: 'software',
    title: 'Cloud & DevOps Lab',
    subtitle: 'Cloud Infrastructure and Deployment',
    category: 'Cloud & DevOps',
    poster: '/assets/thumbnails/project-6-1.jpg',
    description: 'Completed a hands-on cloud laboratory covering AWS EC2, IAM access controls, Dockerized workloads, Linux administration, and Jenkins-based continuous delivery concepts.',
    tags: ['AWS', 'EC2', 'Docker', 'Jenkins'],
  },
];

/* ───────────── 8. SERVICES & PRICING ───────────── */
export const SERVICES_PRICING = [
  { id: 'service-1', title: 'AI Application Development', priceLabel: 'Project-based', price: 'Custom', featured: true },
  { id: 'service-2', title: 'Full-Stack Web Development', priceLabel: 'Project-based', price: 'Custom', featured: false },
  { id: 'service-3', title: 'Machine Learning Solutions', priceLabel: 'Project-based', price: 'Custom', featured: false },
  { id: 'service-4', title: 'Cloud & DevOps Setup', priceLabel: 'Project-based', price: 'Custom', featured: false },
  { id: 'service-5', title: 'Technical Automation', priceLabel: 'Project-based', price: 'Custom', featured: false },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 6, suffix: '+', label: 'Projects Built' },
  { id: 'stat-2', value: 20, suffix: '+', label: 'Technologies Used' },
  { id: 'stat-3', value: 5, suffix: '+', label: 'Service Areas' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
