import { Project } from "@/types/content";

const project: Project = {
  id: "cooler",
  slug: "cooler",
  title: "SuiterCooler",
  shortDescription: "A physical device which can control the temperature of clothes and cosplayers.",
  description: `A water bottle size device which can cool a water loop using a custom PCB design.`,
  status: "active" as const,
  category: "hardware" as const,
  year: 2026,
  featured: true,
  technologies: ["KiCad", "PCB", "Fusion360"],
  tags: [],
  images: {
    thumbnail: "/images/projects/cooler/thumbnail.png",
  },
  world: {
    enabled: true,
    position: [0, 0, 0] as number[],
    scale: 1,
    visualType: "cube",
  },
};

export default project;
