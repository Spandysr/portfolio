export const portfolio = {
  headline: "AI/ML & GenAI Developer | Cybersecurity",
  intro:
    "Final-year B.Tech CSE (IoT & Cybersecurity) student at REVA University, with an AI/ML minor in progress at IIT Mandi. I build LLM, RAG and multi-agent applications.",
  resume: "/Spandana_S_R_Resume_Website.pdf",
  contact: {
    github: "https://github.com/Spandysr",
    linkedin: "https://www.linkedin.com/in/spandana-s-r/",
    email: "spandana010504@gmail.com",
    location: "Bengaluru, India",
  },
  projects: {
    featured: [
      {
        name: "Cybersecurity Multi-Agent AI Framework",
        category: "AI × Cybersecurity",
        summary:
          "A four-stage multi-agent LLM pipeline for cybersecurity workflows.",
        highlights: [
          "Targets a 78% reduction in mean time to remediation, from 18 days to 4.",
          "80% detection rate across 10+ simulated attack techniques (MITRE ATT&CK, CVSS v3.1).",
        ],
        technologies: ["Python", "LLMs", "FastAPI", "Flask", "REST APIs", "Git"],
      },
      {
        name: "RAG Customer Support Assistant",
        category: "Innomatics Research Labs project",
        summary:
          "A retrieval-augmented support assistant with confidence-based routing and human review for low-confidence answers.",
        highlights: [],
        technologies: ["LangGraph", "ChromaDB", "Python", "OpenAI API", "Gemini API"],
      },
      {
        name: "AI Resume Screening System",
        category: "Innomatics Research Labs project",
        summary:
          "A four-stage LLM screening pipeline with LangSmith tracing and grounded prompts that avoid invented scores.",
        highlights: [],
        technologies: ["LangChain (LCEL)", "LangSmith", "Python"],
        repository: "https://github.com/Spandysr/IN126050202_AI_Resume_Screening_System",
      },
      {
        name: "HealthChain-AI",
        category: "Health technology",
        summary:
          "Backend microservices for a decentralized patient health record system, integrated with a React frontend and WhatsApp API.",
        highlights: ["Cut API response time by 40%."],
        technologies: ["Java", "Spring Boot", "REST APIs", "React", "MySQL"],
        repository: "https://github.com/Spandysr/HealthChain-AI",
      },
    ],
    more: [
      {
        name: "Fintech AI Advisor",
        category: "Personal finance web app",
        summary:
          "Tracks student expenses and investments with live Groww and Upstox data; surfaces lower-risk stocks and mutual funds for first-time investors.",
        technologies: [],
      },
      {
        name: "LearnHub Course Platform",
        category: "Innomatics Research Labs project",
        summary:
          "Course CRUD, enrollments, coupons, search, filtering, sorting, and pagination with Pydantic validation and Swagger documentation.",
        technologies: ["FastAPI", "Pydantic", "Python"],
        repository: "https://github.com/Spandysr/Fast-API--Final-Project",
      },
      {
        name: "Finance Management Portfolio System",
        category: "Finance application",
        summary:
          "CRUD for 200+ investor and asset records with audit trails; logs 50+ daily investment activities.",
        technologies: ["Python", "MySQL"],
      },
      {
        name: "AyuTrace",
        category: "Traceability",
        summary:
          "Farm-to-shelf Ayurvedic herb tracing with geo-tagging across 50+ points, smart-contract compliance checks, and QR labelling.",
        technologies: ["Blockchain", "Smart Contracts", "Mobile"],
        repository: "https://github.com/Spandysr/expo-ayutrace",
      },
    ],
  },
  experience: [
    {
      role: "Advanced GenAI Intern",
      organization: "Innomatics Research Labs",
      period: "Feb–May 2026",
      highlights: [
        "Built LLM-powered proof-of-concept workflows using Python, Pandas, and NumPy.",
        "Improved AI output accuracy by roughly 30% across 200+ prompt iterations.",
      ],
    },
  ],
  education: [
    {
      program: "B.Tech CSE (IoT & Cybersecurity)",
      institution: "REVA University",
      expected: "Expected Jun 2027",
      detail: "CGPA: 8.80/10",
    },
    {
      program: "Minor in AI & ML",
      institution: "IIT Mandi",
      expected: "Expected Feb 2027",
      detail: "",
    },
  ],
  skills: [
    {
      name: "AI & Machine Learning",
      items: ["LLMs", "Generative AI", "RAG", "Multi-Agent Pipelines", "Prompt Engineering", "OpenAI API", "Gemini API"],
    },
    {
      name: "Frameworks & Libraries",
      items: ["LangChain", "LangGraph", "LangSmith", "ChromaDB", "Pandas", "NumPy"],
    },
    {
      name: "Languages",
      items: ["Python", "SQL", "Java", "JavaScript", "C", "HTML/CSS"],
    },
    {
      name: "Backend & Databases",
      items: ["FastAPI", "Flask", "REST APIs", "Spring Boot", "React", "MySQL"],
    },
    {
      name: "Tools & Practices",
      items: ["Git/GitHub", "Code Review", "SDLC", "Agile"],
    },
    {
      name: "Cloud",
      items: ["Google Cloud (Vertex AI API)", "AWS Free Tier"],
    },
  ],
  certifications: [
    {
      name: "AI & GenAI",
      items: [
        "PwC Advisory Launchpad: GenAI Prompt Engineering & Intro to AI Agents",
        "Copado AI",
        "Salesforce AgentBlazer Badge",
      ],
    },
    {
      name: "Programming, Data & Process",
      items: [
        "PwC Advisory Launchpad: Modern Data Systems",
        "PwC Advisory Launchpad: Programming Fundamentals (PowerShell)",
        "NPTEL C Programming",
        "HackerRank Python",
        "Infosys Agile & DevOps",
      ],
    },
    {
      name: "Cybersecurity",
      items: [
        "PwC Advisory Launchpad: Cyber, Data & Tech Risk",
        "TATA Cybersecurity Analyst Job Simulation",
        "Infosys Python (Cryptography)",
      ],
    },
  ],
} as const;
