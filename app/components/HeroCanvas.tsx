"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PerspectiveCamera } from "@react-three/drei";

type FlowFieldProps = {
  particleCount?: number;
};

const vertexShader = /* glsl */ `
  uniform float uTime;
  attribute float aScale;
  attribute vec3 aOffset;

  varying float vScale;
  varying float vDepth;

  void main() {
    vec3 transformed = position;
    float time = uTime * 0.35;

    float flow = sin(time * 0.7 + aOffset.x * 4.0) * 0.5 + cos(time + aOffset.y * 3.5) * 0.5;
    float pulse = sin(time * 1.5 + aOffset.z * 6.0) * 0.3;

    transformed += aOffset * (0.8 + pulse);
    transformed += vec3(flow * 0.3, pulse * 0.5, sin(time + aOffset.z * 5.0) * 0.4);

    vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
    gl_PointSize = aScale * (50.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    vScale = aScale;
    vDepth = -mvPosition.z;
  }
`;

const fragmentShader = /* glsl */ `
  varying float vScale;
  varying float vDepth;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    float alpha = smoothstep(0.5, 0.0, dist);
    float glow = smoothstep(0.4, 0.0, dist) * 0.9;
    float depthFactor = clamp(vDepth / 12.0, 0.0, 1.0);
    vec3 color = mix(vec3(0.35, 0.45, 0.75), vec3(0.95, 0.85, 0.55), depthFactor);
    gl_FragColor = vec4(color, alpha * glow);
  }
`;

function FlowFieldPoints({ particleCount = 2200 }: FlowFieldProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const { positions, scales, offsets } = useMemo(() => {
    const positionArray = new Float32Array(particleCount * 3);
    const scaleArray = new Float32Array(particleCount);
    const offsetArray = new Float32Array(particleCount * 3);

    const spiralRadius = 2.8;
    const layers = 6;

    for (let i = 0; i < particleCount; i++) {
      const layer = i % layers;
      const theta = (i / particleCount) * Math.PI * 16;
      const radius = spiralRadius * (0.3 + layer / layers);
      const x = Math.cos(theta) * radius;
      const y = (layer / layers) * 2.5 - 1.2;
      const z = Math.sin(theta) * radius;

      positionArray[i * 3] = x * 0.6;
      positionArray[i * 3 + 1] = y;
      positionArray[i * 3 + 2] = z * 0.6;

      offsetArray.set(
        [
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2
        ],
        i * 3
      );

      scaleArray[i] = 6 + Math.random() * 8;
    }

    return {
      positions: positionArray,
      scales: scaleArray,
      offsets: offsetArray
    };
  }, [particleCount]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (!materialRef.current || !pointsRef.current) return;
    materialRef.current.uniforms.uTime.value = clock.elapsedTime;
    pointsRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.1) * 0.25;
    pointsRef.current.rotation.x = Math.cos(clock.elapsedTime * 0.05) * 0.15;
  });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 }
    }),
    []
  );

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aScale" count={scales.length} array={scales} itemSize={1} />
        <bufferAttribute attach="attributes-aOffset" count={offsets.length / 3} array={offsets} itemSize={3} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function HeroCanvas() {
  return (
    <Canvas className="absolute inset-0" dpr={[1, 1.5]}>
      <PerspectiveCamera makeDefault position={[0, 0.5, 8]} fov={46} />
      <ambientLight intensity={0.8} />
      <FlowFieldPoints />
    </Canvas>
  );
}
