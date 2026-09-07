import { Project } from "@/types/content";

const project: Project = {
  id: "studentsplitter",
  slug: "studentsplitter",
  title: "StudentSplitter",
  shortDescription: "Collaborative project management tool for students",
  description: "[PLACEHOLDER: Describe the StudentSplitter project - what it does, the problem it solves, and key features]",
  status: "completed",
  category: "software",
  year: 2023,
  featured: true,
  technologies: ["React", "Node.js", "PostgreSQL", "Socket.io"],
  tags: ["productivity", "collaboration", "education"],
  links: {
    github: "https://github.com/yourusername/studentsplitter",
    demo: "https://studentsplitter.com",
  },
  images: {
    thumbnail: "/images/projects/studentsplitter/thumbnail.png",
  },
  milestones: [
    {
      date: "2023-03",
      title: "MVP development",
      description: "[PLACEHOLDER: Describe initial version]",
    },
    {
      date: "2023-08",
      title: "Launch",
      description: "[PLACEHOLDER: Describe public release]",
    },
  ],
  world: {
    enabled: true,
    position: [-2, 0, 1] as number[],
    scale: 1,
    visualType: "cube",
  },
};

export default project;
