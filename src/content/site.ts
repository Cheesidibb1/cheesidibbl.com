import { z } from "zod";

const siteSchema = z.object({
  name: z.string(),
  description: z.string(),
  url: z.string().url(),
  author: z.object({
    name: z.string(),
    email: z.string().optional(),
    github: z.string().url().optional(),
    linkedin: z.string().url().optional(),
    twitter: z.string().url().optional(),
  }),
  navigation: z.array(z.object({
    label: z.string(),
    href: z.string(),
    description: z.string().optional(),
  })),
});

const siteConfig = siteSchema.parse({
  name: "Cheesidibbl",
  description: "Explore a digital world containing everything I have built.",
  url: "https://cheesidibbl.com",
  author: {
    name: "Cheesidibbl",
    email: "hello@cheesidibbl.com",
    github: "https://github.com/cheesidibb1",
  },
  navigation: [
    {
      label: "World",
      href: "/",
      description: "Explore the interactive project universe",
    },
    {
      label: "Projects",
      href: "/projects",
      description: "View all projects",
    },
    {
      label: "Experiments",
      href: "/experiments",
      description: "Experimental work in progress",
    },
    {
      label: "Timeline",
      href: "/timeline",
      description: "Project history over time",
    },
    {
      label: "Terminal",
      href: "/terminal",
      description: "Access the system terminal",
    },
    {
      label: "Live",
      href: "/live",
      description: "Live system status",
    },
  ],
});

export default siteConfig;
