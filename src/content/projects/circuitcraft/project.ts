import { Project } from "@/types/content";

const project: Project = {
  id: "circuitcraft",
  slug: "circuitcraft",
  title: "Circuitcraft",
  shortDescription: "A app to help users learn PCB and schematic design easier.",
  description: `This is an app that helps anyone understand how schematics and pcbs are designed, with challenges, built in grading and AI responses.`,
  status: "experimental" as const,
  category: "software" as const,
  year: 2026,
  featured: false,
  technologies: ["Python", "TypeScript", "Javascript"],
  tags: [],
  images: {
    thumbnail: "/images/projects/circuitcraft/thumbnail.png",
  },
  world: {
    enabled: true,
    position: [0, 0, 0] as number[],
    scale: 1,
    visualType: "cube",
  },
};

export default project;
