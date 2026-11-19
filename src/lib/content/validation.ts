import { z } from "zod";

export const projectStatusSchema = z.enum(["active", "completed", "paused", "experimental", "abandoned"]);

export const projectCategorySchema = z.enum(["ai", "weather", "software", "hardware", "minecraft", "homelab", "media", "game", "other"]);

export const milestoneSchema = z.object({
  date: z.string(),
  title: z.string(),
  description: z.string().optional(),
});

export const projectLinksSchema = z.object({
  github: z.string().url().optional(),
  demo: z.string().url().optional(),
  website: z.string().url().optional(),
  documentation: z.string().url().optional(),
}).optional();

export const projectImagesSchema = z.object({
  thumbnail: z.string().optional(),
  gallery: z.array(z.string()).optional(),
}).optional();

export const projectWorldSchema = z.object({
  enabled: z.boolean().optional(),
  position: z.array(z.number()).optional(),
  scale: z.number().optional(),
  visualType: z.string().optional(),
  model: z.string().optional(),
}).optional();

export const projectDemoSchema = z.object({
  component: z.string().optional(),
}).optional();

export const projectSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  shortDescription: z.string().min(1),
  description: z.string().min(1),
  status: projectStatusSchema,
  category: projectCategorySchema,
  year: z.number().min(2000).max(new Date().getFullYear() + 1),
  featured: z.boolean().optional(),
  technologies: z.array(z.string()).min(1),
  tags: z.array(z.string()).default([]),
  uptimeMonitorId: z.number().int().positive().optional(),
  links: projectLinksSchema,
  images: projectImagesSchema,
  milestones: z.array(milestoneSchema).optional(),
  statistics: z.record(z.string(), z.string()).optional(),
  world: projectWorldSchema,
  demo: projectDemoSchema,
});

export const experimentStatusSchema = z.enum(["active", "experimental", "paused", "abandoned", "completed"]);

export const experimentSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  shortDescription: z.string().min(1),
  description: z.string().min(1),
  status: experimentStatusSchema,
  category: projectCategorySchema,
  year: z.number().min(2000).max(new Date().getFullYear() + 1),
  technologies: z.array(z.string()).min(1),
  tags: z.array(z.string()).default([]),
  links: projectLinksSchema,
  images: projectImagesSchema,
  milestones: z.array(milestoneSchema).optional(),
});

export const blogPostSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  excerpt: z.string().min(1),
  content: z.string().min(1),
  publishedAt: z.string().min(1),
  updatedAt: z.string().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).default([]),
  author: z.string().optional(),
  image: z.string().optional(),
});

export const achievementSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().optional(),
  requirement: z.string().min(1),
  unlocked: z.boolean().optional(),
  unlockedAt: z.string().optional(),
});

export const liveServiceStatusSchema = z.enum(["online", "offline", "degraded", "unknown"]);

export const liveServiceSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  status: liveServiceStatusSchema,
  url: z.string().url().optional(),
  projectSlug: z.string().optional(),
  uptime: z.number().min(0).max(100).optional(),
  lastChecked: z.string().optional(),
  description: z.string().optional(),
});
