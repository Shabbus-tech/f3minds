"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";

const ORANGE = new THREE.Color("#ff5a1f");
const GOLD = new THREE.Color("#ffc928");
const BASE = new THREE.Color("#1a1a1a");
const target = new THREE.Vector2();

/**
 * A field of blocks. The cursor sends a ripple through it; scrolling raises the
 * blocks into a rising staircase: growth, built block by block.
 */
function Field({ progress, cols, rows }: { progress: MotionValue<number>; cols: number; rows: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);
  const { viewport } = useThree();
  const mouse = useRef(new THREE.Vector2(99, 99));
  const smooth = useRef(0);
  const count = cols * rows;
  const gap = 0.62;

  const seeds = useMemo(() => Float32Array.from({ length: count }, () => Math.random()), [count]);

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;
    smooth.current += (progress.get() - smooth.current) * Math.min(1, delta * 3);
    const s = smooth.current;
    const t = state.clock.elapsedTime;
    // cursor in field space (field lies on the XZ plane, camera looks down at an angle)
    mouse.current.lerp(target.set(state.pointer.x * cols * gap * 0.55, -state.pointer.y * rows * gap * 0.7), Math.min(1, delta * 6));

    let i = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        const px = (x - (cols - 1) / 2) * gap;
        const pz = (z - (rows - 1) / 2) * gap;
        const d = Math.hypot(px - mouse.current.x, pz - mouse.current.y);
        const ripple = Math.max(0, 1 - d / 2.4);
        const wave = Math.sin(d * 2.2 - t * 3) * 0.25 * ripple + ripple * 0.9;
        const idle = Math.sin(t * 0.8 + x * 0.35 + z * 0.5) * 0.08;
        // staircase: height rises with x (left → right) as you scroll
        const stair = (x / (cols - 1)) * 4.2 * s * (0.75 + seeds[i] * 0.5);
        const h = 0.25 + idle + wave + stair;
        dummy.position.set(px, h / 2 - 1.2, pz);
        dummy.scale.set(0.5, Math.max(0.05, h), 0.5);
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
        const hot = Math.min(1, ripple * 1.4 + (stair > 2.4 ? 0.8 : 0) + (seeds[i] > 0.93 ? 1 : 0));
        color.copy(BASE).lerp(seeds[i] > 0.5 ? ORANGE : GOLD, hot);
        m.setColorAt(i, color);
        i++;
      }
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.rotation.y = -0.5 + state.pointer.x * 0.08 + s * 0.35;
  });

  return (
    <group scale={Math.min(1, viewport.width / 14)}>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial metalness={0.55} roughness={0.32} />
      </instancedMesh>
    </group>
  );
}

export default function CubeField({ progress, lite }: { progress: MotionValue<number>; lite: boolean }) {
  return (
    <Canvas
      shadows={!lite}
      camera={{ position: [0, 6.5, 9], fov: 38 }}
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      resize={{ offsetSize: true }}
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[6, 10, 4]} intensity={2.4} castShadow={!lite} shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-4, 3, 2]} intensity={25} color="#ff5a1f" />
      <Field progress={progress} cols={lite ? 14 : 22} rows={lite ? 8 : 12} />
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 5, -5]} scale={[10, 3, 1]} color="#f5f2eb" />
        <Lightformer intensity={2} position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color="#ff5a1f" />
      </Environment>
    </Canvas>
  );
}
