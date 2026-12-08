"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import type { TechCategory } from "@/content/content";
import { kelvinToRgb, sampleMood, trackSections, type Mood } from "@/lib/mood";

const CYAN = new THREE.Color("#22D3EE");
const BASE_CAM_Z = 10.5;
const damp = (current: number, target: number, lambda: number, dt: number) =>
  THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));

interface FlatNode {
  id: string;
  name: string;
  cat: number;
  catId: string;
  i: number;
  n: number;
}

function fib(i: number, n: number, r: number) {
  const y = n === 1 ? 0 : 1 - (i / (n - 1)) * 2;
  const rad = Math.sqrt(Math.max(0, 1 - y * y));
  const th = Math.PI * (3 - Math.sqrt(5)) * i;
  return new THREE.Vector3(Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r);
}

function clusterCenter(c: number, total: number, scale = 1) {
  const a = (c / total) * Math.PI * 2 + 0.4;
  return new THREE.Vector3(Math.cos(a) * 3.3 * scale, c % 2 ? 0.8 : -0.8, Math.sin(a) * 2.3 * scale);
}

function computeTargets(flat: FlatNode[], total: number, active: string): THREE.Vector3[] {
  return flat.map((node) => {
    if (active === "all") {
      return clusterCenter(node.cat, total).add(fib(node.i, node.n, 0.55 + node.n * 0.09));
    }
    if (node.catId === active) {
      return fib(node.i, node.n, node.n <= 3 ? 1.5 : 2.0);
    }
    return clusterCenter(node.cat, total, 2.1).add(new THREE.Vector3(0, 0, -5)).add(fib(node.i, node.n, 0.6));
  });
}

type NodeState = "idle" | "hover" | "selected" | "focus" | "dim";

function NodeView({
  node,
  state,
  setRef,
  onHover,
  onSelect,
}: {
  node: FlatNode;
  state: NodeState;
  setRef: (g: THREE.Group | null) => void;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}) {
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const button = useRef<HTMLButtonElement>(null);
  const group = useRef<THREE.Group | null>(null);
  const world = useMemo(() => new THREE.Vector3(), []);
  const k = useRef(0.8);
  const s = useRef(1);
  const o = useRef(1);
  const dim = state === "dim";

  useFrame(({ camera }, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const lit = state === "hover" || state === "selected";
    k.current = damp(k.current, lit ? 3.4 : state === "focus" ? 1.2 : dim ? 0.18 : 0.75, 6, dt);
    s.current = damp(s.current, lit ? 1.7 : state === "focus" ? 1.2 : 1, 6, dt);
    if (mat.current) mat.current.emissiveIntensity = k.current;
    mesh.current?.scale.setScalar(s.current);
    if (group.current && button.current) {
      group.current.getWorldPosition(world);
      const depth = THREE.MathUtils.clamp(1 - (camera.position.distanceTo(world) - 6.5) / 9, 0.35, 1);
      o.current = damp(o.current, (dim ? 0.12 : 1) * (lit ? 1 : 0.55 + depth * 0.45), 8, dt);
      button.current.style.opacity = o.current.toFixed(3);
    }
  });

  return (
    <group
      ref={(g) => {
        group.current = g;
        setRef(g);
      }}
    >
      <mesh ref={mesh}>
        <sphereGeometry args={[0.1, 24, 24]} />
        <meshStandardMaterial ref={mat} color="#10242a" emissive="#22D3EE" emissiveIntensity={0.75} roughness={0.35} metalness={0.7} />
      </mesh>
      <mesh
        onPointerOver={(e) => {
          if (dim) return;
          e.stopPropagation();
          onHover(node.id);
        }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => {
          if (dim) return;
          e.stopPropagation();
          onSelect(node.id);
        }}
      >
        <sphereGeometry args={[0.38, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <Html position={[0, -0.3, 0]} center zIndexRange={[20, 0]}>
        <button
          ref={button}
          type="button"
          tabIndex={dim ? -1 : 0}
          aria-pressed={state === "selected"}
          onPointerEnter={() => !dim && onHover(node.id)}
          onPointerLeave={() => onHover(null)}
          onFocus={() => onHover(node.id)}
          onBlur={() => onHover(null)}
          onClick={() => onSelect(node.id)}
          className={`whitespace-nowrap rounded-sm px-1.5 py-0.5 font-mono text-[10.5px] tracking-wide transition-colors md:text-[12px] ${
            state === "hover" || state === "selected"
              ? "bg-surface/90 text-glow ring-1 ring-glow/50"
              : "bg-base/60 text-ink"
          } ${dim ? "pointer-events-none" : ""}`}
        >
          {node.name}
        </button>
      </Html>
    </group>
  );
}

function Universe({
  categories,
  links,
  active,
  hovered,
  selected,
  onHover,
  onSelect,
  mobile,
}: Omit<Props, "running" | "onReady" | "label">) {
  const { viewport } = useThree();
  const root = useRef<THREE.Group>(null);
  const keyLight = useRef<THREE.DirectionalLight>(null);
  const nodeGroups = useRef<(THREE.Group | null)[]>([]);
  const lineGeo = useRef<THREE.BufferGeometry>(null);
  const mood = useRef<Mood>({ temp: 9000, intensity: 2, camZ: 0, camY: 0 });
  const targetMood = useRef<Mood>({ temp: 9000, intensity: 2, camZ: 0, camY: 0 });
  const rotY = useRef(0);

  useEffect(() => trackSections(), []);

  const flat = useMemo<FlatNode[]>(
    () =>
      categories.flatMap((c, ci) =>
        c.nodes.map((n, i) => ({ id: n.id, name: n.name, cat: ci, catId: c.id, i, n: c.nodes.length })),
      ),
    [categories],
  );
  const indexById = useMemo(() => new Map(flat.map((n, i) => [n.id, i])), [flat]);
  const linkIdx = useMemo(
    () =>
      links
        .map(([a, b]) => [indexById.get(a), indexById.get(b)] as const)
        .filter((l): l is readonly [number, number] => l[0] !== undefined && l[1] !== undefined),
    [links, indexById],
  );

  const targets = useMemo(() => computeTargets(flat, categories.length, active), [flat, categories.length, active]);
  const current = useMemo(() => computeTargets(flat, categories.length, "all").map((v) => v.clone()), [flat, categories.length]);
  const intensities = useRef<number[]>(linkIdx.map(() => 0.15));
  const positions = useMemo(() => new Float32Array(linkIdx.length * 6), [linkIdx]);
  const colors = useMemo(() => new Float32Array(linkIdx.length * 6), [linkIdx]);

  const focusId = selected ?? hovered;

  // ambient dust: ONE Points object
  const dust = useMemo(() => {
    const count = mobile ? 700 : 1000;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 7 + Math.random() * 9;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      arr.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.7, r * Math.sin(ph) * Math.sin(th)], i * 3);
    }
    return arr;
  }, [mobile]);

  useFrame((state, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const { camera, pointer } = state;

    // mood
    sampleMood(targetMood.current);
    const m = mood.current;
    m.temp = damp(m.temp, targetMood.current.temp, 2, dt);
    m.intensity = damp(m.intensity, targetMood.current.intensity, 2, dt);
    m.camZ = damp(m.camZ, targetMood.current.camZ, 2, dt);
    m.camY = damp(m.camY, targetMood.current.camY, 2, dt);
    if (keyLight.current) {
      const [r, g, b] = kelvinToRgb(m.temp);
      keyLight.current.color.setRGB(r, g, b, THREE.SRGBColorSpace);
      keyLight.current.intensity = m.intensity;
    }
    const wide = viewport.aspect > 1.2;
    camera.position.z = damp(camera.position.z, (wide ? 10.5 : 14) + m.camZ, 3, dt);
    camera.position.y = damp(camera.position.y, m.camY, 3, dt);
    camera.lookAt(0, 0, 0);

    // slow rotation, paused while the user is interacting
    if (root.current) {
      // keep the left column (heading + chips) clear on wide screens; push the graph up on narrow ones
      root.current.position.x = damp(root.current.position.x, wide ? viewport.width * 0.17 : 0, 3, dt);
      root.current.position.y = damp(root.current.position.y, wide ? -0.2 : -2.4, 3, dt);
      if (!focusId) rotY.current += dt * 0.035;
      root.current.rotation.y = damp(root.current.rotation.y, rotY.current + pointer.x * 0.18, 3, dt);
      root.current.rotation.x = damp(root.current.rotation.x, -pointer.y * 0.1, 3, dt);
    }

    // morph nodes toward targets
    for (let i = 0; i < flat.length; i++) {
      const c = current[i];
      c.x = damp(c.x, targets[i].x, 3.2, dt);
      c.y = damp(c.y, targets[i].y, 3.2, dt);
      c.z = damp(c.z, targets[i].z, 3.2, dt);
      nodeGroups.current[i]?.position.copy(c);
    }

    // lines
    const focus = focusId ? indexById.get(focusId) : undefined;
    for (let l = 0; l < linkIdx.length; l++) {
      const [a, b] = linkIdx[l];
      let want = 0.14;
      const inCat = (idx: number) => active !== "all" && flat[idx].catId === active;
      if (active !== "all") {
        const both = inCat(a) && inCat(b);
        const one = inCat(a) || inCat(b);
        want = both ? 0.5 : one ? 0.1 : 0.03;
      }
      if (focus !== undefined) want = a === focus || b === focus ? 1 : Math.min(want, 0.06);
      intensities.current[l] = damp(intensities.current[l], want, 7, dt);
      const v = intensities.current[l];
      positions.set([current[a].x, current[a].y, current[a].z, current[b].x, current[b].y, current[b].z], l * 6);
      colors.set([CYAN.r * v, CYAN.g * v, CYAN.b * v, CYAN.r * v, CYAN.g * v, CYAN.b * v], l * 6);
    }
    const geo = lineGeo.current;
    if (geo) {
      (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (geo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    }
  });

  const neighbours = useMemo(() => {
    const set = new Set<string>();
    if (!focusId) return set;
    for (const [a, b] of links) {
      if (a === focusId) set.add(b);
      if (b === focusId) set.add(a);
    }
    return set;
  }, [focusId, links]);

  const stateOf = (n: FlatNode): NodeState => {
    if (n.id === selected) return "selected";
    if (n.id === hovered) return "hover";
    if (neighbours.has(n.id)) return "focus";
    if (active !== "all" && n.catId !== active) return "dim";
    return "idle";
  };

  const scale = viewport.aspect > 1.2 ? 1 : THREE.MathUtils.clamp(viewport.width / 9, 0.55, 1);

  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight ref={keyLight} position={[2, 3, -7]} intensity={2} />
      <pointLight position={[-4, 4, 3]} intensity={5} distance={14} decay={2} color="#22D3EE" />

      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dust, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#22D3EE" size={0.035} sizeAttenuation transparent opacity={0.35} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>

      <group ref={root} scale={scale}>
        <lineSegments frustumCulled={false}>
          <bufferGeometry ref={lineGeo}>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          </bufferGeometry>
          <lineBasicMaterial vertexColors transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
        </lineSegments>

        {flat.map((n, i) => (
          <NodeView
            key={n.id}
            node={n}
            state={stateOf(n)}
            setRef={(g) => {
              nodeGroups.current[i] = g;
            }}
            onHover={onHover}
            onSelect={onSelect}
          />
        ))}
      </group>
    </>
  );
}

interface Props {
  categories: TechCategory[];
  links: [string, string][];
  active: string;
  hovered: string | null;
  selected: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  mobile: boolean;
  running: boolean;
  onReady: () => void;
  label: string;
}

export default function TechScene(props: Props) {
  const { running, onReady, label, ...rest } = props;
  useEffect(() => {
    document.body.style.cursor = rest.hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [rest.hovered]);

  return (
    <Canvas
      aria-label={label}
      role="img"
      dpr={[1, 1.75]}
      frameloop={running ? "always" : "never"}
      camera={{ position: [0, 0, BASE_CAM_Z], fov: 45, near: 0.1, far: 80 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor("#050507");
        onReady();
      }}
    >
      <color attach="background" args={["#050507"]} />
      <Universe {...rest} />
      <EffectComposer multisampling={0} enableNormalPass={false}>
        <Bloom luminanceThreshold={0.75} luminanceSmoothing={0.2} intensity={0.6} mipmapBlur />
        <Vignette eskil={false} offset={0.25} darkness={0.7} />
        {!rest.mobile && <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.25} />}
      </EffectComposer>
    </Canvas>
  );
}
