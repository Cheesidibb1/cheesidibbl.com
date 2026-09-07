import { Project } from "@/types/content";

const project: Project = {
  id: "challenge-system",
  slug: "challenge-system",
  title: "Challenge System",
  shortDescription: "Gamified challenge tracking and completion platform",
  description: "[PLACEHOLDER: Describe the Challenge System project - what it does, the problem it solves, and key features]",
  status: "completed",
  category: "software",
  year: 2023,
  featured: false,
  technologies: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
  tags: ["gamification", "productivity", "tracking"],
  links: {
    github: "https://github.com/yourusername/challenge-system",
  },
  images: {
    thumbnail: "/images/projects/challenge-system/thumbnail.png",
  },
  milestones: [
    {
      date: "2023-04",
      title: "Development started",
      description: "[PLACEHOLDER: Describe initial development]",
    },
    {
      date: "2023-07",
      title: "Completion",
      description: "[PLACEHOLDER: Describe project completion]",
    },
  ],
  world: {
    enabled: true,
    position: [-1, -1, -1] as number[],
    scale: 0.9,
    visualType: "cube",
  },
};

export default project;
