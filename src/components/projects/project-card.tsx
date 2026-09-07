"use client";

import { useRouter } from "next/navigation";
import { Project } from "@/types/content";
import { ArrowRight, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const router = useRouter();

  return (
    <div
      role="link"
      tabIndex={0}
      onClick={() => router.push(`/projects/${project.slug}`)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          router.push(`/projects/${project.slug}`);
        }
      }}
      className="group border border-zinc-800 rounded-lg p-6 hover:border-zinc-600 transition-all hover:bg-zinc-900/50 cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold group-hover:text-zinc-300 transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-zinc-500 mt-1">{project.category}</p>
        </div>
        {project.featured && (
          <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded">
            Featured
          </span>
        )}
      </div>

      <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
        {project.shortDescription}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.technologies.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="text-xs bg-zinc-800 text-zinc-400 px-2 py-1 rounded"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 3 && (
          <span className="text-xs text-zinc-500">
            +{project.technologies.length - 3}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-zinc-500">{project.year}</span>
        <div className="flex items-center gap-2">
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs">GitHub</span>
            </a>
          )}
          {project.links?.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={16} />
            </a>
          )}
          <ArrowRight
            size={16}
            className="text-zinc-500 group-hover:text-white group-hover:translate-x-1 transition-all"
          />
        </div>
      </div>
    </div>
  );
}
