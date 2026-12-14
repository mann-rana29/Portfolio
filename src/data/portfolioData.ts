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
    badge: "Selected · 2026",
    title: "Amazon ML Summer School 2026",
    subtitle: "Selected among 3,000 participants from 130,000+ applicants for an advanced machine learning program",
    image: "/assets/images/certificates/amazon-ml-summer-school-2026.png",
    imageFit: "contain",
    link: "/assets/images/certificates/amazon-ml-summer-school-2026.png",
  },
  {
    id: "acm-protorush",
    badge: "1st Place · 2026",
    title: "ACM ProtoRush 2026",
    subtitle: "Secured first place in Protorush conducted by UPES ACM & ACM-W Student Chapters",
    image: "/assets/images/certificates/protorush-first-place.png",
    imageFit: "contain",
    link: "/assets/images/certificates/protorush-first-place.png",
  },
  {
    id: "udbhav-hackathon",
    badge: "2nd Place · 2025",
    title: "Udbhav — Uttarakhand State-Level Hackathon",
    subtitle: "Secured second place among 100 teams under the Uttarakhand AI Mission",
    image: "/assets/images/certificates/udbhav-25-top-5.jpg",
    imageFit: "contain",
    link: "/assets/images/certificates/udbhav-25-top-5.jpg",
  },
  {
    id: "sih-2026",
    badge: "Top 50 · 2026",
    title: "Smart India Hackathon 2026",
    subtitle: "Recognized among the top 50 teams in the university-level internal selection round",
    image: "/assets/images/certificates/sih-2026-top-50.jpg",
    imageFit: "contain",
    link: "/assets/images/certificates/sih-2026-top-50.jpg",
  },
  {
    id: "open-source-summer",
    badge: "7th Overall · 2024",
    title: "Open Source Summer of Code 2024",
    subtitle: "Ranked 7th overall for active contributions in OPEN Summer of Code",
    image: "/assets/images/certificates/open-summer-of-code.jpg",
    imageFit: "contain",
    link: "/assets/images/certificates/open-summer-of-code.jpg",
  },
  {
    id: "oracle-agentic-ai",
    badge: "Oracle · 2026",
    title: "Oracle Agentic AI Certified Foundations Associate",
    subtitle: "Recognized by Oracle University as Certified Foundations Associate for Agentic AI",
    image: "/assets/images/certificates/oracle-agentic-ai.png",
    imageFit: "contain",
    link: "/assets/images/certificates/oracle-agentic-ai.png",
  },
  {
    id: "oracle-oci-ai-foundations",
    badge: "Oracle · 2026",
    title: "OCI 2025 Certified AI Foundations Associate",
    subtitle: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    image: "/assets/images/certificates/oracle-oci-ai-foundations.png",
    imageFit: "contain",
    link: "/assets/images/certificates/oracle-oci-ai-foundations.png",
  },
  {
    id: "osdhack-26",
    badge: "Merit · 2026",
    title: "OSDHACK'26 — Certificate of Merit",
    subtitle: "Awarded Certificate of Merit for participating in OSDHACK'26 held by OSDC",
    image: "/assets/images/certificates/osdhack-26-merit.png",
    imageFit: "contain",
    link: "/assets/images/certificates/osdhack-26-merit.png",
  },
  {
    id: "accenture-go-for-gold",
    badge: "Gold · 2025",
    title: "Accenture iAspire — Go for Gold",
    subtitle: "Unlocked Gold level during the Go for Gold contest in Accenture iAspire",
    image: "/assets/images/certificates/accenture-iaspire-go-for-gold.png",
    imageFit: "contain",
    link: "/assets/images/certificates/accenture-iaspire-go-for-gold.png",
  },
  {
    id: "google-prompt-design-vertex-ai",
    badge: "Google Cloud",
    title: "Prompt Design in Vertex AI",
    subtitle: "Completed Google Cloud Machine Learning & AI Skill Badge",
    image: "/assets/images/certificates/google-prompt-design-vertex-ai.png",
    imageFit: "contain",
    link: "/assets/images/certificates/google-prompt-design-vertex-ai.png",
  },
  {
    id: "aadi-foundation",
    badge: "Volunteer · 2024",
    title: "Aadi Foundation — Volunteer Internship",
    subtitle: "Certificate of Appreciation for completing 2 months Volunteer internship",
    image: "/assets/images/certificates/aadi-foundation.jpg",
    imageFit: "contain",
    link: "/assets/images/certificates/aadi-foundation.jpg",
  },
];
