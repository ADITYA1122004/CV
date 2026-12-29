/**
 * SINGLE SOURCE OF TRUTH FOR YOUR PORTFOLIO
 * -----------------------------------------
 * Update email, siteUrl, socials, and additional project details here
 * whenever you're ready. Every page reads directly from this file.
 */

export type ProjectCategory = "Full-Stack" | "AI / ML";

export type PreviewVariant = "stoictrack" | "doc-summarizer";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectDecision {
  title: string;
  detail: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  year: string;
  role: string;
  duration: string;
  status?: string;
  featured: boolean;
  preview: PreviewVariant;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  metrics: ProjectMetric[];
  problem: string;
  architecture: string[];
  decisions: ProjectDecision[];
  outcomes: string[];
}

export interface ExperienceItem {
  period: string;
  duration: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillItem {
  name: string;
  icon:
    | "python"
    | "sql"
    | "javascript"
    | "html"
    | "css"
    | "react"
    | "django"
    | "fastapi"
    | "wordpress"
    | "numpy"
    | "pandas"
    | "huggingface"
    | "t5"
    | "forest"
    | "claude"
    | "gemini"
    | "codex"
    | "elevenlabs"
    | "stitch"
    | "vercel"
    | "supabase"
    | "sqlite"
    | "github"
    | "postman"
    | "docker"
    | "figma"
    | "canva";
}

export interface SkillGroup {
  index: string;
  title: string;
  description: string;
  iconKey: "code" | "globe" | "brain" | "sparkles" | "cloud" | "palette";
  skills: SkillItem[];
}

export interface EducationItem {
  degree: string;
  field: string;
  scoreLabel: string;
  scoreValue: string;
  focus: string[];
}

export interface EngineeringNote {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  sections: {
    heading?: string;
    paragraphs: string[];
    code?: {
      language: string;
      content: string;
    };
  }[];
}

export interface Principle {
  index: string;
  title: string;
  description: string;
}

export interface SetupSpec {
  label: string;
  value: string;
}

export const SITE_CONFIG = {
  name: "Aditya S",
  initials: "AS",
  role: "Python Full-Stack & AI/ML Developer",
  location: "India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",
  email: "your.email@example.com", // Replace with your email
  siteUrl: "https://adityas.dev", // Replace with your deployed URL
  availability: {
    active: true,
    label: "Open to internships & engineering roles",
  },
  headline: "Building full-stack products & practical AI systems.",
  subheadline:
    "B.Tech student in Artificial Intelligence & Data Science (CGPA 8.13) with hands-on experience in Python full-stack development, UI/UX design, and ML/LLM projects.",
  aboutShort:
    "I build web applications and applied ML pipelines—combining clean backend engineering in Python with thoughtful UI/UX craft in React and Figma.",
  aboutParagraphs: [
    "I am pursuing a B.Tech in Artificial Intelligence and Data Science (CGPA 8.13), focused on turning practical machine learning models and full-stack ideas into clean, usable software.",
    "Through internships at Rasa.ai Labs and Beta, I have worked across both ends of modern product engineering—from deploying a T5-small transformer and Random Forest pipeline for document summarization and suspicious activity detection, to contributing to a B2B e-commerce platform and designing UI/UX flows in Figma.",
    "My toolkit spans Python, SQL, JavaScript, React, Django, FastAPI, Supabase, Docker, and modern AI developer workflows including Claude, Gemini, Codex, ElevenLabs, and Google Stitch.",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com" }, // Replace with your profile URL
    { label: "LinkedIn", href: "https://linkedin.com" }, // Replace with your profile URL
  ],
  currentFocus: [
    "Python full-stack engineering",
    "Applied ML & LLM workflows",
    "UI/UX & product design (Figma)",
  ],
  stats: [
    { label: "AI & Data Science", value: "B.Tech" },
    { label: "Academic CGPA", value: "8.13" },
    { label: "Internships", value: "02" },
    { label: "Core Stack", value: "Py + JS" },
  ],
};

export const EDUCATION: EducationItem = {
  degree: "Bachelor of Technology (B.Tech)",
  field: "Artificial Intelligence and Data Science",
  scoreLabel: "CGPA",
  scoreValue: "8.13",
  focus: [
    "Machine Learning & Transformers",
    "Data Analysis (NumPy & Pandas)",
    "Full-Stack Web Engineering",
    "Databases & SQL",
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    title: "Programming",
    description: "Core languages used for backend logic, data work, and web interactivity.",
    iconKey: "code",
    skills: [
      { name: "Python", icon: "python" },
      { name: "SQL", icon: "sql" },
      { name: "JavaScript", icon: "javascript" },
    ],
  },
  {
    index: "02",
    title: "Web Development",
    description: "Frontend interfaces, Python backend frameworks, and CMS builds.",
    iconKey: "globe",
    skills: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "React", icon: "react" },
      { name: "Django", icon: "django" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "WordPress", icon: "wordpress" },
    ],
  },
  {
    index: "03",
    title: "Data & ML",
    description: "Numerical computing, tabular data processing, and applied NLP/ML models.",
    iconKey: "brain",
    skills: [
      { name: "NumPy", icon: "numpy" },
      { name: "Pandas", icon: "pandas" },
      { name: "Hugging Face", icon: "huggingface" },
      { name: "T5 Transformer", icon: "t5" },
      { name: "Random Forest", icon: "forest" },
    ],
  },
  {
    index: "04",
    title: "AI & Generative Tools",
    description: "LLM platforms, AI coding assistants, voice synthesis, and rapid prototyping.",
    iconKey: "sparkles",
    skills: [
      { name: "Claude", icon: "claude" },
      { name: "Gemini", icon: "gemini" },
      { name: "Codex", icon: "codex" },
      { name: "ElevenLabs", icon: "elevenlabs" },
      { name: "Google Stitch", icon: "stitch" },
    ],
  },
  {
    index: "05",
    title: "Cloud, DB & DevOps",
    description: "Deployment platforms, databases, API testing, containers, and version control.",
    iconKey: "cloud",
    skills: [
      { name: "Vercel", icon: "vercel" },
      { name: "Supabase", icon: "supabase" },
      { name: "SQLite", icon: "sqlite" },
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "postman" },
      { name: "Docker", icon: "docker" },
    ],
  },
  {
    index: "06",
    title: "Design & UI/UX",
    description: "Interface design, wireframing, visual systems, and creative assets.",
    iconKey: "palette",
    skills: [
      { name: "Figma", icon: "figma" },
      { name: "Canva Affinity", icon: "canva" },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "stoictrack",
    index: "01",
    title: "StoicTrack",
    tagline: "Fitness tracking and personal wellness application.",
    summary:
      "A focused wellness and fitness tracking app designed around consistency and clean daily logging. Detailed architecture notes, screenshots, and metrics will be added soon.",
    category: "Full-Stack",
    year: "2026",
    role: "Creator & Developer",
    duration: "In Progress",
    status: "Details coming soon",
    featured: true,
    preview: "stoictrack",
    stack: ["Fitness", "Wellness", "Product Design"],
    metrics: [
      { label: "Category", value: "Wellness" },
      { label: "Status", value: "WIP" },
      { label: "Write-up", value: "Soon" },
    ],
    problem:
      "Full problem statement and feature breakdown will be updated once project details are finalized.",
    architecture: [
      "Core tracking workflow and data model details coming soon.",
      "Interface layout and responsive component breakdown coming soon.",
    ],
    decisions: [
      {
        title: "Case study in progress",
        detail:
          "More technical decisions, stack specifics, and outcomes for StoicTrack will be added in the next update.",
      },
    ],
    outcomes: [
      "Full project write-up, links, and metrics will be published here once shared.",
    ],
  },
  {
    slug: "document-summarizer-suspicious-activity-detection",
    index: "02",
    title: "Document Summarizer & Suspicious Activity Detection",
    tagline:
      "ML/LLM system combining T5-small summarization with Random Forest classification.",
    summary:
      "Built during the Rasa.ai Labs internship (July–August 2025), pairing a lightweight Hugging Face T5-small transformer for document summarization with a Random Forest classifier for suspicious activity detection.",
    category: "AI / ML",
    year: "2025",
    role: "ML / LLM Intern · Rasa.ai Labs",
    duration: "1 month",
    status: "Completed",
    featured: true,
    preview: "doc-summarizer",
    stack: ["Python", "T5-small", "Hugging Face", "Random Forest", "NumPy", "Pandas"],
    metrics: [
      { label: "Summarizer", value: "T5-small" },
      { label: "Classifier", value: "Random Forest" },
      { label: "Framework", value: "Hugging Face" },
    ],
    problem:
      "Reviewing lengthy documents and flagging suspicious patterns manually is time-consuming. The project needed to run both text summarization and risk classification reliably under constrained local system resources.",
    architecture: [
      "Abstractive document summarization powered by the Hugging Face T5-small transformer model, deliberately sized to stay within available compute and memory limits.",
      "Suspicious activity detection pipeline driven by a supervised Random Forest classifier built to evaluate structured/extracted activity features.",
      "End-to-end Python workflow structured for clean separation between document preprocessing, summarization inference, and anomaly classification.",
    ],
    decisions: [
      {
        title: "T5-small for resource efficiency",
        detail:
          "Chose the small variant of the T5 transformer from Hugging Face to balance summarization quality with practical system memory and inference speed constraints.",
      },
      {
        title: "Random Forest for interpretable classification",
        detail:
          "Selected a Random Forest classifier for the suspicious activity detection module due to its reliability on tabular features and straightforward evaluation.",
      },
    ],
    outcomes: [
      "Successfully delivered both the document summarization and suspicious activity detection components within the 1-month Rasa.ai Labs internship.",
      "Demonstrated practical model selection aligned with hardware constraints using open-source Hugging Face tooling.",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "Jan 2026 — Apr 2026",
    duration: "3 months",
    role: "Python Full-Stack Developer Intern",
    company: "Beta",
    location: "Internship",
    summary:
      "Contributed across backend/full-stack product development and UI/UX design for a B2B e-commerce platform.",
    highlights: [
      "Worked on a B2B e-commerce application.",
      "Contributed to the overall design and structure of the project.",
      "Designed and collaborated on UI/UX projects using Figma.",
    ],
    stack: ["Python", "Full-Stack", "B2B E-Commerce", "UI/UX", "Figma"],
  },
  {
    period: "Jul 2025 — Aug 2025",
    duration: "1 month",
    role: "ML / LLM Intern",
    company: "Rasa.ai Labs",
    location: "Internship",
    summary:
      "Built an applied ML and LLM project focused on automated document summarization and suspicious activity detection.",
    highlights: [
      "Developed a document summarizer using the T5 transformer model (small version via Hugging Face, chosen to fit system requirements).",
      "Implemented a Random Forest classifier for suspicious activity detection.",
    ],
    stack: ["Python", "T5-small", "Hugging Face", "Random Forest", "ML / LLM"],
  },
];

export const ENGINEERING_NOTES: EngineeringNote[] = [];

export const PRINCIPLES: Principle[] = [
  {
    index: "01",
    title: "Practical model selection",
    description:
      "Match model complexity to real system constraints—like choosing T5-small when hardware budgets matter.",
  },
  {
    index: "02",
    title: "Design meets engineering",
    description:
      "Strong products pair dependable Python/JS code with clear UI/UX structure drafted thoughtfully in Figma.",
  },
  {
    index: "03",
    title: "Learn by shipping",
    description:
      "Internships, real prototypes, and applied AI tools sharpen judgment faster than theory alone.",
  },
  {
    index: "04",
    title: "Keep systems readable",
    description:
      "Clean structure, explicit API contracts, and modular components make projects easy to iterate on and hand off.",
  },
];

export const SETUP_SPECS: SetupSpec[] = [
  { label: "Degree", value: "B.Tech in Artificial Intelligence & Data Science (CGPA 8.13)" },
  { label: "Languages", value: "Python, SQL, JavaScript" },
  { label: "Web Stack", value: "HTML, CSS, React, Django, FastAPI, WordPress" },
  { label: "Data & AI", value: "NumPy, Pandas, Hugging Face (T5-small), Random Forest" },
  { label: "AI Tools", value: "Claude, Gemini, Codex, ElevenLabs, Google Stitch" },
  { label: "Cloud & Design", value: "Vercel, Supabase, SQLite, Docker, GitHub, Postman, Figma, Canva Affinity" },
];
