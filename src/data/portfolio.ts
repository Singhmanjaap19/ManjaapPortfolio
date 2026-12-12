export interface ProjectItem {
  id: string;
  index: string;
  category: "freelance" | "python" | "ai" | "web" | "motion";
  categoryLabel: string;
  year: string;
  statusBadge?: string;
  liveUrl?: string;
  title: string;
  visualLabel: string;
  description: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  department: string;
  typeBadge: string;
  period: string;
  location: string;
  reportingTo?: string;
  website?: string;
  summary: string;
  responsibilities: string[];
}

export interface TrainingProgram {
  provider: string;
  program: string;
  batch: string;
  statusLabel: string;
  duration: string;
  website: string;
  summary: string;
  modules: {
    phase: string;
    title: string;
    topics: string[];
  }[];
  tools: string[];
}

export interface FreelanceCommission {
  clientType: string;
  projectTitle: string;
  engagementBadge: string;
  progressBadge: string;
  role: string;
  liveUrl?: string;
  summary: string;
  deliverables: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  levelLabel: string;
  courseworkLabel: string;
  coursework: string[];
}

export interface SkillBadge {
  name: string;
  detail?: string;
  iconUrl?: string;
}

export interface SkillGroup {
  id: "languages" | "web" | "aiml" | "tools" | "soft";
  title: string;
  eyebrow: string;
  description: string;
  skills: SkillBadge[];
}

export interface ProfileMode {
  id: "uiux" | "web" | "testing" | "seo" | "suvrin" | "prime";
  track: "industry" | "freelance";
  tabLabel: string;
  badge: string;
  title: string;
  summary: string;
  points: string[];
  tools: string[];
  targetSection: string;
  ctaLabel: string;
}

export const PROFILE = {
  name: "Manjaap Singh",
  shortMonogram: "MS",
  title: "Python, UI/UX & Modern Web Developer",
  location: "Kurukshetra, Haryana · Gurgaon / Remote",
  email: "manjaapsingh0219@gmail.com",
  phone: "+91-9306695594",
  availability: "Suvrin Python & Odoo Intern · Freelance: UI/UX, Web, Testing & SEO",
  headlineLead: "Crafting modern",
  headlineAccent: "UI/UX, websites & SEO",
  headlineTail: "alongside Python & Odoo.",
  bio: "I’m Manjaap Singh — a Freelance UI/UX Designer, Modern Website & SEO Developer, and Software Tester, currently working as a Python Developer Intern (including Odoo) at Suvrin Technologies and learning AI/ML in Apna College’s Prime 2.0 batch.",
};

export const PROFILE_MODES: ProfileMode[] = [
  {
    id: "suvrin",
    track: "industry",
    tabLabel: "Suvrin Python Intern",
    badge: "Industry Role · Suvrin Technologies",
    title: "Python & Odoo Developer Intern",
    summary:
      "Contributing in the Software Development department at Suvrin Technologies on web applications, Odoo workflows, Python automation, and API integrations.",
    points: [
      "Assisting in developing & maintaining web apps, Odoo modules & automation scripts",
      "Supporting REST API integration, data handling & backend logic",
      "Writing clean, documented code and participating in code reviews",
    ],
    tools: ["Python", "Odoo", "REST APIs", "Automation", "Git"],
    targetSection: "experience",
    ctaLabel: "View Suvrin Internship",
  },
  {
    id: "prime",
    track: "industry",
    tabLabel: "Prime 2.0 AI/ML",
    badge: "Active Cohort · Apna College",
    title: "AI / ML & Data Science Track",
    summary:
      "Currently learning Machine Learning, Deep Learning (PyTorch), GenAI/RAG, and AI deployment tooling in Apna College’s Prime 2.0 batch.",
    points: [
      "Python, NumPy, Pandas, Matplotlib, Seaborn & Scikit-learn workflows",
      "FNN, RNN, LSTM, CNN, Transformers, LLMs, RAG & Agentic AI",
      "Flask, SQL, Git/GitHub, Docker & Kubernetes engineering stack",
    ],
    tools: ["Python", "Scikit-learn", "PyTorch", "RAG", "Docker"],
    targetSection: "experience",
    ctaLabel: "View Prime 2.0 Syllabus",
  },
  {
    id: "uiux",
    track: "freelance",
    tabLabel: "UI/UX",
    badge: "Freelance Skill",
    title: "UI/UX Design & Visual Direction",
    summary:
      "Designing intuitive, clean, mobile-first interfaces that turn visitor attention into smooth user journeys.",
    points: [
      "User flows, wireframes & responsive layout architecture",
      "Editorial typography, contrast & accessible component design",
      "Custom visual direction for client brands (Makeup Artist Studio)",
    ],
    tools: ["UI/UX Design", "Wireframing", "Design Systems", "Mobile-First"],
    targetSection: "freelance",
    ctaLabel: "See UI/UX Commission",
  },
  {
    id: "web",
    track: "freelance",
    tabLabel: "Making Websites",
    badge: "Freelance Skill",
    title: "Developing Modern Websites",
    summary:
      "Building fast, responsive, modern websites from scratch — combining Next.js, React, and fluid scroll interactions.",
    points: [
      "Full website builds in Next.js, React, TypeScript & HTML/CSS",
      "Interactive canvas animations, galleries & booking inquiry flows",
      "Clean production deployment on Vercel with responsive polish",
    ],
    tools: ["Next.js", "React", "TypeScript", "HTML / CSS", "Vercel"],
    targetSection: "work",
    ctaLabel: "Explore Website Builds",
  },
  {
    id: "testing",
    track: "freelance",
    tabLabel: "Testing",
    badge: "Freelance Skill",
    title: "Website & Software Testing",
    summary:
      "Verifying every button, responsive breakpoint, API contract, and user flow so websites ship bug-free and reliable.",
    points: [
      "Cross-device & responsive layout QA across desktop and mobile",
      "Functional flow testing, console/network checks & edge-case debugging",
      "Python unit & API validation with Pytest & structured bug reports",
    ],
    tools: ["Functional QA", "Responsive Testing", "API Testing", "Pytest"],
    targetSection: "skills",
    ctaLabel: "View Testing & Skills",
  },
  {
    id: "seo",
    track: "freelance",
    tabLabel: "SEO",
    badge: "Freelance Skill",
    title: "Technical & On-Page SEO",
    summary:
      "Structuring modern websites for search discoverability, clean indexing, rich link previews, and strong Core Web Vitals.",
    points: [
      "Semantic HTML, canonical URLs, dynamic sitemaps & robots.txt",
      "Open Graph, Twitter summary cards & Schema.org JSON-LD data",
      "Fast image loading, metadata hierarchy & Lighthouse SEO tuning",
    ],
    tools: ["Technical SEO", "JSON-LD", "Sitemaps", "Open Graph"],
    targetSection: "skills",
    ctaLabel: "View SEO & Web Stack",
  },
];

export const FEATURED_INTERNSHIP: ExperienceItem = {
  company: "Suvrin Technologies",
  role: "Python Developer Intern",
  department: "Software Development",
  typeBadge: "Internship",
  period: "10 Nov 2026 — 09 Apr 2027",
  location: "Gurgaon / Remote",
  reportingTo: "Ishkirat Pal Singh",
  website: "https://www.suvrin.com",
  summary:
    "Selected for a 5-month Internship in the Software Development department at Suvrin Technologies, contributing to web applications, Odoo ERP customization, API integrations, backend logic, and Python automation.",
  responsibilities: [
    "Assisting in the development and maintenance of web-based applications, Odoo modules, and Python automation scripts",
    "Supporting REST API integration, structured data handling, and backend logic across web and software projects",
    "Writing clean, modular, efficient, and well-documented production code",
    "Collaborating with engineering peers on active deliverables, debugging, and code reviews",
  ],
};

export const ACTIVE_FREELANCE_PROJECT: FreelanceCommission = {
  clientType: "Client Commission · Beauty & Bridal Studio",
  projectTitle: "Makeup Artist Portfolio & Booking Website",
  engagementBadge: "Client Commission",
  progressBadge: "Currently in Progress",
  role: "UI/UX Designer & Modern Web Developer",
  liveUrl: "https://makeup-artist-omega.vercel.app/",
  summary:
    "Designing and developing a custom, chargeable freelance website for a professional Makeup Artist — focused on visual storytelling, bridal & editorial lookbooks, mobile-first UI/UX, and effortless client booking inquiries.",
  deliverables: [
    "Bespoke UI/UX design direction tailored to luxury beauty & editorial aesthetics",
    "Bridal, party & editorial lookbook showcase with smooth responsive galleries",
    "Structured service menu & consultation / booking inquiry workflow",
    "Modern Next.js frontend tuned for fast mobile loading and fluid transitions",
  ],
  stack: ["UI/UX Design", "Next.js", "TypeScript", "Responsive Web", "Motion"],
};

export const FREELANCE_SERVICES = [
  {
    num: "UI/UX",
    title: "UI/UX Design",
    desc: "Clean wireframes, high-contrast visual hierarchy, mobile-first layouts, and intuitive user journeys built before a line of code.",
  },
  {
    num: "Web Dev",
    title: "Developing Web (Making Websites)",
    desc: "Building modern Next.js & React websites with smooth scroll interactions, crisp typography, fast load times, and live Vercel deployment.",
  },
  {
    num: "QA",
    title: "Website & Software Testing",
    desc: "End-to-end functional QA, responsive cross-browser checks, API & form verification, and bug fixing so every launch runs reliably.",
  },
  {
    num: "SEO",
    title: "Technical & On-Page SEO",
    desc: "Semantic HTML structure, Open Graph & Twitter previews, dynamic sitemaps, canonical URLs, and JSON-LD schema for search visibility.",
  },
];

export const PRIME_AI_ML_COURSE: TrainingProgram = {
  provider: "Apna College",
  program: "Prime 2.0",
  batch: "Artificial Intelligence & Machine Learning (AI/ML & Data Science)",
  statusLabel: "Currently Learning",
  duration: "Active Batch · AI/ML & Data Science",
  website: "https://www.apnacollege.in",
  summary:
    "Currently learning end-to-end Artificial Intelligence, Machine Learning, Deep Learning, GenAI, and the AI Engineering Stack through Apna College’s Prime 2.0 batch — spanning Python, math foundations, neural architectures, RAG/Agentic AI, deployment tooling, and industry-grade domain projects.",
  modules: [
    {
      phase: "01 · Python & Data",
      title: "Python & Data Science Foundations",
      topics: [
        "Python: Variables, Operators, Flow Control, Functions & Lambda Functions",
        "List & List Comprehensions, Tuple, Dictionary, Set, File Handling & JSON Module",
        "Object-Oriented Programming (OOPs) in Detail",
        "Data Collection, Preprocessing & Visualization (NumPy, Pandas, Matplotlib, Seaborn)",
      ],
    },
    {
      phase: "02 · Machine Learning",
      title: "Math, Supervised, Unsupervised & RL",
      topics: [
        "Math for AI: Statistics, Probability, Linear Algebra, Calculus & Central Limit Theorem",
        "Supervised ML: Linear & Logistic Regression, Naive Bayes, KNN, Decision Trees",
        "Unsupervised & RL: K-Means, DBSCAN, PCA, Association & Reinforcement Learning",
        "Precision, Recall, F1 Score, Bias/Variance Tradeoff (Scikit-learn, Kaggle + Projects)",
      ],
    },
    {
      phase: "03 · Deep Learning",
      title: "Neural Architectures & PyTorch",
      topics: [
        "Neural Networks, Terminologies, Perceptron, Forward & Backward Propagation",
        "FNN, RNN, LSTM (need & advantages), CNN & Transformer Architectures",
        "PyTorch (plus PyTorch vs TensorFlow vs Keras comparison)",
        "Multiple hands-on Deep Learning implementation projects",
      ],
    },
    {
      phase: "04 · GenAI & Agents",
      title: "GenAI, LLMs, RAG & Agentic AI",
      topics: [
        "Introduction to GenAI & LLMs & RNNs for Natural Language Processing (NLP)",
        "GANs (Generative Adversarial Networks) & RAG (Retrieval-Augmented Generation)",
        "Agentic AI workflows & Working with OpenAI APIs",
        "AI-assisted engineering with Cursor AI, GitHub Copilot & Claude",
      ],
    },
    {
      phase: "05 · AI Engg Stack",
      title: "Full-Stack Deployment & Tooling",
      topics: [
        "Flask (Development with AI) & Frontend Fundamentals (HTML, CSS, JS)",
        "SQL for Data Science & structured querying",
        "Version Control with Git & GitHub",
        "Containerization & Orchestration with Docker & Kubernetes",
      ],
    },
    {
      phase: "06 · Domain Projects",
      title: "Industry-Grade & Assignment Builds",
      topics: [
        "Multiple minor, major & assignment projects across the track",
        "Domain builds in Finance, Medical & E-Commerce (Clustering)",
        "Media Sentiment Analysis pipelines",
        "End-to-end GenAI Assistant build",
      ],
    },
  ],
  tools: [
    "Python",
    "NumPy",
    "Pandas",
    "Matplotlib",
    "Seaborn",
    "Scikit-learn",
    "Kaggle",
    "PyTorch",
    "Transformers",
    "RAG",
    "OpenAI APIs",
    "Flask",
    "SQL",
    "Git & GitHub",
    "Docker",
    "Kubernetes",
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "makeup-artist",
    index: "01",
    category: "freelance",
    categoryLabel: "Freelance · UI/UX & Web",
    year: "2026",
    statusBadge: "Client · In Progress",
    liveUrl: "https://makeup-artist-omega.vercel.app/",
    title: "Makeup Artist Studio & Booking Site",
    visualLabel: "Client Commission",
    description:
      "Active freelance commission crafting a modern editorial lookbook, service showcase, and booking experience for a Makeup Artist.",
    summary:
      "Currently designing and building a custom, chargeable client website for a Makeup Artist — combining editorial UI/UX, mobile-first lookbook galleries, service tiers, and an intuitive appointment inquiry flow.",
    highlights: [
      "Custom UI/UX layout crafted around bridal, glam & editorial photography",
      "Responsive service breakdown & client booking inquiry experience",
      "Built in Next.js with fluid transitions and fast mobile performance",
    ],
    stack: ["UI/UX Design", "Next.js", "TypeScript", "Modern Web"],
  },
  {
    id: "kinetix",
    index: "02",
    category: "motion",
    categoryLabel: "Next.js · Motion",
    year: "2026",
    title: "120fps Scroll Sequence Engine",
    visualLabel: "Canvas Motion",
    description:
      "Hardware-accelerated 120-frame image sequence pipeline with damped wheel physics, sub-frame crossfading, and zero layout shift.",
    summary:
      "Engineered a custom HTML5 Canvas + ImageBitmap preloading architecture in Next.js capable of scrubbing 1080p frame sequences smoothly across 60Hz–144Hz displays.",
    highlights: [
      "Stride-based parallel ImageBitmap decoding for instant initial paint",
      "Delta-time normalized exponential damping for uniform momentum across refresh rates",
      "Scroll-linked editorial beat choreography with zero React re-render overhead",
    ],
    stack: ["Next.js", "TypeScript", "HTML5 Canvas", "ImageBitmap"],
  },
  {
    id: "ml-insights",
    index: "03",
    category: "ai",
    categoryLabel: "AI / ML · Python",
    year: "2026",
    title: "Customer Segmentation & Sentiment Lab",
    visualLabel: "Scikit-learn & EDA",
    description:
      "End-to-end exploratory data analysis, unsupervised K-Means clustering, and classification pipeline for behavioral & sentiment datasets.",
    summary:
      "Applied core Prime 2.0 AI/ML workflows — data cleaning, feature scaling, PCA dimensionality reduction, and Scikit-learn evaluation — to transform raw datasets into visual insights.",
    highlights: [
      "Automated missing-value imputation and EDA charts with Pandas, Matplotlib & Seaborn",
      "Cluster profiling with K-Means & PCA plus precision/recall/F1 validation",
      "Modular Jupyter-to-Python inference scripts structured for reproducibility",
    ],
    stack: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn"],
  },
  {
    id: "automation-suite",
    index: "04",
    category: "python",
    categoryLabel: "Python · Automation",
    year: "2026",
    title: "PyFlow Task & API Automator",
    visualLabel: "Python Scripts",
    description:
      "Modular Python CLI and scheduling toolkit automating CSV/JSON ingestion, REST API syncing, validation pipelines, and recurring workflows.",
    summary:
      "Built a clean, well-documented Python automation suite designed to eliminate repetitive data cleanup and API integration tasks with structured error logging.",
    highlights: [
      "Deterministic validation schemas with clear human-readable audit logs",
      "Async batch processing for REST API polling and dataset normalization",
      "Unit-tested modules structured for quick handoff and maintainability",
    ],
    stack: ["Python", "AsyncIO", "REST APIs", "Pytest"],
  },
  {
    id: "web-portal",
    index: "05",
    category: "web",
    categoryLabel: "UI/UX · Modern Web",
    year: "2026",
    title: "Atlas Client Operations Portal",
    visualLabel: "Full-Stack Web",
    description:
      "Responsive Next.js web dashboard connecting Python backend services to a clean, keyboard-friendly UI/UX for real-time tracking.",
    summary:
      "Combined clean full-stack API integration with an accessible UI/UX component system for tracking tasks, logs, and system health in real time.",
    highlights: [
      "Sub-second client filtering and clean status indicators",
      "Responsive UI/UX design system built for desktop and mobile workflows",
      "End-to-end TypeScript contracts paired with Python JSON APIs",
    ],
    stack: ["UI/UX", "Next.js", "React", "TypeScript", "FastAPI"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    eyebrow: "01 · Core Languages",
    title: "Programming Languages",
    description:
      "Strong multi-language foundation for web engineering, scripting, OOP, and data workflows.",
    skills: [
      {
        name: "JavaScript",
        detail: "DOM, Events & Async",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      },
      {
        name: "Java",
        detail: "OOP & DSA",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
      },
      {
        name: "Python",
        detail: "Backend, Automation & ML",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      },
    ],
  },
  {
    id: "web",
    eyebrow: "02 · Web & Databases",
    title: "Web Development",
    description:
      "Proficient in HTML, CSS (Flexbox & Grid), Responsive Design, JavaScript, React.js, Next.js, and databases (MongoDB, SQL) for dynamic applications.",
    skills: [
      {
        name: "HTML5",
        detail: "Semantic Markup",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        detail: "Flexbox, Grid & Responsive",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
      },
      {
        name: "React.js",
        detail: "Component UI",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        detail: "App Router & SEO",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "MongoDB",
        detail: "NoSQL Database",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "SQL",
        detail: "Relational Queries",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg",
      },
    ],
  },
  {
    id: "aiml",
    eyebrow: "03 · Analytics & Models",
    title: "Data Science & AI/ML",
    description:
      "Skilled in data cleaning, exploratory data analysis, data visualization, and building foundational machine learning & deep learning models.",
    skills: [
      {
        name: "NumPy",
        detail: "Numerical Arrays",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg",
      },
      {
        name: "Pandas",
        detail: "Data Cleaning & EDA",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg",
      },
      {
        name: "Matplotlib",
        detail: "Data Visualization",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg",
      },
      {
        name: "Seaborn",
        detail: "Statistical Plots",
        iconUrl: "https://seaborn.pydata.org/_images/logo-mark-lightbg.svg",
      },
      {
        name: "Scikit-learn",
        detail: "ML Models",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg",
      },
      {
        name: "PyTorch",
        detail: "Deep Learning",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg",
      },
      {
        name: "JupyterLab",
        detail: "Interactive Notebooks",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg",
      },
    ],
  },
  {
    id: "tools",
    eyebrow: "04 · Developer Stack",
    title: "Tools & Workflow",
    description:
      "Everyday environment for version control, UI/UX design, notebooks, and containerized builds.",
    skills: [
      {
        name: "Git",
        detail: "Version Control",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        detail: "Collaboration & Reviews",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      },
      {
        name: "VS Code",
        detail: "Primary IDE",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
      },
      {
        name: "JupyterLab",
        detail: "Data & ML Labs",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg",
      },
      {
        name: "Figma",
        detail: "UI/UX Wireframes",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
      },
      {
        name: "Docker",
        detail: "Containers",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
      },
      {
        name: "Odoo",
        detail: "ERP & Python Modules",
        iconUrl: "https://cdn.simpleicons.org/odoo/714B67",
      },
    ],
  },
  {
    id: "soft",
    eyebrow: "05 · Engineering Mindset",
    title: "Soft Skills",
    description:
      "Core habits that drive team velocity, debugging clarity, and continuous growth.",
    skills: [
      { name: "Quick Learner", detail: "Rapid Stack Ramp-Up" },
      { name: "Team Collaboration", detail: "Code Reviews & Stand-ups" },
      { name: "Problem Solving", detail: "Debugging & Logic" },
      { name: "Time Management", detail: "On-Time Delivery" },
    ],
  },
];

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    degree: "Bachelor of Information Technology",
    institution:
      "Seth Jai Parkash Mukand Lal Institute of Engineering & Technology, Radaur",
    period: "2021 — 2025",
    levelLabel: "Undergraduate Degree",
    courseworkLabel: "Relevant Coursework",
    coursework: [
      "Data Structures and Algorithms",
      "Web Development",
      "Database Management Systems",
      "Object-Oriented Programming",
      "Operating Systems",
    ],
  },
  {
    degree: "Senior Secondary",
    institution: "Vishvas Public School, Shahabad",
    period: "2020 — 2021",
    levelLabel: "Class XII",
    courseworkLabel: "Relevant Coursework Completed",
    coursework: [
      "English",
      "Physics",
      "Chemistry",
      "Mathematics",
      "Physical Education",
    ],
  },
  {
    degree: "Secondary",
    institution: "Vishvas Public School, Shahabad",
    period: "2018 — 2019",
    levelLabel: "Class X",
    courseworkLabel: "Relevant Coursework Completed",
    coursework: [
      "English",
      "Hindi",
      "Mathematics",
      "Science",
      "Social Studies",
    ],
  },
];

export const CAPABILITIES = [
  {
    num: "01",
    title: "Freelance: UI/UX, Websites & Testing",
    description:
      "Three core freelance services — designing intuitive UI/UX, building modern websites, and thoroughly testing every flow.",
    items: [
      "UI/UX Design, Wireframing & Visual Systems",
      "Modern Website Development & Technical SEO (Next.js, React)",
      "Responsive, Functional & API Testing (QA & Pytest)",
    ],
  },
  {
    num: "02",
    title: "Python & Backend Logic",
    description:
      "Clean, well-documented Python code for web applications, backend services, data handling, and workflow automation.",
    items: [
      "Python Automation & Scripting",
      "REST API Integration & Flask Services",
      "SQL, Git/GitHub, Docker & Kubernetes",
    ],
  },
  {
    num: "03",
    title: "AI / ML, Deep Learning & GenAI",
    description:
      "Currently learning Machine Learning, Deep Learning, Generative AI, and deployment tooling in Apna College’s Prime 2.0 batch.",
    items: [
      "NumPy, Pandas, Matplotlib, Seaborn & Scikit-learn",
      "FNN, RNN, LSTM, CNN, Transformers & PyTorch",
      "LLMs, RAG, Agentic AI & OpenAI APIs",
    ],
  },
];
