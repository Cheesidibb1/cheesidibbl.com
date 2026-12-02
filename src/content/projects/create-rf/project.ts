import { Project } from "@/types/content";

const project: Project = {
  id: "create-rf",
  slug: "create-rf",
  title: "Create: RF",
  shortDescription: "A realistic RF mod for create mod and minecraft",
  description: `Create RF is a mod that uses realistic frequencies, antennas, and simulations to make everything as accurate as possible.`,
  status: "completed" as const,
  category: "minecraft" as const,
  year: 2026,
  featured: true,
  technologies: ["Java"],
  tags: [],
  links: {
    github: "https://github.com/Cheesidibb1/Create-RF",
  },
  images: {
    thumbnail: "/images/projects/create-rf/thumbnail.png",
  },
  world: {
    enabled: true,
    position: [0, 0, 0] as number[],
    scale: 1,
    visualType: "cube",
  },
};

export default project;
