"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { content } from "@/content/content";
import { kelvinToRgb, sampleMood, trackSections, type Mood } from "@/lib/mood";

const CYAN = new THREE.Color("#22D3EE");
const VIOLET = new THREE.Color("#8B5CF6");
const SHELL_RADIUS = 1.6;
const CORE_RADIUS = SHELL_RADIUS * 0.35;
const BASE_CAM_Z = 6.4;
const damp = (current: number, target: number, lambda: number, dt: number) =>
  THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));

/* ───────────────────────── Particle sphere (ONE Points object) ───────────────────────── */

const particleVertex = /* glsl */ `
  uniform float uTime;
  uniform vec3 uMouse;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute float aSeed;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float a = uTime * 0.15 + aSeed * 6.2831;
    p += normalize(p) * sin(a) * 0.05 + vec3(cos(a * 1.3), sin(a * 0.9), cos(a * 0.7)) * 0.03;
    vec3 d = p - uMouse;
    float dist = length(d);
    p += normalize(d + vec3(0.0001)) * smoothstep(0.95, 0.0, dist) * 0.38;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (1.0 / -mv.z) * (0.55 + aSeed * 0.9);
    vAlpha = 0.3 + 0.7 * aSeed;
  }
`;

const particleFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.0, d) * vAlpha);
  }
`;

function ParticleSphere({ count, mouseLocal }: { count: number; mouseLocal: React.MutableRefObject<THREE.Vector3> }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const radius = 0.95 + Math.random() * 0.3;
      positions.set([Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius], i * 3);
      seeds[i] = Math.random();
    }
    return { positions, seeds };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector3(99, 99, 99) },
      uSize: { value: 30 },
      uPixelRatio: { value: 1 },
      uColor: { value: CYAN.clone().multiplyScalar(1.15) },
    }),
    [],
  );

  useFrame((state, dt) => {
    uniforms.uTime.value += dt;
    uniforms.uPixelRatio.value = state.gl.getPixelRatio();
    uniforms.uMouse.value.copy(mouseLocal.current);
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={particleVertex}
        fragmentShader={particleFragment}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ───────────────────────── Radial floor grid ───────────────────────── */

const gridVertex = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
  }
`;
const gridFragment = /* glsl */ `
  uniform vec3 uColor;
  varying vec3 vPos;
  void main() {
    vec2 c = vPos.xz * 0.5;
    vec2 g = abs(fract(c - 0.5) - 0.5) / fwidth(c);
    float line = 1.0 - min(min(g.x, g.y), 1.0);
    float r = length(vPos.xz) * 0.5;
    float rl = 1.0 - min(abs(fract(r - 0.5) - 0.5) / fwidth(r), 1.0);
    float fade = smoothstep(9.0, 0.5, length(vPos.xz));
    float a = max(line * 0.5, rl * 0.8) * fade * 0.4;
    gl_FragColor = vec4(uColor, a);
  }
`;

function FloorGrid() {
  const uniforms = useMemo(() => ({ uColor: { value: CYAN.clone() } }), []);
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, -2.9, 0]}>
      <planeGeometry args={[26, 26]} />
      <shaderMaterial uniforms={uniforms} vertexShader={gridVertex} fragmentShader={gridFragment} transparent depthWrite={false} />
    </mesh>
  );
}

/* ───────────────────────── Floating labels ───────────────────────── */

function Label({ text, position, hoverBoost }: { text: string; position: [number, number, number]; hoverBoost: React.MutableRefObject<number> }) {
  const anchor = useRef<THREE.Group>(null);
  const el = useRef<HTMLDivElement>(null);
  const world = useMemo(() => new THREE.Vector3(), []);
  const level = useRef(0.15);

  useFrame(({ camera, pointer, size }) => {
    if (!anchor.current || !el.current) return;
    anchor.current.getWorldPosition(world);
    const dist = camera.position.distanceTo(world);
    const depth = THREE.MathUtils.clamp(1 - (dist - 4.6) / 4.2, 0, 1);
    world.project(camera);
    const aspect = size.width / size.height;
    const prox = Math.max(0, 1 - Math.hypot((world.x - pointer.x) * aspect, world.y - pointer.y) / 0.55);
    const target = 0.12 + depth * 0.3 + prox * 0.55 + hoverBoost.current * 0.4;
    level.current += (target - level.current) * 0.12;
    el.current.style.opacity = Math.min(1, level.current).toFixed(3);
  });

  return (
    <group ref={anchor} position={position}>
      <Html center zIndexRange={[0, 0]} style={{ pointerEvents: "none" }}>
        <div
          ref={el}
          aria-hidden="true"
          className="whitespace-nowrap font-mono text-[10px] tracking-[0.22em] text-glow opacity-20 md:text-[11px]"
        >
          {text}
        </div>
      </Html>
    </group>
  );
}

/* ───────────────────────── The digital core ───────────────────────── */

function DigitalCore({ mobile }: { mobile: boolean }) {
  const { viewport } = useThree();
  const layout = useRef<THREE.Group>(null);
  const parallax = useRef<THREE.Group>(null);
  const coreGroup = useRef<THREE.Group>(null);
  const coreMat = useRef<THREE.MeshBasicMaterial>(null);
  const haloMat = useRef<THREE.ShaderMaterial>(null);
  const ringRefs = [useRef<THREE.Group>(null), useRef<THREE.Group>(null), useRef<THREE.Group>(null)];
  const packetRef = useRef<THREE.Group>(null);
  const markerRefs = useRef<(THREE.Mesh | null)[]>([]);
  const keyLight = useRef<THREE.DirectionalLight>(null);
  const kissLight = useRef<THREE.PointLight>(null);
  const mouseLocal = useRef(new THREE.Vector3(99, 99, 99));
  const mood = useRef<Mood>({ temp: 8200, intensity: 2.2, camZ: 0, camY: 0 });
  const target = useRef<Mood>({ temp: 8200, intensity: 2.2, camZ: 0, camY: 0 });
  const hoverBoost = useRef(0);
  const hovered = useRef(false);
  const traceT = useRef(0);
  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0);
  const stepRef = useRef(0);
  const { sequence, title, disclaimer } = content.hero.trace;

  useEffect(() => trackSections(), []);
  useEffect(() => {
    hovered.current = active;
    document.body.style.cursor = active ? "pointer" : "";
    if (!active) {
      traceT.current = 0;
      stepRef.current = 0;
      setStep(0);
    }
    return () => {
      document.body.style.cursor = "";
    };
  }, [active]);

  const shellEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(SHELL_RADIUS, 1)), []);
  useEffect(() => () => shellEdges.dispose(), [shellEdges]);

  const ringDefs = useMemo(
    () => [
      { radius: 2.0, tilt: [1.2, 0, 0.3] as const, speed: 0.12 },
      { radius: 2.32, tilt: [0.35, 0.6, 1.1] as const, speed: -0.09 },
      { radius: 2.66, tilt: [-0.9, 0.2, -0.5] as const, speed: 0.06 },
    ],
    [],
  );

  const tmp = useMemo(() => ({ ray: new THREE.Vector3(), dir: new THREE.Vector3(), center: new THREE.Vector3(), plane: new THREE.Plane(), hit: new THREE.Vector3(), cast: new THREE.Ray() }), []);
  const dropMarkers = 4;

  useFrame((state, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const { camera, pointer, clock } = state;
    const t = clock.elapsedTime;

    // layout: core sits right of text on wide screens, high on narrow ones
    const wide = viewport.aspect > 1.15;
    const lx = wide ? Math.min(2.6, viewport.width * 0.2) : 0;
    const ly = wide ? 0.05 : 1.4;
    const lscale = wide ? 1 : 0.7;
    if (layout.current) {
      layout.current.position.x = damp(layout.current.position.x, lx, 4, dt);
      layout.current.position.y = damp(layout.current.position.y, ly, 4, dt);
      layout.current.scale.setScalar(damp(layout.current.scale.x, lscale, 4, dt));
    }

    // scroll over the first 100vh
    const p = THREE.MathUtils.clamp(window.scrollY / window.innerHeight, 0, 1);
    const eased = p * p * (3 - 2 * p);

    // scroll-driven lighting mood
    sampleMood(target.current);
    const m = mood.current;
    m.temp = damp(m.temp, target.current.temp, 2, dt);
    m.intensity = damp(m.intensity, target.current.intensity, 2, dt);
    m.camZ = damp(m.camZ, target.current.camZ, 2, dt);
    m.camY = damp(m.camY, target.current.camY, 2, dt);
    if (keyLight.current) {
      const [r, g, b] = kelvinToRgb(m.temp);
      keyLight.current.color.setRGB(r, g, b, THREE.SRGBColorSpace);
      keyLight.current.intensity = m.intensity;
    }

    // camera dolly
    const camZTarget = BASE_CAM_Z - eased * 1.3 + m.camZ;
    camera.position.z = damp(camera.position.z, camZTarget, 3, dt);
    camera.position.y = damp(camera.position.y, m.camY, 3, dt);
    camera.lookAt(0, 0, 0);

    // parallax ±3°
    if (parallax.current) {
      const max = THREE.MathUtils.degToRad(3);
      parallax.current.rotation.y = damp(parallax.current.rotation.y, pointer.x * max, 3, dt);
      parallax.current.rotation.x = damp(parallax.current.rotation.x, -pointer.y * max, 3, dt);
      parallax.current.rotation.y += dt * 0.03;
      parallax.current.scale.setScalar(damp(parallax.current.scale.x, 1 - eased * 0.2, 4, dt));
    }

    // cursor in the particle sphere's local space
    if (parallax.current) {
      tmp.ray.set(pointer.x, pointer.y, 0.5).unproject(camera);
      tmp.dir.copy(tmp.ray).sub(camera.position).normalize();
      parallax.current.getWorldPosition(tmp.center);
      camera.getWorldDirection(tmp.hit).negate();
      tmp.plane.setFromNormalAndCoplanarPoint(tmp.hit, tmp.center);
      tmp.cast.set(camera.position, tmp.dir);
      if (tmp.cast.intersectPlane(tmp.plane, tmp.hit)) {
        mouseLocal.current.copy(parallax.current.worldToLocal(tmp.hit));
      }
    }

    // core pulse
    const hov = hovered.current;
    hoverBoost.current = damp(hoverBoost.current, hov ? 1 : 0, 5, dt);
    const pulse = hov ? 1 + Math.sin(t * 6) * 0.12 : 1 + Math.sin(t * 1.4) * 0.04;
    if (coreGroup.current) coreGroup.current.scale.setScalar(pulse * (1 - eased * 0.28));
    if (coreMat.current) coreMat.current.color.copy(VIOLET).multiplyScalar(1.7 + hoverBoost.current * 1.1 + Math.sin(t * 1.4) * 0.1);
    if (haloMat.current) haloMat.current.uniforms.uIntensity.value = 0.9 + hoverBoost.current * 0.9;

    // rings
    ringRefs.forEach((ref, i) => {
      if (ref.current) ref.current.rotation.z += dt * ringDefs[i].speed;
    });

    // glowing packet along ring 0
    if (packetRef.current) {
      if (hov) {
        traceT.current += dt / 4.4;
        const cycle = traceT.current % 1;
        const angle = cycle * Math.PI * 2;
        const R = ringDefs[0].radius;
        packetRef.current.visible = true;
        packetRef.current.position.set(Math.cos(angle) * R, Math.sin(angle) * R, 0);
        const s = Math.min(3, Math.floor(cycle * dropMarkers));
        if (s !== stepRef.current) {
          stepRef.current = s;
          setStep(s);
        }
      } else {
        packetRef.current.visible = false;
      }
    }
    markerRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const lit = hov && i <= stepRef.current;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.color.copy(CYAN).multiplyScalar(lit ? 2.6 : 0.5);
    });

    if (kissLight.current) kissLight.current.intensity = 6 + hoverBoost.current * 4;
  });

  const markers = useMemo(
    () => Array.from({ length: dropMarkers }, (_, i) => (i / dropMarkers) * Math.PI * 2),
    [],
  );

  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight ref={keyLight} position={[0.6, 0.8, -5]} intensity={2.2} />
      <pointLight ref={kissLight} position={[-3.4, 3.2, 1.6]} intensity={6} distance={8} decay={2} color="#22D3EE" />

      <group ref={layout}>
        <FloorGrid />
        <group ref={parallax}>
          {/* wireframe shell */}
          <lineSegments geometry={shellEdges}>
            <lineBasicMaterial color="#22D3EE" transparent opacity={0.3} />
          </lineSegments>
          <mesh>
            <icosahedronGeometry args={[SHELL_RADIUS - 0.02, 1]} />
            <meshStandardMaterial color="#0b0d12" roughness={0.35} metalness={0.8} flatShading transparent opacity={0.28} depthWrite={false} />
          </mesh>

          <ParticleSphere count={mobile ? 800 : 1200} mouseLocal={mouseLocal} />

          {/* emissive violet core */}
          <group ref={coreGroup}>
            <mesh>
              <sphereGeometry args={[CORE_RADIUS, 48, 48]} />
              <meshBasicMaterial ref={coreMat} color="#8B5CF6" toneMapped={false} />
            </mesh>
            <mesh>
              <sphereGeometry args={[CORE_RADIUS * 1.55, 32, 32]} />
              <shaderMaterial
                ref={haloMat}
                transparent
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                side={THREE.BackSide}
                uniforms={{ uColor: { value: VIOLET.clone() }, uIntensity: { value: 0.9 } }}
                vertexShader={`varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`}
                fragmentShader={`uniform vec3 uColor; uniform float uIntensity; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.5); gl_FragColor = vec4(uColor, f * 0.55 * uIntensity); }`}
              />
            </mesh>
          </group>

          {/* hover target for the core */}
          <mesh
            onPointerOver={(e) => {
              e.stopPropagation();
              setActive(true);
            }}
            onPointerOut={() => setActive(false)}
            onClick={(e) => {
              e.stopPropagation();
              setActive((v) => !v);
            }}
          >
            <sphereGeometry args={[CORE_RADIUS * 1.9, 24, 24]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>

          {/* orbital rings */}
          {ringDefs.map((ring, i) => (
            <group key={i} rotation={[ring.tilt[0], ring.tilt[1], ring.tilt[2]]}>
              <group ref={ringRefs[i]}>
                <mesh>
                  <torusGeometry args={[ring.radius, 0.006, 8, 220]} />
                  <meshStandardMaterial color="#0c2a31" emissive="#22D3EE" emissiveIntensity={0.55} roughness={0.4} metalness={0.6} transparent opacity={0.75} />
                </mesh>
                {i === 0 && (
                  <>
                    {markers.map((a, k) => (
                      <mesh
                        key={k}
                        ref={(m) => {
                          markerRefs.current[k] = m;
                        }}
                        position={[Math.cos(a) * ring.radius, Math.sin(a) * ring.radius, 0]}
                      >
                        <sphereGeometry args={[0.035, 12, 12]} />
                        <meshBasicMaterial color="#22D3EE" toneMapped={false} />
                      </mesh>
                    ))}
                    <group ref={packetRef} visible={false}>
                      <mesh>
                        <sphereGeometry args={[0.07, 16, 16]} />
                        <meshBasicMaterial color={CYAN.clone().multiplyScalar(3)} toneMapped={false} />
                      </mesh>
                    </group>
                  </>
                )}
              </group>
            </group>
          ))}

          {content.hero.labels.map((l) => (
            <Label key={l.text} text={l.text} position={l.position} hoverBoost={hoverBoost} />
          ))}
        </group>

        {/* trace panel (fixed relative to the layout group so it doesn't wobble) */}
        {active && (
          <Html position={[0, -1.95, 0]} center zIndexRange={[1, 0]} style={{ pointerEvents: "none" }}>
            <div className="w-[17rem] border border-white/10 bg-surface/80 p-3 font-mono text-[11px] text-ink-mute shadow-glow backdrop-blur-md" role="status">
              <p className="mb-2 tracking-[0.18em] text-glow">{title.toUpperCase()}</p>
              <p className="mb-2 flex flex-wrap items-center gap-x-1.5">
                {sequence.map((s, i) => (
                  <span key={s} className="flex items-center gap-1.5">
                    <span className={i <= step ? "text-glow" : "text-ink-dim"}>{s}</span>
                    {i < sequence.length - 1 && <span className="text-ink-dim">→</span>}
                  </span>
                ))}
              </p>
              <p className="text-[10px] italic text-ink-dim">{disclaimer}</p>
            </div>
          </Html>
        )}
      </group>
    </>
  );
}

/* ───────────────────────── Canvas ───────────────────────── */

export default function HeroScene({ mobile, active, onReady }: { mobile: boolean; active: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-label={content.hero.sceneLabel}
      role="img"
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, BASE_CAM_Z], fov: 42, near: 0.1, far: 60 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor("#050507");
        onReady();
      }}
    >
      <color attach="background" args={["#050507"]} />
      <DigitalCore mobile={mobile} />
      <EffectComposer multisampling={0} enableNormalPass={false}>
        <Bloom luminanceThreshold={0.75} luminanceSmoothing={0.2} intensity={0.6} mipmapBlur />
        <Vignette eskil={false} offset={0.25} darkness={0.75} />
        {!mobile && <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.25} />}
      </EffectComposer>
    </Canvas>
  );
}
