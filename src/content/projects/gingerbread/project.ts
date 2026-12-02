import { Project } from "@/types/content";

const project: Project = {
  id: "gingerbread",
  slug: "gingerbread",
  title: "Gingerbread Generator",
  shortDescription: "A generator to assist in creating gingerbread houses",
  description: `This app takes an address, 3d model, or a custom generated house and generates instructions, recepies, and even 3d printable cookie cutters.`,
  status: "active" as const,
  category: "software" as const,
  year: 2026,
  featured: false,
  technologies: ["Vite", "TypeScript", "Node.js"],
  tags: [],
  uptimeMonitorId: 5,
  links: {
    github: "https://github.com/Cheesidibb1/gingerbread-maker",
    demo: "https://gingerbread.cheesidibbl.com",
    website: "https://gingerbread.cheesidibbl.com",
  },
  images: {
    thumbnail: "/images/projects/gingerbread/thumbnail.png",
  },
  world: {
    enabled: true,
    position: [0, 0, 0] as number[],
    scale: 1,
    visualType: "cube",
  },
};

export default project;
