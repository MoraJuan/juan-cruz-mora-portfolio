import type { SkillGroup } from "@/lib/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    items: ["Python", "TypeScript", "JavaScript", "Go", "SQL"],
  },
  {
    id: "backend",
    items: ["FastAPI", "Django", "Node.js", "API REST", "SQLAlchemy", "JWT"],
  },
  {
    id: "frontend",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "databases",
    items: ["PostgreSQL", "MySQL", "Redis", "SQLite"],
  },
  {
    id: "ai",
    items: ["OpenAI", "Anthropic", "Gemini", "LangChain", "Tool calling", "MCP"],
  },
  {
    id: "agents",
    items: ["Claude Code", "Codex", "Cursor"],
  },
  {
    id: "infra",
    items: ["Docker", "Linux", "AWS", "Vercel", "Railway", "Git", "GitHub"],
  },
  {
    id: "integrations",
    items: ["WhatsApp Business API", "WooCommerce", "WordPress"],
  },
];
