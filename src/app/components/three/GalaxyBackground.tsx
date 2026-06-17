"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function GalaxyBackground() {
  const meshRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const count = 1500;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const colorPalette = [
      new THREE.Color("#e8efe8"),
      new THREE.Color("#a8c8b8"),
      new THREE.Color("#c4d4c8"),
      new THREE.Color("#7a9a8a"),
    ];

    for (let i = 0; i < count; i++) {
      // 螺旋银河分布
      const radius = Math.random() * 5;
      const spiralAngle = radius * 1.5;
      const spreadAngle = (Math.random() - 0.5) * Math.PI * 0.4;
      const angle = spiralAngle + spreadAngle;

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * (1.5 - radius * 0.15);
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.8;

      const color =
        colorPalette[Math.floor(Math.random() * colorPalette.length)];

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = Math.random() * 0.05 + 0.01;
    }

    return { positions, colors, sizes };
  }, []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.015;
    meshRef.current.rotation.x += delta * 0.005;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          args={[particles.positions, 3]}
          attach="attributes-position"
        />
        <bufferAttribute
          args={[particles.colors, 3]}
          attach="attributes-color"
        />
        <bufferAttribute
          args={[particles.sizes, 1]}
          attach="attributes-size"
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}
