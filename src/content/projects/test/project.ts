import { Project } from "@/types/content";

const project: Project = {
  id: "test",
  slug: "test",
  title: "test",
  shortDescription: "a lil test",
  description: `a full description`,
  status: "experimental" as const,
  category: "game" as const,
  year: 2026,
  featured: true,
  technologies: ["unreal"],
  tags: [],
  images: {
    thumbnail: "/images/projects/test/thumbnail.png",
  },
  world: {
    enabled: true,
    position: [0, 0, 0] as number[],
    scale: 1,
    visualType: "cube",
  },
};

export default project;
