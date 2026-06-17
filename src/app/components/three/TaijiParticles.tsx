"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function ParticleField({ count = 2000 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    // 颜色调色板：月光白 → 玉石青 → 深空灰
    const palette = [
      new THREE.Color("#e8efe8"), // 月光白
      new THREE.Color("#c4d4c8"), // 淡玉石
      new THREE.Color("#7a9a8a"), // 玉石青
      new THREE.Color("#a8c8b8"), // 浅青
      new THREE.Color("#4a5a5a"), // 深空灰
    ];

    for (let i = 0; i < count; i++) {
      // 太极形状：两个鱼眼分布的粒子
      const isYin = i < count * 0.48;
      const isYang = i >= count * 0.48 && i < count * 0.96;
      const isDot = i >= count * 0.96;

      let x: number, y: number, z: number;

      if (isDot) {
        // 粒子分配在太极的两个"鱼眼"周围
        const dotIdx = i - count * 0.96;
        const isTopDot = dotIdx < (count * 0.04) / 2;
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 0.15 + 0.05;
        x = Math.cos(angle) * radius + (isTopDot ? 0 : 0);
        y = Math.sin(angle) * radius + (isTopDot ? 0.5 : -0.5);
        z = (Math.random() - 0.5) * 0.2;
      } else {
        // 太极 S 曲线分布
        const angle = Math.random() * Math.PI * 2;
        const maxR = 1.8;

        // 使用多层半径让粒子形成太极圆盘
        const r = Math.pow(Math.random(), 0.5) * maxR;

        // 判断在圆的左半还是右半
        x = Math.cos(angle) * r;
        y = Math.sin(angle) * r;
        z = (Math.random() - 0.5) * 0.3;

        if (isYin) {
          // Yin (dark side) - 左侧
          if (x > 0 && Math.abs(x) > 0.1) {
            x = -Math.abs(x);
          }
        } else {
          // Yang (light side) - 右侧
          if (x < 0 && Math.abs(x) > 0.1) {
            x = Math.abs(x);
          }
        }
      }

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // 颜色分配
      let color: THREE.Color;
      if (isYin) color = palette[2 + Math.floor(Math.random() * 3)];
      else if (isYang) color = palette[Math.floor(Math.random() * 2)];
      else color = palette[4];

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = Math.random() * 0.04 + 0.01;
    }

    return { positions, colors, sizes };
  }, [count]);

  // Mouse interaction
  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.z += delta * 0.08;
    meshRef.current.rotation.y += delta * 0.03;

    // Smoothly follow mouse
    const targetX = mouseRef.current.x * 0.2;
    const targetY = -mouseRef.current.y * 0.2;
    meshRef.current.rotation.x +=
      (targetY - meshRef.current.rotation.x) * 0.02;
    meshRef.current.rotation.y +=
      (targetX - meshRef.current.rotation.y) * 0.02;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles.positions, 3]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[particles.colors, 3]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[particles.sizes, 1]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

function FloatingDust({ count = 300 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return positions;
  }, [count]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.02;
    meshRef.current.rotation.x += delta * 0.01;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute args={[particles, 3]} attach="attributes-position" />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#a8c8b8"
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

export default function TaijiParticles() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <ParticleField count={2000} />
      <FloatingDust count={300} />
    </>
  );
}
