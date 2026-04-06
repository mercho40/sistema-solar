import { useEffect, useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { planets } from "@/data/planets";
import { fetchPlanetImages, type NASAImage } from "@/lib/nasa";
import type { Mesh } from "three";

function SpinningPlanet({ texture }: { texture: string }) {
  const meshRef = useRef<Mesh>(null);
  const map = useTexture(texture);
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.3;
  });
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.3, 64, 64]} />
      <meshStandardMaterial map={map} />
    </mesh>
  );
}

interface PlanetDetailProps {
  planetId: string | null;
}

export function PlanetDetail({ planetId }: PlanetDetailProps) {
  const [images, setImages] = useState<NASAImage[]>([]);
  const [loadingImages, setLoadingImages] = useState(false);

  const planet = planets.find((p) => p.id === planetId);

  useEffect(() => {
    if (!planetId) return;
    const p = planets.find((p) => p.id === planetId);
    if (!p) return;
    setLoadingImages(true);
    setImages([]);
    fetchPlanetImages(p.name)
      .then(setImages)
      .catch(() => setImages([]))
      .finally(() => setLoadingImages(false));
  }, [planetId]);

  if (!planet) return null;

  const statEntries = [
    { label: "Diameter", value: planet.stats.diameter },
    { label: "Distance from Sun", value: planet.stats.distanceFromSun },
    { label: "Orbital Period", value: planet.stats.orbitalPeriod },
    { label: "Moons", value: planet.stats.moons },
    { label: "Temperature", value: planet.stats.temperature },
    { label: "Mass", value: planet.stats.mass },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="overflow-hidden border-border/50 bg-card/50">
        <CardContent className="p-0">
          <div className="grid md:grid-cols-[1fr_1.5fr]">
            {/* Planet visual */}
            <div className="flex flex-col items-center justify-center border-b border-border/50 p-8 md:border-b-0 md:border-r">
              <div className="aspect-square w-32 md:w-40">
                <Canvas
                  camera={{ position: [0, 0, 5], fov: 35 }}
                  gl={{ alpha: true }}
                  style={{ background: "transparent" }}
                >
                  <ambientLight intensity={0.4} />
                  <directionalLight position={[3, 2, 5]} intensity={1.5} />
                  <Suspense fallback={null}>
                    <SpinningPlanet key={planet.id} texture={planet.texture} />
                  </Suspense>
                </Canvas>
              </div>
              <h2 className="mt-3 text-2xl font-bold tracking-tight">
                {planet.name}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {planet.subtitle}
              </p>
              <div className="mt-4 flex gap-2">
                {planet.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Stats + Fun fact */}
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-2 gap-5">
                {statEntries.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-base font-semibold">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-border/50 bg-muted/30 p-4">
                <p className="mb-2 text-[10px] uppercase tracking-widest text-muted-foreground">
                  Did you know?
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {planet.funFact}
                </p>
              </div>
            </div>
          </div>

          {/* NASA Images strip */}
          <div className="border-t border-border/50 p-6">
            <p className="mb-4 text-[10px] uppercase tracking-widest text-muted-foreground">
              NASA Images
            </p>
            {loadingImages ? (
              <div className="flex gap-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-20 w-28 flex-shrink-0 animate-pulse rounded-lg bg-muted"
                  />
                ))}
              </div>
            ) : images.length === 0 ? (
              <p className="text-sm text-muted-foreground">No images found</p>
            ) : (
              <ScrollArea className="w-full">
                <div className="flex gap-3">
                  {images.map((img, i) => (
                    <img
                      key={i}
                      src={img.url}
                      alt={img.title}
                      className="h-20 w-28 flex-shrink-0 rounded-lg object-cover transition-transform hover:scale-105"
                      loading="lazy"
                    />
                  ))}
                </div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
