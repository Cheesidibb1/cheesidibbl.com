"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, Grid, Stars, Float, Points, PointMaterial } from "@react-three/drei";
import { useRouter } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { Project } from "@/types/content";
import ProjectNode from "./project-node";
import { getProjectPosition } from "@/lib/world/visual-types";

interface World3DProps {
  projects: Project[];
  onProjectClick?: (project: Project) => void;
}

export default function World3D({ projects, onProjectClick }: World3DProps) {
  const router = useRouter();
  const [focusedProject, setFocusedProject] = useState<Project | null>(null);

  const handleProjectClick = (project: Project) => {
    if (onProjectClick) {
      onProjectClick(project);
      return;
    }

    router.push(`/projects/${project.slug}`);
  };

  const handleProjectHover = (project: Project | null) => {
    setFocusedProject(project);
  };

  return (
    <div className="w-full h-full relative">
      <Canvas>
        <Suspense fallback={null}>
          {/* Camera */}
          <PerspectiveCamera makeDefault position={[0, 0, 25]} fov={45} />
          
          {/* Controls */}
          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            rotateSpeed={0.3}
            zoomSpeed={0.5}
            minDistance={8}
            maxDistance={60}
            autoRotate
            autoRotateSpeed={0.3}
          />
          
          {/* Lighting */}
          <ambientLight intensity={0.3} />
          <pointLight position={[15, 15, 15]} intensity={1.5} color="#ffffff" />
          <pointLight position={[-15, -15, -15]} intensity={0.8} color="#4f46e5" />
          <pointLight position={[0, 10, -10]} intensity={0.5} color="#06b6d4" />
          
          {/* Environment */}
          <Environment preset="city" />
          
          {/* Stars background */}
          <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
            speed={1}
          />
          
          {/* Reference grid */}
          <Grid
            args={[40, 40]}
            cellSize={2}
            cellThickness={0.8}
            cellColor="#1e293b"
            sectionSize={10}
            sectionThickness={1.5}
            sectionColor="#334155"
            fadeDistance={50}
            fadeStrength={1}
            followCamera={false}
            infiniteGrid
          />
          
          {/* Floating particles */}
          <Particles />
          
          {/* Project Nodes */}
          {projects.map((project, index) => (
            <Float
              key={project.id}
              speed={2}
              rotationIntensity={0.5}
              floatIntensity={0.5}
            >
              <ProjectNode
                project={project}
                position={getProjectPosition(project, index, projects.length)}
                onClick={handleProjectClick}
                onHover={handleProjectHover}
                isFocused={focusedProject?.id === project.id}
              />
            </Float>
          ))}
        </Suspense>
      </Canvas>

      {/* Hover Info Panel */}
      {focusedProject && (
        <div className="absolute bottom-8 left-8 bg-black/90 backdrop-blur-lg border border-zinc-700/50 rounded-xl p-5 max-w-sm pointer-events-none shadow-2xl shadow-black/50">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 animate-pulse"></div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white w95-keep mb-2">{focusedProject.title}</h3>
              <p className="text-sm text-zinc-400 mb-4 leading-relaxed">{focusedProject.shortDescription}</p>
              <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3">
                <span className="bg-zinc-800/80 px-3 py-1.5 rounded-full border border-zinc-700">{focusedProject.category}</span>
                <span className="bg-zinc-800/80 px-3 py-1.5 rounded-full border border-zinc-700">{focusedProject.status}</span>
                <span className="text-zinc-400">{focusedProject.year}</span>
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
  );
}

function Particles() {
  const particlesCount = 100;
  const positions = useMemo(() => createParticlePositions(particlesCount), [particlesCount]);
  
  return (
    <Points positions={positions}>
      <PointMaterial
        size={0.15}
        color="#6366f1"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </Points>
  );
}

function createParticlePositions(count: number) {
  const positions = new Float32Array(count * 3);

  for (let index = 0; index < count; index++) {
    positions[index * 3] = (Math.random() - 0.5) * 60;
    positions[index * 3 + 1] = (Math.random() - 0.5) * 60;
    positions[index * 3 + 2] = (Math.random() - 0.5) * 60;
  }

  return positions;
}
