import { Project } from "@/types/content";

const project: Project = {
  id: "local-ai",
  slug: "local-ai",
  title: "Local AI Experiments",
  shortDescription: "Local LLM experiments and custom AI tools",
  description: "[PLACEHOLDER: Describe the Local AI Experiments project - what it does, the problem it solves, and key features]",
  status: "experimental",
  category: "ai",
  year: 2024,
  featured: false,
  technologies: ["Python", "Ollama", "LangChain", "Transformers"],
  tags: ["ai", "llm", "local-inference", "experiments"],
  links: {
    github: "https://github.com/yourusername/local-ai",
  },
  images: {
    thumbnail: "/images/projects/local-ai/thumbnail.png",
  },
  milestones: [
    {
      date: "2024-03",
      title: "First experiments",
      description: "[PLACEHOLDER: Describe initial experiments]",
    },
  ],
  world: {
    enabled: true,
    position: [0, 1, -2] as number[],
    scale: 0.8,
    visualType: "terminal",
  },
};

export default project;
