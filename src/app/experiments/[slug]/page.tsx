import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getExperiment, getExperiments } from "@/lib/content/registry";

export async function generateStaticParams() {
  const experiments = await getExperiments();
  return experiments.map((experiment) => ({
    slug: experiment.slug,
  }));
}

export default async function ExperimentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <Suspense fallback={<div>Loading experiment...</div>}>
        <ExperimentContent slug={slug} />
      </Suspense>
    </div>
  );
}

async function ExperimentContent({ slug }: { slug: string }) {
  const experiment = await getExperiment(slug);

  if (!experiment) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="border-b border-zinc-800 mb-8">
        <div className="mb-4">
          <Link
            href="/experiments"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            ← Back to Experiments
          </Link>
        </div>

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">{experiment.title}</h1>
            <p className="text-zinc-400 text-lg">{experiment.shortDescription}</p>
          </div>
          <span className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded text-sm">
            {experiment.status}
          </span>
        </div>

        <div className="flex items-center gap-6 mt-4 text-sm text-zinc-500">
          <div>{experiment.year}</div>
          <div>{experiment.category}</div>
        </div>
      </div>

      <div className="prose prose-invert max-w-none">
        <p className="text-zinc-300 leading-relaxed whitespace-pre-line">
          {experiment.description}
        </p>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Technologies</h2>
        <div className="flex flex-wrap gap-2">
          {experiment.technologies.map((tech) => (
            <span
              key={tech}
              className="bg-zinc-800 text-zinc-300 px-3 py-1.5 rounded text-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {experiment.milestones && experiment.milestones.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Timeline</h2>
          <div className="space-y-4">
            {experiment.milestones.map((milestone, index) => (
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
        </div>
      )}
    </div>
  );
}
