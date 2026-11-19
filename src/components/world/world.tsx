"use client";

import { useState, useEffect } from "react";
import World3D from "./world-3d";
import Link from "next/link";
import { getProjects } from "@/lib/content/registry";
import { Project } from "@/types/content";

export default function World() {
  const [isWebGLAvailable] = useState<boolean>(() => {
    if (typeof window === "undefined") {
      return true;
    }

    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      return !!gl;
    } catch {
      return false;
    }
  });
  const [use2DMode, setUse2DMode] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  if (!isWebGLAvailable || use2DMode) {
    return <World2D projects={projects} onSwitchTo3D={() => setUse2DMode(false)} />;
  }

  return (
    <div className="w-full h-screen">
      {projects.length > 0 ? (
        <div className="relative w-full h-full">
          <World3D projects={projects} />
          
          {/* Fallback button */}
          <button
            onClick={() => setUse2DMode(true)}
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 backdrop-blur-sm px-4 py-2 rounded text-white w95-keep text-sm border border-zinc-700 transition-colors"
          >
            Switch to 2D
          </button>
        </div>
      ) : (
        <WorldLoading />
      )}
    </div>
  );
}

function World2D({ projects, onSwitchTo3D }: { projects: Project[]; onSwitchTo3D: () => void }) {
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">CHEESIDIBBL</h1>
          <p className="text-zinc-400 mb-4">Explore a digital world containing everything I have built.</p>
          <button
            onClick={onSwitchTo3D}
            className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded text-white w95-keep text-sm border border-zinc-700 transition-colors"
          >
            Try 3D Mode
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="p-4 border border-zinc-800 rounded-lg hover:border-zinc-600 transition-all duration-300 cursor-pointer bg-zinc-900/50 relative hover:bg-zinc-800/50 hover:scale-105 hover:shadow-2xl hover:shadow-black/50"
              onMouseEnter={() => setHoveredProject(project)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <h3 className="font-semibold text-sm mb-1">{project.title}</h3>
              <p className="text-xs text-zinc-500">{project.category}</p>
              <p className="text-xs text-zinc-400 mt-2 line-clamp-2">{project.shortDescription}</p>
            </Link>
          ))}
        </div>

        {/* Hover Info Panel */}
        {hoveredProject && (
          <div className="fixed bottom-8 left-8 bg-black/90 backdrop-blur-lg border border-zinc-700/50 rounded-xl p-5 max-w-sm pointer-events-none shadow-2xl shadow-black/50">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 animate-pulse"></div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white w95-keep mb-2">{hoveredProject.title}</h3>
                <p className="text-sm text-zinc-400 mb-4 leading-relaxed">{hoveredProject.shortDescription}</p>
                <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3">
                  <span className="bg-zinc-800/80 px-3 py-1.5 rounded-full border border-zinc-700">{hoveredProject.category}</span>
                  <span className="bg-zinc-800/80 px-3 py-1.5 rounded-full border border-zinc-700">{hoveredProject.status}</span>
                  <span className="text-zinc-400">{hoveredProject.year}</span>
                </div>
                <div className="text-xs text-zinc-500 flex items-center gap-2">
                  <span className="text-green-400">●</span>
                  Click to view details
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function WorldLoading() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-zinc-500">Loading world...</div>
    </div>
  );
}
