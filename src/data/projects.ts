// All portfolio projects. Copy is written from the actual code; keep claims factual.
// Images live in /public/projects/<slug>/. A missing `live` URL hides the Live button.

export type Category = "llm" | "cv" | "ml" | "web";

export const categories: { key: Category | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "llm", label: "LLM & Agents" },
  { key: "cv", label: "Computer Vision" },
  { key: "ml", label: "ML & Data" },
  { key: "web", label: "Full-stack" },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string; // one line for cards
  year: string;
  category: Category;
  featured: boolean;
  accent: "green" | "blue" | "amber" | "magenta" | "cyan" | "red";
  stack: string[];
  summary: string; // 2-3 sentences for the detail page intro
  problem: string;
  built: string[]; // what I built
  pipeline: { step: string; detail: string }[]; // how it works
  highlights: string[];
  links: { live?: string; code?: string };
  images: { src: string; alt: string }[]; // first one is the cover
  metric?: { value: string; label: string }; // small stat shown on featured cards
};

const gh = (repo: string) => `https://github.com/Kush-fanta/${repo}`;

export const projects: Project[] = [
  {
    slug: "meendh",
    title: "Meendh",
    tagline: "A free, sourced encyclopedia of Indian classical music, with an AI guide that cites every fact.",
    year: "2026",
    category: "llm",
    featured: true,
    accent: "amber",
    stack: ["Astro", "PostgreSQL (PGlite)", "OpenRouter", "AI agent + tools", "Wikidata", "Tesseract OCR", "Netlify"],
    summary:
      "Meendh (मींड) is a bilingual Hindi/English encyclopedia of Shastriya Sangeet: ragas, taals, thaats, melakartas, swaras, forms and musicians. Every value is stored as a claim with its source, and Guruji, an AI guide, answers only from the encyclopedia and cites what it says.",
    problem:
      "Information about Indian classical music is scattered across books, paid sites and blogs that often disagree, and AI chatbots confidently invent swara notations. Learners need one free place where every fact can be traced to a legal source.",
    built: [
      "About 2,500 raga pages plus taal, tala, thaat, melakarta, swara, ornament and form pages, Hindi first, then English.",
      "A Postgres schema where every value is a sourced claim; when sources disagree, all versions are shown.",
      "Importers for Wikidata, Wikipedia and public-domain books (Tesseract OCR + budget-capped LLM extraction), with a licence audit that fails the build on anything not free and legal.",
      "Guruji: an agent with read-only database tools and a citation checker; notes come straight from the database, so komal and tivra marks are always right.",
      "A taal player built from real tabla strokes (ekgun to chaugun) with a tanpura drone, plus playful rooms like the Meendh Orchestra.",
    ],
    pipeline: [
      { step: "Ingest", detail: "Wikidata, Wikipedia (rewritten facts) and OCR'd public-domain books are imported with their licences." },
      { step: "Store as claims", detail: "Each fact becomes a claim row linked to its source in Postgres; conflicts are kept, not overwritten." },
      { step: "Render", detail: "Astro renders bilingual pages with swara notation in Devanagari and Latin." },
      { step: "Ask Guruji", detail: "The agent queries the database with tools, writes an answer, and a checker verifies every citation." },
    ],
    highlights: [
      "~2,500 raga pages, Hindi-first",
      "Every fact sourced; licence audit in CI",
      "AI answers with verified citations",
      "Taal player from real tabla recordings",
    ],
    links: { live: "https://bejewelled-cuchufli-f1d630.netlify.app/" },
    images: [
      { src: "/projects/meendh/raga.webp", alt: "Meendh raga page for Yaman with swaras and sources" },
      { src: "/projects/meendh/home.webp", alt: "Meendh home page with the taal ring hero" },
      { src: "/projects/meendh/list.webp", alt: "Meendh list of ragas" },
      { src: "/projects/meendh/mobile.webp", alt: "Meendh on a phone" },
    ],
    metric: { value: "2.5k", label: "raga pages" },
  },
  {
    slug: "tube-bite",
    title: "Tube Bite",
    tagline: "AI short-clip generator: turn long videos into shareable clips with templates and history.",
    year: "2026",
    category: "web",
    featured: true,
    accent: "red",
    stack: ["React 19", "Vite", "TypeScript", "Tailwind CSS", "FastAPI", "MongoDB", "Cloudinary", "Firebase Auth"],
    summary:
      "Tube Bite is a full-stack platform that generates short clips from uploaded videos, YouTube links or URLs. It has a React/Vite/TypeScript frontend and a Python FastAPI backend, with Cloudinary media hosting and MongoDB for clips and history.",
    problem:
      "Creators spend hours cutting long videos into short-form clips. Tube Bite automates the cut and keeps every generated clip organised per user.",
    built: [
      "AI-driven clip generation from uploads, YouTube links or direct URLs, with customisable templates.",
      "Cloudinary media hosting and persistent clip/history storage in MongoDB, including restore and permanent delete.",
      "Firebase authentication with signup, login, dashboard, history, profile and avatar flows.",
    ],
    pipeline: [
      { step: "Input", detail: "User uploads a video or pastes a YouTube/URL source from the dashboard." },
      { step: "Generate", detail: "The FastAPI backend processes the video and produces clips using the chosen template." },
      { step: "Store", detail: "Clips go to Cloudinary; metadata and history are saved in MongoDB per user." },
      { step: "Manage", detail: "History lets users preview, restore or permanently delete clips." },
    ],
    highlights: ["End-to-end product with auth", "Templates for different clip styles", "Per-user history with restore"],
    links: { code: gh("Tube-Bite") },
    images: [
      { src: "/projects/tube-bite/01.webp", alt: "Tube Bite landing page" },
      { src: "/projects/tube-bite/02.webp", alt: "Tube Bite dashboard" },
      { src: "/projects/tube-bite/03.webp", alt: "Tube Bite clip history" },
      { src: "/projects/tube-bite/04.webp", alt: "Tube Bite profile page" },
    ],
    metric: { value: "3", label: "input sources" },
  },
  {
    slug: "rag-cohere-reranker",
    title: "RAG with Cohere Reranker",
    tagline: "PDF question answering with two-stage retrieval: vector search, then a Cohere reranker.",
    year: "2025",
    category: "llm",
    featured: true,
    accent: "blue",
    stack: ["LangChain", "Pinecone", "Cohere Rerank", "OpenRouter", "Nemotron embeddings", "Streamlit"],
    summary:
      "A Streamlit RAG app for chatting with your PDFs. It retrieves the top 10 chunks from Pinecone, reranks them with Cohere down to the 3 most relevant, and answers with an LLM via OpenRouter, showing the sources it used.",
    problem:
      "Plain vector search often returns chunks that are similar but not actually relevant, which leads to vague or hallucinated answers. A second, more precise ranking stage fixes much of that.",
    built: [
      "Upload → chunk → embed (Nemotron via OpenRouter) → Pinecone serverless index, with one namespace per document so uploads never mix.",
      "Two-stage retrieval: k=10 from Pinecone, then Cohere rerank to the top 3.",
      "LCEL chain that returns the answer plus the exact source chunks shown in a sources panel.",
      "Built-in keys by default, with optional per-visitor keys in the sidebar.",
    ],
    pipeline: [
      { step: "Chunk", detail: "PDF is split with a recursive character splitter." },
      { step: "Embed + index", detail: "Chunks are embedded and upserted into a per-document Pinecone namespace." },
      { step: "Retrieve", detail: "Top 10 chunks by vector similarity." },
      { step: "Rerank", detail: "Cohere reranks to the 3 most relevant chunks." },
      { step: "Answer", detail: "The LLM answers from those chunks only, with sources shown." },
    ],
    highlights: ["Two-stage retrieval", "Per-document namespaces", "Answers with visible sources"],
    links: { live: "https://rag-with-cohere-reranker.streamlit.app/", code: gh("RAG-with-Cohere-Reranker") },
    images: [],
    metric: { value: "10→3", label: "rerank stage" },
  },
  {
    slug: "samarth",
    title: "Samarth — Agriculture Q&A",
    tagline: "Self-correcting text-to-SQL agent over six Indian agriculture and climate datasets.",
    year: "2025",
    category: "llm",
    featured: true,
    accent: "green",
    stack: ["LangGraph", "OpenRouter", "Supabase (PostgreSQL)", "Streamlit", "ETL"],
    summary:
      "Project Samarth answers natural-language questions about India's agricultural and climate data. A LangGraph agent writes SQL, runs it on Supabase, fixes its own errors, and summarises the result in plain language.",
    problem:
      "Policymakers and researchers need answers that combine crop production, rainfall and soil data spread across government datasets with inconsistent spellings and formats.",
    built: [
      "An ETL pipeline that unifies six government datasets into one PostgreSQL view.",
      "A LangGraph state machine: entity hints → SQL generation → execution → self-correction → summary.",
      "Exact-value lookups (e.g. 'West Bengal' → 'WEST BENGAL') fed to the model as hints.",
      "Safety: only single read-only SELECT/WITH statements run, user text is escaped, and retries stop after 3 attempts.",
    ],
    pipeline: [
      { step: "Understand", detail: "Extract entities from the question and look up their exact spellings in the database." },
      { step: "Write SQL", detail: "The LLM generates a query from the question, schema, hints and any previous error." },
      { step: "Validate + run", detail: "Reject anything that isn't read-only, then execute through a Supabase function." },
      { step: "Self-correct", detail: "On a database error, feed the error back and retry (max 3)." },
      { step: "Summarise", detail: "Turn the JSON result into a plain-language answer." },
    ],
    highlights: ["Self-correcting agent loop", "6 datasets unified", "Read-only SQL guardrails"],
    links: {
      live: "https://samarth-q-a-on-agriculture-using-intelligent-ai-system.streamlit.app/",
      code: gh("Samarth-Q-A-on-Agriculture-using-Intelligent-AI-System"),
    },
    images: [],
    metric: { value: "6", label: "datasets" },
  },
  {
    slug: "youtube-video-chat",
    title: "YouTube Video Chat Assistant",
    tagline: "Paste any YouTube link and chat with the video: transcript RAG in any caption language.",
    year: "2025",
    category: "llm",
    featured: true,
    accent: "red",
    stack: ["LangGraph", "FAISS", "OpenRouter", "Nemotron embeddings", "youtube-transcript-api", "Streamlit"],
    summary:
      "A RAG chat app for YouTube videos. It fetches the transcript, splits and embeds it into FAISS once, then answers questions using only the video's content.",
    problem:
      "Long videos are hard to search. Asking questions directly is faster than scrubbing through an hour of footage.",
    built: [
      "Two LangGraph graphs: ingest once on 'Load Video', then retrieve-and-answer per message.",
      "Robust link parsing: watch, youtu.be, Shorts, live, embed and share links.",
      "English captions when available, otherwise any caption language.",
      "Clear errors for videos with captions off, unavailable videos or YouTube rate limits.",
    ],
    pipeline: [
      { step: "Parse link", detail: "Extract the 11-character video ID from any YouTube URL format." },
      { step: "Transcript", detail: "Fetch captions, preferring English, falling back to any language." },
      { step: "Index", detail: "Split and embed into an in-memory FAISS index, kept for the session." },
      { step: "Chat", detail: "Retrieve the top 4 chunks per question and answer from them only." },
    ],
    highlights: ["Ingest once, chat many", "Works with Shorts and live links", "Multilingual captions"],
    links: { live: "https://youtube-video-chat-assistant.streamlit.app/", code: gh("Youtube-Video-Chat-Assistant") },
    images: [{ src: "/projects/youtube-video-chat/app.webp", alt: "YouTube Video Chat Assistant answering a question" }],
    metric: { value: "1×", label: "ingest per video" },
  },
  {
    slug: "ai-real-estate-search",
    title: "AI Real Estate Search",
    tagline: "Find properties in plain English: an LLM turns queries into filters and relaxes them when nothing matches.",
    year: "2025",
    category: "llm",
    featured: true,
    accent: "cyan",
    stack: ["LangGraph", "OpenRouter", "Structured outputs", "pandas", "Streamlit"],
    summary:
      "A conversational property search. Instead of dropdown filters, you type something like '2BHK furnished in Pune under 3 crore'; the agent extracts structured filters, searches the listings and summarises the best matches.",
    problem: "Filter-heavy property sites are slow to use, and strict filters often return nothing.",
    built: [
      "LLM filter extraction with a JSON schema (structured outputs), with a hardened fallback parser.",
      "pandas filtering over cleaned listings for city, BHK, price range and furnishing.",
      "Progressive relaxation: if nothing matches, drop the least important filter and try again.",
      "A natural-language summary of the matches.",
    ],
    pipeline: [
      { step: "Extract", detail: "The LLM converts the query into typed filters (city, BHK, price, furnishing)." },
      { step: "Search", detail: "Apply the filters to the listings with pandas." },
      { step: "Relax", detail: "If there are no results, relax filters step by step." },
      { step: "Summarise", detail: "Describe the best matching properties in plain language." },
    ],
    highlights: ["Structured-output parsing", "Automatic filter relaxation", "Chat UI"],
    links: {
      live: "https://ai-real-estate-search-assistant-l5iqcnauvuu4grfxkwthmf.streamlit.app/",
      code: gh("AI-Real-Estate-Search-Assistant"),
    },
    images: [],
    metric: { value: "4", label: "filter types" },
  },
  {
    slug: "pitch-visualizer",
    title: "The Pitch Visualizer",
    tagline: "Turns a written pitch or story into a visual storyboard: LLM scene breakdown + AI image per scene.",
    year: "2025",
    category: "llm",
    featured: false,
    accent: "magenta",
    stack: ["Flask", "OpenRouter (ERNIE)", "Qwen-Image", "Hugging Face Inference", "Render"],
    summary:
      "A Flask web app that splits a narrative into scenes with an LLM, writes an enhanced image prompt for each in the chosen visual style, and generates one image per scene.",
    problem: "Pitches and stories land better with visuals, but storyboarding by hand takes time and drawing skill.",
    built: [
      "Scene breakdown in JSON mode with robust parsing of the model's reply.",
      "Per-scene image generation with Qwen-Image through Hugging Face Inference Providers.",
      "Per-panel error handling, so one failed image doesn't break the whole storyboard.",
      "Production deploy config for Render (gunicorn, long timeouts).",
    ],
    pipeline: [
      { step: "Narrative", detail: "User enters a story and picks a visual style." },
      { step: "Scenes", detail: "The LLM splits it into scenes with enhanced image prompts." },
      { step: "Images", detail: "Qwen-Image generates one panel per scene." },
      { step: "Storyboard", detail: "Panels and captions are rendered as a storyboard page." },
    ],
    highlights: ["Multi-model pipeline", "Style-aware prompts", "Graceful per-panel errors"],
    links: { code: gh("The-Pitch-Visualizer-From-Words-to-Storyboard") },
    images: [
      { src: "/projects/pitch-visualizer/storyboard.webp", alt: "Generated storyboard panels" },
      { src: "/projects/pitch-visualizer/form.webp", alt: "Pitch Visualizer input form" },
    ],
  },
  {
    slug: "text-to-math-solver",
    title: "Text-to-Math Problem Solver",
    tagline: "A tool-using agent that solves math word problems with a calculator, reasoning and Wikipedia.",
    year: "2025",
    category: "llm",
    featured: false,
    accent: "green",
    stack: ["LangChain agents", "OpenRouter", "numexpr", "Wikipedia API", "Streamlit"],
    summary:
      "A Streamlit chat where an LLM agent solves math word problems step by step, choosing between a safe calculator, a reasoning tool and Wikipedia lookups, and showing its intermediate steps.",
    problem: "LLMs are unreliable at arithmetic. Giving them a real calculator and letting them decide when to use it fixes that.",
    built: [
      "A LangChain 1.x agent with three tools: Calculator, Reasoning and Wikipedia.",
      "A calculator built on numexpr with no eval, so model output can't run code.",
      "An 'Intermediate steps' view showing each tool call and result.",
    ],
    pipeline: [
      { step: "Question", detail: "User asks a word problem in chat." },
      { step: "Plan", detail: "The agent decides which tool to call." },
      { step: "Compute", detail: "Calculator evaluates expressions safely; Wikipedia fills in facts." },
      { step: "Answer", detail: "The agent explains the steps and gives the final answer." },
    ],
    highlights: ["Safe calculator tool", "Visible reasoning steps"],
    links: { code: gh("Text-to-Math-Problem-Solver") },
    images: [],
  },
  {
    slug: "pdf-question-answering",
    title: "PDF Question Answering",
    tagline: "Upload a PDF and ask questions: a compact RAG pipeline with FAISS and source snippets.",
    year: "2025",
    category: "llm",
    featured: false,
    accent: "blue",
    stack: ["LangChain", "FAISS", "OpenRouter", "Nemotron embeddings", "Streamlit"],
    summary:
      "A lightweight RAG app: upload a PDF, it's chunked and embedded into an in-memory FAISS index, and questions are answered from the most similar chunks, with a similarity-search panel to inspect them.",
    problem: "Finding an answer inside a long PDF means skimming dozens of pages.",
    built: [
      "PyPDF loading, recursive chunking and FAISS vector search.",
      "An LCEL chain that returns the answer and its context for inspection.",
      "Built-in keys by default, optional per-visitor keys.",
    ],
    pipeline: [
      { step: "Load", detail: "Read the uploaded PDF page by page." },
      { step: "Index", detail: "Chunk and embed into FAISS." },
      { step: "Answer", detail: "Retrieve similar chunks and answer from them." },
    ],
    highlights: ["Simple, fast RAG baseline", "Inspectable context"],
    links: { code: gh("PDF-Reader") },
    images: [],
  },
  {
    slug: "subway-surfers-controller",
    title: "Subway Surfers Controller",
    tagline: "Play hands-free: webcam hand swipes and offline voice commands mapped to game controls.",
    year: "2025",
    category: "cv",
    featured: false,
    accent: "amber",
    stack: ["OpenCV", "MediaPipe Hands", "Vosk (offline speech)", "PyAutoGUI", "Python"],
    summary:
      "Control Subway Surfers with your hand or your voice. MediaPipe tracks the hand centre and turns quick movements into left/right/jump/roll, while Vosk recognises spoken commands fully offline.",
    problem: "An accessible, fun way to play without a keyboard, and a hands-on project in real-time CV and speech.",
    built: [
      "Hand-swipe detection from per-frame hand-centre movement.",
      "Offline voice commands with a fixed Vosk grammar.",
      "Three modes: gesture, voice, or both together.",
    ],
    pipeline: [
      { step: "Track", detail: "MediaPipe finds the hand in each webcam frame." },
      { step: "Detect", detail: "Large movements become swipe directions." },
      { step: "Listen", detail: "Vosk recognises 'left', 'right', 'jump', 'roll' offline." },
      { step: "Act", detail: "PyAutoGUI sends the matching arrow key to the game." },
    ],
    highlights: ["Fully offline", "Gesture + voice modes"],
    links: { code: gh("Subway-Surfers-Controller-using-hand-gestures-and-voice") },
    images: [],
  },
  {
    slug: "retail-sales-forecasting",
    title: "Indian Retail Sales Forecasting",
    tagline: "Monthly sales forecasting with decomposition, stationarity tests and a grid-searched SARIMA model.",
    year: "2025",
    category: "ml",
    featured: false,
    accent: "cyan",
    stack: ["Python", "pandas", "statsmodels (SARIMAX)", "Matplotlib"],
    summary:
      "Aggregates raw Indian retail orders into a monthly series, analyses trend and seasonality, and forecasts the next 12 months with a log-transformed SARIMA model chosen by grid search.",
    problem: "Simple ARIMA models produced flat forecasts because they ignored strong yearly seasonality.",
    built: [
      "Monthly aggregation of order-level data, seasonal decomposition and ADF stationarity testing.",
      "A grid search over 64 SARIMA configurations on log sales.",
      "A 12-month forecast with confidence intervals.",
    ],
    pipeline: [
      { step: "Aggregate", detail: "Orders → monthly sales series." },
      { step: "Analyse", detail: "Decompose trend/seasonality; test stationarity." },
      { step: "Model", detail: "Log-transform and grid-search SARIMA orders." },
      { step: "Forecast", detail: "Project 12 months ahead with intervals." },
    ],
    highlights: ["Seasonality handled properly", "64-model grid search"],
    links: { code: gh("Indian-Retail-Data---Sales-Forecasting") },
    images: [
      { src: "/projects/retail-sales-forecasting/forecast.webp", alt: "SARIMA forecast after grid search" },
      { src: "/projects/retail-sales-forecasting/decomposition.webp", alt: "Seasonal decomposition of sales" },
    ],
  },
  {
    slug: "hybrid-movie-recommender",
    title: "Hybrid Movie Recommender",
    tagline: "Blends TF-IDF genre similarity with SVD-based rating signals, plus a popularity fallback.",
    year: "2025",
    category: "ml",
    featured: false,
    accent: "magenta",
    stack: ["Python", "scikit-learn (TF-IDF)", "SciPy (sparse SVD)", "pandas", "Streamlit"],
    summary:
      "A Streamlit movie recommender on MovieLens data. Users build a taste profile from genres, and recommendations combine content similarity with collaborative-filtering signals from an SVD of the rating matrix.",
    problem: "Pure content-based recommenders feel repetitive; pure collaborative filtering fails for new users.",
    built: [
      "TF-IDF genre vectors for content similarity.",
      "Sparse SVD on the user-rating matrix for collaborative signals.",
      "A weighted-rating popularity list for empty profiles.",
    ],
    pipeline: [
      { step: "Profile", detail: "User adds movies and genres they like." },
      { step: "Score", detail: "Blend genre similarity with SVD-derived rating scores." },
      { step: "Recommend", detail: "Show the top matches, or popular picks for new users." },
    ],
    highlights: ["Hybrid content + collaborative", "Cold-start fallback"],
    links: { code: gh("Hybrid-Movies-Recommendation-System") },
    images: [{ src: "/projects/hybrid-movie-recommender/app.webp", alt: "Movie recommender app" }],
  },
  {
    slug: "sign-language-detection",
    title: "Sign Language Detection",
    tagline: "Real-time ASL alphabet (A–Z) recognition from a webcam, on CPU.",
    year: "2025",
    category: "cv",
    featured: false,
    accent: "green",
    stack: ["OpenCV", "cvzone + MediaPipe", "TensorFlow Lite", "NumPy"],
    summary:
      "Detects the hand in each webcam frame, crops and normalises it, and classifies the American Sign Language letter with a TensorFlow Lite model, showing the prediction live.",
    problem: "A lightweight, CPU-only way to recognise fingerspelling in real time.",
    built: [
      "Hand detection and cropping with cvzone/MediaPipe.",
      "Aspect-ratio-preserving resize onto a fixed canvas for the classifier.",
      "26-class TFLite model with live OpenCV overlays.",
    ],
    pipeline: [
      { step: "Detect", detail: "Find the hand bounding box." },
      { step: "Normalise", detail: "Crop and centre on a white square canvas." },
      { step: "Classify", detail: "TFLite predicts one of 26 letters." },
    ],
    highlights: ["Runs on CPU", "26 letters in real time"],
    links: { code: gh("Sign-Language-Detection-using-OpenCV") },
    images: [],
  },
  {
    slug: "virtual-mouse",
    title: "Virtual Mouse",
    tagline: "Control your cursor, clicks and screenshots with hand gestures.",
    year: "2025",
    category: "cv",
    featured: false,
    accent: "blue",
    stack: ["MediaPipe", "OpenCV", "PyAutoGUI", "Streamlit"],
    summary:
      "A gesture-based mouse: the pointer follows your index fingertip, and finger-bend combinations trigger left click, right click, double click, screenshots and a pointer freeze.",
    problem: "A touch-free way to use a computer, built on real-time hand landmark tracking.",
    built: [
      "Finger-bend and angle detection from 21 hand landmarks.",
      "Gestures for move, left/right/double click, screenshot and pointer freeze.",
      "A Streamlit UI that lets users download captured screenshots.",
    ],
    pipeline: [
      { step: "Track", detail: "MediaPipe returns 21 landmarks per frame." },
      { step: "Interpret", detail: "Angles and distances map to gestures." },
      { step: "Act", detail: "PyAutoGUI moves the cursor and clicks." },
    ],
    highlights: ["5 gestures", "Pointer-freeze for precision"],
    links: { code: gh("Virtual-Mouse") },
    images: [],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
