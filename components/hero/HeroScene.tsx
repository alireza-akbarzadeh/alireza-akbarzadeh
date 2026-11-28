"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  BufferGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  MathUtils,
  Path,
  Shape,
  Vector3,
  type Group,
  type Mesh,
} from "three";

type SceneTheme = "light" | "dark";

const WIDTH = 4.18;
const DEPTH = 3.42;
const THICKNESS = 0.12;
const LAYERS = [
  { x: -0.24, y: -0.98, z: 0.16, arrival: -0.72 },
  { x: -0.09, y: -0.43, z: 0.08, arrival: -0.27 },
  { x: 0.08, y: 0.15, z: 0, arrival: 0.24 },
  { x: 0.24, y: 0.78, z: -0.08, arrival: 0.72 },
] as const;

type Point = readonly [x: number, z: number];

const ROUTES: readonly (readonly Point[])[] = [
  [
    [-1.86, 0.72],
    [-1.55, 0.72],
    [-1.12, 0.28],
    [-0.8, 0.28],
  ],
  [
    [-1.76, -1.4],
    [-1.76, -0.95],
    [-1.48, -0.67],
    [-0.83, -0.67],
    [-0.64, -0.46],
  ],
  [
    [-0.32, -1.49],
    [-0.32, -1.12],
    [-0.15, -0.95],
    [-0.15, -0.59],
  ],
  [
    [0.95, -1.42],
    [0.95, -1.07],
    [0.63, -0.75],
    [0.63, -0.5],
  ],
  [
    [1.86, -0.92],
    [1.51, -0.92],
    [1.14, -0.55],
    [0.87, -0.55],
  ],
  [
    [1.88, 0.31],
    [1.46, 0.31],
    [1.24, 0.53],
    [0.85, 0.53],
  ],
  [
    [1.55, 1.43],
    [1.55, 1.12],
    [1.25, 0.82],
    [0.62, 0.82],
  ],
  [
    [0.48, 1.48],
    [0.48, 1.19],
    [0.28, 0.99],
    [-0.15, 0.99],
    [-0.39, 0.75],
  ],
  [
    [-1.1, 1.43],
    [-1.1, 1.17],
    [-0.91, 0.98],
    [-0.66, 0.98],
  ],
];

// Palette follows the same warm accent and neutral canvases as the site.
const PALETTE = {
  dark: {
    plate: ["#39332c", "#362a22", "#3a3129", "#423225"],
    edge: ["#352218", "#4c3727", "#524534", "#705130"],
    rim: ["#86511f", "#966f47", "#8a684c", "#edaa58"],
    chip: "#2b2119",
    trace: "#e9a455",
    mark: "#ffcc79",
    dot: "#fff0bf",
    guide: "#a4784b",
  },
  light: {
    plate: ["#cdbba7", "#ded2c2", "#e7d8c4", "#f0dfc5"],
    edge: ["#a08a71", "#b49b7c", "#b69b78", "#c8a57a"],
    rim: ["#866847", "#947659", "#a28660", "#ac783a"],
    chip: "#d6b58a",
    trace: "#945516",
    mark: "#8a4715",
    dot: "#b15319",
    guide: "#a17c54",
  },
};

function roundedPlate(width: number, depth: number, radius: number) {
  const x = width / 2;
  const z = depth / 2;
  const shape = new Shape();
  shape.moveTo(-x + radius, -z);
  shape.lineTo(x - radius, -z);
  shape.quadraticCurveTo(x, -z, x, -z + radius);
  shape.lineTo(x, z - radius);
  shape.quadraticCurveTo(x, z, x - radius, z);
  shape.lineTo(-x + radius, z);
  shape.quadraticCurveTo(-x, z, -x, z - radius);
  shape.lineTo(-x, -z + radius);
  shape.quadraticCurveTo(-x, -z, -x + radius, -z);
  return shape;
}

function letterA(offset: number) {
  const outline = new Shape();
  const hole = new Path();
  outline.moveTo(offset - 0.32, -0.37);
  outline.lineTo(offset - 0.06, 0.38);
  outline.lineTo(offset + 0.09, 0.38);
  outline.lineTo(offset + 0.35, -0.37);
  outline.lineTo(offset + 0.18, -0.37);
  outline.lineTo(offset + 0.12, -0.18);
  outline.lineTo(offset - 0.09, -0.18);
  outline.lineTo(offset - 0.15, -0.37);
  outline.closePath();
  hole.moveTo(offset - 0.048, -0.028);
  hole.lineTo(offset + 0.075, -0.028);
  hole.lineTo(offset + 0.013, 0.165);
  hole.closePath();
  outline.holes.push(hole);
  return outline;
}

function outlineGeometry(shape: Shape, height: number) {
  return new BufferGeometry().setFromPoints(
    shape.getPoints(6).map(({ x, y }) => new Vector3(x, height, -y)),
  );
}

function createDetails() {
  const plateShape = roundedPlate(WIDTH, DEPTH, 0.28);
  const plate = new ExtrudeGeometry(plateShape, {
    depth: THICKNESS,
    bevelThickness: 0.045,
    bevelSize: 0.046,
    bevelSegments: 3,
    curveSegments: 8,
  }).rotateX(-Math.PI / 2);
  const chipShape = roundedPlate(1.62, 1.14, 0.13);
  const chip = new ExtrudeGeometry(chipShape, {
    depth: 0.12,
    bevelThickness: 0.035,
    bevelSize: 0.035,
    bevelSegments: 2,
    curveSegments: 6,
  }).rotateX(-Math.PI / 2);
  const mark = new ExtrudeGeometry([letterA(-0.35), letterA(0.35)], {
    depth: 0.027,
    bevelEnabled: false,
  }).rotateX(-Math.PI / 2);
  const traceHeight = 0.171;
  const tracePositions: number[] = [];
  const padPositions: number[] = [];
  const routes = ROUTES.map((points) => {
    const nodes = points.map(([x, z]) => new Vector3(x, traceHeight, z));
    let length = 0;
    const distances = [0];
    for (let index = 1; index < nodes.length; index++) {
      const from = nodes[index - 1];
      const to = nodes[index];
      tracePositions.push(from.x, from.y, from.z, to.x, to.y, to.z);
      length += from.distanceTo(to);
      distances.push(length);
    }
    const { x, z } = nodes[0];
    for (let side = 0; side < 8; side++) {
      const start = (side * Math.PI) / 4;
      const end = ((side + 1) * Math.PI) / 4;
      padPositions.push(
        x,
        traceHeight,
        z,
        x + Math.cos(start) * 0.046,
        traceHeight,
        z + Math.sin(start) * 0.046,
        x + Math.cos(end) * 0.046,
        traceHeight,
        z + Math.sin(end) * 0.046,
      );
    }
    return { nodes, distances, length };
  });
  const traces = new BufferGeometry().setAttribute(
    "position",
    new Float32BufferAttribute(tracePositions, 3),
  );
  const pads = new BufferGeometry().setAttribute(
    "position",
    new Float32BufferAttribute(padPositions, 3),
  );
  const rim = outlineGeometry(plateShape, traceHeight);
  const chipRim = outlineGeometry(chipShape, 0.158);
  return { plate, chip, mark, traces, pads, rim, chipRim, routes };
}

function placeSignal(
  signal: Mesh,
  route: ReturnType<typeof createDetails>["routes"][number],
  progress: number,
) {
  const distance = progress * route.length;
  const next = route.distances.findIndex((length) => length >= distance);
  const end = Math.max(1, next);
  const previous = route.distances[end - 1];
  signal.position.lerpVectors(
    route.nodes[end - 1],
    route.nodes[end],
    (distance - previous) / (route.distances[end] - previous),
  );
  signal.position.y += 0.035;
}

type SceneProps = {
  stage: RefObject<HTMLDivElement | null>;
  theme: SceneTheme;
  onReady: () => void;
  onUnavailable: () => void;
};

const INTRO_SECONDS = 1.45;
const SIGNAL_SECONDS = 2.45;
const SIGNAL_ROUTES = [0, 5, 7] as const;

function Boards({ stage, theme, onReady, onUnavailable }: SceneProps) {
  const model = useRef<Group>(null);
  const plates = useRef<(Group | null)[]>([]);
  const signals = useRef<(Mesh | null)[]>([]);
  const started = useRef<number | null>(null);
  const input = useRef({ x: 0, y: 0, scroll: 0, visible: false });
  const invalidate = useThree((state) => state.invalidate);
  const renderer = useThree((state) => state.gl);
  const details = useMemo(() => createDetails(), []);
  const colors = PALETTE[theme];

  useEffect(() => {
    return () => {
      const { plate, chip, mark, traces, pads, rim, chipRim } = details;
      for (const geometry of [plate, chip, mark, traces, pads, rim, chipRim]) {
        geometry.dispose();
      }
    };
  }, [details]);

  useEffect(() => {
    const node = stage.current;
    const hero = node?.closest("section");
    if (!node || !hero) return;
    const movement = input.current;
    let inView = false;
    let heroHeight = hero.clientHeight;

    const updateVisibility = () => {
      movement.visible = inView && !document.hidden;
      if (movement.visible) invalidate();
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    });
    const resize = new ResizeObserver(() => {
      heroHeight = hero.clientHeight;
    });
    const scroll = () => {
      if (!movement.visible) return;
      movement.scroll = MathUtils.clamp(window.scrollY / heroHeight, 0, 1);
      invalidate();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !movement.visible) return;
      movement.x = (event.clientX / window.innerWidth) * 2 - 1;
      movement.y = (event.clientY / window.innerHeight) * 2 - 1;
      invalidate();
    };
    const resetPointer = () => {
      movement.x = 0;
      movement.y = 0;
      if (movement.visible) invalidate();
    };

    observer.observe(node);
    resize.observe(hero);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", resetPointer);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", updateVisibility);
    renderer.domElement.addEventListener("webglcontextlost", onUnavailable);
    onReady();

    return () => {
      observer.disconnect();
      resize.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", updateVisibility);
      renderer.domElement.removeEventListener(
        "webglcontextlost",
        onUnavailable,
      );
    };
  }, [stage, invalidate, renderer, onReady, onUnavailable]);

  useFrame((_state, delta) => {
    const group = model.current;
    const movement = input.current;
    if (!group || !movement.visible) return;

    const now = performance.now();
    started.current ??= now;
    const time = (now - started.current) / 1000;
    const step = Math.min(delta, 0.05);
    const entrance = 1 - Math.pow(1 - Math.min(time / INTRO_SECONDS, 1), 4);
    const arrival = 1 - entrance;
    const pitch = -0.17 + movement.y * 0.15 + movement.scroll * 0.15;
    const yaw = -0.22 + movement.x * 0.24;
    const lift = 0.08 + movement.scroll * 0.38;

    group.rotation.x = MathUtils.damp(group.rotation.x, pitch, 6, step);
    group.rotation.y = MathUtils.damp(group.rotation.y, yaw, 6, step);
    group.rotation.z = -0.06 - arrival * 0.18;
    group.position.y = MathUtils.damp(group.position.y, lift, 6, step);

    for (const [index, layer] of LAYERS.entries()) {
      const board = plates.current[index];
      if (!board) continue;
      board.position.set(
        layer.x + layer.arrival * arrival * 0.48,
        layer.y + layer.arrival * (arrival + movement.scroll * 0.26),
        layer.z,
      );
    }

    for (const [index, route] of SIGNAL_ROUTES.entries()) {
      const signal = signals.current[index];
      if (!signal) continue;
      const progress = (time - 0.44 - index * 0.34) / 1.16;
      signal.visible = progress > 0 && progress < 1;
      if (signal.visible) {
        placeSignal(signal, details.routes[route], progress);
        signal.scale.setScalar(Math.sin(progress * Math.PI));
      }
    }

    if (
      time < SIGNAL_SECONDS ||
      Math.abs(group.rotation.x - pitch) +
        Math.abs(group.rotation.y - yaw) +
        Math.abs(group.position.y - lift) >
        0.002
    ) {
      invalidate();
    }
  });

  return (
    <>
      <ambientLight intensity={theme === "dark" ? 0.72 : 1.65} />
      <directionalLight position={[-4, 7, 5]} color="#fff0d8" intensity={3.1} />
      <directionalLight
        position={[5, 0, -5]}
        color="#ffb975"
        intensity={1.36}
      />
      <group
        ref={model}
        rotation={[-0.17, -0.22, -0.24]}
        position={[0, 0.08, 0]}
        scale={0.84}
      >
        {LAYERS.map((layer, index) => (
          <group
            key={layer.y}
            ref={(node) => {
              plates.current[index] = node;
            }}
            position={[
              layer.x + layer.arrival * 0.48,
              layer.y + layer.arrival,
              layer.z,
            ]}
          >
            <mesh geometry={details.plate}>
              <meshStandardMaterial
                attach="material-0"
                color={colors.plate[index]}
                metalness={theme === "dark" ? 0.36 : 0.18}
                roughness={0.34}
              />
              <meshStandardMaterial
                attach="material-1"
                color={colors.edge[index]}
                metalness={theme === "dark" ? 0.52 : 0.27}
                roughness={0.38}
              />
            </mesh>
            <lineLoop geometry={details.rim}>
              <lineBasicMaterial color={colors.rim[index]} toneMapped={false} />
            </lineLoop>
            <lineSegments geometry={details.traces}>
              <lineBasicMaterial
                color={index === 3 ? colors.trace : colors.guide}
                transparent
                opacity={index === 3 ? 0.83 : 0.33}
                toneMapped={false}
              />
            </lineSegments>
            {index === 3 && (
              <>
                <mesh geometry={details.pads}>
                  <meshBasicMaterial
                    color={colors.trace}
                    side={DoubleSide}
                    toneMapped={false}
                  />
                </mesh>
                <group position={[0, THICKNESS + 0.034, 0]}>
                  <mesh geometry={details.chip}>
                    <meshStandardMaterial
                      color={colors.chip}
                      metalness={0.5}
                      roughness={0.28}
                    />
                  </mesh>
                  <lineLoop geometry={details.chipRim}>
                    <lineBasicMaterial
                      color={colors.trace}
                      transparent
                      opacity={0.66}
                      toneMapped={false}
                    />
                  </lineLoop>
                  <mesh geometry={details.mark} position={[0, 0.156, 0]}>
                    <meshBasicMaterial color={colors.mark} toneMapped={false} />
                  </mesh>
                </group>
                {SIGNAL_ROUTES.map((route, index) => (
                  <mesh
                    key={route}
                    visible={false}
                    ref={(node) => {
                      signals.current[index] = node;
                    }}
                  >
                    <sphereGeometry args={[0.093, 10, 8]} />
                    <meshBasicMaterial color={colors.dot} toneMapped={false} />
                  </mesh>
                ))}
              </>
            )}
          </group>
        ))}
      </group>
    </>
  );
}

export default function HeroScene(props: SceneProps) {
  return (
    <Canvas
      camera={{ position: [4.75, 5.55, 7.9], fov: 34 }}
      dpr={[1, 1.5]}
      frameloop="demand"
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={null}
    >
      <Boards {...props} />
    </Canvas>
  );
}
