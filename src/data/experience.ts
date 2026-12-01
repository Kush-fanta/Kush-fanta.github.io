// Work history, newest first. Internal work projects have no links.

export type Role = {
  company: string;
  title: string;
  period: string;
  mode: string;
  hash: string; // short fake commit hash for the `git log` styling
  current?: boolean;
  projects: { name: string; period?: string; points: string[]; stack: string[] }[];
};

export const experience: Role[] = [
  {
    company: "Kamakhya Analytics",
    title: "Software Engineer",
    period: "Jun 2026 – Present",
    mode: "On-site",
    hash: "k4m4k7a",
    current: true,
    projects: [
      {
        name: "Political Dashboard — Constituency Intelligence Platform",
        period: "Sep 2026 – Present",
        points: [
          "Built a mobile-first Next.js and FastAPI dashboard covering 227 assembly constituencies across Goa, Punjab and Uttarakhand, with party-coloured maps, constituency snapshots and side-by-side seat comparison.",
          "Engineered Google Drive, Docs and Sheets ingestion that parses seat documents into versioned snapshots (vote shares, demographics, aspirants, seat calls) and 1,100+ linked leader profiles.",
          "Integrated NewsCore and Nexus news feeds with constituency tagging, plus OpenRouter-powered daily AI summaries for opposition tracking, seat calls and political updates.",
          "Shipped on Cloud Run and PostgreSQL with Google OAuth/JWT role-based access, Secret Manager and CI-gated deployments backed by 47 automated test files.",
        ],
        stack: ["Next.js", "FastAPI", "PostgreSQL", "Cloud Run", "OpenRouter", "Google Workspace APIs"],
      },
      {
        name: "NR Dashboard — Government Scheme Analytics Platform",
        period: "Jun 2026 – Present",
        points: [
          "Built a React, FastAPI and MongoDB dashboard that consolidates 29 central-government schemes into interactive scorecards, maps, filterable tables and CSV/PDF exports.",
          "Engineered ingestion pipelines across WebForms, Power BI, APIs and manual PDF/Excel uploads, normalising heterogeneous data into scheme-specific collections.",
          "Deployed resilient Cloud Run jobs with parallel workers, resumable checkpoints, retries and integrity checks; exposed secure APIs and catalogue-validated read-only MCP analytics.",
        ],
        stack: ["React", "FastAPI", "MongoDB", "Cloud Run", "MCP"],
      },
      {
        name: "Catallaxy Internal — Policy Intelligence Dashboard",
        period: "Jun 2026 – Jul 2026",
        points: [
          "Built a Next.js, FastAPI and MongoDB dashboard unifying legal news, e-Gazette alerts, parliamentary agendas and committee reports into searchable internal workflows.",
          "Engineered scheduled report ingestion, normalised storage, server-side filtering, infinite scrolling and Google OAuth/JWT-based admin review controls.",
          "Developed a queued LangGraph/OpenRouter pipeline that turns committee-report PDFs into structured policy analyses, with regeneration, status tracking and reviewer feedback.",
        ],
        stack: ["Next.js", "FastAPI", "MongoDB", "LangGraph", "OpenRouter", "OAuth/JWT"],
      },
    ],
  },
  {
    company: "Varahe Analytics",
    title: "SDE Intern",
    period: "Dec 2025 – Jun 2026",
    mode: "On-site",
    hash: "v4r4h3e",
    projects: [
      {
        name: "Varnam — Multi-Agent AI Video Production System",
        period: "Apr 2026",
        points: [
          "Built Varnam, an AI-native video production system that takes a brief through scripting, storyboarding, voice-over, visuals, rendering and QC.",
          "Designed multi-agent workflows and the internal architecture for channel identity, creative craft and production tooling.",
          "Developed HyperFrames/Remotion rendering pipelines for scene composition, generated media and final video delivery.",
          "Created reusable systems for template handling, media consistency, validation and workflow automation across projects.",
        ],
        stack: ["Multi-agent", "Remotion", "HyperFrames", "Claude Code skills", "TypeScript"],
      },
    ],
  },
  {
    company: "Startrit",
    title: "Agentic AI Intern",
    period: "2025",
    mode: "Remote",
    hash: "5t4r7r1",
    projects: [
      {
        name: "Credit-scoring AI pipelines",
        points: [
          "Developed AI pipelines for credit-score prediction with schema extraction, validation and ML model integration.",
          "Built multi-agent systems including Data Analyst and Graph Generator agents; worked on agent orchestration and schema validation.",
        ],
        stack: ["Agents", "Python", "Schema validation", "ML"],
      },
    ],
  },
  {
    company: "Elevate Labs",
    title: "AI/ML Intern",
    period: "May 2025 – Jun 2025",
    mode: "Remote",
    hash: "e1ev4t3",
    projects: [
      {
        name: "Applied ML internship",
        points: [
          "Designed and implemented ML models across eight hands-on tasks: data cleaning, EDA, regression, classification, SVM, KNN, tree ensembles and clustering.",
          "Recognised as a Best Performer for dedication and execution.",
        ],
        stack: ["scikit-learn", "pandas", "Jupyter"],
      },
    ],
  },
];
