import { Project } from "@/types/content";

const project: Project = {
  id: "market-ai",
  slug: "market-ai",
  title: "Market AI",
  shortDescription: "AI-powered market analysis and prediction platform",
  description: "[PLACEHOLDER: Describe the Market AI project - what it does, the problem it solves, and key features]",
  status: "paused",
  category: "ai",
  year: 2024,
  featured: true,
  technologies: ["Python", "TensorFlow", "Pandas", "FastAPI"],
  tags: ["ai", "finance", "data-analysis"],
  links: {
    github: "https://github.com/yourusername/market-ai",
  },
  images: {
    thumbnail: "/images/projects/market-ai/thumbnail.png",
  },
  milestones: [
    {
      date: "2024-02",
      title: "Research phase",
      description: "[PLACEHOLDER: Describe initial research]",
    },
    {
      date: "2024-05",
      title: "Prototype",
      description: "[PLACEHOLDER: Describe prototype development]",
    },
  ],
  world: {
    enabled: true,
    position: [2, 0, 1] as number[],
    scale: 1,
    visualType: "machine",
  },
};

export default project;
