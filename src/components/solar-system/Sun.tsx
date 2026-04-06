import { useRef, useState, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture, Html } from "@react-three/drei";
import type { Mesh } from "three";

export function Sun() {
  const meshRef = useRef<Mesh>(null);
  const texture = useTexture("/textures/sun.jpg");
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
    }
  });

  const handleClick = useCallback(() => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, []);

  return (
    <group>
      <pointLight position={[0, 0, 0]} intensity={4} color="#fff5c0" distance={120} />
      <ambientLight intensity={0.5} />

      {/* Textured sun */}
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
        scale={hovered ? 1.05 : 1}
      >
        <sphereGeometry args={[2, 64, 64]} />
        <meshBasicMaterial map={texture} />
      </mesh>

      {hovered && (
        <Html distanceFactor={15} center position={[0, 3, 0]} style={{ pointerEvents: "none" }}>
          <div className="rounded-lg border border-white/10 bg-black/70 px-3 py-1.5 backdrop-blur-md whitespace-nowrap">
            <span className="text-xs font-medium text-white">Sol</span>
            <span className="ml-2 text-[10px] text-white/50">Cambiar tema</span>
          </div>
        </Html>
      )}

      {/* Inner glow */}
      <mesh>
        <sphereGeometry args={[2.15, 32, 32]} />
        <meshBasicMaterial color="#ffaa33" transparent opacity={0.12} />
      </mesh>

      {/* Outer glow */}
      <mesh>
        <sphereGeometry args={[2.6, 32, 32]} />
        <meshBasicMaterial color="#ff8800" transparent opacity={0.06} />
      </mesh>

      {/* Corona */}
      <mesh>
        <sphereGeometry args={[3.2, 32, 32]} />
        <meshBasicMaterial color="#ff6600" transparent opacity={0.025} />
      </mesh>
    </group>
  );
}
