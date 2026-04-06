import { useState, useRef, useCallback } from "react";
import { SolarSystem } from "./SolarSystem";
import { PlanetDetail } from "./PlanetDetail";

export default function SolarSystemApp() {
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const handleSelectPlanet = useCallback((id: string) => {
    setSelectedPlanet(id);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }, []);

  return (
    <section id="explore">
      <SolarSystem
        selectedPlanet={selectedPlanet}
        onSelectPlanet={handleSelectPlanet}
      />
      <div ref={detailRef}>
        <PlanetDetail planetId={selectedPlanet} />
      </div>
    </section>
  );
}
