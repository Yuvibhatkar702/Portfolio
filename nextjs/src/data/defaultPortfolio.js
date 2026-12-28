export const DEFAULT_PORTFOLIO = {
  profile: {
    name: 'YUVRAJ BHATKAR',
    location: 'PUNE, MAHARASHTRA',
    monogram: 'YB',
    eyebrow: 'OPEN TO SOFTWARE ENGINEERING ROLES',
    heroBio:
      'Software Engineer at BiZONANCE. I build hiring tools, education websites and YuviStack, a study workspace for students.',
    aboutQuoteStart: 'I build tools for',
    aboutQuoteHighlight1: 'learning,',
    aboutQuoteMiddle: 'teaching and',
    aboutQuoteHighlight2: 'hiring',
    aboutQuoteEnd: 'online.',
    aboutPara1:
      'At BiZONANCE, I built the Careers application and managed the hiring process, including online assessments. I also built two education websites where visitors can verify certificates and submit admissions enquiries.',
    aboutPara2:
      'I work across React and Next.js interfaces, Node.js APIs and MongoDB or MySQL databases. Outside work, I build YuviStack and interactive tools that help students understand algorithms.',
    stackLine:
      'REACT.JS · NEXT.JS · NODE.JS · EXPRESS.JS · MONGODB · POSTGRESQL · AWS',
    email: 'yuvibhatkar702@gmail.com',
    github: 'https://github.com/Yuvibhatkar702',
    linkedin: 'https://www.linkedin.com/in/yuvraj-bhatkar/',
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
      id: "proj-5",
      index: "01",
      title: "BIZONANCE CAREERS",
      stack: "Applications · Online assessments · Hiring dashboard",
      category: "RECRUITMENT",
      summary: "I built the hiring application for BiZONANCE and managed the recruitment process from applications and online tests through selection.",
      highlights: [
        "Candidates sign in with an email verification code to access their dashboard.",
        "I connected candidate applications and test results with the hiring workflow so the team could review each stage in one place."
      ],
      github: "",
      live: "https://career.bizonance.com/"
    },
    {
      id: "proj-3",
      index: "02",
      title: "BITC — INDUSTRIAL TRAINING CENTRE",
      stack: "Next.js · Tailwind CSS · Express · MongoDB · AWS",
      category: "CLIENT WEBSITE",
      summary: "I built the BiZONANCE Industrial Training Centre website so students can explore training opportunities and visitors can verify certificates online.",
      highlights: [
        "Connected the certificate lookup form to a Node.js API backed by MongoDB.",
        "Built a JWT-protected admin panel so staff can publish updates without waiting for a developer."
      ],
      github: "",
      live: "https://bitc.bizonance.com/"
    },
    {
      id: "proj-4",
      index: "03",
      title: "B. R. HARNE AYURVEDIC MEDICAL COLLEGE",
      stack: "Next.js · Tailwind CSS · Node.js · MongoDB · Vercel",
      category: "CLIENT WEBSITE",
      summary: "I built a mobile-friendly college website that helps prospective students find courses, explore departments and contact the admissions team.",
      highlights: [
        "Validated admissions and enquiry forms in Express and automated notifications for new submissions.",
        "Added search metadata and Open Graph previews across the site and deployed the frontend on Vercel."
      ],
      github: "",
      live: "https://www.brharneayurved.in/"
    },
    {
      id: "proj-1",
      index: "04",
      title: "YUVISTACK — LEARNING WORKSPACE",
      stack: "React · Vite · Node.js · Express · MongoDB",
      category: "EDUCATION",
      summary: "I built YuviStack to keep notes, study plans and practice questions together. Students can organize their work by subject and return to a topic without searching across tabs.",
      highlights: [
        "Built a code lab for trying snippets alongside study notes and a tracker for algorithm practice.",
        "Protected accounts with bcrypt password hashing, JWT authentication and API rate limits."
      ],
      github: "https://github.com/Yuvibhatkar702/DevBrain",
      live: "https://yuvistack.pages.dev/"
    },
    {
      id: "proj-6",
      index: "05",
      title: "DSA VISUALIZER",
      stack: "React · JavaScript · Node.js · MongoDB",
      category: "EDUCATION",
      summary: "An interactive way to follow the state of an algorithm as each line of code runs.",
      highlights: [
        "Built step-by-step views for sliding windows, prefix sums and two-pointer problems.",
        "Paired recursion trees with a call stack so learners can see when a function returns and how the result moves back to its caller."
      ],
      github: "https://github.com/Yuvibhatkar702/DSA-Visualizer",
      live: ""
    },
    {
      id: "proj-2",
      index: "06",
      title: "MUNICIPAL GRIEVANCE PORTAL",
      stack: "React · Express · MongoDB · FastAPI · PyTorch",
      category: "CIVIC TECHNOLOGY",
      summary: "Residents can report a local problem with a photo and track it through resolution. Municipal teams can assign cases and monitor progress.",
      highlights: [
        "Built separate views for residents, officers, department heads and administrators with role-based access.",
        "Served a PyTorch classifier through FastAPI to distinguish road damage, streetlight faults and sanitation issues."
      ],
      github: "https://github.com/Yuvibhatkar702/Griviances",
      live: ""
    },
    {
      id: "proj-7",
      index: "07",
      title: "JOB APPLICATION ASSISTANT",
      stack: "Python · Command-line tools · Form automation",
      category: "AUTOMATION",
      summary: "I built a command-line assistant to reuse profile information and answers across job applications.",
      highlights: [
        "Separated profile management and saved answers from the logic for each job platform.",
        "Added a shared menu to launch individual workflows and generate reports."
      ],
      github: "",
      live: ""
    },
    {
      id: "proj-8",
      index: "08",
      title: "TRADINGVIEW CHART INDICATORS",
      stack: "Pine Script · TradingView",
      category: "DATA VISUALIZATION",
      summary: "A collection of chart overlays I developed to study price movements across timeframes.",
      highlights: [
        "Drew trendlines and marked candle ranges directly on the chart.",
        "Kept versions of each indicator so I could compare how rule changes affected the displayed signals."
      ],
      github: "https://github.com/Yuvibhatkar702/Treading-Indicators",
      live: ""
    }
  ],
  experiences: [
    {
      id: "exp-1",
      period: "JUL 2026 — PRESENT",
      role: "SOFTWARE ENGINEER",
      company: "BiZONANCE India Pvt. Ltd.",
      summary: "Built the Careers application and managed hiring from applications through online assessments and selection. Launched two education websites with 10+ pages each, including certificate verification, admissions forms and staff publishing tools. I maintain deployments on Vercel and AWS."
    },
    {
      id: "exp-3",
      period: "DEC 2025 — MAY 2026",
      role: "FULL STACK WEB DEVELOPMENT INTERN",
      company: "dotCOM Infotech Pvt. Ltd. · On-site",
      summary: "Designed a normalized MySQL schema for admissions, payroll, scholarships and accounts. Improved data retrieval speed by 35% with indexes and query changes."
    },
    {
      id: "exp-2",
      period: "AUG 2025 — FEB 2026",
      role: "FULL STACK WEB DEVELOPMENT INTERN",
      company: "Progrentures™ Solution Pvt. Ltd. · Remote",
      summary: "Led a team building an online exam portal for students. Developed reusable React components and Express APIs, optimized queries and helped test and deploy the portal."
    },
    {
      id: "exp-4",
      period: "JUL 2022 — SEP 2022",
      role: "WEB DEVELOPMENT INTERN",
      company: "Compilers Technology",
      summary: "Worked on a web application and learned how frontend pages exchange data with backend services."
    }
  ],
  certifications: [
    {
      name: "Android Developer Virtual Internship",
      issuer: "EduSkills",
      date: "Sep 2024"
    },
    {
      name: "AI-ML Virtual Internship",
      issuer: "EduSkills",
      date: "Jun 2024"
    },
    {
      name: "Alpha (DSA with Java)",
      issuer: "Apna College",
      date: ""
    }
  ],
  education: [
    {
      id: 'edu-1',
      period: 'SEP 2023 — JUL 2026',
      degree: 'B.TECH IN INFORMATION TECHNOLOGY',
      institution: 'J D College of Engineering and Management, Nagpur · Dr. Babasaheb Ambedkar Technological University (DBATU)',
      score: 'CGPA 8.4',
    },
    {
      id: 'edu-2',
      period: '2020 — 2023',
      degree: 'DIPLOMA IN INFORMATION TECHNOLOGY',
      institution: 'Government Polytechnic, Amravati · MSBTE',
      score: '77.16%',
    },
  ],
  achievement: {
    badge: 'FEB 2025 · 1ST POSITION',
    title: 'ENIGMA 8-HOUR HACKATHON',
    description:
      'Won first place at the Enigma hackathon hosted by Yeshwantrao Chavan College of Engineering, Nagpur.',
  },
};

export function reindex(items = []) {
  return items.map((item, i) => ({
    ...item,
    index: String(i + 1).padStart(2, '0'),
  }));
}
