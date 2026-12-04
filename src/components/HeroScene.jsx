import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";

function ParticleCloud() {
  const points = useRef();
  const positions = useMemo(() => {
    const count = 1200;
    const values = new Float32Array(count * 3);
    let seed = 42;
    const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    for (let i = 0; i < count; i += 1) {
      const radius = 2.2 + random() * 4.8;
      const angle = random() * Math.PI * 2;
      values[i * 3] = Math.cos(angle) * radius;
      values[i * 3 + 1] = (random() - 0.5) * 5.2;
      values[i * 3 + 2] = Math.sin(angle) * radius - 1.8;
    }
    return values;
  }, []);
  useFrame(({ clock, pointer }) => {
    if (!points.current) return;
    points.current.rotation.y = clock.elapsedTime * 0.018 + pointer.x * 0.035;
    points.current.rotation.x = Math.sin(clock.elapsedTime * 0.08) * 0.035 - pointer.y * 0.025;
  });
  return <Points ref={points} positions={positions} stride={3} frustumCulled>
    <PointMaterial transparent color="#C9FF3B" size={0.022} sizeAttenuation depthWrite={false} opacity={0.62} />
  </Points>;
}

export default function HeroScene() {
  return <div className="hero-scene" aria-hidden="true">
    <Canvas camera={{ position: [0, 0, 7], fov: 55 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}>
      <ParticleCloud />
    </Canvas>
  </div>;
}
