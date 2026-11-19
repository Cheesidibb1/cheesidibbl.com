import { Project } from "@/types/content";

const project: Project = {
  id: "studentsplitter",
  slug: "studentsplitter",
  title: "StudentSplitter",
  shortDescription: "Student grouping and splitting tool for teachers and educators",
  description: "[PLACEHOLDER: Describe the StudentSplitter project - what it does, the problem it solves, and key features]",
  status: "completed",
  category: "software",
  year: 2026,
  featured: true,
  technologies: ["React", "Node.js", "PostgreSQL", "Socket.io"],
  tags: ["productivity", "collaboration", "education"],
  links: {
    github: "https://github.com/cheesidibb1/student-splitter",
  },
  images: {
    thumbnail: "/images/projects/studentsplitter/thumbnail.png",
  },
  milestones: [
    {
      date: "2026-09",
      title: "Launch",
      description: "I made it in one night and launched it to the public.",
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
