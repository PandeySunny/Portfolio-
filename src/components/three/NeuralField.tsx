"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface NeuralMeshProps {
  isMobile: boolean;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

function NeuralMesh({ isMobile, mouseRef }: NeuralMeshProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const pointsRef = useRef<THREE.Points | null>(null);

  const nodeCount = isMobile ? 42 : 84;

  const { positions, colors, linePositions } = useMemo(() => {
    const pos = new Float32Array(nodeCount * 3);
    const col = new Float32Array(nodeCount * 3);
    const violet = new THREE.Color("#7C5CFF");
    const cyan = new THREE.Color("#22D3EE");

    const coords: THREE.Vector3[] = [];
    for (let i = 0; i < nodeCount; i++) {
      // Deterministic golden-angle spherical distribution for clean aesthetics
      const t = i / nodeCount;
      const phi = Math.acos(1 - 2 * t);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.1 + ((i * 37) % 10) * 0.14;

      const x = radius * Math.sin(phi) * Math.cos(theta) * 1.45;
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.95;
      const z = radius * Math.cos(phi) * 0.9;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      coords.push(new THREE.Vector3(x, y, z));

      const mixed = violet.clone().lerp(cyan, (i % 7) / 6);
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }

    const segments: number[] = [];
    const maxDist = isMobile ? 1.55 : 1.45;
    for (let i = 0; i < coords.length; i++) {
      let connections = 0;
      for (let j = i + 1; j < coords.length; j++) {
        if (connections >= 3) break;
        if (coords[i].distanceTo(coords[j]) < maxDist) {
          segments.push(
            coords[i].x,
            coords[i].y,
            coords[i].z,
            coords[j].x,
            coords[j].y,
            coords[j].z
          );
          connections++;
        }
      }
    }

    return {
      positions: pos,
      colors: col,
      linePositions: new Float32Array(segments),
    };
  }, [isMobile, nodeCount]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const elapsed = state.clock.getElapsedTime();

    const targetRotY = mouseRef.current.x * 0.35 + elapsed * 0.055;
    const targetRotX = -mouseRef.current.y * 0.24 + Math.sin(elapsed * 0.25) * 0.08;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      Math.min(delta * 3, 1)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      Math.min(delta * 3, 1)
    );

    if (pointsRef.current) {
      pointsRef.current.rotation.z = elapsed * 0.015;
    }
  });

  return (
    <group ref={groupRef} position={[0.4, 0, 0]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.065 : 0.055}
          vertexColors
          transparent
          opacity={0.92}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#7C5CFF"
          transparent
          opacity={0.22}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

export default function NeuralField() {
  const reducedMotion = useReducedMotionSafe();
  const [isMobile, setIsMobile] = useState(false);
  const [webglReady, setWebglReady] = useState(true);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  if (reducedMotion || !webglReady) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-violet-accent/20 blur-[120px]" />
        <div className="absolute bottom-[-15%] left-[-5%] h-[360px] w-[360px] rounded-full bg-cyan-accent/15 blur-[120px]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-85"
    >
      <Canvas
        dpr={[1, isMobile ? 1.25 : 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 48 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", () =>
            setWebglReady(false)
          );
        }}
      >
        <NeuralMesh isMobile={isMobile} mouseRef={mouseRef} />
      </Canvas>
    </div>
  );
}
