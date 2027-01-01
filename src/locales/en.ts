export const en = {
  experience: {
    title: "Experience",
    present: "Present",
    jobs: {
      physcode: {
        more: "Mosyne AI and Eduprompt",
        projects: {
          chatbot: {
            name: "AI Chatbot Platform",
            summary: "Multilingual chatbot platform for businesses, multi-tenant Agentic RAG.",
            bullets: [
              "Hybrid retrieval (vector + BM25, RRF) combined with LLM listwise reranking: **90% less context** sent to the LLM, context precision up about 60%.",
              "Built a RAGAS evaluation set of 2,600+ documents and 250 questions to compare 10 configurations: faithfulness **0.66 → 0.90**.",
              "Intent router, guardrails, real-time voice STT/TTS, per-tenant quotas; serves **more than 1,000 concurrent users**.",
            ],
          },
          mosyne: {
            name: "Mosyne AI",
            summary: "Image editing platform: text-to-image, inpainting, background removal, upscaling.",
            bullets: [
              "Asynchronous inference through ComfyUI on autoscaling RunPod: **thousands of image generation requests per day**, error rate below 1%.",
            ],
          },
          eduprompt: {
            name: "Eduprompt",
            summary: "A tool that teaches prompt writing: students recreate a sample image and the system scores it by CLIP embedding similarity.",
          },
        },
      },
      hyperlogy: {
        more: "AI eKYC for banking",
        projects: {
          attendance: {
            name: "Real-time face recognition attendance",
            bullets: [
              "Face detection, alignment and recognition pipeline: **over 99% accuracy** on internal data.",
              "Reached **over 60 FPS per camera stream** on edge devices; one-shot enrollment cut registration time by 90%.",
            ],
          },
          ekyc: {
            summary: "Face verification, liveness detection and ID document OCR in the account opening flow, cutting manual review work by 55%.",
          },
        },
      },
      aisoft: {
        more: "AI KC IoT and LLM Evaluation",
        projects: {
          admissions: {
            name: "AI admissions advisory chatbot",
            bullets: [
              "Handled **thousands of questions per month** during admissions season on Messenger and the website.",
              "Trained PhoBERT on more than 300,000 samples, **F1 above 90%**; automated retraining cut operating effort by more than 70%.",
            ],
          },
          iot: {
            name: "AI KC IoT",
            summary: "IoT attack detection (DDoS, port scanning, brute-force), 98.4% accuracy across 4 attack groups.",
          },
          llmeval: {
            name: "LLM Evaluation",
            summary: "Golden dataset and automated test suite to compare quality across model versions.",
          },
        },
      },
    },
  },
  education: {
    tag: "Education",
    title: "Grounded in computer science fundamentals",
    description: "Strong algorithmic thinking plus practical experience make it easy for me to collaborate with research, data, and product teams alike.",
    focusLabel: "Focus",
    items: [
      {
        degree: "B.Eng Information Technology",
        institution: "PTIT",
        period: "2019 — 2024",
        focus: "Specialized in AI systems, distributed computing, and data platforms."
      }
    ],
    certTag: "Certification",
    viewPdf: "View PDF ↗",
    digitalCredentials: "Digital Credentials",
    certificates: [
      {
        title: "Algorithm & Data Structure",
        issuer: "Samsung",
        description: "Advanced graph theory, optimization, and large-scale problem solving. (2020 — 2021)"
      },
      {
        title: "Ubuntu with WSL",
        issuer: "Canonical",
        description: "Official Ubuntu certification covering WSL setup, Linux tooling, and cross-platform developer environments."
      },
      {
        title: "JavaScript Advanced",
        issuer: "F8",
        description: "Advanced JavaScript certification covering asynchronous programming, ES6+, DOM manipulation, and performance optimization."
      }
    ]
  },
  projects: {
    tag: "Creative Portfolio",
    title: "Personal side projects",
    description: "Exploration of AI capabilities through independent builds, experimental tools, and open-source contributions.",
    moreBuilds: "More builds & experiments",
    footer: "Interested in the architecture behind these? I'm always open to discussing technical trade-offs and design decisions.",
    items: [
      {
        title: "Enjoy reading – E-commerce web integrated with AI Chatbot",
        description: "Developed an e-commerce platform integrated with AI product recommendations and an AI consultation chatbot. Built the backend with FastAPI, designed the PostgreSQL database, and implemented APIs for the entire system. Deployed AI recommendation engine driven by user profiling.",
        impact: "Delivered highly intelligent, personalized shopping and conversational experiences."
      },
      {
        title: "AI Resume Parser",
        description: "LLM pipeline that ingests PDFs, structures candidate profiles, and ranks via bespoke evaluation loops.",
        impact: "Cuts recruiter triage time by 70%."
      }
    ]
  },
  contact: {
    tag: "Contact",
    title: "Let’s build something together",
    description: "Prefer a quick call, async brief, or dropping me a note? Pick the channel that fits and we can dive into roadmaps, scoping, or demos.",
    tap: "Tap to connect",
    messageTag: "Message",
    messageTitle: "Tell me about your idea",
    messageDesc: "Response within 24h weekdays.",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    nameReq: "Name is required",
    emailReq: "Email is required",
    emailInvalid: "Invalid email address",
    messageReq: "Message is required",
    sending: "Sending...",
    sendBtn: "Send message",
    success: "Message sent successfully!"
  },
  header: {
    navLabel: "Main navigation",
    switchLabel: "Switch language",
    nav: {
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      education: "Education",
      contact: "Contact",
    },
  },
  hero: {
    lead: "AI Engineer in Hanoi. I build AI agents that work on enterprise data, RAG, Text-to-SQL and legal document search, from prototype to production.",
    portraitAlt: "Portrait of Vũ Minh Anh",
  }
};
