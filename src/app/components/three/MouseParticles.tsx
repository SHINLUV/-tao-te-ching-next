"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function MouseParticles() {
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const targetRef = useRef({ x: 0.5, y: 0.5 });

  // 创建几何体
  const geometry = useMemo(() => {
    const count = 200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;

      const colorChoice = Math.random();
      if (colorChoice < 0.4) {
        colors[i * 3] = 0.48;
        colors[i * 3 + 1] = 0.6;
        colors[i * 3 + 2] = 0.54;
      } else if (colorChoice < 0.7) {
        colors[i * 3] = 0.91;
        colors[i * 3 + 1] = 0.94;
        colors[i * 3 + 2] = 0.91;
      } else {
        colors[i * 3] = 0.79;
        colors[i * 3 + 1] = 0.66;
        colors[i * 3 + 2] = 0.43;
      }

      sizes[i] = Math.random() * 0.04 + 0.01;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    return geo;
  }, []);

  // 材质
  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.06,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        opacity: 0.3,
        sizeAttenuation: true,
      }),
    []
  );

  // 监听鼠标
  if (typeof window !== "undefined") {
    window.addEventListener("mousemove", (e) => {
      targetRef.current.x = e.clientX / window.innerWidth;
      targetRef.current.y = 1 - e.clientY / window.innerHeight;
    });
  }

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    const ease = 0.05;
    mouseRef.current.x +=
      (targetRef.current.x - mouseRef.current.x) * ease;
    mouseRef.current.y +=
      (targetRef.current.y - mouseRef.current.y) * ease;

    const offsetX = (mouseRef.current.x - 0.5) * 3;
    const offsetY = (mouseRef.current.y - 0.5) * 2;

    meshRef.current.position.x +=
      (offsetX - meshRef.current.position.x) * 0.02;
    meshRef.current.position.y +=
      (offsetY - meshRef.current.position.y) * 0.02;

    meshRef.current.rotation.y += delta * 0.05;
    meshRef.current.rotation.x += delta * 0.03;
  });

  return <points ref={meshRef} geometry={geometry} material={material} />;
}
