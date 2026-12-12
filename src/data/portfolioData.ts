export interface ExperienceItem {
  company: string;
  role: string;
  dates: string;
  logo: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  tags: string[];
  codeUrl: string;
  liveUrl?: string;
  videoPreviewSrc: string;
  videoModalSrc: string;
}

export interface TechSkill {
  name: string;
  icon?: string;
  iconSrc?: string;
}

export interface AchievementItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  image?: string;
  imageFit?: "cover" | "contain";
  link?: string;
}

export const SITE_CONFIG = {
  name: "Mann Rana",
  handle: "mann-rana29",
  email: "mannworks247@gmail.com",
  github: "https://github.com/mann-rana29",
  linkedin: "https://www.linkedin.com/in/mann-rana29",
  leetcode: "https://leetcode.com/u/mann60",
  monkeytype: "https://monkeytype.com/profile/the25thjin",
  resumeEmbedUrl:
    "https://drive.google.com/file/d/1pi7RMgGXpAa_1jG6Hj0aLHo0m5YdQn8j/preview",
  siteUrl: "https://m4nn.vercel.app",
};

export const PHOTO_STACK_IMAGES = [
  "https://res.cloudinary.com/mannr075/image/upload/q_auto,f_auto,w_800/v1779400242/profile3_l5yjyb.jpg",
  "https://res.cloudinary.com/mannr075/image/upload/q_auto,f_auto,w_800/v1779400241/profile1_luv0pe.jpg",
  "https://res.cloudinary.com/mannr075/image/upload/q_auto,f_auto,w_800/v1779400241/profile2_zkpk4m.jpg",
  "https://res.cloudinary.com/mannr075/image/upload/q_auto,f_auto,w_800/v1779400242/profile4_luc792.jpg",
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Groove Innovations",
    role: "Gen AI Intern",
    dates: "May 2026 — Aug 2026",
    logo: "/assets/images/groove_logo.jpg",
    description:
      "Built an AI-powered WhatsApp template builder that enables non-technical users to create Meta-compliant messaging schemas, alongside a real-time webhook pipeline for automated lead scoring, classification, and LLM-based error correction.",
  },
  {
    company: "Oxytal",
    role: "Software Engineer Intern",
    dates: "Jun 2025 — Jul 2025",
    logo: "/assets/images/oxytal_logo.jpg",
    description:
      "Integrated multiple LLMs into CRM workflows and built an AI-powered article generation platform using FastAPI, Python, OpenRouter, and React, while also developing automated cross-browser testing with Playwright and deploying the application on Vercel and Render.",
  },
];

export const TECH_STACK: TechSkill[] = [
  { name: "Python", icon: "py" },
  { name: "Java", icon: "java" },
  { name: "HTML", icon: "html" },
  { name: "CSS", icon: "css" },
  { name: "JavaScript", icon: "js" },
  { name: "TypeScript", icon: "ts" },
  { name: "Spring Boot", icon: "spring" },
  { name: "FastAPI", icon: "fastapi" },
  { name: "LangChain", iconSrc: "/assets/icons/langchain.svg" },
  { name: "LangGraph", iconSrc: "/assets/icons/langgraph.svg" },
  { name: "Redis", icon: "redis" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MySQL", icon: "mysql" },
  { name: "Docker", icon: "docker" },
  { name: "Kafka", icon: "kafka" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "Postman", icon: "postman" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "Next.js", icon: "next" },
  { name: "React", icon: "react" },
  { name: "IntelliJ IDEA", icon: "idea" },
  { name: "VS Code", icon: "vscode" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "chokho",
    name: "Chokho AI",
    description:
      "A smart waste management and routing platform for citizens to report trash and optimize the cleaning routes for MCD vehicles.",
    tags: ["Spring Boot", "FastAPI", "PostgreSQL", "YOLO", "Google Gemini", "Docker"],
    codeUrl: "https://github.com/ChokhoAI",
    liveUrl: "https://chokho-frontend.vercel.app/",
    videoPreviewSrc:
      "https://res.cloudinary.com/mannr075/video/upload/e_volume:400/v1780721808/Choho_AI_for_Accountable_Waste_Management_2026-06-06T04-13-53-242Z_z5zuno.mp4#t=30",
    videoModalSrc:
      "https://res.cloudinary.com/mannr075/video/upload/e_volume:400/v1780721808/Choho_AI_for_Accountable_Waste_Management_2026-06-06T04-13-53-242Z_z5zuno.mp4",
  },
  {
    id: "drawmind",
    name: "DrawMind",
    description:
      "A conversational UML diagram generator for developers and students to make UML diagrams by just writing a single line in natural language. It also supports updates or changes in the diagram.",
    tags: ["FastAPI", "PostgreSQL", "Google Gemini", "Pydantic", "REST APIs"],
    codeUrl: "https://github.com/mann-rana29/DrawMind",
    liveUrl: "https://draw-mind.vercel.app/",
    videoPreviewSrc:
      "https://res.cloudinary.com/mannr075/video/upload/v1779404299/demo_qjrurr.mp4",
    videoModalSrc:
      "https://res.cloudinary.com/mannr075/video/upload/v1779404299/demo_qjrurr.mp4",
  },
  {
    id: "dagadya",
    name: "Dagadya",
    description:
      "A phone call based helpline for farmers to get real time weather alerts, crop advisory, market prices of their crops, and insurance claims support.",
    tags: ["FastAPI", "LangGraph", "MCP", "Websockets", "Twilio", "Pipecat"],
    codeUrl: "https://github.com/mann-rana29/Dagadya-v2",
    videoPreviewSrc:
      "https://res.cloudinary.com/mannr075/video/upload/v1789390952/Offline_Voice_AI_for_Farmers_Dagadia_2026-09-13T19-35-00-124Z_r7ul7p.mp4",
    videoModalSrc:
      "https://res.cloudinary.com/mannr075/video/upload/v1789390952/Offline_Voice_AI_for_Farmers_Dagadia_2026-09-13T19-35-00-124Z_r7ul7p.mp4",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "amazon-ml-summer-school",
    badge: "ML School",
    title: "Selected for Amazon ML Summer School 2026",
    subtitle: "Supervised learning, deep neural networks & generative AI",
  },
  {
    id: "groove-gen-ai",
    badge: "Gen AI Intern",
    title: "Groove Innovations — Autonomous Schema & Webhook Pipelines",
    subtitle: "Cut template creation from 15m to under 2m with self-correcting LLMs",
    image: "/assets/images/groove_logo.jpg",
    imageFit: "contain",
  },
  {
    id: "chokho-ai-platform",
    badge: "Architecture",
    title: "Chokho AI — Polyglot Smart Waste & MCD Routing",
    subtitle: "Spring Boot, FastAPI, YOLO & PostGIS spatial optimization",
    image: "/assets/images/chokho-arc/chokho_banner.png",
    imageFit: "cover",
    link: "https://chokho-frontend.vercel.app/",
  },
  {
    id: "oxytal-swe",
    badge: "SWE Intern",
    title: "Oxytal — Multi-LLM Benchmarking & Content Microservice",
    subtitle: "FastAPI + OpenRouter + Playwright cross-browser automation",
    image: "/assets/images/oxytal_logo.jpg",
    imageFit: "contain",
  },
  {
    id: "drawmind-live",
    badge: "Shipped",
    title: "DrawMind — Conversational Natural-Language UML Studio",
    subtitle: "FastAPI + Gemini + Pydantic structured diagram generation",
    link: "https://draw-mind.vercel.app/",
  },
  {
    id: "dagadya-voice-ai",
    badge: "Voice AI",
    title: "Dagadya — Phone-Call AI Helpline for Farmers",
    subtitle: "LangGraph + MCP + Twilio WebSockets + Pipecat streaming",
    link: "https://github.com/mann-rana29/Dagadya-v2",
  },
];
