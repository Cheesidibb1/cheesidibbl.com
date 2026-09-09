import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProject, getProjects } from "@/lib/content/registry";
import ProjectDetail from "@/components/projects/project-detail";
import siteConfig from "@/content/site";

export const revalidate = 60;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | ${siteConfig.name}`,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <Suspense fallback={<div>Loading project...</div>}>
        <ProjectContent slug={slug} />
      </Suspense>
    </div>
  );
}

async function ProjectContent({ slug }: { slug: string }) {
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}
