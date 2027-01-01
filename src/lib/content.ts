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
};

export type JobData = {
  id: "physcode" | "hyperlogy" | "aisoft";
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

export const jobs: JobData[] = [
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
