"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Project } from "@/types/content";
import { getVisualTypeConfig, getProjectScale, getProjectVisualType } from "@/lib/world/visual-types";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ProjectNodeProps {
  project: Project;
  position: [number, number, number];
  onClick?: (project: Project) => void;
  onHover?: (project: Project | null) => void;
  isFocused?: boolean;
}

export default function ProjectNode({ project, position, onClick, onHover, isFocused = false }: ProjectNodeProps) {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  const visualConfig = getVisualTypeConfig(getProjectVisualType(project));
  const scale = getProjectScale(project);
  const texture = useMemo(() => createRandomTexture(visualConfig.color), [visualConfig.color]);

  const handleClick = () => {
    if (onClick) {
      onClick(project);
    } else {
      router.push(`/projects/${project.slug}`);
    }
  };

  const handlePointerOver = () => {
    setIsHovered(true);
    if (onHover) {
      onHover(project);
    }
  };

  const handlePointerOut = () => {
    setIsHovered(false);
    if (onHover) {
      onHover(null);
    }
  };

  const prefersReducedMotion = () => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  };

  // Pulse animation for glow
  useFrame((state) => {
    if (glowRef.current && !prefersReducedMotion()) {
      const time = state.clock.getElapsedTime();
      const pulse = Math.sin(time * 2) * 0.1 + 1;
      glowRef.current.scale.setScalar(pulse);
    }
  });

  const currentScale = isFocused ? scale * 1.3 : scale;

  return (
    <group position={position}>
      {/* Glow effect */}
      <mesh ref={glowRef} scale={currentScale * 1.5}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color={visualConfig.emissive}
          transparent
          opacity={isHovered ? 0.3 : 0.1}
        />
      </mesh>

      {/* Main mesh */}
      <mesh
        ref={meshRef}
        scale={currentScale}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        {/* Dynamic geometry based on visual type */}
        {visualConfig.geometry === "box" && <boxGeometry args={[1, 1, 1]} />}
        {visualConfig.geometry === "sphere" && <icosahedronGeometry args={[0.7, 1]} />}
        {visualConfig.geometry === "octahedron" && <octahedronGeometry args={[0.7]} />}
        {visualConfig.geometry === "dodecahedron" && <dodecahedronGeometry args={[0.6]} />}
        {visualConfig.geometry === "torus" && <torusGeometry args={[0.5, 0.2, 16, 32]} />}

        {/* Material with visual type colors */}
        <meshStandardMaterial
          color="#ffffff"
          map={texture ?? undefined}
          emissive={isHovered ? visualConfig.emissive : visualConfig.emissive}
          emissiveIntensity={isHovered ? 0.8 : 0.3}
          metalness={visualConfig.metalness}
          roughness={visualConfig.roughness}
        />
      </mesh>

      {/* Inner core */}
      <mesh scale={currentScale * 0.4}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial
          color={visualConfig.emissive}
          transparent
          opacity={isHovered ? 0.8 : 0.5}
        />
      </mesh>
    </group>
  );
}

function createRandomTexture(baseColor: string): THREE.CanvasTexture | null {
  if (typeof document === "undefined") {
    return null;
  }

  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");

  if (!context) {
    return null;
  }

  const color = new THREE.Color(baseColor);
  const imageData = context.createImageData(size, size);

  for (let index = 0; index < imageData.data.length; index += 4) {
    const variation = 0.7 + Math.random() * 0.6;
    imageData.data[index] = Math.min(255, color.r * 255 * variation);
    imageData.data[index + 1] = Math.min(255, color.g * 255 * variation);
    imageData.data[index + 2] = Math.min(255, color.b * 255 * variation);
    imageData.data[index + 3] = 255;
  }

  context.putImageData(imageData, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
