import { Suspense } from "react";
import { getExperiments } from "@/lib/content/registry";

export default function ExperimentsPage() {
  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-2">Experiments</h1>
        <p className="text-zinc-400 mb-8">Work in progress and experimental projects.</p>
        
        <Suspense fallback={<div>Loading experiments...</div>}>
          <ExperimentsContent />
        </Suspense>
      </div>
    </div>
  );
}

async function ExperimentsContent() {
  const experiments = await getExperiments();

  if (experiments.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-zinc-400">No experiments yet. Check back soon!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {experiments.map((experiment) => (
        <div
          key={experiment.id}
          className="p-6 border border-zinc-800 rounded-lg bg-zinc-900/50"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold">{experiment.title}</h3>
              <p className="text-sm text-zinc-500 mt-1">{experiment.category}</p>
            </div>
            <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded">
              {experiment.status}
            </span>
          </div>

          <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
            {experiment.shortDescription}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {experiment.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-xs bg-zinc-800 text-zinc-400 px-2 py-1 rounded"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-500">{experiment.year}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
