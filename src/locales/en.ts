export const en = {
  experience: {
    title: "Experience",
    present: "Present",
    tools: {
      label: "ReAct agent in the center, five tool groups orbiting it",
      caption: "For each question the agent picks its own tools, reads the results and repeats until it has an answer, a chart, a report or an updated record.",
      notes: {
        text2sql: "metrics, filter, lookup",
        rag: "company knowledge",
        crud: "create, edit, delete records",
        mcp: "per-request tools",
        schema: "loaded only when needed",
      },
    },
    jobs: {
      cmc: {
        projects: {
          legal: {
            name: "C.AI Legal – Legal Search",
            summary: "Helping build and optimize a search engine for Vietnamese legal documents: legislation, drafts, court judgments and precedents. Hybrid search combining BM25 with vector search, merged with RRF.",
            bullets: [
              "Built server-side pagination and two-phase highlighting: rank everything first, then highlight only the page being viewed. Internal benchmark at 50 concurrent users: **p50 down 47%** (3.7s → 2.0s), **throughput up 37%**.",
              "**Cut response size by 92%** for content queries (page 20 of a 250-document set), with results checked against the old flow by golden tests.",
              "Vietnamese query processing: context-aware diacritic restoration, i/y spelling variants. On a 613-query set, queries keeping correct diacritics rose from **571 to 586**.",
              "Added title search for judgments and precedents; fixed the document number and issuing level filters.",
              "Expanded the search evaluation set by 75 cases to **1,156 cases**, with Precision@5, NDCG@5 and MRR@10.",
            ],
          },
        },
      },
      oneoffice: {
        projects: {
          assistant: {
            name: "1Assistant",
            summary: "An AI agent that answers questions and acts directly on the 1Office ERP, peaking at 4,700+ users in 09/2026.",
            bullets: [
              "Built **10+ tools** and a mechanism that attaches tools dynamically per request. Reporting runs in its own sub-graph: the LLM plans queries over multi-page data fetched in parallel.",
              "Designed flows to look up, aggregate, chart and create/edit/delete records across **10+ modules**: HR, timekeeping, payroll, projects, CRM, finance, inventory.",
              "Optimized context: Dynamic Tool Selection, On-demand Schema Loading, Document Reranking; large outputs become paginated artifacts.",
              "Wrote **140+ unit tests** and a bench of **107 scenarios** scoring trajectories combined with an LLM judge, tracked with Langfuse.",
            ],
          },
          platform: {
            name: "1Office AI Agent platform",
            summary: "8 agents for Q&A, form filling, application review, meetings, recruitment and payroll. Has served 17,000+ users at 1,100+ businesses with 480,000+ runs.",
            bullets: [
              "**1AI FORM:** OCR and LLM structured extraction read ID cards, CVs and scans to fill forms; masks PII and detects prompt injection via hidden text. After 2 weeks: **250 users at 174 businesses**.",
              "Version 2 reads **72/72 fields** correctly on the sample set (v1: 68/72) and creates a profile from a CV **55% faster**.",
              "**Monitor:** reviews requests against company policy, **116,000+ runs**; the summary appears after about 10s instead of 70s.",
              "RAG for e-contract review: kNN + BM25, reranker, then an LLM grader.",
            ],
          },
        },
      },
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
    title: "Personal and freelance projects",
    items: {
      ccgram: {
        summary: "A harness that orchestrates AI coding agents over Telegram and the web. An orchestrator agent plans, delegates to Claude/Codex workers, then checks their results against the real git diff.",
        bullets: [
          "**43 MCP tools**, each worker runs in its own git worktree, with budgets and a review step.",
          "Per-worker permissions; the OS sandbox blocks 18 credential paths.",
          "Own coding agent on an OpenAI-compatible API; memory shared between Claude and Codex.",
          "10 security audit agents running in parallel; the test suite grew from 4,374 to **8,500+**.",
        ],
      },
      disciplineqr: { summary: "School discipline management with QR codes, with an AI lookup assistant." },
      text2sql: { summary: "Ask your data in Vietnamese and get report dashboards generated automatically." },
      enjoyreading: { summary: "E-commerce website with an advisory chatbot and behavior-based recommendations." },
      resumeparser: { summary: "Reads PDF CVs, structures the profiles and ranks candidates." },
    },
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
