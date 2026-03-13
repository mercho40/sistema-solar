import { useState } from "react";
import { SolarSystem } from "./SolarSystem";
import { PlanetDetail } from "./PlanetDetail";

export default function SolarSystemApp() {
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);

  return (
    <section id="explore">
      <SolarSystem
        selectedPlanet={selectedPlanet}
        onSelectPlanet={setSelectedPlanet}
      />
      <PlanetDetail planetId={selectedPlanet} />
    </section>
  );
}
