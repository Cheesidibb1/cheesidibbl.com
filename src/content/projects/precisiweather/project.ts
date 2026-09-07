import { Project } from "@/types/content";

const project: Project = {
  id: "precisiweather",
  slug: "precisiweather",
  title: "Precisiweather",
  shortDescription: "Advanced weather prediction system",
  description: "[PLACEHOLDER: Describe the Precisiweather project - what it does, the problem it solves, and key features]",
  status: "active",
  category: "weather",
  year: 2024,
  featured: true,
  technologies: ["TypeScript", "Python", "Machine Learning", "Weather APIs"],
  tags: ["weather", "prediction", "data-science"],
  links: {
    github: "https://github.com/yourusername/precisiweather",
    demo: "https://precisiweather.com",
  },
  images: {
    thumbnail: "/images/projects/precisiweather/thumbnail.png",
    gallery: ["/images/projects/precisiweather/screenshot1.png", "/images/projects/precisiweather/screenshot2.png"],
  },
  milestones: [
    {
      date: "2024-01",
      title: "Project inception",
      description: "[PLACEHOLDER: Describe initial development]",
    },
    {
      date: "2024-06",
      title: "First public release",
      description: "[PLACEHOLDER: Describe launch details]",
    },
  ],
  statistics: {
    predictions: "[PLACEHOLDER: number]",
    accuracy: "[PLACEHOLDER: percentage]",
  },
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
