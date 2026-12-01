export interface ProofMetric {
  id: string;
  value?: number;
  rangeEnd?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  badgeText?: string;
  label: string;
  detail: string;
  accent: "violet" | "cyan" | "amber";
}

export interface ProjectItem {
  id: string;
  slug: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  outcome: string;
  highlights: string[];
  stack: string[];
  liveDemoUrl: string;
  liveDemoLabel?: string;
  githubUrl: string;
  githubLabel?: string;
  visualType: "carevoice" | "rag" | "erp" | "finsight";
  statusTag: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  periodNote?: string;
  location?: string;
  summary: string;
  impacts: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  name: string;
  description: string;
  accent: "violet" | "cyan" | "amber";
  skills: {
    name: string;
    relatedTo: string[];
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  detail: string;
  accent: "violet" | "cyan" | "amber";
}

export const SITE_CONFIG = {
  name: "Sunny Pandey",
  role: "AI & Automation Engineer",
  location: "Ahmedabad, India",
  url: "https://sunnypandey.dev", // TODO: Replace with your deployed Vercel domain
  email: "pandeysunny7087@gmail.com",
  phone: "+91 8511841369",
  phoneHref: "tel:+918511841369",
  linkedin: "https://www.linkedin.com/in/pandey-sunny",
  linkedinDisplay: "linkedin.com/in/pandey-sunny",
  github: "https://github.com/PandeySunny",
  githubDisplay: "github.com/PandeySunny",
  resumeUrl: "/Sunny_Pandey_Resume.pdf", // TODO: Add Sunny_Pandey_Resume.pdf into /public/
  availability: "Open to relocate · Open to AI Engineer / Automation / Data roles",
  positioning:
    "I build AI that works in the real world: voice agents, RAG systems and automations that businesses actually use.",
  seo: {
    title: "Sunny Pandey — AI & Automation Engineer",
    description:
      "AI & Automation Engineer building production voice agents, RAG systems, and business automations backed by a strong data analytics foundation.",
    keywords: [
      "Sunny Pandey",
      "AI Engineer",
      "Automation Engineer",
      "Voice AI",
      "RAG Systems",
      "FastAPI",
      "LangChain",
      "Power BI",
      "Ahmedabad",
    ],
  },
};

export const NAV_ITEMS = [
  { id: "hero", label: "Overview", shortcut: "1" },
  { id: "about", label: "Mindset", shortcut: "2" },
  { id: "projects", label: "Projects", shortcut: "3" },
  { id: "experience", label: "Experience", shortcut: "4" },
  { id: "skills", label: "Skills", shortcut: "5" },
  { id: "contact", label: "Contact", shortcut: "6" },
];

export const HERO_CONTENT = {
  eyebrow: "AI & Automation Engineer · Ahmedabad, India",
  headline: "I build AI that talks, thinks and automates.",
  subtext:
    "Generative AI apps, real-time multilingual voice agents and full-stack automation, backed by a strong data analytics foundation.",
  rotatingRoles: [
    "AI Engineer",
    "Voice Agent Builder",
    "Automation Architect",
    "Data Storyteller",
  ],
  primaryCta: {
    label: "View my work",
    href: "#projects",
  },
  secondaryCta: {
    label: "Download resume",
    href: SITE_CONFIG.resumeUrl,
    isTodo: true, // TODO: Set to false once /public/Sunny_Pandey_Resume.pdf is placed
  },
  floatingChips: [
    { label: "RAG", detail: "ChromaDB · LangChain" },
    { label: "Voice AI", detail: "8 kHz WebSockets" },
    { label: "FastAPI", detail: "Async Python APIs" },
    { label: "n8n", detail: "Workflow Orchestration" },
    { label: "Claude Code", detail: "Agentic Shipping" },
  ],
};

export const PROOF_METRICS: ProofMetric[] = [
  {
    id: "platforms",
    value: 2,
    label: "Production-style AI platforms built",
    detail: "RAG Document Intelligence + CareVoice 360",
    accent: "violet",
  },
  {
    id: "dashboards",
    value: 5,
    rangeEnd: 10,
    label: "Power BI dashboards delivered weekly",
    detail: "Direct reporting with HR and the CEO",
    accent: "cyan",
  },
  {
    id: "roles",
    value: 3,
    label: "Roles across AI, data science & analytics",
    detail: "From BI reporting to multi-tenant AI systems",
    accent: "violet",
  },
  {
    id: "cgpa",
    value: 8.42,
    decimals: 2,
    label: "CGPA · B.Tech Computer Engineering",
    detail: "Silver Oak University · 2022 – 2026",
    accent: "amber",
  },
  {
    id: "voice",
    badgeText: "8 kHz Live",
    label: "Multilingual voice AI (Indian languages)",
    detail: "Real-time STT → LLM → TTS over telephony",
    accent: "cyan",
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "01 // MINDSET",
  headline: "Built for real workflows, not demo slides.",
  paragraphs: [
    "I look for friction people deal with every day—missed clinic follow-ups, buried company documents, repetitive manual handoffs—and engineer systems that quietly eliminate it.",
    "I move fast with modern AI tooling, LLMs, and automation frameworks, while grounding every pipeline in deterministic guardrails, clean APIs, and measurable business outcomes.",
    "My background in data analytics shapes how I build: if a system cannot be measured, audited, and trusted by non-technical teams in their day-to-day work, it is not finished.",
  ],
  portraitImage: "/sunny-portrait.jpg",
  portraitAlt: "Sunny Pandey — AI & Automation Engineer",
  principles: [
    { label: "01", text: "Deterministic tools behind probabilistic models" },
    { label: "02", text: "Latency, cost & accuracy measured in production" },
    { label: "03", text: "Interfaces built for real operators, not engineers" },
  ],
};

export const TECH_MARQUEE = [
  "Python",
  "FastAPI",
  "LangChain",
  "Pipecat",
  "Sarvam AI",
  "Claude API",
  "ChromaDB",
  "PostgreSQL",
  "Supabase",
  "n8n",
  "React",
  "TypeScript",
  "Power BI",
  "Twilio / Exotel",
  "HuggingFace",
  "Scikit-learn",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "carevoice-360",
    slug: "carevoice-360",
    indexLabel: "PROJECT 01",
    title: "CareVoice 360",
    subtitle:
      "Multilingual AI Voice Calling & Appointment Automation for Hospitals & Clinics",
    outcome:
      "Automates patient follow-ups and appointment scheduling for Indian clinics over real-time 8 kHz telephony (<450 ms turn latency).",
    highlights: [
      "7-stage multi-tenant healthcare pipeline: Excel/EMR ingestion, TRAI calling window scheduler, and WhatsApp slot dispatch",
      "Real-time voice agent (STT → LLM → TTS) over Twilio & Exotel WebSockets at 8 kHz in Hindi, English, Kannada, and Marathi",
      "Deterministic backend tools for slot checks & rescheduling with clinical safety guardrails to minimize hallucinations",
      "Batch call analytics, hospital portal, speaker diarization, talk-time telemetry, and clinical evaluation scoring",
    ],
    stack: [
      "Sarvam AI (saaras:v3, sarvam-105b, bulbul:v3)",
      "Pipecat",
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Python",
    ],
    liveDemoUrl:
      "https://github.com/PandeySunny/Care-Voice-360#project-status-in-production-live-demo-not-public",
    liveDemoLabel: "23 Screenshots & Specs",
    githubUrl: "https://github.com/PandeySunny/Care-Voice-360",
    githubLabel: "GitHub",
    visualType: "carevoice",
    statusTag: "Multi-Tenant Voice SaaS",
  },
  {
    id: "rag-pipeline",
    slug: "rag-pipeline",
    indexLabel: "PROJECT 02",
    title: "RAG Pipeline · DocMind Pro",
    subtitle: "Document Intelligence System with Cited Multi-LLM Retrieval",
    outcome:
      "Turns dense PDF, DOCX, and CSV files into cited, session-isolated answers with transparent similarity scores.",
    highlights: [
      "Semantic search across PDF, DOCX, and CSV documents using Python, FastAPI, and scikit-learn with sliding-window chunking",
      "Multi-LLM routing across Groq, OpenAI, and Anthropic with prompt engineering & stateful conversation memory",
      "Returns grounded source citations alongside chunk similarity match scores for auditability",
      "Multi-tenant session isolation and auto-purge lifecycle using session-scoped SQLite & vector indexing via async REST APIs",
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangChain",
      "ChromaDB",
      "HuggingFace",
      "Scikit-learn",
      "SQLite",
      "React / Vite",
    ],
    liveDemoUrl:
      "https://github.com/PandeySunny/RAG-Pipeline-Document-Intelligence-System",
    liveDemoLabel: "Core Pipeline Repo",
    githubUrl: "https://github.com/PandeySunny/RAG-DocMind-Pro",
    githubLabel: "Full-Stack Repo",
    visualType: "rag",
    statusTag: "Document Intelligence",
  },
  {
    id: "opulence-erp-crm",
    slug: "opulence-erp-crm",
    indexLabel: "PROJECT 03",
    title: "Enterprise ERP, CRM & RAG Chatbots",
    subtitle: "Partner Company Systems · Opulence Business Solutions",
    outcome:
      "Delivered recruitment management ERP/CRM workflows and Claude-powered RAG assistants backed by Supabase.",
    highlights: [
      "Recruitment management ERP and CRM built for partner companies to streamline hiring pipelines",
      "Custom RAG chatbots powered by the Claude API for fast internal & candidate knowledge retrieval",
      "Structured relational workflows, auth, and persistence built on a Supabase backend",
    ],
    stack: [
      "Claude API",
      "RAG",
      "Supabase",
      "Claude Code",
      "TypeScript",
      "FastAPI",
    ],
    liveDemoUrl: "#contact",
    liveDemoLabel: "Request walkthrough",
    githubUrl: "https://github.com/PandeySunny",
    githubLabel: "GitHub Profile",
    visualType: "erp",
    statusTag: "Partner Client Systems",
  },
  {
    id: "finsight-analytics",
    slug: "finsight-analytics",
    indexLabel: "PROJECT 04",
    title: "FinSight Analytics",
    subtitle: "Automated Financial Data Analysis & Machine Learning Web App",
    outcome:
      "Automates fraud detection, customer segmentation, risk tiering, and predictive modeling on financial datasets.",
    highlights: [
      "Anomaly & fraud detection using Isolation Forest with adjustable contamination thresholds and score ranking",
      "Behavioral customer segmentation with K-Means clustering, DBSCAN comparison, and segment anomaly profiling",
      "4-tier quantile risk classification paired with Gradient Boosting Classifier ROC-AUC scoring & PCA visualization",
    ],
    stack: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "Isolation Forest",
      "Gradient Boosting",
      "PCA",
    ],
    liveDemoUrl: "https://finance-data-analysis.onrender.com/",
    liveDemoLabel: "Live demo",
    githubUrl:
      "https://github.com/PandeySunny/FinSight-Analytics-Automated-Financial-Data-Analysis-and-Machine-Learning-Web-Application",
    githubLabel: "GitHub",
    visualType: "finsight",
    statusTag: "Live ML Web App",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "opulence",
    company: "Opulence Business Solutions Pvt. Ltd.",
    role: "AI & Automation Engineer",
    period: "08/2026 – 09/2026",
    location: "Ahmedabad, Gujarat",
    summary:
      "Partnered directly with client companies to build full-stack ERP/CRM web apps, Claude-powered RAG assistants, and AI-assisted development workflows.",
    impacts: [
      "Worked with partner companies to understand requirements and build full-stack recruitment management (ERP) and CRM web applications",
      "Integrated the Claude LLM API to build RAG-based chatbots answering organizational queries, backed by Supabase for backend & database management",
      "Used Claude Code for AI-assisted development and OpenAI Codex for planning and structuring development workflows",
    ],
    tags: ["Claude API", "RAG", "Supabase", "Claude Code", "OpenAI Codex"],
  },
  {
    id: "qspiders",
    company: "QSpiders Software Testing Training Institute",
    role: "Data Science Trainee",
    period: "12/2025 – 04/2026",
    location: "Ahmedabad, Gujarat",
    summary:
      "Intensive technical residency covering the end-to-end data science lifecycle—acquisition, cleaning, modeling, evaluation, and deployment readiness.",
    impacts: [
      "Wrote complex SQL queries to extract, join, and manipulate data across relational databases",
      "Built EDA pipelines in Python to uncover patterns, trends, and actionable insights from raw datasets",
    ],
    tags: ["Python", "SQL", "EDA", "Data Science Lifecycle"],
  },
  {
    id: "blue-planet",
    company: "Blue Planet InfoSolutions India Pvt Ltd",
    role: "Data Analyst Intern",
    period: "04/2025 – 10/2025",
    location: "Remote, Pune",
    summary:
      "Owned high-cadence weekly executive BI reporting and stakeholder-driven analytics for senior leadership.",
    impacts: [
      "Built and maintained 5–10 Power BI dashboards weekly, performing ETL, data cleaning, and KPI analysis for recurring business reporting",
      "Worked directly with HR and senior leadership, including the CEO, to translate business requirements into tailored Power BI dashboards",
    ],
    tags: ["Power BI", "ETL", "KPI Analysis", "Executive Reporting"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-automation",
    name: "AI & Automation",
    description: "Voice pipelines, retrieval systems, agentic coding & workflow orchestration",
    accent: "violet",
    skills: [
      { name: "Python", relatedTo: ["FastAPI", "LangChain", "Pandas", "PostgreSQL"] },
      { name: "LangChain", relatedTo: ["RAG", "Embeddings", "ChromaDB", "Python"] },
      { name: "RAG", relatedTo: ["Embeddings", "ChromaDB", "LangChain", "Claude Code"] },
      { name: "Embeddings", relatedTo: ["RAG", "ChromaDB", "LangChain"] },
      { name: "FastAPI", relatedTo: ["Python", "PostgreSQL", "Sarvam API"] },
      { name: "n8n", relatedTo: ["FastAPI", "Google SDK", "Supabase"] },
      { name: "Claude Code", relatedTo: ["OpenAI Codex", "RAG", "FastAPI"] },
      { name: "OpenAI Codex", relatedTo: ["Claude Code", "Python"] },
      { name: "Sarvam API", relatedTo: ["FastAPI", "Python", "PostgreSQL"] },
      { name: "Google SDK", relatedTo: ["Python", "n8n"] },
    ],
  },
  {
    id: "data-bi",
    name: "Data & BI",
    description: "Turning messy operational data into executive decisions",
    accent: "cyan",
    skills: [
      { name: "SQL", relatedTo: ["PostgreSQL", "MySQL", "Power BI", "Pandas"] },
      { name: "Pandas", relatedTo: ["Python", "NumPy", "Scikit-learn"] },
      { name: "NumPy", relatedTo: ["Pandas", "Scikit-learn", "Embeddings"] },
      { name: "Machine Learning", relatedTo: ["Scikit-learn", "Python", "Pandas"] },
      { name: "Scikit-learn", relatedTo: ["Python", "Pandas", "NumPy", "Machine Learning"] },
      { name: "Power BI", relatedTo: ["SQL", "Advanced Excel", "Data Storytelling", "Business Intelligence"] },
      { name: "Advanced Excel", relatedTo: ["Power BI", "Data Storytelling"] },
    ],
  },
  {
    id: "databases",
    name: "Databases",
    description: "Relational systems, BaaS & vector stores for AI memory",
    accent: "amber",
    skills: [
      { name: "MySQL", relatedTo: ["SQL", "Python"] },
      { name: "PostgreSQL", relatedTo: ["SQL", "FastAPI", "Supabase"] },
      { name: "ChromaDB", relatedTo: ["RAG", "Embeddings", "LangChain"] },
      { name: "Supabase", relatedTo: ["PostgreSQL", "n8n", "RAG"] },
    ],
  },
  {
    id: "strengths",
    name: "Core Strengths",
    description: "How technical execution connects to real business outcomes",
    accent: "violet",
    skills: [
      { name: "Data Storytelling", relatedTo: ["Power BI", "Stakeholder Communication", "Business Intelligence"] },
      { name: "Stakeholder Communication", relatedTo: ["Data Storytelling", "Problem-Solving", "Documentation"] },
      { name: "Problem-Solving", relatedTo: ["RAG", "FastAPI", "Stakeholder Communication"] },
      { name: "Business Intelligence", relatedTo: ["Power BI", "Data Storytelling", "SQL"] },
      { name: "Documentation", relatedTo: ["Stakeholder Communication", "FastAPI"] },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "google-da",
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google (Coursera) · Issued Jul 2025",
    detail: "End-to-end analytics, SQL, visualization & stakeholder reporting",
    accent: "cyan",
  },
  {
    id: "aws-cloud",
    title: "AWS Academy Graduate — Introduction to Cloud",
    issuer: "Amazon Web Services",
    detail: "87.63% score · Cloud architecture & core services",
    accent: "amber",
  },
  {
    id: "ibm-python",
    title: "IBM Python for Data Science",
    issuer: "IBM",
    detail: "Python programming, data structures & analytical workflows",
    accent: "violet",
  },
];

export const CONTACT_CONTENT = {
  eyebrow: "06 // LET'S WORK TOGETHER",
  headline: "Let's build something people actually use.",
  subtext:
    "Looking for an AI & Automation Engineer who can take voice agents, RAG pipelines, or executive analytics from messy problem statement to reliable production? Let's talk.",
  formspreeEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "", // TODO: Set NEXT_PUBLIC_FORMSPREE_ENDPOINT or RESEND_API_KEY in .env.local
};
