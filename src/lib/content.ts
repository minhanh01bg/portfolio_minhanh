/** Dữ liệu không phụ thuộc ngôn ngữ; chữ song ngữ nằm trong src/locales theo cùng id. */
export const profile = {
  name: "Vũ Minh Anh",
  email: "vu.anh147852@gmail.com",
  github: "https://github.com/minhanh01bg",
  linkedin: "https://www.linkedin.com/in/minh-anh-vu-a02868194",
};

export type ProjectData = {
  /** Khóa của phần chữ trong dict.experience.jobs.<job>.projects. */
  id: string;
  href?: string;
  tech?: string;
  /** Dự án có sơ đồ hệ công cụ quay quanh agent. */
  tools?: boolean;
};

export type JobData = {
  id: "cmc" | "oneoffice" | "physcode" | "hyperlogy" | "aisoft";
  company: string;
  role: string;
  from: string;
  /** null: đang làm. */
  to: string | null;
  /** Vị trí ngang (px) của ngôi sao trên chòm sao sự nghiệp. */
  x: number;
  projects: ProjectData[];
  /** Dự án gập trong <details>. */
  more?: ProjectData[];
};

/** Năm nhóm công cụ của 1Assistant; chú thích nằm ở dict.experience.tools.notes. */
export const toolGroups = [
  { id: "text2sql", name: "Text-to-SQL", color: "#9cc4ff" },
  { id: "rag", name: "RAG", color: "#7fe0d2" },
  { id: "crud", name: "CRUD", color: "#ffb48a" },
  { id: "mcp", name: "MCP", color: "#e9dcc0" },
  { id: "schema", name: "Schema", color: "#b9c3d8" },
] as const;

export const jobs: JobData[] = [
  {
    id: "cmc",
    company: "CMC AIX",
    role: "AI Engineer",
    from: "12/2026",
    to: null,
    x: 62,
    projects: [{ id: "legal", tech: "Python, FastAPI, Elasticsearch, Milvus, Redis, GitLab CI" }],
  },
  {
    id: "oneoffice",
    company: "1Office",
    role: "AI Engineer",
    from: "12/2025",
    to: "12/2026",
    x: 14,
    projects: [
      {
        id: "assistant",
        tech: "LangGraph, ReAct, JSON Schema, MCP, OpenAI Responses API, Gemini, MongoDB, Redis, Langfuse",
        tools: true,
      },
      {
        id: "platform",
        tech: "LangGraph, MCP, Gemini, OCR, Elasticsearch, Redis, Langfuse, PHP, JavaScript",
      },
    ],
  },
  {
    id: "physcode",
    company: "Physcode",
    role: "ML/AI Engineer",
    from: "09/2024",
    to: "12/2025",
    x: 84,
    projects: [
      {
        id: "chatbot",
        href: "https://chatboz.com",
        tech: "FastAPI, LangGraph, Qdrant, FAISS, Whisper, WebSocket, MongoDB, LangSmith, Docker",
      },
    ],
    more: [
      {
        id: "mosyne",
        href: "https://mosyne.ai",
        tech: "Stable Diffusion, FLUX.1, ComfyUI, RunPod serverless, FastAPI, LangChain, AWS S3",
      },
      { id: "eduprompt" },
    ],
  },
  {
    id: "hyperlogy",
    company: "Hyperlogy",
    role: "AI Engineer",
    from: "11/2023",
    to: "09/2024",
    x: 24,
    projects: [{ id: "attendance", tech: "OpenCV, ArcFace, OnnxRuntime, TensorRT" }],
    more: [{ id: "ekyc" }],
  },
  {
    id: "aisoft",
    company: "AI Soft",
    role: "AI Engineer",
    from: "09/2022",
    to: "11/2023",
    x: 100,
    projects: [{ id: "admissions", tech: "Rasa, PhoBERT, FastAPI" }],
    more: [{ id: "iot" }, { id: "llmeval" }],
  },
];

export const featuredProject = {
  name: "ccgram edition",
  from: "09/2026",
  tech: "Python asyncio, MCP, bubblewrap, SQLite FTS5, React, TypeScript",
  image: "/space/p0.webp",
};

/** Mô tả nằm ở dict.projects.items theo cùng id. */
export const sideProjects = [
  {
    id: "disciplineqr",
    name: "Discipline QR",
    href: "https://disciplineqrhht.com",
    tech: "Next.js, FastAPI",
    image: "/space/p1.webp",
  },
  {
    id: "text2sql",
    name: "Chatbot Text2SQL",
    href: null,
    tech: "LangChain, FastAPI, PostgreSQL",
    image: "/space/p2.webp",
  },
  {
    id: "enjoyreading",
    name: "Enjoy Reading",
    href: null,
    tech: "FastAPI, LangChain, PostgreSQL",
    image: "/space/p3.webp",
  },
  {
    id: "resumeparser",
    name: "AI Resume Parser",
    href: null,
    tech: "LangChain, FastAPI, PostgreSQL",
    image: "/space/p4.webp",
  },
] as const;

export const phone = { label: "0877 829 956", href: "tel:+84877829956" };

/** Nhãn nhóm nằm ở dict.skills.groups theo cùng id. */
export const skillGroups = [
  { id: "ai", items: "AI Agent, RAG, Text-to-SQL, OCR, Prompt Engineering, LLM evaluation, Fine-tuning" },
  {
    id: "programming",
    items: "Python (FastAPI, asyncio, Django/Flask), LangChain/LangGraph, PHP, JavaScript, C++",
  },
  { id: "data", items: "PostgreSQL, MongoDB, Redis, Elasticsearch, Milvus, Qdrant, Kafka, Docker, GCP, AWS" },
  { id: "models", items: "OpenAI, Gemini, vLLM, Ollama, Unsloth, LLaMA Factory, Langfuse, LangSmith" },
  { id: "process", items: "Git/GitLab CI, Agile/Scrum, Code Review" },
] as const;

export const certificates = [
  { date: "03/2026", name: "JavaScript Advanced Certificate" },
  { date: "10/2025", name: "Ubuntu with WSL Certificate" },
];
