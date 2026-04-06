import { useRef, useState, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { Group } from "three";
import type { Planet as PlanetData } from "@/data/planets";
import { SaturnRings } from "./SaturnRings";

interface PlanetProps {
  planet: PlanetData;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function Planet({ planet, isSelected, onSelect }: PlanetProps) {
  const groupRef = useRef<Group>(null);
  const angleRef = useRef(Math.random() * Math.PI * 2);
  const [hovered, setHovered] = useState(false);
  const texture = useTexture(planet.texture);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    angleRef.current += delta * planet.orbitSpeed * 0.2;
    const x = Math.cos(angleRef.current) * planet.orbitRadius;
    const z = Math.sin(angleRef.current) * planet.orbitRadius;
    groupRef.current.position.set(x, 0, z);
    // Self-rotation
    const mesh = groupRef.current.children[0];
    if (mesh) mesh.rotation.y += delta * planet.rotationSpeed;
  });

  const handleClick = useCallback(() => {
    onSelect(planet.id);
  }, [planet.id, onSelect]);

  return (
    <group ref={groupRef}>
      <mesh
        onClick={handleClick}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
        scale={hovered ? 1.2 : 1}
      >
        <sphereGeometry args={[planet.size, 32, 32]} />
        <meshStandardMaterial map={texture} />
      </mesh>

      {planet.id === "saturn" && <SaturnRings />}

      {/* Glow on hover/select */}
      {(hovered || isSelected) && (
        <pointLight
          color={new THREE.Color(planet.color)}
          intensity={2}
          distance={planet.size * 8}
        />
      )}

      {(hovered || isSelected) && (
        <Html distanceFactor={15} center style={{ pointerEvents: "none" }}>
          <div className="rounded-lg border border-white/10 bg-black/70 px-3 py-1.5 backdrop-blur-md whitespace-nowrap">
            <span className="text-xs font-medium text-white">
              {planet.name}
            </span>
            {hovered && !isSelected && (
              <span className="ml-2 text-[10px] text-white/50">
                Clic para explorar
              </span>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}
