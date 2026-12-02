import { Project } from "@/types/content";

const project: Project = {
  id: "local-ai",
  slug: "local-ai",
  title: "Local AI Experiments",
  shortDescription: "Local LLM experiments and custom AI tools",
  description: "Me experimenting with local LLMs and Ai tools such as ollama. This project caused my computer to get stuck in an infinite BSOD loop, so I had to reinstall from a backup and ended up updating my bios.",
  status: "experimental",
  category: "ai",
  year: 2024,
  featured: false,
  technologies: ["Python", "Ollama", "LangChain", "Transformers"],
  tags: ["ai", "llm", "local-inference", "experiments"],
};

export default project;
