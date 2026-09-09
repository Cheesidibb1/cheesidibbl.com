import { Project } from "@/types/content";
import { LiveService } from "@/types/content";
import ProjectCard from "./project-card";

interface ProjectGridProps {
  projects: Project[];
  liveServices?: LiveService[];
}

export default function ProjectGrid({ projects, liveServices = [] }: ProjectGridProps) {
  const servicesByProjectSlug = new Map(
    liveServices
      .filter(service => service.projectSlug)
      .map(service => [service.projectSlug, service]),
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} liveService={
          project.uptimeMonitorId
            ? liveServices.find(service => service.id === String(project.uptimeMonitorId))
            : servicesByProjectSlug.get(project.slug)
        } />
      ))}
    </div>
  );
}
