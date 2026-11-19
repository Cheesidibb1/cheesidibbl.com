export type ProjectStatus = "active" | "completed" | "paused" | "experimental" | "abandoned";

export type ProjectCategory = "ai" | "weather" | "software" | "hardware" | "minecraft" | "homelab" | "media" | "game" | "other";

export type Milestone = {
  date: string;
  title: string;
  description?: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  status: ProjectStatus;
  category: ProjectCategory;
  year: number;
  featured?: boolean;
  technologies: string[];
  tags: string[];
  uptimeMonitorId?: number;
  links?: {
    github?: string;
    demo?: string;
    website?: string;
    documentation?: string;
  };
  images?: {
    thumbnail?: string;
    gallery?: string[];
  };
  milestones?: Milestone[];
  statistics?: Record<string, string>;
  world?: {
    enabled?: boolean;
    position?: number[];
    scale?: number;
    visualType?: string;
    model?: string;
  };
  demo?: {
    component?: string;
  };
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  updatedAt?: string;
  category?: string;
  tags: string[];
  author?: string;
  image?: string;
};

export type ExperimentStatus = "active" | "experimental" | "paused" | "abandoned" | "completed";

export type Experiment = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  status: ExperimentStatus;
  category: ProjectCategory;
  year: number;
  technologies: string[];
  tags: string[];
  links?: {
    github?: string;
    demo?: string;
  };
  images?: {
    thumbnail?: string;
    gallery?: string[];
  };
  milestones?: Milestone[];
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon?: string;
  requirement: string;
  unlocked?: boolean;
  unlockedAt?: string;
};

export type Technology = {
  name: string;
  category: string;
  count: number;
};

export type LiveServiceStatus = "online" | "offline" | "degraded" | "unknown";

export type LiveService = {
  id: string;
  name: string;
  status: LiveServiceStatus;
  url?: string;
  projectSlug?: string;
  uptime?: number;
  lastChecked?: string;
  description?: string;
};
