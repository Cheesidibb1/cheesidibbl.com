import { Project } from "@/types/content";

const project: Project = {
  id: "steam-skies",
  slug: "steam-skies",
  title: "Steam Skies",
  shortDescription: "Minecraft server and custom modpack",
  description: "Steam skies is a create aeronautics themed Minecraft server and modpack. It features a custom world, unique gameplay mechanics, and a community-driven experience.",
  status: "abandoned",
  category: "minecraft",
  year: 2026,
  featured: false,
  uptimeMonitorId: 2, // Replace with the actual uptime monitor ID if available
  technologies: ["Java", "Minecraft", "Plugins", "Server Administration"],
  tags: ["minecraft", "gaming", "community"],
  links: {
    website: "https://modrinth.com/server/steam-skies",
  },
  images: {
    thumbnail: "/images/projects/steam-skies/thumbnail.png",
    gallery: ["/images/projects/steam-skies/screenshot1.png", "/images/projects/steam-skies/screenshot2.png"],
  },
  milestones: [
    {
      date: "2026-05",
      title: "Server launch",
      description: "Launched the Steam Skies Minecraft server with a custom modpack and world.",
    },
    {
      date: "2026-06",
      title: "Major update",
      description: "Released a major update with new features and improvements.",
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
