import { Project } from "@/types/content";

// Visual type registry - maps visual types to their properties
export const VISUAL_TYPES = {
  cube: {
    geometry: "box",
    size: 1,
    color: "#6366f1",
    emissive: "#4f46e5",
    metalness: 0.5,
    roughness: 0.4,
  },
  orb: {
    geometry: "sphere",
    size: 0.8,
    color: "#06b6d4",
    emissive: "#0891b2",
    metalness: 0.3,
    roughness: 0.2,
  },
  planet: {
    geometry: "sphere",
    size: 1.2,
    color: "#10b981",
    emissive: "#059669",
    metalness: 0.2,
    roughness: 0.6,
  },
  machine: {
    geometry: "octahedron",
    size: 0.9,
    color: "#f59e0b",
    emissive: "#d97706",
    metalness: 0.7,
    roughness: 0.3,
  },
  terminal: {
    geometry: "box",
    size: 0.7,
    color: "#ec4899",
    emissive: "#db2777",
    metalness: 0.4,
    roughness: 0.5,
  },
  crystal: {
    geometry: "dodecahedron",
    size: 0.85,
    color: "#8b5cf6",
    emissive: "#7c3aed",
    metalness: 0.6,
    roughness: 0.1,
  },
  ring: {
    geometry: "torus",
    size: 0.9,
    color: "#f97316",
    emissive: "#ea580c",
    metalness: 0.8,
    roughness: 0.2,
  },
} as const;

export type VisualType = keyof typeof VISUAL_TYPES;

export function getVisualTypeConfig(visualType?: string) {
  const type = visualType as VisualType;
  return VISUAL_TYPES[type] || VISUAL_TYPES.cube;
}

export function calculateDefaultPosition(
  index: number,
  total: number
): [number, number, number] {
  // Distribute projects in a tighter spiral pattern so the world feels denser.
  const angle = (index / total) * Math.PI * 2;
  const radius = 5 + (index % 3) * 2.2;
  const y = Math.floor(index / 3) * 2.4 - 2.4;

  return [
    Math.cos(angle) * radius,
    y,
    Math.sin(angle) * radius,
  ];
}

export function getProjectPosition(project: Project, index: number, total: number): [number, number, number] {
  if (project.world?.position && project.world.position.length === 3) {
    const [x, y, z] = project.world.position;
    const authoredPositionScale = 3.5;
    return [x * authoredPositionScale, y * authoredPositionScale, z * authoredPositionScale];
  }
  return calculateDefaultPosition(index, total);
}

export function getProjectScale(project: Project): number {
  return project.world?.scale || 1;
}

export function getProjectVisualType(project: Project): string {
  // Map categories to visual types if not explicitly set
  if (project.world?.visualType) {
    return project.world.visualType;
  }

  const categoryMap: Record<string, string> = {
    ai: "orb",
    weather: "planet",
    software: "cube",
    hardware: "machine",
    minecraft: "crystal",
    homelab: "terminal",
    media: "ring",
    game: "machine",
  };

  return categoryMap[project.category] || "cube";
}
