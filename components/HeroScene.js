"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  MathUtils,
} from "three";
import styles from "./HeroScene.module.css";

const COBALT = "#2F4BFF";
const TEAL = "#13B8A6";

const RADIUS = 1.3;
const RING_RADIUS = 1.85;
const CAMERA_Z = 5.6;
const SPIN = 0.08; // rad per second
const MAX_LEAN = 0.25; // rad
const SMALL_SCREEN = "(max-width: 699px)";
// Half the visible height at the sphere's centre (fov 40), and the widest the
// tilted ring reaches on screen once lean and scroll drift are applied.
const HALF_VIEW = CAMERA_Z * Math.tan(MathUtils.degToRad(20));
const RING_EXTENT = 2.02;

/* ---------- geometry, built once per point count ---------- */

/** Points on a Fibonacci lattice: an even spread over the sphere. */
function buildSphere(count) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const cobalt = new Color(COBALT);
  const teal = new Color(TEAL);
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i += 1) {
    const y = 1 - ((i + 0.5) / count) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    positions.set([Math.cos(theta) * r * RADIUS, y * RADIUS, Math.sin(theta) * r * RADIUS], i * 3);

    const isTeal = i % 9 === 4;
    (isTeal ? teal : cobalt).toArray(colors, i * 3);
    // Small deterministic size variation so the lattice does not look printed.
    sizes[i] = isTeal ? 1.45 : 0.85 + ((i * 37) % 11) / 40;
  }

  // Connect each point to its near neighbours. Spacing on the lattice is
  // about R·√(4π/N); a little over that reaches the first ring of neighbours.
  const threshold = RADIUS * Math.sqrt((4 * Math.PI) / count) * 1.3;
  const t2 = threshold * threshold;
  const segments = [];
  for (let a = 0; a < count; a += 1) {
    const ax = positions[a * 3];
    const ay = positions[a * 3 + 1];
    const az = positions[a * 3 + 2];
    for (let b = a + 1; b < count; b += 1) {
      const dx = positions[b * 3] - ax;
      const dy = positions[b * 3 + 1] - ay;
      const dz = positions[b * 3 + 2] - az;
      if (dx * dx + dy * dy + dz * dz < t2) {
        segments.push(ax, ay, az, positions[b * 3], positions[b * 3 + 1], positions[b * 3 + 2]);
      }
    }
  }

  const points = new BufferGeometry();
  points.setAttribute("position", new BufferAttribute(positions, 3));
  points.setAttribute("aColor", new BufferAttribute(colors, 3));
  points.setAttribute("aSize", new BufferAttribute(sizes, 1));

  const lines = new BufferGeometry();
  lines.setAttribute("position", new BufferAttribute(new Float32Array(segments), 3));

  return { points, lines };
}

function buildRing() {
  const steps = 160;
  const arr = new Float32Array(steps * 3);
  for (let i = 0; i < steps; i += 1) {
    const a = (i / steps) * Math.PI * 2;
    arr.set([Math.cos(a) * RING_RADIUS, Math.sin(a) * RING_RADIUS, 0], i * 3);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(arr, 3));
  return geometry;
}

/* ---------- shaders: round points and lines that fade with depth ---------- */

// 0 at the front of the sphere, 1 at the back.
const DEPTH = /* glsl */ `
  uniform float uCamDist;
  uniform float uRadius;
  float sphereDepth(vec4 mv) {
    return clamp((-mv.z - (uCamDist - uRadius)) / (2.0 * uRadius), 0.0, 1.0);
  }
`;

const pointsVertex = /* glsl */ `
  ${DEPTH}
  uniform float uSize;
  uniform float uPixelRatio;
  attribute vec3 aColor;
  attribute float aSize;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vAlpha = mix(1.0, 0.22, sphereDepth(mv));
    vColor = aColor;
    gl_PointSize = uSize * aSize * uPixelRatio / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const pointsFragment = /* glsl */ `
  uniform float uFade;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = (1.0 - smoothstep(0.34, 0.5, d)) * vAlpha * uFade;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
    #include <colorspace_fragment>
  }
`;

const linesVertex = /* glsl */ `
  ${DEPTH}
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vAlpha = mix(1.0, 0.12, sphereDepth(mv));
    gl_Position = projectionMatrix * mv;
  }
`;

const linesFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uFade;
  varying float vAlpha;
  void main() {
    gl_FragColor = vec4(uColor, uOpacity * vAlpha * uFade);
    #include <colorspace_fragment>
  }
`;

/* ---------- scene ---------- */

function Globe({ count, reduce, pointer, scroll }) {
  const lean = useRef(null);
  const drift = useRef(null);
  const spin = useRef(null);
  const smoothScroll = useRef(0);

  const dpr = useThree((state) => state.viewport.dpr);
  const height = useThree((state) => state.size.height);
  const width = useThree((state) => state.size.width);
  const invalidate = useThree((state) => state.invalidate);

  const { points, lines } = useMemo(() => buildSphere(count), [count]);
  const ring = useMemo(() => buildRing(), []);

  const pointsMat = useRef(null);
  const linesMat = useRef(null);
  const ringMat = useRef(null);

  const pointsUniforms = useMemo(
    () => ({
      uCamDist: { value: CAMERA_Z },
      uRadius: { value: RADIUS },
      uFade: { value: 1 },
      uSize: { value: 22 },
      uPixelRatio: { value: 1 },
    }),
    []
  );
  const linesUniforms = useMemo(
    () => ({
      uCamDist: { value: CAMERA_Z },
      uRadius: { value: RADIUS },
      uFade: { value: 1 },
      uColor: { value: new Color(COBALT) },
      uOpacity: { value: 0.25 },
    }),
    []
  );

  // On a canvas narrower than it is tall the ring would be cut off at the
  // sides; shrink the whole globe just enough to keep it inside.
  const fit = height > 0 ? Math.min(1, (HALF_VIEW * (width / height)) / RING_EXTENT) : 1;

  // Point size follows the device pixel ratio and the canvas height, so the
  // dots keep the same weight on the short mobile canvas.
  useEffect(() => {
    const uniforms = pointsMat.current?.uniforms;
    if (!uniforms) return;
    uniforms.uPixelRatio.value = dpr;
    uniforms.uSize.value = 22 * MathUtils.clamp(height / 520, 0.72, 1.1);
    uniforms.uRadius.value = RADIUS * fit;
    if (linesMat.current) linesMat.current.uniforms.uRadius.value = RADIUS * fit;
    invalidate(); // redraw the static frame under reduced motion
  }, [dpr, height, fit, invalidate]);

  // Materials declared in JSX are disposed by R3F; these geometries are ours.
  useEffect(
    () => () => {
      points.dispose();
      lines.dispose();
    },
    [points, lines]
  );
  useEffect(() => () => ring.dispose(), [ring]);

  useFrame((_, rawDelta) => {
    if (reduce || !lean.current) return;
    // A long gap (tab hidden, scene paused off-screen) must not cause a jump.
    const delta = Math.min(rawDelta, 0.05);

    spin.current.rotation.y += SPIN * delta;

    const p = pointer.current;
    lean.current.rotation.x = MathUtils.damp(lean.current.rotation.x, -p.y * MAX_LEAN, 2.5, delta);
    lean.current.rotation.y = MathUtils.damp(lean.current.rotation.y, p.x * MAX_LEAN, 2.5, delta);

    // Scrolling past the hero: turn a little further, sink and fade slightly.
    smoothScroll.current = MathUtils.damp(smoothScroll.current, scroll.current, 6, delta);
    const s = smoothScroll.current;
    const fade = 1 - s * 0.45;
    drift.current.rotation.y = s * 0.7;
    drift.current.position.y = -s * 0.6;
    pointsMat.current.uniforms.uFade.value = fade;
    linesMat.current.uniforms.uFade.value = fade;
    ringMat.current.opacity = 0.3 * fade;
  });

  return (
    <group ref={lean} rotation={[0.18, -0.12, 0]} scale={fit}>
      <group ref={drift}>
        <group ref={spin} rotation={[0, 0.6, 0]}>
          <points geometry={points}>
            <shaderMaterial
              ref={pointsMat}
              uniforms={pointsUniforms}
              vertexShader={pointsVertex}
              fragmentShader={pointsFragment}
              transparent
              depthWrite={false}
            />
          </points>
          <lineSegments geometry={lines}>
            <shaderMaterial
              ref={linesMat}
              uniforms={linesUniforms}
              vertexShader={linesVertex}
              fragmentShader={linesFragment}
              transparent
              depthWrite={false}
            />
          </lineSegments>
        </group>
        <lineLoop geometry={ring} rotation={[1.22, 0.16, -0.32]}>
          <lineBasicMaterial
            ref={ringMat}
            color={COBALT}
            transparent
            opacity={0.3}
            depthWrite={false}
          />
        </lineLoop>
      </group>
    </group>
  );
}

export function HeroScene() {
  const wrapper = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [count, setCount] = useState(() =>
    window.matchMedia(SMALL_SCREEN).matches ? 260 : 520
  );

  // Fewer points on small screens.
  useEffect(() => {
    const media = window.matchMedia(SMALL_SCREEN);
    const onChange = () => setCount(media.matches ? 260 : 520);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  // Stop rendering while the hero is off-screen.
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "80px 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pointer position relative to the scene's centre, and how far the page
  // has scrolled past it (0 at rest, 1 once its bottom reaches the top).
  useEffect(() => {
    if (reduce) return;
    const el = wrapper.current;
    if (!el) return;

    const onPointer = (event) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      pointer.current = {
        x: MathUtils.clamp((event.clientX - cx) / (window.innerWidth / 2), -1, 1),
        y: MathUtils.clamp(-(event.clientY - cy) / (window.innerHeight / 2), -1, 1),
      };
    };
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const travel = rect.bottom + window.scrollY;
      scroll.current = travel > 0 ? MathUtils.clamp(window.scrollY / travel, 0, 1) : 0;
    };

    onScroll();
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduce]);

  const frameloop = reduce ? "demand" : visible ? "always" : "never";

  return (
    <div ref={wrapper} className={`${styles.scene} ${ready ? styles.ready : ""}`}>
      <Canvas
        flat
        style={{ pointerEvents: "none" }}
        frameloop={frameloop}
        dpr={[1, 2]}
        camera={{ position: [0, 0, CAMERA_Z], fov: 40, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        onCreated={() => setReady(true)}
      >
        <Globe count={count} reduce={Boolean(reduce)} pointer={pointer} scroll={scroll} />
      </Canvas>
    </div>
  );
}
