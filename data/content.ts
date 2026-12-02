export interface ProofMetric {
  id: string;
  value: number;
  rangeEnd?: number;
  decimals?: number;
  label: string;
  detail: string;
}

export interface VoiceConsoleStage {
  id: string;
  language: string;
  speaker: "Agent" | "Caller";
  transcript: string;
  intent: string;
  toolCall: string;
  responseStatus: string;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  outcomeHeadline: string;
  statusNote?: string;
  problem: string;
  solution: string;
  solutionSteps?: string[];
  highlights: string[];
  postCallLayer?: string[];
  stack: string[];
  architectureLayers?: {
    layer: string;
    tech: string;
  }[];
  pipelineSteps: {
    id: string;
    label: string;
    detail: string;
  }[];
  benchmarks?: {
    disclaimer: string;
    items: {
      label: string;
      value: string;
      note?: string;
    }[];
  };
  securityNotes?: {
    title: string;
    items: {
      label: string;
      detail: string;
    }[];
  };
  liveDemoUrl: string;
  liveDemoLabel: string;
  liveDemoIsTodo?: boolean;
  githubUrl: string;
  githubLabel: string;
  githubIsTodo?: boolean;
  visualType: "carevoice" | "rag";
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  periodNote?: string;
  location: string;
  impacts: string[];
  tags: string[];
}

export interface CapabilityColumn {
  id: string;
  label: string;
  skills: {
    name: string;
    usage: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  detail?: string;
}

export const SITE_CONFIG = {
  name: "Sunny Pandey",
  role: "AI & Automation Engineer",
  location: "Ahmedabad, India",
  url: "https://portfolio.pandeysunny7087.workers.dev",
  email: "pandeysunny7087@gmail.com",
  phone: "+91 8511841369",
  linkedin: "https://www.linkedin.com/in/pandey-sunny",
  linkedinDisplay: "linkedin.com/in/pandey-sunny",
  github: "https://github.com/PandeySunny",
  githubDisplay: "github.com/PandeySunny",
  resumeUrl: "/Sunny_Pandey_Resume.pdf",
  resumeIsTodo: false,
  seo: {
    title: "Sunny Pandey — AI & Automation Engineer",
    description:
      "Multilingual voice agents, RAG systems, and full-stack business automation built on a strong foundation in SQL and data analytics.",
    keywords: [
      "Sunny Pandey",
      "AI & Automation Engineer",
      "Voice AI",
      "CareVoice 360",
      "RAG Systems",
      "FastAPI",
      "Python",
      "Power BI",
      "Ahmedabad",
    ],
  },
};

export const SECTION_INDEX = [
  { id: "hero", num: "01", label: "Overview" },
  { id: "about", num: "02", label: "About" },
  { id: "projects", num: "03", label: "Projects" },
  { id: "experience", num: "04", label: "Experience" },
  { id: "capabilities", num: "05", label: "Capabilities" },
  { id: "contact", num: "06", label: "Contact" },
];

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "capabilities", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export const HERO_CONTENT = {
  eyebrow: "AI & Automation Engineer · Ahmedabad, India",
  headlineWords: [
    { text: "I", italic: false },
    { text: "build", italic: false },
    { text: "AI", italic: false },
    { text: "that", italic: false },
    { text: "listens,", italic: true },
    { text: "retrieves", italic: false },
    { text: "and", italic: false },
    { text: "automates,", italic: false },
    { text: "for", italic: false },
    { text: "real", italic: false },
    { text: "businesses.", italic: false },
  ],
  subtext:
    "Multilingual voice agents, RAG systems and full-stack automation, built on a strong foundation in SQL and data analytics.",
  primaryCta: {
    label: "View selected work",
    href: "#projects",
  },
  secondaryCta: {
    label: "Download resume",
    href: SITE_CONFIG.resumeUrl,
    isTodo: SITE_CONFIG.resumeIsTodo,
  },
};

// Languages verified in Care-Voice-360 README: Hindi, Indian English, Kannada, Marathi
export const VOICE_CONSOLE_STAGES: VoiceConsoleStage[] = [
  {
    id: "stage-1",
    language: "Hindi",
    speaker: "Agent",
    transcript:
      "Namaste, main City Care Clinic se bol rahi hoon. Kal subah 10:30 AM par Dr. Mehta ke saath aapki appointment confirm hai?",
    intent: "confirm_appointment",
    toolCall: "check_slot(clinic='city-care', date='tomorrow', time='10:30')",
    responseStatus: "awaiting_caller_reply",
  },
  {
    id: "stage-2",
    language: "Indian English",
    speaker: "Caller",
    transcript:
      "Can we move it to 11:15 AM instead? I have a commute delay in the morning.",
    intent: "reschedule_appointment",
    toolCall: "reschedule_slot(patient_id='pt_842', new_time='11:15')",
    responseStatus: "guardrails_verified · slot_available",
  },
  {
    id: "stage-3",
    language: "Marathi",
    speaker: "Agent",
    transcript:
      "Nakki, tumchi appointment udya sakali 11:15 AM la shift keli ahe. WhatsApp var confirmation pathavle ahe.",
    intent: "commit_and_notify",
    toolCall: "sync_emr_and_dispatch(status='confirmed', channel='whatsapp')",
    responseStatus: "completed · 436ms_turn",
  },
  {
    id: "stage-4",
    language: "Kannada",
    speaker: "Agent",
    transcript:
      "Dhanyavadagalu, nimma clinic visit 11:15 AM ge confirm aagide. Clinic map message nalli kalisiddene.",
    intent: "close_call",
    toolCall: "log_telemetry(diarization=true, eval_score=0.96)",
    responseStatus: "call_logged · zero_hallucination",
  },
];

export const PROOF_METRICS: ProofMetric[] = [
  {
    id: "platforms",
    value: 2,
    label: "AI systems shipped end-to-end",
    detail: "CareVoice 360 (Voice AI) and DocMind Pro (RAG)",
  },
  {
    id: "dashboards",
    value: 5,
    rangeEnd: 10,
    label: "Power BI dashboards built weekly",
    detail: "Delivered for HR & the CEO at Blue Planet",
  },
  {
    id: "roles",
    value: 3,
    label: "Industry & training roles",
    detail: "AI Engineer, Data Science & Data Analyst",
  },
  {
    id: "cgpa",
    value: 8.42,
    decimals: 2,
    label: "B.Tech CGPA (Computer Engineering)",
    detail: "Silver Oak University, 2022–2026",
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "02 / ABOUT",
  headlinePrefix: "I'm Sunny, an AI and automation engineer from ",
  headlineAccent: "Ahmedabad",
  headlineSuffix: ".",
  paragraphs: [
    "I like taking a messy, real-world problem and turning it into something people can actually use. Most of my work is in AI: voice agents that talk to patients in their own language, and systems that answer questions from a company's own documents.",
    "I always start with what the business needs, not with the technology. Then I build a version that works, put guardrails around it so the AI doesn't make things up, and check the results.",
    "I also come from a data background, so I'm comfortable with SQL, dashboards and numbers. That means I can build the intelligent part and also explain clearly what it's doing and whether it's working.",
    "What drives me is simple: use the latest technology to build products that fit into people's everyday lives.",
  ],
  portraitImage: "/sunny-portrait.jpg",
  portraitAlt: "Sunny Pandey, AI & Automation Engineer",
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "carevoice-360",
    slug: "carevoice-360",
    index: "01",
    title: "CareVoice.ai (ClinicVoice 360)",
    subtitle:
      "Autonomous Multilingual AI Voice Calling & Appointment Automation for Indian Hospitals & Clinics",
    outcomeHeadline:
      "Calls patients in Hindi, Indian English, Kannada, Marathi and other regional languages to confirm or reschedule OPD appointments, updates the EMR in real time, and sends a WhatsApp slot pass without a receptionist dialing a single number.",
    statusNote:
      "Production-grade architecture; live public demo is unavailable because the system uses paid telephony/speech infrastructure (Exotel/Twilio SIP trunks, Sarvam AI, WhatsApp Business API), connects to clinic EMR rosters, and is restricted to the TRAI-permitted calling window (10:00 AM – 07:00 PM IST). All 23 screenshots are documented in the repository.",
    problem:
      "Indian clinics lose a large share of OPD slots to unconfirmed no-shows, while reception staff spend 3 to 4 hours every morning manually dialing 80 to 120 patients from paper sheets. Late cancellations cannot be re-assigned to waitlisted patients in time, so doctor slots sit empty.",
    solution:
      "An autonomous outbound voice agent running over Twilio/Exotel 8 kHz WebSockets and SIP trunks with target round-trip latency under 450 ms per patient turn (436 ms in console trace), pairing Sarvam AI speech models with deterministic backend tools and strict medical safety guardrails.",
    solutionSteps: [
      "Ingests tomorrow's appointment list from CSV, Excel, or FHIR/ABDM API (name, doctor, slot, preferred language).",
      "Calls each patient inside the TRAI-compliant window (10:00 AM – 07:00 PM IST) with intelligent retries (T, T+2h, T+4h) and DND respect.",
      "Holds a natural vernacular conversation in Hindi, Indian English, Kannada, Marathi, and regional accents with appropriate honorifics.",
      "Confirms, reschedules, or escalates through deterministic backend tools (check_slot, reschedule_slot, escalate_emergency).",
      "Updates the EMR slot status atomically and dispatches a Meta WhatsApp confirmation with clinic map and prep instructions.",
    ],
    highlights: [
      "Multilingual voice agents across Hindi, Indian English, Kannada, and Marathi with regional accents and honorifics",
      "TRAI compliance built in: 10 AM–7 PM IST calling-window gate, DND/NDNC respect, and registered Airtel/Jio/Vi SIP trunks",
      "Clinical safety guardrails: no diagnosis, dosage advice, or lab interpretation; emergency keywords trigger 108 advisory and on-call doctor alert",
      "Compassionate human handoff for anxious callers plus real-time slot re-allocation to waitlisted patients",
      "Multi-tenant isolation across clinic schedules, caller IDs, and encrypted data with Loguru structured JSON audit trails (hashed PII)",
    ],
    postCallLayer: [
      "Call Inspector with diarized transcript & RPC tool execution trace",
      "Live Campaign Dashboard & Excel / EMR patient ingestion",
      "Clinical safety evaluation scoring & hashed-PII Loguru audit logs",
    ],
    stack: ["Sarvam AI", "Pipecat", "FastAPI", "React / TS", "PostgreSQL"],
    architectureLayers: [
      { layer: "Voice AI", tech: "Sarvam AI (Saaras v3 STT, Bulbul v3 TTS, sarvam-105b), Pipecat" },
      { layer: "Telephony", tech: "Exotel, Twilio (8 kHz WebSocket audio & SIP trunking)" },
      { layer: "Backend & DB", tech: "Python, FastAPI, REST APIs, PostgreSQL" },
      { layer: "Frontend", tech: "React, TypeScript (Call Inspector & Live Dashboard)" },
      { layer: "Messaging & Interop", tech: "Meta WhatsApp Business Cloud API, ABDM / HL7 FHIR" },
      { layer: "Hosting & Audit", tech: "AWS Mumbai (ap-south-1, India residency), Loguru JSON" },
    ],
    pipelineSteps: [
      { id: "ingest", label: "Excel / EMR Ingestion", detail: "CSV or FHIR/ABDM sync" },
      { id: "trai", label: "TRAI Scheduler", detail: "10 AM–7 PM · 3 retries" },
      { id: "ws", label: "Telephony Stream", detail: "Exotel / Twilio 8 kHz" },
      { id: "stt", label: "Sarvam Saaras STT", detail: "Vernacular streaming" },
      { id: "llm", label: "LLM + Guardrails", detail: "sarvam-105b · tools" },
      { id: "tts", label: "Sarvam Bulbul TTS", detail: "Warm neural voice" },
      { id: "emr", label: "EMR Sync & WhatsApp", detail: "Atomic + Cloud API" },
    ],
    benchmarks: {
      disclaimer:
        "Simulated 10-clinic pilot study using synthetic appointment queues across North and South Indian clinic profiles. These are engineering benchmarks, not measurements from live clinic operations.",
      items: [
        { label: "Simulated outbound calls", value: "4,200+" },
        { label: "Patient response rate", value: "88.6%" },
        { label: "No-show rate reduction", value: "38% → 8.2%" },
        { label: "EMR sync latency", value: "< 1.2 s" },
        { label: "Cost per resolved call", value: "Rs. 1.84", note: "Projected model" },
      ],
    },
    securityNotes: {
      title: "Compliance & Data Handling",
      items: [
        {
          label: "Telecom Compliance",
          detail: "TRAI commercial calling window enforcement (10:00 AM – 07:00 PM IST), DND/NDNC respect, and registered SIP trunks.",
        },
        {
          label: "India Data Residency",
          detail: "Audio processing, LLM inference, and EMR sync workers run in AWS Mumbai (ap-south-1).",
        },
        {
          label: "Security Controls",
          detail: "AES-256 at rest, TLS 1.3 in transit, RBAC, hashed PII in Loguru logs, and automated session timeouts (follows HIPAA and SOC 2 principles; formal certification on roadmap).",
        },
      ],
    },
    liveDemoUrl:
      "https://github.com/PandeySunny/Care-Voice-360#project-status-in-production-live-demo-not-public",
    liveDemoLabel: "23 Platform Screenshots",
    liveDemoIsTodo: false,
    githubUrl: "https://github.com/PandeySunny/Care-Voice-360",
    githubLabel: "GitHub",
    visualType: "carevoice",
  },
  {
    id: "rag-pipeline",
    slug: "rag-pipeline",
    index: "02",
    title: "DocMind Pro (RAG Studio)",
    subtitle: "Enterprise Document Intelligence & Private Knowledge Assistant",
    outcomeHeadline:
      "Full-stack RAG platform with cryptographic session isolation, local TF-IDF cosine similarity grounding, multi-provider LLM synthesis (plus 100% offline context mode), and zero-retention auto-purge.",
    problem:
      "Teams need fast conversational search and verifiable answers across mixed private files (.pdf, .docx, .txt, .md, .csv, .json) without data leaking across users or persisting on servers after a session ends.",
    solution:
      "Engineered an asynchronous FastAPI backend and a React 18 + Vite web application featuring cryptographic X-Session-ID isolation, sliding-window chunking, scikit-learn TF-IDF vector indexing with cosine similarity match scoring (0–100%), and an ephemeral zero-retention lifecycle.",
    solutionSteps: [
      "Assigns each browser tab a cryptographic session_id (crypto.randomUUID() in sessionStorage) passed via X-Session-ID.",
      "Extracts and parses .pdf (PyPDF2), .docx (python-docx), .txt, .md, .csv, and .json documents with token-aware sliding-window overlap chunking.",
      "Builds session-scoped scikit-learn TF-IDF matrices and computes NumPy cosine similarity (0–100% match scores) locally with zero external API keys.",
      "Generates grounded answers via Groq (Llama-3-70B / 8B), OpenAI (GPT-4o / GPT-3.5), Anthropic (Claude 3.5 Sonnet), or 100% offline Context-Only mode.",
      "Displays an interactive citation drawer with exact source file, chunk index, similarity bar, and excerpt previews—then wipes everything via manual reset, 2h TTL sweeper, or shutdown purge.",
    ],
    highlights: [
      "Multi-tenant X-Session-ID isolation scoping SQLite metadata rows and TF-IDF matrices strictly per client",
      "Ephemeral zero-retention lifecycle: one-click POST /session/reset wipe, background >2h TTL daemon, and shutdown cleanup",
      "100% offline core pipeline: upload, chunking, TF-IDF indexing, cosine retrieval, and Context-Only QA need no API key",
      "Verifiable source citations drawer with exact file source, chunk index, similarity score bar, and excerpt preview",
      "Dual-theme React 18 + Vite UI with real-time vector stats, document search filter, markdown renderer, and code copy",
    ],
    stack: ["FastAPI", "Python 3.11", "scikit-learn", "SQLite3", "React 18 / Vite"],
    architectureLayers: [
      { layer: "Backend & Routing", tech: "Python 3.11+, FastAPI, Uvicorn (async lifespan & X-Session-ID)" },
      { layer: "Vector & Scoring", tech: "scikit-learn (TfidfVectorizer), NumPy (cosine similarity 0–100%)" },
      { layer: "Document Parsers", tech: "PyPDF2, python-docx, native TXT / MD / CSV / JSON splitters" },
      { layer: "Metadata Store", tech: "SQLite3 (session-indexed) + daemon TTL & shutdown sweeper" },
      { layer: "LLM Orchestration", tech: "Groq, OpenAI, Anthropic (Claude 3.5 Sonnet), or Offline Context-Only" },
      { layer: "Frontend UI", tech: "React 18, Vite 5, custom CSS dual-theme system, markdown renderer" },
    ],
    pipelineSteps: [
      { id: "parse", label: "Multi-Format Parse", detail: "PDF · DOCX · CSV · JSON" },
      { id: "chunk", label: "Sliding Window", detail: "Overlap text chunks" },
      { id: "tfidf", label: "TF-IDF Matrix", detail: "scikit-learn · session" },
      { id: "cosine", label: "Cosine Search", detail: "NumPy · 0–100% score" },
      { id: "llm", label: "LLM / Offline QA", detail: "Groq · OpenAI · Claude" },
      { id: "cite", label: "Cited Response", detail: "Chunks + excerpts" },
    ],
    securityNotes: {
      title: "Multi-Tenant Privacy & Offline Capability",
      items: [
        {
          label: "Session Isolation",
          detail: "Cryptographic X-Session-ID partitions SQLite rows and TF-IDF vector spaces so sessions cannot view or query other users' documents.",
        },
        {
          label: "Zero-Retention Lifecycle",
          detail: "One-click 'Purge & Reset Session' (POST /session/reset), background TTL cleaner after 2h inactivity, and FastAPI shutdown wipe of data/uploads/.",
        },
        {
          label: "Offline vs. Cloud Matrix",
          detail: "Document parsing, chunking, TF-IDF indexing, cosine similarity search, and Context-Only QA execute 100% locally without external API keys.",
        },
      ],
    },
    liveDemoUrl:
      "https://github.com/PandeySunny/RAG-Pipeline-Document-Intelligence-System",
    liveDemoLabel: "Core Pipeline Repo",
    liveDemoIsTodo: false,
    githubUrl: "https://github.com/PandeySunny/RAG-DocMind-Pro",
    githubLabel: "GitHub",
    visualType: "rag",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "opulence",
    role: "AI & Automation Engineer",
    company: "Opulence Business Solutions Pvt. Ltd.",
    period: "08/2026 – 09/2026",
    location: "Ahmedabad",
    impacts: [
      "Turned partner company requirements into full-stack recruitment ERP and CRM web applications.",
      "Built Claude-API RAG chatbots over organizational information backed by Supabase.",
      "Used AI-assisted development workflows with Claude Code and OpenAI Codex.",
    ],
    tags: [
      "Gen AI",
      "Automation",
      "n8n",
      "Supabase",
      "Claude Code",
      "Codex",
      "LangChain",
    ],
  },
  {
    id: "qspiders",
    role: "Data Science Trainee",
    company: "QSpiders",
    period: "12/2025 – 04/2026",
    location: "Ahmedabad",
    impacts: [
      "Completed end-to-end data science lifecycle training: acquisition, cleaning, modeling, evaluation, and deployment readiness.",
      "Wrote complex SQL queries across relational databases and built Python EDA pipelines.",
    ],
    tags: ["Python", "SQL", "EDA", "Scikit-learn"],
  },
  {
    id: "blue-planet",
    role: "Data Analyst Intern",
    company: "Blue Planet InfoSolutions",
    period: "04/2025 – 10/2025",
    location: "Remote",
    impacts: [
      "Built and maintained 5–10 Power BI dashboards weekly covering ETL, data cleaning, and KPI analysis.",
      "Gathered reporting requirements directly from HR and senior leadership including the CEO.",
    ],
    tags: [
      "Power BI",
      "Advanced Excel",
      "ETL",
      "Power Query",
      "Data Analysis",
    ],
  },
];

export const CAPABILITY_COLUMNS: CapabilityColumn[] = [
  {
    id: "build-ai",
    label: "Build AI",
    skills: [
      { name: "Gen AI", usage: "Production generative AI systems for multilingual voice and private document workflows." },
      { name: "LLM", usage: "Multi-provider orchestration (Groq, OpenAI, Anthropic, Sarvam) with deterministic tool guardrails." },
      { name: "Python", usage: "Core language for FastAPI services, voice agents, and ML pipelines." },
      { name: "FastAPI", usage: "Async REST APIs and WebSocket servers for RAG and voice telemetry." },
      { name: "LangChain", usage: "Document loaders, text splitters, and retrieval orchestration." },
      { name: "Embeddings", usage: "Dense vector representation for semantic search across docs." },
      { name: "ChromaDB", usage: "Local and session-scoped vector indexing with cosine similarity." },
      { name: "RAG", usage: "Grounded multi-format retrieval with citations and match scores." },
      { name: "Pipecat", usage: "Real-time bidirectional voice frame pipeline for telephony bots." },
      { name: "Sarvam API", usage: "Indian-language STT (saaras:v3), LLM (sarvam-105b), and TTS (bulbul:v3)." },
      { name: "Claude API", usage: "Organizational RAG assistants and structured reasoning tasks." },
      { name: "Claude Code", usage: "Agentic planning, refactoring, and full-stack feature delivery." },
      { name: "OpenAI Codex", usage: "Workflow planning and structured code generation." },
    ],
  },
  {
    id: "full-stack",
    label: "Full stack",
    skills: [
      { name: "React", usage: "Interactive web consoles, RAG chat UIs, and clinic dashboards." },
      { name: "TypeScript", usage: "End-to-end type safety across UI components and API contracts." },
      { name: "Supabase", usage: "Managed Postgres, authentication, and backend APIs for client apps." },
      { name: "PostgreSQL", usage: "Multi-tenant clinic schemas, appointment slots, and call logs." },
      { name: "MySQL", usage: "Relational querying, joins, and structured analytics datasets." },
      { name: "REST APIs", usage: "Asynchronous client-server endpoints with clean session isolation." },
    ],
  },
  {
    id: "automate",
    label: "Automate",
    skills: [
      { name: "n8n", usage: "Workflow orchestration linking webhooks, LLMs, and business tools." },
      { name: "Google SDK", usage: "Programmatic integrations across Google services and APIs." },
      { name: "Twilio/Exotel WebSockets", usage: "8 kHz live audio streaming for autonomous phone calls." },
    ],
  },
  {
    id: "data-bi",
    label: "Data & BI",
    skills: [
      { name: "SQL", usage: "Complex joins, aggregations, and extraction for reporting & EDA." },
      { name: "Pandas", usage: "Tabular cleaning, Excel ingestion, and exploratory pipelines." },
      { name: "NumPy", usage: "Numerical operations, vector math, and similarity scoring." },
      { name: "Scikit-learn", usage: "Predictive modeling, clustering, and preprocessing pipelines." },
      { name: "Power BI", usage: "5–10 weekly executive KPI dashboards delivered to HR & CEO." },
      { name: "Advanced Excel", usage: "Operational reporting, reconciliation, and structured ingestion." },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "google-da",
    title: "Google Data Analytics",
    issuer: "Google · Jul 2025",
  },
  {
    id: "aws-cloud",
    title: "AWS Academy Graduate",
    issuer: "87.63% · Intro to Cloud",
  },
  {
    id: "ibm-python",
    title: "IBM Python for Data Science",
    issuer: "IBM",
  },
];

export const CONTACT_CONTENT = {
  eyebrow: "06 / CONTACT",
  headline: "Let's build something people actually use.",
  subtext:
    "Open to AI Engineer, Automation, and Data roles—and available to relocate. Send a note below or reach out directly.",
  formspreeEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "",
};
