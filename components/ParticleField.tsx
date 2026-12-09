"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";

const vertex = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform vec3 uMouse;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uIntro;
  uniform vec3 uShock;   // xy = centre, z = start time
  attribute vec3 aText;
  attribute vec3 aSphere;
  attribute vec3 aGalaxy;
  attribute float aRand;
  varying float vRand;
  varying float vGlow;
  varying float vStage;

  vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c*p.x + s*p.z, p.y, -s*p.x + c*p.z); }

  void main() {
    // Stagger each particle's morph so the shape "flows" instead of snapping.
    float d = aRand * 0.35;
    float t1 = smoothstep(0.0 + d, 0.65 + d, uProgress);
    float t2 = smoothstep(1.0 + d, 1.65 + d, uProgress);

    vec3 sphere = rotY(aSphere, uTime * 0.25);
    vec3 galaxy = rotY(aGalaxy, uTime * 0.12 + length(aGalaxy.xz) * 0.15);
    vec3 pos = mix(mix(aText, sphere, t1), galaxy, t2);

    // Intro: fly in from deep space
    float it = smoothstep(aRand * 0.45, 0.55 + aRand * 0.45, uIntro);
    it = 1.0 - pow(1.0 - it, 3.0);
    vec3 far = normalize(aSphere + 0.001) * (14.0 + aRand * 18.0) + vec3(0.0, 0.0, -10.0 * aRand);
    pos = mix(far, pos, it);

    // Living motion
    pos += 0.04 * vec3(sin(uTime * 1.3 + aRand * 40.0), cos(uTime * 1.1 + aRand * 30.0), sin(uTime * 0.9 + aRand * 20.0));
    // Explode outwards mid-morph
    float burst = sin(t1 * 3.14159) + sin(t2 * 3.14159);
    pos += normalize(pos + 0.001) * burst * (0.6 + aRand * 1.4);

    // Cursor repel
    vec3 dir = pos - uMouse;
    float dist = length(dir.xy);
    float force = smoothstep(1.6, 0.0, dist);
    pos.xy += normalize(dir.xy + 0.0001) * force * 1.1;
    pos.z += force * 0.8;
    // Click shockwave
    float age = uTime - uShock.z;
    vec2 sd = pos.xy - uShock.xy;
    float sdist = length(sd);
    float wave = exp(-pow(sdist - age * 7.0, 2.0) * 1.5) * exp(-age * 1.2) * step(0.0, age);
    pos.xy += normalize(sd + 0.0001) * wave * 1.6;
    pos.z += wave * 2.5;
    force = max(force, wave);
    vGlow = force;
    vStage = uProgress;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (0.55 + aRand * 0.9) * (1.0 + force * 1.5) / -mv.z;
    vRand = aRand;
  }
`;

const fragment = /* glsl */ `
  varying float vRand;
  varying float vGlow;
  varying float vStage;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    vec3 lime = vec3(0.776, 1.0, 0.239);
    vec3 cream = vec3(0.949, 0.91, 0.812);
    vec3 pink = vec3(1.0, 0.48, 0.71);
    vec3 col = mix(cream, lime, step(0.55, vRand));
    col = mix(col, pink, step(0.93, vRand));
    // Shift palette toward violet and pink in the galaxy stage
    vec3 violet = vec3(0.48, 0.36, 1.0);
    col = mix(col, mix(violet, pink, vRand), smoothstep(1.2, 2.0, vStage) * step(0.4, vRand));
    col = mix(col, vec3(1.0), vGlow * 0.6);
    gl_FragColor = vec4(col, a * (0.75 + vGlow * 0.25));
  }
`;

/** Sample points from text drawn on a 2D canvas. */
function textPoints(text: string, count: number, width: number) {
  const c = document.createElement("canvas");
  c.width = 1400;
  c.height = 360;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim() || "Impact";
  ctx.font = `300px ${family}, Impact, sans-serif`;
  ctx.fillText(text, c.width / 2, c.height / 2 + 10);
  const data = ctx.getImageData(0, 0, c.width, c.height).data;
  const hits: number[] = [];
  for (let y = 0; y < c.height; y += 2)
    for (let x = 0; x < c.width; x += 2) if (data[(y * c.width + x) * 4 + 3] > 128) hits.push(x, y);
  const out = new Float32Array(count * 3);
  const scale = width / c.width;
  for (let i = 0; i < count; i++) {
    const k = Math.floor(Math.random() * (hits.length / 2)) * 2;
    out[i * 3] = (hits[k] - c.width / 2) * scale + (Math.random() - 0.5) * 0.02;
    out[i * 3 + 1] = -(hits[k + 1] - c.height / 2) * scale + (Math.random() - 0.5) * 0.02;
    out[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
  }
  return out;
}

function Particles({ progress, count, textWidth }: { progress: MotionValue<number>; count: number; textWidth: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const { viewport, gl } = useThree();
  const mouse = useRef(new THREE.Vector3(99, 99, 0));

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const sphere = new Float32Array(count * 3);
    const galaxy = new Float32Array(count * 3);
    const rand = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Fibonacci sphere with a little depth noise
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * 2.39996;
      const R = 2.1 + (Math.random() - 0.5) * 0.15;
      sphere.set([Math.cos(th) * r * R, y * R, Math.sin(th) * r * R], i * 3);
      // Spiral galaxy
      const arm = i % 3;
      const dist = Math.pow(Math.random(), 0.7) * 5.5;
      const ang = dist * 1.1 + (arm * Math.PI * 2) / 3;
      const spread = 0.35 * (1 + dist * 0.2);
      galaxy.set(
        [Math.cos(ang) * dist + (Math.random() - 0.5) * spread, (Math.random() - 0.5) * 0.35, Math.sin(ang) * dist + (Math.random() - 0.5) * spread],
        i * 3
      );
      rand[i] = Math.random();
    }
    const text = textPoints("F3 MINDS", count, textWidth);
    g.setAttribute("position", new THREE.BufferAttribute(text.slice(), 3));
    g.setAttribute("aText", new THREE.BufferAttribute(text, 3));
    g.setAttribute("aSphere", new THREE.BufferAttribute(sphere, 3));
    g.setAttribute("aGalaxy", new THREE.BufferAttribute(galaxy, 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
    return g;
  }, [count, textWidth]);

  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector3(99, 99, 0) },
      uSize: { value: 26 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uIntro: { value: 0 },
      uShock: { value: new THREE.Vector3(0, 0, -100) },
    }),
    [gl]
  );

  const group = useRef<THREE.Points>(null);
  const shockReq = useRef(false);
  const moved = useRef(false);
  useEffect(() => {
    const mv = () => (moved.current = true);
    window.addEventListener("pointermove", mv, { once: true });
    return () => window.removeEventListener("pointermove", mv);
  }, []);
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".phero-sticky");
    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a, button")) return;
      shockReq.current = true;
    };
    el?.addEventListener("pointerdown", down);
    return () => el?.removeEventListener("pointerdown", down);
  }, [gl]);
  useFrame((state, delta) => {
    const m = mat.current;
    if (!m) return;
    m.uniforms.uTime.value += delta;
    m.uniforms.uIntro.value = Math.min(1, m.uniforms.uIntro.value + delta / 2.8);
    if (shockReq.current) {
      shockReq.current = false;
      m.uniforms.uShock.value.set((state.pointer.x * viewport.width) / 2, (state.pointer.y * viewport.height) / 2, m.uniforms.uTime.value);
    }
    // Scroll 0..1 → morph 0..2
    const target = progress.get() * 2.2;
    m.uniforms.uProgress.value += (target - m.uniforms.uProgress.value) * Math.min(1, delta * 4);
    if (moved.current) mouse.current.set((state.pointer.x * viewport.width) / 2, (state.pointer.y * viewport.height) / 2, 0);
    m.uniforms.uMouse.value.lerp(mouse.current, Math.min(1, delta * 8));
    if (group.current) {
      const tilt = Math.min(1, Math.max(0, m.uniforms.uProgress.value - 1));
      group.current.rotation.x = tilt * 0.9 + state.pointer.y * 0.08;
      group.current.rotation.y = state.pointer.x * 0.15;
    }
  });

  return (
    <points ref={group} geometry={geometry}>
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleField({ progress }: { progress: MotionValue<number> }) {
  const [cfg, setCfg] = useState<{ count: number; width: number } | null>(null);

  useEffect(() => {
    // Wait for the display font so the text shape is right.
    document.fonts.ready.then(() => {
      const mobile = window.innerWidth < 768;
      setCfg({ count: mobile ? 9000 : 16000, width: mobile ? 5.2 : 10.5 });
    });
  }, []);

  if (!cfg) return null;
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 2]} gl={{ antialias: false, alpha: false }} resize={{ offsetSize: true }}>
      <color attach="background" args={["#05100a"]} />
      <Particles progress={progress} count={cfg.count} textWidth={cfg.width} />
      <EffectComposer>
        <Bloom intensity={1.1} luminanceThreshold={0.15} luminanceSmoothing={0.6} mipmapBlur />
        <Vignette offset={0.25} darkness={0.75} />
      </EffectComposer>
    </Canvas>
  );
}
