// Grouped skills, rendered like `cat skills.json`.

export const skills: { group: string; key: string; items: string[] }[] = [
  { group: "Languages", key: "languages", items: ["Python", "TypeScript", "JavaScript", "C++", "C", "Java", "SQL"] },
  {
    group: "AI & LLMs",
    key: "ai",
    items: [
      "LangGraph", "LangChain", "RAG", "Multi-agent systems", "MCP servers", "OpenRouter", "Hugging Face",
      "Rerankers", "Text-to-SQL", "Guardrails", "Presidio", "Fine-tuning LLMs", "Ollama",
    ],
  },
  {
    group: "ML & Vision",
    key: "ml",
    items: [
      "PyTorch", "TensorFlow", "scikit-learn", "Transformers / BERT", "OpenCV", "MediaPipe", "YOLO",
      "Time series (ARIMA, SARIMA)", "NLTK",
    ],
  },
  {
    group: "Web & Backend",
    key: "web",
    items: ["FastAPI", "Next.js", "React", "Node.js", "Flask", "Streamlit", "Tailwind CSS", "Firebase", "Remotion"],
  },
  {
    group: "Data & Infra",
    key: "data",
    items: [
      "MongoDB", "PostgreSQL / Supabase", "Pinecone", "FAISS", "Chroma", "Neo4j", "Google Cloud Run", "Prefect",
      "Power BI", "Tableau", "Git",
    ],
  },
];
