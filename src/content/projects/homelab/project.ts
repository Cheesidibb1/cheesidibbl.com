import { Project } from "@/types/content";

const project: Project = {
  id: "homelab",
  slug: "homelab",
  title: "Homelab",
  shortDescription: "Personal server infrastructure and network management",
  description: "[PLACEHOLDER: Describe the Homelab project - what it does, the problem it solves, and key features]",
  status: "active",
  category: "homelab",
  year: 2026,
  featured: true,
  technologies: ["Docker", "Kubernetes", "Linux", "Networking", "Proxmox"],
  tags: ["infrastructure", "networking", "devops"],
  images: {
    thumbnail: "/images/projects/homelab/thumbnail.png",
    gallery: ["/images/projects/homelab/rack1.png", "/images/projects/homelab/network.png"],
  },
  milestones: [
    {
      date: "2026-07",
      title: "First server",
      description: "Initial setup of the first server in the homelab, including basic networking and virtualization.",
    },
    {
      date: "2026-12",
      title: "Planned Infrastructure expansion",
      description: "Expansion of the homelab infrastructure to include additional servers and networking equipment.",
    },
    {
      date: "202?-??",
      title: "Planned Kubernetes migration",
      description: "Migration of services to Kubernetes for improved orchestration and management.",
    },
  ],
  statistics: {
    servers: "1",
    services: "6",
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
