import { Project } from "@/types/content";

const project: Project = {
  id: "precisiweather",
  slug: "precisiweather",
  title: "Precisiweather",
  shortDescription: "Advanced weather prediction system",
  description: "[PLACEHOLDER: Describe the Precisiweather project - what it does, the problem it solves, and key features]",
  status: "active",
  category: "weather",
  year: 2025,
  featured: true,
  technologies: ["TypeScript", "Python", "Machine Learning", "Weather APIs"],
  tags: ["weather", "prediction", "data-science"],
  links: {
    github: "https://github.com/cheesidibb1/precisiweather",
  },
  images: {
    thumbnail: "/images/projects/precisiweather/thumbnail.png",
    gallery: ["/images/projects/precisiweather/screenshot1.png", "/images/projects/precisiweather/screenshot2.png"],
  },
  milestones: [
    {
      date: "2025-08",
      title: "Project inception",
      description: "I started the Precisiweather project to create a more accurate weather prediction system using machine learning and data analysis.",
    },
    {
      date: "2026-09",
      title: "First public release",
      description: "I launched the first public version of Precisiweather, making it available to users for weather prediction and analysis.",
    },
  ],
  world: {
    enabled: true,
    position: [0, 2, 0] as number[],
    scale: 1.2,
    visualType: "orb",
  },
  demo: {
    component: "PrecisiweatherDemo",
  },
};

export default project;
