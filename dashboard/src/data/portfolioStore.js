const STORAGE_KEY = 'yuvraj_portfolio_data_v1';

export const DEFAULT_PORTFOLIO_DATA = {
  profile: {
    name: 'YUVRAJ BHATKAR',
    location: 'PUNE, MAHARASHTRA',
    monogram: 'YB',
    eyebrow: 'AVAILABLE FOR OPPORTUNITIES — 2026',
    heroBio:
      'Software Engineer with 1+ year of experience building, deploying & maintaining production MERN-stack web applications, RESTful APIs, and SEO-friendly Next.js interfaces.',
    aboutQuoteStart: 'I write code that',
    aboutQuoteHighlight1: 'scales,',
    aboutQuoteMiddle: 'ships fast, and',
    aboutQuoteHighlight2: "doesn't break",
    aboutQuoteEnd: 'in production.',
    aboutPara1:
      "I'm a Software Engineer specializing in full-stack MERN development. I've delivered two live 10+ page client websites with custom RESTful APIs, JWT-authenticated admin panels, and automated workflows.",
    aboutPara2:
      'Backed by 500+ solved DSA problems, a B.Tech in IT (8.4 CGPA), and a 1st place finish at the Enigma 8-hour Hackathon, I focus on clean architecture, security, and reliable deployments on Vercel and AWS VPS.',
    stackLine:
      'REACT.JS · NEXT.JS · NODE.JS · EXPRESS.JS · MONGODB · POSTGRESQL · AWS',
    email: 'yuvibhatkar702@gmail.com',
    github: 'https://github.com/Yuvibhatkar702',
    linkedin: 'https://www.linkedin.com/in/yuvraj-bhatkar-b50a0327b',
    resumeUrl: '/Yuvraj_Bhatkar_Resume.pdf',
    availabilityLine:
      'Open to full-time roles & freelance projects — Pune, Maharashtra',
  },
  stats: [
    { id: 'st-1', value: '1+', label: 'YEARS EXP.' },
    { id: 'st-2', value: '500+', label: 'DSA PROBLEMS' },
    { id: 'st-3', value: '1ST', label: 'HACKATHON WIN' },
  ],
  capabilities: [
    {
      id: 'cap-1',
      index: '01',
      title: 'FRONTEND',
      description:
        'Responsive, SEO-friendly interfaces with semantic HTML, meta tags, Open Graph, and modular component architecture.',
      pills: ['REACT.JS', 'NEXT.JS', 'TAILWIND CSS', 'HTML5 / CSS3'],
    },
    {
      id: 'cap-2',
      index: '02',
      title: 'BACKEND & APIS',
      description:
        'RESTful APIs with custom middleware, RBAC authorization, bcrypt hashing, JWT authentication, and OTP verification.',
      pills: ['NODE.JS', 'EXPRESS.JS', 'JWT / RBAC', 'REST APIS'],
    },
    {
      id: 'cap-3',
      index: '03',
      title: 'DATABASES',
      description:
        'Schema design, Mongoose modeling, query optimization, and relational data management across NoSQL and SQL engines.',
      pills: ['MONGODB', 'POSTGRESQL', 'MYSQL', 'MS-SQL'],
    },
    {
      id: 'cap-4',
      index: '04',
      title: 'CLOUD & DEVOPS',
      description:
        'Production deployments across Vercel and AWS VPS, automated CI/CD pipelines, version control, and API testing.',
      pills: ['AWS VPS', 'VERCEL', 'GITHUB ACTIONS', 'POSTMAN'],
    },
    {
      id: 'cap-5',
      index: '05',
      title: 'CORE & LANGUAGES',
      description:
        'Strong computer science fundamentals with 500+ DSA problems solved, OOP design, DBMS, OS, and networking.',
      pills: ['JAVASCRIPT', 'JAVA', 'PYTHON', 'DSA (500+)'],
    },
    {
      id: 'cap-6',
      index: '06',
      title: 'LEARNING & AI',
      description:
        'Currently expanding into TypeScript and Docker, alongside PyTorch FastAPI microservices and AI-assisted workflows.',
      pills: ['TYPESCRIPT', 'DOCKER', 'FASTAPI', 'PYTORCH'],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      index: '01',
      title: 'DEVBRAIN — PRODUCTIVITY PLATFORM',
      stack: 'React.js · Node.js · Express.js · MongoDB · Vite · Tailwind CSS',
      category: 'FULL-STACK',
      summary:
        'MERN platform for developers to manage study notes, DSA tracking, and projects in one unified workspace.',
      highlights: [
        'Secure REST API with JWT authentication, bcrypt password hashing, and rate limiting.',
        'Mongoose schemas engineered with encrypted user data and clean CRUD workflows.',
      ],
      github: 'https://github.com/Yuvibhatkar702',
      live: '',
    },
    {
      id: 'proj-2',
      index: '02',
      title: 'MUNICIPAL GRIEVANCE PORTAL',
      stack: 'React.js · Node.js · Express.js · MongoDB · FastAPI · PyTorch',
      category: 'AI + RBAC',
      summary:
        'Role-based complaint tracking system supporting Admin, Department Head, Officer, and Citizen workflows.',
      highlights: [
        'PyTorch image classification microservice (80%+ accuracy) served via FastAPI.',
        'JWT & OTP verification for secure access, automated via GitHub Actions CI/CD.',
      ],
      github: 'https://github.com/Yuvibhatkar702',
      live: '',
    },
    {
      id: 'proj-3',
      index: '03',
      title: 'BIZONANCE INDUSTRIAL TRAINING CENTRE',
      stack: 'Next.js · Tailwind CSS · Node.js · Express.js · MongoDB · AWS VPS',
      category: 'LIVE CLIENT',
      summary:
        'Production 10+ page MERN-stack website with SEO-friendly Next.js interfaces and an integrated staff CMS.',
      highlights: [
        'Built JWT-based admin panel so non-technical staff can update content independently.',
        'Implemented certificate verification and admissions/enquiry forms with automated notifications.',
      ],
      github: '',
      live: 'https://bitc.bizonance.com',
    },
    {
      id: 'proj-4',
      index: '04',
      title: 'B. R. HARNE AYURVEDIC MEDICAL COLLEGE',
      stack: 'Next.js · Tailwind CSS · Node.js · Express.js · MongoDB · Vercel',
      category: 'LIVE CLIENT',
      summary:
        'Production 10+ page college portal engineered with Open Graph SEO, responsive layouts, and RESTful backend.',
      highlights: [
        'Developed RESTful APIs with middleware validation and Mongoose schemas.',
        'Deployed frontend on Vercel and backend services on an AWS VPS.',
      ],
      github: '',
      live: 'https://brharneayurved.in',
    },
  ],
  experiences: [
    {
      id: 'exp-1',
      period: 'JUL 2026 — PRESENT',
      role: 'SOFTWARE ENGINEER',
      company: 'BiZONANCE India Pvt. Ltd.',
      summary:
        'Built and launched two live 10+ page MERN-stack websites (bitc.bizonance.com & brharneayurved.in). Developed RESTful Node.js/Express APIs with Mongoose schemas, JWT-based staff admin panels, certificate verification, automated admissions notifications, and SEO-friendly Next.js + Tailwind UIs deployed on Vercel and AWS VPS.',
    },
    {
      id: 'exp-2',
      period: 'AUG 2025 — FEB 2026',
      role: 'FULL STACK WEB DEVELOPMENT INTERN',
      company: 'Progrentures™ Solution Pvt. Ltd.',
      summary:
        'Led a team to build an online test portal for students with desktop-based exam features. Engineered reusable React components and Express.js REST APIs, optimized database queries and routing for faster responses, and collaborated on production testing and deployment.',
    },
  ],
  education: [
    {
      id: 'edu-1',
      period: 'SEP 2023 — JUN 2026',
      degree: 'B.TECH IN INFORMATION TECHNOLOGY',
      institution: 'Dr. Babasaheb Ambedkar Technological University (DBATU)',
      score: 'CGPA 8.4',
    },
    {
      id: 'edu-2',
      period: 'AUG 2020 — JUN 2023',
      degree: 'DIPLOMA IN INFORMATION TECHNOLOGY',
      institution: 'Maharashtra State Board of Technical Education',
      score: '77.16%',
    },
  ],
  achievement: {
    badge: 'FEB 2025 · 1ST POSITION',
    title: 'ENIGMA 8-HOUR HACKATHON',
    description:
      'Secured 1st place at Yeshwantrao Chavan College of Engineering, Nagpur — competing under an 8-hour rapid build constraint.',
  },
  messages: [
    {
      id: 'msg-1',
      name: 'Rohan Deshmukh',
      email: 'rohan.d@example.com',
      message:
        'Hi Yuvraj, saw your work on BITC and B. R. Harne college portals. Are you available for a freelance Next.js project?',
      createdAt: '2026-12-18T10:24:00.000Z',
      read: false,
    },
    {
      id: 'msg-2',
      name: 'Priya Kulkarni',
      email: 'priya.k@techcorp.in',
      message:
        'Great portfolio design! Would love to connect regarding a Full-Stack MERN Engineer role in Pune.',
      createdAt: '2026-12-15T14:50:00.000Z',
      read: true,
    },
  ],
};

function reindex(items) {
  return items.map((item, i) => ({
    ...item,
    index: String(i + 1).padStart(2, '0'),
  }));
}

export function loadPortfolioData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      profile: {
        ...DEFAULT_PORTFOLIO_DATA.profile,
        ...(parsed.profile || {}),
      },
      achievement: {
        ...DEFAULT_PORTFOLIO_DATA.achievement,
        ...(parsed.achievement || {}),
      },
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export function savePortfolioData(data) {
  const normalized = {
    ...data,
    projects: reindex(data.projects || []),
    capabilities: reindex(data.capabilities || []),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  window.dispatchEvent(new Event('portfolio-data-updated'));
  return normalized;
}

export function resetPortfolioData() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event('portfolio-data-updated'));
  return DEFAULT_PORTFOLIO_DATA;
}

export function addContactMessage({ name, email, message }) {
  const current = loadPortfolioData();
  const entry = {
    id: `msg-${Date.now()}`,
    name,
    email,
    message,
    createdAt: new Date().toISOString(),
    read: false,
  };
  savePortfolioData({
    ...current,
    messages: [entry, ...(current.messages || [])],
  });
  return entry;
}

export { reindex };
