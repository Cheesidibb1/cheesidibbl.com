import { Project } from "@/types/content";

const project: Project = {
  id: "steam-skies",
  slug: "steam-skies",
  title: "Steam Skies",
  shortDescription: "Minecraft server and custom modpack",
  description: "[PLACEHOLDER: Describe the Steam Skies project - what it does, the problem it solves, and key features]",
  status: "active",
  category: "minecraft",
  year: 2022,
  featured: true,
  technologies: ["Java", "Minecraft", "Plugins", "Server Administration"],
  tags: ["minecraft", "gaming", "community"],
  links: {
    website: "https://steam-skies.com",
  },
  images: {
    thumbnail: "/images/projects/steam-skies/thumbnail.png",
    gallery: ["/images/projects/steam-skies/screenshot1.png", "/images/projects/steam-skies/screenshot2.png"],
  },
  milestones: [
    {
      date: "2022-06",
      title: "Server launch",
      description: "[PLACEHOLDER: Describe initial launch]",
    },
    {
      date: "2023-01",
      title: "Major update",
      description: "[PLACEHOLDER: Describe significant update]",
    },
  ],
  statistics: {
    players: "[PLACEHOLDER: number]",
    uptime: "[PLACEHOLDER: percentage]",
  },
  world: {
    enabled: true,
    position: [0, -2, 0] as number[],
    scale: 1.1,
    visualType: "planet",
  },
  demo: {
    component: "SteamSkiesDemo",
  },
};

export default project;
