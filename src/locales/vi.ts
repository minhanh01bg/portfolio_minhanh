import { en } from './en';

export const vi: typeof en = {
  experience: {
    title: "Kinh nghiệm",
    present: "Hiện tại",
    tools: {
      label: "ReAct agent ở giữa, năm nhóm công cụ quay quanh",
      caption: "Với mỗi câu hỏi, agent tự chọn công cụ, đọc kết quả rồi lặp lại cho tới khi có câu trả lời, biểu đồ, báo cáo hoặc bản ghi được cập nhật.",
      notes: {
        text2sql: "số liệu, filter, lookup",
        rag: "tri thức doanh nghiệp",
        crud: "tạo, sửa, xóa bản ghi",
        mcp: "công cụ theo request",
        schema: "chỉ nạp khi cần",
      },
    },
    jobs: {
      cmc: {
        projects: {
          legal: {
            name: "C.AI Legal – Legal Search",
            summary: "Tham gia phát triển và tối ưu công cụ tìm kiếm văn bản pháp luật Việt Nam: văn bản quy phạm, dự thảo, bản án và án lệ. Hybrid search kết hợp BM25 với vector search, gộp bằng RRF.",
            bullets: [
              "Làm phân trang phía server và highlight hai pha: xếp hạng toàn bộ trước, chỉ highlight trang đang xem. Benchmark nội bộ ở 50 người dùng đồng thời: **p50 giảm 47%** (3,7s → 2,0s), **thông lượng tăng 37%**.",
              "**Giảm 92% kích thước phản hồi** với truy vấn nội dung (trang 20 trên tập 250 văn bản), đối chiếu kết quả với luồng cũ bằng golden test.",
              "Xử lý truy vấn tiếng Việt: khôi phục dấu theo ngữ cảnh, biến thể chính tả i/y. Trên bộ 613 câu, số câu giữ đúng dấu tăng từ **571 lên 586**.",
              "Bổ sung tìm bản án, án lệ theo tiêu đề; sửa bộ lọc số hiệu và cấp ban hành.",
              "Mở rộng bộ đánh giá tìm kiếm thêm 75 ca, lên **1.156 ca**, với Precision@5, NDCG@5 và MRR@10.",
            ],
          },
        },
      },
      oneoffice: {
        projects: {
          assistant: {
            name: "1Assistant",
            summary: "AI Agent hỏi đáp và thao tác trực tiếp trên ERP 1Office, cao điểm 4.700+ người dùng trong tháng 09/2026.",
            bullets: [
              "Xây dựng **10+ tool** và cơ chế gắn tool động theo từng request. Báo cáo chạy trong sub-graph riêng: LLM lập query plan trên dữ liệu nhiều trang lấy song song.",
              "Thiết kế luồng tra cứu, tổng hợp, vẽ biểu đồ, tạo/sửa/xóa bản ghi trên **10+ phân hệ**: nhân sự, chấm công, lương, dự án, CRM, tài chính, kho.",
              "Tối ưu context: Dynamic Tool Selection, On-demand Schema Loading, Document Reranking; output lớn chuyển thành artifact phân trang.",
              "Viết **140+ unit test** và bench **107 kịch bản** chấm trajectory kết hợp LLM judge, theo dõi bằng Langfuse.",
            ],
          },
          platform: {
            name: "Nền tảng AI Agent 1Office",
            summary: "8 agent cho hỏi đáp, điền form, kiểm duyệt hồ sơ, cuộc họp, tuyển dụng, bảng lương. Đã phục vụ 17.000+ người dùng tại 1.100+ doanh nghiệp với 480.000+ lượt chạy.",
            bullets: [
              "**1AI FORM:** OCR và LLM structured extraction đọc CCCD, CV, bản scan để điền form; che PII, phát hiện prompt injection bằng chữ ẩn. Sau 2 tuần có **250 người dùng tại 174 doanh nghiệp**.",
              "Bản v2 đọc đúng **72/72 trường** trên bộ mẫu (v1: 68/72), tạo hồ sơ từ CV **nhanh hơn 55%**.",
              "**Monitor:** kiểm duyệt đơn từ theo chính sách công ty, **116.000+ lượt**; tóm tắt hiện sau khoảng 10s thay vì 70s.",
              "RAG kiểm duyệt hợp đồng điện tử: kNN + BM25, reranker, rồi LLM grader.",
            ],
          },
        },
      },
      physcode: {
        more: "Mosyne AI và Eduprompt",
        projects: {
          chatbot: {
            name: "AI Chatbot Platform",
            summary: "Nền tảng chatbot đa ngôn ngữ cho doanh nghiệp, Agentic RAG multi-tenant.",
            bullets: [
              "Hybrid retrieval (vector + BM25, RRF) kết hợp LLM listwise reranking: **giảm 90% context** đưa vào LLM, context precision tăng khoảng 60%.",
              "Dựng bộ đánh giá RAGAS 2.600+ tài liệu, 250 câu hỏi, so sánh 10 cấu hình: faithfulness **0,66 → 0,90**.",
              "Intent router, guardrails, voice STT/TTS thời gian thực, quota theo tenant; đáp ứng **hơn 1.000 người dùng đồng thời**.",
            ],
          },
          mosyne: {
            name: "Mosyne AI",
            summary: "Nền tảng chỉnh sửa ảnh: text-to-image, inpainting, xóa nền, upscaling.",
            bullets: [
              "Inference bất đồng bộ qua ComfyUI trên RunPod autoscale: **hàng nghìn request sinh ảnh mỗi ngày**, tỉ lệ lỗi dưới 1%.",
            ],
          },
          eduprompt: {
            name: "Eduprompt",
            summary: "Công cụ dạy viết prompt: học sinh tái tạo ảnh mẫu, hệ thống chấm bằng độ tương đồng CLIP embedding.",
          },
        },
      },
      hyperlogy: {
        more: "AI eKYC cho ngân hàng",
        projects: {
          attendance: {
            name: "Điểm danh bằng khuôn mặt thời gian thực",
            bullets: [
              "Pipeline phát hiện, căn chỉnh, nhận diện khuôn mặt: **độ chính xác trên 99%** trên dữ liệu nội bộ.",
              "Đạt **trên 60 FPS mỗi luồng camera** trên thiết bị edge; one-shot enrollment giảm 90% thời gian đăng ký.",
            ],
          },
          ekyc: {
            summary: "Xác thực khuôn mặt, liveness detection và OCR giấy tờ trong luồng mở tài khoản, giảm 55% công duyệt thủ công.",
          },
        },
      },
      aisoft: {
        more: "AI KC IoT và LLM Evaluation",
        projects: {
          admissions: {
            name: "AI Chatbot tư vấn tuyển sinh",
            bullets: [
              "Phục vụ **hàng nghìn lượt hỏi đáp mỗi tháng** mùa tuyển sinh trên Messenger và website.",
              "Huấn luyện PhoBERT trên hơn 300.000 mẫu, **F1 trên 90%**; tự động retrain, giảm hơn 70% công vận hành.",
            ],
          },
          iot: {
            name: "AI KC IoT",
            summary: "Phát hiện tấn công IoT (DDoS, dò cổng, brute-force), chính xác 98,4% trên 4 nhóm tấn công.",
          },
          llmeval: {
            name: "LLM Evaluation",
            summary: "Golden dataset và bộ test tự động để so sánh chất lượng giữa các phiên bản model.",
          },
        },
      },
    },
  },
  education: {
    tag: "Học vấn",
    title: "Nền tảng khoa học máy tính vững chắc",
    description: "Tư duy thuật toán kết hợp kinh nghiệm thực chiến giúp tôi dễ dàng hợp tác cùng các đội nghiên cứu, dữ liệu, và sản phẩm.",
    focusLabel: "Tập trung",
    items: [
      {
        degree: "Kỹ sư Công nghệ Thông tin",
        institution: "PTIT",
        period: "2019 — 2024",
        focus: "Chuyên ngành hệ thống AI, hệ thống phân tán và nền tảng dữ liệu."
      }
    ],
    certTag: "Chứng chỉ",
    viewPdf: "Xem PDF ↗",
    digitalCredentials: "Chứng chỉ Kỹ thuật số",
    certificates: [
      {
        title: "Cấu trúc dữ liệu và giải thuật",
        issuer: "Samsung",
        description: "Nghiên cứu nâng cao lý thuyết đồ thị, tối ưu hóa và giải quyết bài toán quy mô lớn. (2020 — 2021)"
      },
      {
        title: "Ubuntu và WSL",
        issuer: "Canonical",
        description: "Chứng chỉ Ubuntu chính thức bao gồm thiết lập WSL, các công cụ Linux và môi trường phát triển đa nền tảng."
      },
      {
        title: "JavaScript Nâng cao",
        issuer: "F8",
        description: "Chứng chỉ JavaScript nâng cao về lập trình bất đồng bộ, ES6+, tương tác DOM và tối ưu hóa hiệu năng."
      }
    ]
  },
  projects: {
    tag: "Hồ sơ Sáng tạo",
    title: "Các dự án cá nhân",
    description: "Khám phá tiềm năng AI qua các sản phẩm tự chế, công cụ thực nghiệm và mã nguồn mở.",
    moreBuilds: "Thêm phân tích & thực nghiệm",
    footer: "Bạn có hứng thú với kiến trúc phía sau? Tôi luôn sẵn sàng trao đổi về các quyết định thiết kế và hệ thống.",
    items: [
      {
        title: "Enjoy reading – Web e-commerce tích hợp AI Chatbot tư vấn sản phẩm",
        description: "Phát triển nền tảng thương mại điện tử tích hợp AI recommendation và AI chatbot tư vấn sản phẩm. Xây dựng backend bằng FastAPI, thiết kế database PostgreSQL và API cho toàn hệ thống. Triển khai AI recommendation system dựa vào thông tin người dùng.",
        impact: "Cung cấp trải nghiệm mua sắm thông minh với tính cá nhân hóa cao."
      },
      {
        title: "AI Resume Parser",
        description: "Đường ống LLM xử lý PDF, cấu trúc hồ sơ ứng viên, và xếp hạng thông qua vòng lặp đánh giá chuyên biệt.",
        impact: "Giảm 70% thời gian sàng lọc của nhà tuyển dụng."
      }
    ]
  },
  contact: {
    tag: "Liên hệ",
    title: "Hãy cùng nhau tạo ra kết quả",
    description: "Thích gọi nhanh hay tóm tắt nội dung? Hãy chọn một cách thuận tiện nhất và chúng ta sẽ cùng đi vào chi tiết.",
    tap: "Bấm để kết nối",
    messageTag: "Tin nhắn",
    messageTitle: "Chia sẻ ý tưởng của bạn",
    messageDesc: "Trả lời trong vòng 24h ngày hành chính.",
    formName: "Họ và tên",
    formEmail: "Email",
    formMessage: "Tin nhắn",
    nameReq: "Tên không được bỏ trống",
    emailReq: "Email không được bỏ trống",
    emailInvalid: "Địa chỉ email không hợp lệ",
    messageReq: "Tin nhắn không được bỏ trống",
    sending: "Đang gửi...",
    sendBtn: "Gửi tin nhắn",
    success: "Gửi tin nhắn thành công!"
  },
  header: {
    navLabel: "Điều hướng chính",
    switchLabel: "Đổi ngôn ngữ",
    nav: {
      experience: "Kinh nghiệm",
      projects: "Dự án",
      skills: "Kỹ năng",
      education: "Học vấn",
      contact: "Liên hệ",
    },
  },
  hero: {
    lead: "AI Engineer tại Hà Nội. Tôi xây dựng AI agent làm việc trên dữ liệu doanh nghiệp, RAG, Text-to-SQL và tìm kiếm văn bản pháp luật, từ bản thử nghiệm tới production.",
    portraitAlt: "Chân dung Vũ Minh Anh",
  }
};
