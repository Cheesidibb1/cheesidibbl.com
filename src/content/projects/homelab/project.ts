import { Project } from "@/types/content";

const project: Project = {
  id: "homelab",
  slug: "homelab",
  title: "Homelab",
  shortDescription: "Personal server infrastructure and network management",
  description: "[PLACEHOLDER: Describe the Homelab project - what it does, the problem it solves, and key features]",
  status: "active",
  category: "homelab",
  year: 2021,
  featured: true,
  technologies: ["Docker", "Kubernetes", "Linux", "Networking", "Proxmox"],
  tags: ["infrastructure", "networking", "devops"],
  links: {
    documentation: "https://docs.homelab.com",
  },
  images: {
    thumbnail: "/images/projects/homelab/thumbnail.png",
    gallery: ["/images/projects/homelab/rack1.png", "/images/projects/homelab/network.png"],
  },
  milestones: [
    {
      date: "2021-01",
      title: "First server",
      description: "[PLACEHOLDER: Describe initial setup]",
    },
    {
      date: "2022-03",
      title: "Infrastructure expansion",
      description: "[PLACEHOLDER: Describe expansion]",
    },
    {
      date: "2023-11",
      title: "Kubernetes migration",
      description: "[PLACEHOLDER: Describe K8s migration]",
    },
  ],
  statistics: {
    servers: "[PLACEHOLDER: number]",
    services: "[PLACEHOLDER: number]",
  },
  world: {
    enabled: true,
    position: [1, -1, -1] as number[],
    scale: 1,
    visualType: "machine",
  },
  demo: {
    component: "HomelabDemo",
  },
};

export default project;
