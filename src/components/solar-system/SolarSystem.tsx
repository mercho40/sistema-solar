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
    <div className="px-4 py-6">
      <div className="overflow-hidden rounded-3xl border border-border/50 shadow-lg">
        <div className="h-[600px] w-full md:h-[750px] lg:h-[850px]">
          <Canvas
            camera={{ position: [0, 20, 30], fov: 50 }}
            style={{ background: "#09090b" }}
          >
        <Suspense
          fallback={
            <Html center>
              <div className="text-sm text-white/50">
                Cargando el sistema solar...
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
      </div>
    </div>
  );
}
