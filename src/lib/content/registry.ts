import { Project, Experiment, Achievement, BlogPost, Technology, LiveService } from "@/types/content";
import { getRemoteMarkdownPosts } from "@/lib/blog-source";
import { blogPostSchema, projectSchema } from "./validation";

// Cache for loaded content
let projectsCache: Project[] | null = null;
let blogPostsCache: BlogPost[] | null = null;
let experimentsCache: Experiment[] | null = null;
let achievementsCache: Achievement[] | null = null;
let liveServicesCache: LiveService[] | null = null;

// Import all project files directly
import precisiweatherProject from "../../content/projects/precisiweather/project";
import studentsplitterProject from "../../content/projects/studentsplitter/project";
import steamskiesProject from "../../content/projects/steam-skies/project";
import homelabProject from "../../content/projects/homelab/project";
import helloWorldPost from "../../content/blog/hello-world/post";
import createrfProject from "../../content/projects/create-rf/project";
import gingerbreadProject from "../../content/projects/gingerbread/project";
import circuitcraftProject from "../../content/projects/circuitcraft/project";
import coolerProject from "../../content/projects/cooler/project";

// Type for project imports
type ProjectImport = { default: Project } | Project;
type BlogPostImport = { default: BlogPost } | BlogPost;

// All project imports - NOTE: When adding new projects, add them here
// TODO: Eventually replace with dynamic import system
const projectImports: ProjectImport[] = [
  precisiweatherProject,
  studentsplitterProject,
  steamskiesProject,
  homelabProject,
  createrfProject,
  gingerbreadProject,
  circuitcraftProject,
  coolerProject,
];

const blogPostImports: BlogPostImport[] = [
  helloWorldPost,
];

// Helper to validate and parse project
function validateProject(data: unknown): Project {
  try {
    return projectSchema.parse(data);
  } catch (error) {
    console.error("Invalid project data:", error);
    throw new Error(`Project validation failed: ${error instanceof Error ? error.message : "Unknown error"}`);
  }
}

// Clear cache (useful for development or content updates)
export function clearContentCache(): void {
  projectsCache = null;
  blogPostsCache = null;
  experimentsCache = null;
  achievementsCache = null;
  liveServicesCache = null;
}

function validateBlogPost(data: unknown): BlogPost {
  try {
    return blogPostSchema.parse(data);
  } catch (error) {
    console.error("Invalid blog post data:", error);
    throw new Error(`Blog post validation failed: ${error instanceof Error ? error.message : "Unknown error"}`);
  }
}

// Projects
export async function getProjects(): Promise<Project[]> {
  if (projectsCache) {
    return projectsCache;
  }

  const projects: Project[] = [];
  
  for (const projectImport of projectImports) {
    try {
      const projectData = 'default' in projectImport ? projectImport.default : projectImport;
      const project = validateProject(projectData);
      projects.push(project);
    } catch (error) {
      console.error("Failed to load project:", error);
    }
  }

  projectsCache = projects.sort((a, b) => b.year - a.year);
  return projectsCache;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find(p => p.slug === slug);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter(p => p.featured);
}

export async function getProjectsByCategory(category: string): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter(p => p.category === category);
}

export async function getProjectsByStatus(status: string): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter(p => p.status === status);
}

// Blog Posts
export async function getPosts(): Promise<BlogPost[]> {
  if (blogPostsCache && process.env.NODE_ENV !== "development") {
    return blogPostsCache;
  }

  const posts: BlogPost[] = [];

  for (const postImport of blogPostImports) {
    try {
      const postData = "default" in postImport ? postImport.default : postImport;
      const post = validateBlogPost(postData);
      posts.push(post);
    } catch (error) {
      console.error("Failed to load blog post:", error);
    }
  }

  const remotePosts = await getRemoteMarkdownPosts();

  for (const remotePost of remotePosts) {
    posts.push(remotePost);
  }

  const uniquePosts = new Map<string, BlogPost>();
  for (const post of posts) {
    uniquePosts.set(post.slug, post);
  }

  blogPostsCache = [...uniquePosts.values()].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return blogPostsCache;
}

export async function getPost(slug: string): Promise<BlogPost | undefined> {
  const posts = await getPosts();
  return posts.find((post) => post.slug === slug);
}

// Experiments
export async function getExperiments(): Promise<Experiment[]> {
  if (experimentsCache) {
    return experimentsCache;
  }

  // No experiments yet, return empty array
  experimentsCache = [];
  return experimentsCache;
}

export async function getExperiment(slug: string): Promise<Experiment | undefined> {
  const experiments = await getExperiments();
  return experiments.find(e => e.slug === slug);
}

// Achievements
export async function getAchievements(): Promise<Achievement[]> {
  if (achievementsCache) {
    return achievementsCache;
  }

  // No achievements yet, return empty array
  achievementsCache = [];
  return achievementsCache;
}

export async function getAchievement(id: string): Promise<Achievement | undefined> {
  const achievements = await getAchievements();
  return achievements.find(a => a.id === id);
}

// Technologies
export async function getTechnologies(): Promise<Technology[]> {
  const projects = await getProjects();
  const experiments = await getExperiments();
  
  const techMap = new Map<string, { category: string; count: number }>();
  
  for (const project of projects) {
    for (const tech of project.technologies) {
      const existing = techMap.get(tech);
      if (existing) {
        existing.count++;
      } else {
        techMap.set(tech, { category: project.category, count: 1 });
      }
    }
  }
  
  for (const experiment of experiments) {
    for (const tech of experiment.technologies) {
      const existing = techMap.get(tech);
      if (existing) {
        existing.count++;
      } else {
        techMap.set(tech, { category: experiment.category, count: 1 });
      }
    }
  }
  
  return Array.from(techMap.entries())
    .map(([name, data]) => ({
      name,
      category: data.category,
      count: data.count,
    }))
    .sort((a, b) => b.count - a.count);
}

// Live Services
export async function getLiveServices(): Promise<LiveService[]> {
  if (liveServicesCache && !isUptimeKumaConfigured()) {
    return liveServicesCache;
  }

  if (isUptimeKumaConfigured()) {
    const services = await getUptimeKumaServices();
    if (services) {
      return services;
    }
  }

  const mockServices: LiveService[] = [
    {
      id: "precisiweather",
      name: "Precisiweather",
      status: "online",
      url: "https://precisiweather.com",
      lastChecked: new Date().toISOString(),
      description: "Weather prediction system",
    },
    {
      id: "steam-skies",
      name: "Steam Skies",
      status: "unknown",
      description: "Minecraft server",
    },
    {
      id: "market-ai",
      name: "Market AI",
      status: "offline",
      description: "Market analysis system",
    },
  ];

  liveServicesCache = mockServices;
  return liveServicesCache;
}

type UptimeKumaMonitor = {
  id: number;
  name: string;
  url?: string;
  status?: number;
};

type UptimeKumaStatusPage = {
  publicGroupList?: Array<{ monitorList?: UptimeKumaMonitor[] }>;
};

type UptimeKumaHeartbeat = {
  heartbeatList?: Record<string, Array<{ status?: number; time?: string }>>;
  uptimeList?: Record<string, number>;
};

function isUptimeKumaConfigured(): boolean {
  return Boolean(process.env.UPTIME_KUMA_URL && (
    process.env.UPTIME_KUMA_STATUS_PAGE || process.env.UPTIME_KUMA_API_KEY
  ));
}

async function getUptimeKumaServices(): Promise<LiveService[] | null> {
  const baseUrl = process.env.UPTIME_KUMA_URL?.replace(/\/$/, "");
  const slug = process.env.UPTIME_KUMA_STATUS_PAGE;

  if (!baseUrl || !slug) {
    return null;
  }

  try {
    if (slug) {
      const [statusResponse, heartbeatResponse] = await Promise.all([
        fetch(`${baseUrl}/api/status-page/${encodeURIComponent(slug)}`, {
          next: { revalidate: 60 },
        }),
        fetch(`${baseUrl}/api/status-page/heartbeat/${encodeURIComponent(slug)}`, {
          next: { revalidate: 60 },
        }),
      ]);

      if (statusResponse.ok && heartbeatResponse.ok) {
        return mapUptimeKumaStatusPage(
          (await statusResponse.json()) as UptimeKumaStatusPage,
          (await heartbeatResponse.json()) as UptimeKumaHeartbeat,
        );
      }
    }

    if (process.env.UPTIME_KUMA_API_KEY) {
      return await getUptimeKumaMetrics(baseUrl);
    }

    throw new Error("Uptime Kuma status page is unavailable; configure UPTIME_KUMA_API_KEY for metrics access");
  } catch (error) {
    console.error("Unable to load Uptime Kuma status:", error);
    return null;
  }
}

async function getUptimeKumaMetrics(baseUrl: string): Promise<LiveService[]> {
  const response = await fetch(`${baseUrl}/metrics`, {
    headers: getUptimeKumaHeaders(),
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Uptime Kuma metrics returned ${response.status}`);
  }

  const metrics = await response.text();
  const projects = await getProjects();
  const projectsByMonitorId = new Map(
    projects
      .filter(project => project.uptimeMonitorId)
      .map(project => [String(project.uptimeMonitorId), project]),
  );
  const monitors = new Map<string, {
    name?: string;
    url?: string;
    status?: number;
    uptime?: number;
  }>();

  for (const line of metrics.split("\n")) {
    const statusMatch = line.match(/^monitor_status\{([^}]*)\}\s+([\d.-]+)/);
    const uptimeMatch = line.match(/^monitor_uptime_ratio\{([^}]*)\}\s+([\d.-]+)/);
    const match = statusMatch ?? uptimeMatch;

    if (!match) continue;

    const labels = parsePrometheusLabels(match[1]);
    const monitorId = labels.monitor_id;
    if (!monitorId) continue;

    const monitor = monitors.get(monitorId) ?? {};
    monitor.name = labels.monitor_name ?? monitor.name;
    monitor.url = labels.monitor_url ?? monitor.url;

    if (statusMatch) {
      monitor.status = Number(statusMatch[2]);
    }

    if (uptimeMatch && labels.window === "30d") {
      monitor.uptime = Number(uptimeMatch[2]);
    }

    monitors.set(monitorId, monitor);
  }

  return Array.from(monitors, ([id, monitor]) => {
    const project = projectsByMonitorId.get(id);
    return {
      id,
      name: project?.title ?? monitor.name ?? `Monitor ${id}`,
      status: getLiveServiceStatus(monitor.status),
      url: monitor.url,
      projectSlug: project?.slug,
      uptime: getUptimePercentage(monitor.uptime),
      lastChecked: new Date().toISOString(),
    };
  });
}

function parsePrometheusLabels(input: string): Record<string, string> {
  const labels: Record<string, string> = {};
  const labelPattern = /([a-zA-Z_][a-zA-Z0-9_]*)="((?:\\.|[^"\\])*)"/g;
  let match: RegExpExecArray | null;

  while ((match = labelPattern.exec(input)) !== null) {
    labels[match[1]] = match[2].replace(/\\"/g, '"').replace(/\\\\/g, "\\");
  }

  return labels;
}

async function mapUptimeKumaStatusPage(statusPage: UptimeKumaStatusPage, heartbeat: UptimeKumaHeartbeat): Promise<LiveService[]> {
    const heartbeatList = heartbeat.heartbeatList ?? {};
    const uptimeList = heartbeat.uptimeList ?? {};
    const monitors = (statusPage.publicGroupList ?? []).flatMap(group => group.monitorList ?? []);
    const projects = await getProjects();
    const projectsByMonitorId = new Map(
      projects
        .filter(project => project.uptimeMonitorId)
        .map(project => [String(project.uptimeMonitorId), project]),
    );
    const checkedAt = new Date().toISOString();

    const services = monitors.map(monitor => {
      const monitorHeartbeats = heartbeatList[String(monitor.id)] ?? [];
      const latestHeartbeat = monitorHeartbeats[monitorHeartbeats.length - 1];
      const project = projectsByMonitorId.get(String(monitor.id));

      return {
        id: String(monitor.id),
        name: project?.title ?? monitor.name,
        status: getLiveServiceStatus(latestHeartbeat?.status ?? monitor.status),
        url: monitor.url,
        projectSlug: project?.slug,
        uptime: getUptimePercentage(uptimeList[String(monitor.id)]),
        lastChecked: checkedAt,
      };
    });

    const serviceIds = new Set(services.map(service => service.id));
    const unlistedProjectServices = projects
      .filter(project => project.uptimeMonitorId && !serviceIds.has(String(project.uptimeMonitorId)))
      .map(project => ({
        id: String(project.uptimeMonitorId),
        name: project.title,
        status: "unknown" as const,
        projectSlug: project.slug,
        lastChecked: checkedAt,
        description: "Monitor is configured but not listed on the public Uptime Kuma status page.",
      }));

  return [...services, ...unlistedProjectServices];
}

function getUptimeKumaHeaders(): HeadersInit {
  const apiKey = process.env.UPTIME_KUMA_API_KEY;
  return apiKey
    ? { Authorization: `Basic ${Buffer.from(`:${apiKey}`).toString("base64")}` }
    : {};
}

function getLiveServiceStatus(status: number | undefined): LiveService["status"] {
  if (status === 1) return "online";
  if (status === 0) return "offline";
  if (status === 2) return "degraded";
  return "unknown";
}

function getUptimePercentage(uptime: number | undefined): number | undefined {
  if (typeof uptime !== "number" || !Number.isFinite(uptime)) {
    return undefined;
  }

  const percentage = uptime <= 1 ? uptime * 100 : uptime;
  return Math.max(0, Math.min(100, percentage));
}

export async function getLiveService(id: string): Promise<LiveService | undefined> {
  const services = await getLiveServices();
  return services.find(s => s.id === id);
}

// Search
export async function searchContent(query: string): Promise<{
  projects: Project[];
  experiments: Experiment[];
}> {
  const lowerQuery = query.toLowerCase();
  
  const projects = await getProjects();
  const experiments = await getExperiments();
  
  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(lowerQuery) ||
    p.shortDescription.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.technologies.some(t => t.toLowerCase().includes(lowerQuery)) ||
    p.tags.some(t => t.toLowerCase().includes(lowerQuery))
  );
  
  const filteredExperiments = experiments.filter(e => 
    e.title.toLowerCase().includes(lowerQuery) ||
    e.shortDescription.toLowerCase().includes(lowerQuery) ||
    e.description.toLowerCase().includes(lowerQuery) ||
    e.technologies.some(t => t.toLowerCase().includes(lowerQuery)) ||
    e.tags.some(t => t.toLowerCase().includes(lowerQuery))
  );
  
  return {
    projects: filteredProjects,
    experiments: filteredExperiments,
  };
}

// Timeline
export async function getTimeline(): Promise<Array<{
  type: "project" | "experiment";
  item: Project | Experiment;
  year: number;
}>> {
  const projects = await getProjects();
  const experiments = await getExperiments();
  
  const timeline = [
    ...projects.map((p: Project) => ({ type: "project" as const, item: p, year: p.year })),
    ...experiments.map((e: Experiment) => ({ type: "experiment" as const, item: e, year: e.year })),
  ];
  
  return timeline.sort((a, b) => b.year - a.year);
}
