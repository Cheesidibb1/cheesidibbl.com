import { Project, Experiment, Achievement, Technology, LiveService } from "@/types/content";
import { projectSchema } from "./validation";

// Cache for loaded content
let projectsCache: Project[] | null = null;
let experimentsCache: Experiment[] | null = null;
let achievementsCache: Achievement[] | null = null;
let liveServicesCache: LiveService[] | null = null;

// Import all project files directly
import precisiweatherProject from "../../content/projects/precisiweather/project";
import studentsplitterProject from "../../content/projects/studentsplitter/project";
import marketaiProject from "../../content/projects/market-ai/project";
import steamskiesProject from "../../content/projects/steam-skies/project";
import challengeSystemProject from "../../content/projects/challenge-system/project";
import homelabProject from "../../content/projects/homelab/project";
import localaiProject from "../../content/projects/local-ai/project";

// Type for project imports
type ProjectImport = { default: Project } | Project;

// All project imports - NOTE: When adding new projects, add them here
// TODO: Eventually replace with dynamic import system
const projectImports: ProjectImport[] = [
  precisiweatherProject,
  studentsplitterProject,
  marketaiProject,
  steamskiesProject,
  challengeSystemProject,
  homelabProject,
  localaiProject,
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
  experimentsCache = null;
  achievementsCache = null;
  liveServicesCache = null;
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
  if (liveServicesCache) {
    return liveServicesCache;
  }

  // For now, return mock data. This will be replaced with real adapters later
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
