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
              <div className="flex flex-col items-center gap-6">
                {/* Orbital spinner */}
                <div className="relative h-24 w-24">
                  {/* Sun core */}
                  <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.6)]" />
                  {/* Orbit 1 */}
                  <div className="absolute inset-[18px] animate-spin rounded-full border border-white/[0.07]" style={{ animationDuration: "2s" }}>
                    <div className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-blue-400 shadow-[0_0_6px_rgba(96,165,250,0.6)]" />
                  </div>
                  {/* Orbit 2 */}
                  <div className="absolute inset-[8px] rounded-full border border-white/[0.05]" style={{ animation: "spin 3.5s linear infinite reverse" }}>
                    <div className="absolute -top-[2.5px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-orange-400 shadow-[0_0_6px_rgba(251,146,60,0.5)]" />
                  </div>
                  {/* Orbit 3 */}
                  <div className="absolute inset-0 animate-spin rounded-full border border-white/[0.04]" style={{ animationDuration: "5s" }}>
                    <div className="absolute -top-[2px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.4)]" />
                  </div>
                </div>
                <span className="text-xs tracking-widest text-white/30 uppercase">Cargando</span>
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
