import { SkillCategory } from "@/app/types";

// `icon` stores an identifier (e.g. a react-icons component name) to be
// resolved to an actual icon component wherever this data is rendered.
// Skills without a real brand icon (protocols/concepts like "REST APIs" or
// "Prompt Engineering") get an identifier that safely falls back to a
// generic icon in getSkillIcon().
export const skills: SkillCategory[] = [
  {
    category: "Backend",
    skills: [
      { name: "Python", icon: "SiPython" },
      { name: "Django", icon: "SiDjango" },
      { name: "FastAPI", icon: "SiFastapi" },
      { name: "REST APIs", icon: "SiRestApis" },
      { name: "PostgreSQL", icon: "SiPostgresql" },
      { name: "Redis", icon: "SiRedis" },
      { name: "Celery", icon: "SiCelery" },
      { name: "WebSockets", icon: "SiWebsockets" },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React.js", icon: "SiReact" },
      { name: "Next.js", icon: "SiNextdotjs" },
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "TypeScript", icon: "SiTypescript" },
      { name: "Tailwind CSS", icon: "SiTailwindcss" },
      { name: "HTML5", icon: "SiHtml5" },
      { name: "CSS3", icon: "SiCss" },
    ],
  },
  {
    category: "AI",
    skills: [
      { name: "OpenAI", icon: "SiOpenai" },
      { name: "LangChain", icon: "SiLangchain" },
      { name: "RAG", icon: "SiRag" },
      { name: "ChromaDB", icon: "SiChromadb" },
      { name: "LangSmith", icon: "SiLangsmith" },
      { name: "Ollama", icon: "SiOllama" },
      { name: "Prompt Engineering", icon: "SiPromptEngineering" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", icon: "SiGit" },
      { name: "GitHub", icon: "SiGithub" },
      { name: "Docker", icon: "SiDocker" },
      { name: "Postman", icon: "SiPostman" },
      { name: "Vercel", icon: "SiVercel" },
      { name: "VS Code", icon: "SiVisualstudiocode" },
      { name: "Linux", icon: "SiLinux" },
      { name: "npm", icon: "SiNpm" },
    ],
  },
];
