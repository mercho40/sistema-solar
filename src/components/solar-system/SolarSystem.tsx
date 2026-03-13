import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Html } from "@react-three/drei";
import { Suspense } from "react";
import { Sun } from "./Sun";
import { Planet } from "./Planet";
import { OrbitLine } from "./OrbitLine";
import { planets } from "@/data/planets";

interface SolarSystemProps {
  selectedPlanet: string | null;
  onSelectPlanet: (id: string) => void;
}

export function SolarSystem({
  selectedPlanet,
  onSelectPlanet,
}: SolarSystemProps) {
  return (
    <div className="h-[500px] w-full md:h-[600px] lg:h-[700px]">
      <Canvas
        camera={{ position: [0, 20, 30], fov: 50 }}
        style={{ background: "#09090b" }}
      >
        <Suspense
          fallback={
            <Html center>
              <div className="text-sm text-white/50">
                Loading solar system...
              </div>
            </Html>
          }
        >
          <Stars
            radius={100}
            depth={60}
            count={3000}
            factor={4}
            fade
            speed={1}
          />
          <Sun />

          {planets.map((planet) => (
            <group key={planet.id}>
              <OrbitLine radius={planet.orbitRadius} />
              <Planet
                planet={planet}
                isSelected={selectedPlanet === planet.id}
                onSelect={onSelectPlanet}
              />
            </group>
          ))}
        </Suspense>

        <OrbitControls
          enablePan={false}
          minDistance={8}
          maxDistance={60}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}
