import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import type { Mesh } from "three";

export function Sun() {
  const meshRef = useRef<Mesh>(null);
  const texture = useTexture("/textures/sun.jpg");

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group>
      <pointLight position={[0, 0, 0]} intensity={2.5} color="#fff5c0" distance={80} />
      <ambientLight intensity={0.12} />

      {/* Textured sun */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshBasicMaterial map={texture} />
      </mesh>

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
