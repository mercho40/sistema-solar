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
  const [lightboxImg, setLightboxImg] = useState<NASAImage | null>(null);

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
    { label: "Diámetro", value: planet.stats.diameter },
    { label: "Distancia al Sol", value: planet.stats.distanceFromSun },
    { label: "Período Orbital", value: planet.stats.orbitalPeriod },
    { label: "Lunas", value: planet.stats.moons },
    { label: "Temperatura", value: planet.stats.temperature },
    { label: "Masa", value: planet.stats.mass },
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
                  ¿Sabías que?
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {planet.funFact}
                </p>
              </div>
            </div>
          </div>

          {/* NASA Images */}
          <div className="border-t border-border/50 p-6">
            <p className="mb-4 text-[10px] uppercase tracking-widest text-muted-foreground">
              Imágenes de la NASA
            </p>
            {loadingImages ? (
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square animate-pulse rounded-xl bg-muted"
                  />
                ))}
              </div>
            ) : images.length === 0 ? (
              <p className="text-sm text-muted-foreground">No se encontraron imágenes</p>
            ) : (
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setLightboxImg(img)}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-border/50 bg-muted transition-all hover:border-foreground/20 hover:shadow-md focus:outline-none"
                  >
                    <img
                      src={img.url}
                      alt={img.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Lightbox */}
          {lightboxImg && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
              onClick={() => setLightboxImg(null)}
            >
              <div
                className="relative mx-4 max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl animate-in zoom-in-95 duration-300"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={lightboxImg.url}
                  alt={lightboxImg.title}
                  className="max-h-[75vh] w-full object-contain"
                />
                <div className="flex items-center justify-between border-t border-white/10 px-5 py-3">
                  <p className="text-sm text-white/70">{lightboxImg.title}</p>
                  <button
                    onClick={() => setLightboxImg(null)}
                    className="rounded-lg px-3 py-1 text-xs text-white/50 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
