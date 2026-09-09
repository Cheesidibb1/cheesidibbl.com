import Link from "next/link";
import { Project } from "@/types/content";
import { getLiveService } from "@/lib/content/registry";
import { ArrowLeft, ExternalLink, Calendar, Tag, Activity } from "lucide-react";

interface ProjectDetailProps {
  project: Project;
}

export default async function ProjectDetail({ project }: ProjectDetailProps) {
  const liveService = project.uptimeMonitorId
    ? await getLiveService(String(project.uptimeMonitorId))
    : undefined;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">{project.title}</h1>
              <p className="text-zinc-400 text-lg">{project.shortDescription}</p>
            </div>
            {project.featured && (
              <span className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded text-sm">
                Featured
              </span>
            )}
          </div>

          <div className="flex items-center gap-6 mt-4 text-sm text-zinc-500">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              {project.year}
            </div>
            <div className="flex items-center gap-2">
              <Tag size={16} />
              {project.category}
            </div>
            <div className="flex items-center gap-2">
              <span>{project.status}</span>
            </div>
            {liveService && (
              <div className="flex items-center gap-2">
                <span className="capitalize">{liveService.status}</span>
                {typeof liveService.uptime === "number" && (
                  <span>{liveService.uptime.toFixed(2)}% uptime</span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {liveService && (
          <section className="mb-10 rounded-lg border border-zinc-700 bg-zinc-900/70 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Activity size={22} className="text-green-400" />
                <div>
                  <h2 className="font-semibold text-white">Live uptime</h2>
                  <p className="text-sm capitalize text-zinc-400">{liveService.status}</p>
                </div>
              </div>
              {typeof liveService.uptime === "number" ? (
                <div className="text-right">
                  <div className="text-3xl font-bold text-white">{liveService.uptime.toFixed(2)}%</div>
                  <div className="text-xs uppercase tracking-wider text-zinc-500">availability</div>
                </div>
              ) : (
                <span className="text-sm text-zinc-400">Uptime unavailable</span>
              )}
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <Link href="/live" className="text-zinc-300 hover:text-white">All live services →</Link>
              {liveService.url && (
                <a href={liveService.url} target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-white">
                  Open service →
                </a>
              )}
            </div>
          </section>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-4 mb-12">
          {project.links?.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-zinc-200 transition-colors"
            >
              <ExternalLink size={18} />
              Launch Demo
            </a>
          )}
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-zinc-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors"
            >
              View Code
            </a>
          )}
          {project.links?.website && (
            <a
              href={project.links.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-zinc-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors"
            >
              Website
            </a>
          )}
          {project.links?.documentation && (
            <a
              href={project.links.documentation}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-zinc-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors"
            >
              Documentation
            </a>
          )}
        </div>

        {/* Description */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">About</h2>
          <div className="prose prose-invert max-w-none">
            <p className="text-zinc-300 leading-relaxed whitespace-pre-line">
              {project.description}
            </p>
          </div>
        </section>

        {/* Technologies */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Technologies</h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="bg-zinc-800 text-zinc-300 px-3 py-1.5 rounded text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Tags */}
        {project.tags.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Tags</h2>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-zinc-900 text-zinc-400 px-3 py-1.5 rounded text-sm border border-zinc-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Milestones */}
        {project.milestones && project.milestones.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Timeline</h2>
            <div className="space-y-4">
              {project.milestones.map((milestone, index) => (
                <div key={index} className="border-l-2 border-zinc-800 pl-4">
                  <div className="text-sm text-zinc-500 mb-1">{milestone.date}</div>
                  <div className="font-semibold text-white">{milestone.title}</div>
                  {milestone.description && (
                    <div className="text-zinc-400 text-sm mt-1">
                      {milestone.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Statistics */}
        {project.statistics && Object.keys(project.statistics).length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Statistics</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(project.statistics).map(([key, value]) => (
                <div key={key} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
                  <div className="text-sm text-zinc-500 capitalize">{key}</div>
                  <div className="text-2xl font-bold text-white mt-1">{String(value)}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Demo Section (placeholder) */}
        {project.demo && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Interactive Demo</h2>
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 text-center">
              <p className="text-zinc-400">
                Interactive demo component: {project.demo.component}
              </p>
              <p className="text-zinc-500 text-sm mt-2">
                (Demo components will be implemented in a later phase)
              </p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
