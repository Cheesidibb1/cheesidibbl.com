import { Suspense } from "react";
import { getLiveServices, getProjects } from "@/lib/content/registry";
import ProjectGrid from "@/components/projects/project-grid";

export const revalidate = 60;

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-2">Projects</h1>
        <p className="text-zinc-400 mb-8">Explore everything I have built.</p>
        
        <Suspense fallback={<div>Loading projects...</div>}>
          <ProjectsContent />
        </Suspense>
      </div>
    </div>
  );
}

async function ProjectsContent() {
  const [projects, liveServices] = await Promise.all([getProjects(), getLiveServices()]);

  return <ProjectGrid projects={projects} liveServices={liveServices} />;
}
