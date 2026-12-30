/**
 * Single source of truth for Ayush Prajapat's portfolio.
 * Edit this file to update identity, hero timeline copy, stats, expertise,
 * featured projects, roadmap stages, skills, or contact links.
 */

export const site = {
  name: "Ayush Prajapat",
  brandMark: "AYUSH",
  role: "AI & Full-Stack Engineer",
  location: "Vadodara, India",
  regionLabel: "Vadodara, India · Remote",
  education: "B.Tech CSE (AI Specialization), Class of 2027 · Parul University",
  availability: "Open to opportunities",
  email: "ayushprajapatujjain@gmail.com",
  github: "https://github.com/AyushPrajapattt",
  githubHandle: "github.com/AyushPrajapattt",
  portfolio: "https://ayushprajapattt.github.io/Portfolio/",
  linkedin: "https://linkedin.com/in/ayush-prajapat-a5530527a",
  linkedinHandle: "linkedin.com/in/ayush-prajapat-a5530527a",
  avatar: "/images/avatar.jpg",
} as const;

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Projects", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export interface HeroPhase {
  range: [number, number];
  line1: string;
  line2: string;
  eyebrow: string;
  description: string;
}

export const heroPhases: HeroPhase[] = [
  {
    range: [0, 0.36],
    line1: "Creative",
    line2: "Developer",
    eyebrow: "// TURNING IDEAS INTO REALITY",
    description:
      "CSE (AI) Student | Building AI agents & backend systems | Learning DSA, Linux & open source | B.Tech '27",
  },
  {
    range: [0.36, 0.72],
    line1: "AI Agent",
    line2: "Engineer",
    eyebrow: "// AGENTIC WORKFLOWS & RAG",
    description:
      "Designing LangGraph pipelines, hybrid retrieval systems, MCP tooling, and verified AI applications.",
  },
  {
    range: [0.72, 1.01],
    line1: "Full-Stack",
    line2: "Builder",
    eyebrow: "// SHIPPING IN PUBLIC",
    description:
      "20 public repositories on GitHub — from collaborative real-time apps to practical automation systems.",
  },
];

export const aboutStatement =
  "I'm Ayush Prajapat, a Computer Science Engineering student specialising in Artificial Intelligence at Parul University in Vadodara, India. I focus on AI Agent Development, Generative AI, backend engineering, open source, and building practical software systems that ship cleanly.";

export interface StatItem {
  value: number;
  label: string;
  suffix?: string;
}

export const stats: StatItem[] = [
  { value: 20, label: "PUBLIC REPOSITORIES" },
  { value: 18, label: "ORIGINAL PROJECTS" },
  { value: 7, label: "FEATURED SYSTEMS" },
  { value: 2027, label: "B.TECH CSE (AI)" },
];

export interface ExpertiseItem {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export const expertiseItems: ExpertiseItem[] = [
  {
    index: "01 / 05",
    title: "AI Agent Development",
    description:
      "Multi-step agentic workflows using LangGraph, tool calling, deterministic verification, and persistent context via Neo4j & MCP.",
    tags: ["LangGraph", "MCP", "Neo4j"],
  },
  {
    index: "02 / 05",
    title: "Generative AI & RAG",
    description:
      "Grounded retrieval systems combining hybrid BM25 + pgvector / FAISS search, Gemini API synthesis, and RAGAS evaluation harnesses.",
    tags: ["LangChain", "FAISS", "pgvector"],
  },
  {
    index: "03 / 05",
    title: "Backend Development",
    description:
      "Structured REST APIs, real-time WebSocket services, authentication, database modeling, and Dockerized deployments.",
    tags: ["FastAPI", "Node.js", "PostgreSQL"],
  },
  {
    index: "04 / 05",
    title: "Full-Stack Development",
    description:
      "Responsive React and Next.js interfaces paired with TypeScript, live collaboration tooling, and maintainable component systems.",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    index: "05 / 05",
    title: "AI Automation",
    description:
      "Production-ready n8n workflow templates connecting webhooks, LLM enrichment, CRM upsert logic, and instant team alerting.",
    tags: ["n8n", "Webhooks", "REST APIs"],
  },
];

export interface ProjectItem {
  id: string;
  index: string;
  monogram: string;
  title: string;
  slug: string;
  primaryLang: string;
  accent: string;
  description: string;
  tech: string[];
  thumbnail: string;
  githubUrl?: string;
  liveUrl?: string;
  status?: "LIVE" | "WIP" | "PRIVATE";
}

export const featuredProjects: ProjectItem[] = [
  {
    id: "engineering-memory",
    index: "// PROJECT 01",
    monogram: "EM",
    title: "Engineering Memory",
    slug: "engineering-memory",
    primaryLang: "Python",
    accent: "#6d5efc",
    description:
      "Agentic engineering knowledge system connecting ADRs, PRs, and architecture docs inside a persistent Neo4j graph queried via LangGraph, MCP, and FastAPI.",
    tech: ["LangGraph", "Neo4j", "MCP", "FastAPI", "Agentic AI"],
    thumbnail: "/projects/engineering-memory.png",
    status: "PRIVATE",
  },
  {
    id: "codesuu",
    index: "// PROJECT 02",
    monogram: "Co",
    title: "Codesuu",
    slug: "codesuu",
    primaryLang: "TypeScript",
    accent: "#3178c6",
    description:
      "Real-time collaborative coding and technical interview platform with a Monaco editor, multi-file sync, browser code execution, video meetings, chat, and AI-assisted moderation.",
    tech: ["React.js", "TypeScript", "Node.js", "Socket.io", "WebRTC", "Docker"],
    thumbnail: "/projects/codesuu.png",
    githubUrl: "https://github.com/AyushPrajapattt/codesuu",
    liveUrl: "https://codesuu.tech/",
    status: "LIVE",
  },
  {
    id: "documind",
    index: "// PROJECT 03",
    monogram: "DM",
    title: "DocuMind",
    slug: "documind",
    primaryLang: "Python",
    accent: "#10b981",
    description:
      "Practical exploration of RAG architecture for document Q&A, covering semantic chunking, FAISS vector retrieval, prompt engineering, and Gemini API synthesis.",
    tech: ["Python", "LangChain", "Gemini API", "FAISS", "FastAPI"],
    thumbnail: "/projects/documind.png",
    githubUrl: "https://github.com/AyushPrajapattt/documind",
  },
  {
    id: "resolvedesk-ai",
    index: "// PROJECT 04",
    monogram: "RD",
    title: "ResolveDesk AI",
    slug: "resolvedesk-ai",
    primaryLang: "Python",
    accent: "#3572A5",
    description:
      "Human-in-the-loop AI support & triage copilot featuring a 3-stage LangGraph pipeline (retrieve → draft → verify), hybrid BM25 + pgvector retrieval, and RAGAS evaluation.",
    tech: ["Next.js", "FastAPI", "LangGraph", "BM25 + pgvector", "RAGAS"],
    thumbnail: "/projects/resolvedesk-ai.png",
    githubUrl: "https://github.com/AyushPrajapattt/resolvedesk-ai",
  },
  {
    id: "generative-ai-learning-hub",
    index: "// PROJECT 05",
    monogram: "GH",
    title: "Generative AI Learning Hub",
    slug: "generative-ai-learning-hub",
    primaryLang: "GenAI",
    accent: "#0e8d51",
    description:
      "Source-grounded Generative AI learning hub created with Google NotebookLM across 8 structured modules — from neural networks and Transformers to RAG and AI agents.",
    tech: ["Google NotebookLM", "Transformers", "Prompting", "RAG", "AI Agents"],
    thumbnail: "/projects/generative-ai-learning-hub.png",
    githubUrl: "https://github.com/AyushPrajapattt/generative-ai-learning-hub",
  },
  {
    id: "n8n-ai-automation-workflows",
    index: "// PROJECT 06",
    monogram: "N8",
    title: "n8n AI Automation Workflows",
    slug: "n8n-ai-automation-workflows",
    primaryLang: "Automation",
    accent: "#5b3bf6",
    description:
      "Production-ready n8n templates automating inbound webhook lead intake, LLM intent scoring (1–100), conditional HubSpot/Pipedrive CRM sync, and instant Slack alerts.",
    tech: ["n8n", "Webhooks", "REST APIs", "OpenAI / Claude", "CRM & Slack"],
    thumbnail: "/projects/n8n-ai-automation-workflows.png",
    githubUrl: "https://github.com/AyushPrajapattt/n8n-ai-automation-workflows",
  },
  {
    id: "hackfront-collab-workspace",
    index: "// PROJECT 07",
    monogram: "HF",
    title: "Hackfront Collaborative Workspace",
    slug: "hackfront-collab-workspace",
    primaryLang: "Workspace",
    accent: "#f59e0b",
    description:
      "AI-powered collaborative developer workspace initiative for Hackfront India, focused on real-time team engineering and AI-assisted building.",
    tech: ["AI Workspace", "Real-Time Collab", "Developer Tools"],
    thumbnail: "/projects/hackfront-collab-workspace.png",
    githubUrl: "https://github.com/AyushPrajapattt/hackfront-collab-workspace",
    status: "WIP",
  },
];

export interface RoadmapStage {
  stage: string;
  title: string;
  period: string;
  summary: string;
  chips: string[];
}

export const roadmapStages: RoadmapStage[] = [
  {
    stage: "STAGE 01",
    title: "CS Foundations",
    period: "2023 – 2024",
    summary: "Strong fundamentals in programming, DSA, problem-solving, and Linux workflows.",
    chips: ["C / C++", "Java", "DSA", "Linux"],
  },
  {
    stage: "STAGE 02",
    title: "Full-Stack & APIs",
    period: "2024 – 2025",
    summary: "Shipping interactive React/Next.js apps backed by Node.js, FastAPI, and SQL/NoSQL stores.",
    chips: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL"],
  },
  {
    stage: "STAGE 03",
    title: "Applied AI & RAG",
    period: "2025 – 2026",
    summary: "Building retrieval-augmented applications, safety evaluations, and n8n LLM automations.",
    chips: ["LangChain", "FAISS", "pgvector", "n8n"],
  },
  {
    stage: "STAGE 04",
    title: "Agentic Systems & OSS",
    period: "2026 – 2027",
    summary: "Graph-backed agents, MCP servers, RAGAS evaluation harnesses, and open-source contributions.",
    chips: ["LangGraph", "Neo4j", "MCP", "LedgerKB"],
  },
];

export interface SkillGroup {
  category: string;
  icon: "code" | "cpu" | "layers" | "workflow";
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    icon: "code",
    items: ["Python", "TypeScript", "JavaScript", "Java", "C", "C++", "HTML5", "CSS3", "SQL"],
  },
  {
    category: "AI, Agents & RAG",
    icon: "cpu",
    items: [
      "LangGraph",
      "LangChain",
      "MCP",
      "Gemini API",
      "OpenAI / Claude",
      "FAISS",
      "pgvector",
      "BM25",
      "RAGAS",
      "scikit-learn",
    ],
  },
  {
    category: "Web & Backend",
    icon: "layers",
    items: [
      "Next.js",
      "React.js",
      "FastAPI",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "WebRTC",
      "REST APIs",
      "Tailwind CSS",
    ],
  },
  {
    category: "Data, Automation & Infra",
    icon: "workflow",
    items: [
      "Neo4j",
      "PostgreSQL",
      "MongoDB",
      "SQLite",
      "Docker",
      "n8n",
      "Git & GitHub",
      "GitHub Actions",
      "Linux / Bash",
    ],
  },
];
