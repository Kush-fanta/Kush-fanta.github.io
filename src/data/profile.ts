// Single source of truth for personal facts. Edit here; components read from this file.

export const profile = {
  name: "Kushagra Vyas",
  nameHindi: "कुशाग्र व्यास",
  handle: "kushagra",
  title: "Software Engineer · AI/ML · Agentic systems",
  role: "Software Engineer at Kamakhya Analytics",
  pitch:
    "I build AI systems that ship: multi-agent pipelines, RAG and text-to-SQL agents, and the dashboards and APIs around them.",
  bio: [
    "I'm a Computer Science graduate of IIIT Nagpur and a Software Engineer at Kamakhya Analytics, where I build policy-intelligence, constituency-intelligence and government-scheme analytics platforms with Next.js, React, FastAPI, PostgreSQL and MongoDB.",
    "Before that I built Varnam at Varahe Analytics: a multi-agent system that takes a brief through scripting, storyboarding, voice-over, visuals, rendering and QC. On my own time I build LLM apps end to end, from retrieval and agents to deployment, and Meendh, a sourced encyclopedia of Indian classical music with an AI guide.",
  ],
  location: "Bhopal, India",
  email: "vyaskushagra56@gmail.com",
  links: {
    github: "https://github.com/Kush-fanta",
    linkedin: "https://www.linkedin.com/in/kushagra-vyas-a6741226b/",
    resume: "/Kushagra-Vyas-Resume.pdf",
  },
  siteUrl: "https://kush-fanta.github.io",
  stats: [
    { value: 14, suffix: "", label: "projects on this site" },
    { value: 4, suffix: "", label: "production platforms at work" },
    { value: 2500, suffix: "+", label: "raga pages in Meendh" },
    { value: 300, suffix: "+", label: "DSA problems solved" },
  ],
} as const;

export const education = [
  {
    school: "Indian Institute of Information Technology, Nagpur",
    degree: "B.Tech in Computer Science",
    period: "Nov 2022 – Jun 2026",
    detail: "CGPA 7.8",
    place: "Nagpur, Maharashtra",
  },
  {
    school: "Jawaharlal Nehru School",
    degree: "Class 12",
    period: "2021 – 2022",
    detail: "91.4%",
    place: "Bhopal, Madhya Pradesh",
  },
  {
    school: "Jawaharlal Nehru School",
    degree: "Class 10",
    period: "2019 – 2020",
    detail: "86.6%",
    place: "Bhopal, Madhya Pradesh",
  },
] as const;
