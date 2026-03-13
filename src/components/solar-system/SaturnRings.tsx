import * as THREE from "three";
import { useMemo } from "react";

export function SaturnRings() {
  const ringGeometry = useMemo(() => {
    const geo = new THREE.RingGeometry(1.2, 2.0, 64);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const dist = Math.sqrt(x * x + y * y);
      uv.setXY(i, (dist - 1.2) / 0.8, 0.5);
    }
    return geo;
  }, []);

  return (
    <mesh geometry={ringGeometry} rotation={[-Math.PI / 2 + 0.47, 0, 0]}>
      <meshStandardMaterial
        color="#c9a84c"
        side={THREE.DoubleSide}
        transparent
        opacity={0.6}
      />
    </mesh>
  );
}
