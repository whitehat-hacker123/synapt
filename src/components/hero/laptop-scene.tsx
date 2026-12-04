"use client";

import { memo, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import type { MotionValue } from "motion/react";
import { MathUtils, Object3D, Vector3, type Group, type InstancedMesh } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { SCREEN } from "./console-screen";
import { smooth, TO_CENTRE, TO_LEFT, zoomAt } from "./scroll";

/*
 * A 16-inch MacBook Pro style body in Space Black, built from primitives (no logo, no model file).
 * 1 unit = 10 cm: 35.57 x 24.81 cm body, 16.2-inch display.
 */
const W = 3.557;
const D = 2.481;
const BASE = 0.11;
const LID = 0.05;
const LID_H = 2.39;
const PANEL = { w: 3.456, h: 3.456 * (SCREEN.h / SCREEN.w) };
const LID_TILT = -0.2;

const SPACE_BLACK = { color: "#34322f", metalness: 0.85, roughness: 0.36 } as const;

/* Key widths per row, in key units. Each row is stretched to the same width. */
const ROWS = [
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8],
  [2.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.3],
  [1, 1, 1, 1.25, 5.2, 1.25, 1, 1, 1, 1],
];
const KB = { w: 2.76, d: 1.14, z: -0.46 };

/* All keys merged into one geometry, so the keyboard costs one draw call instead of one per key. */
function keyGeometry() {
  const keys = ROWS.flatMap((row, r) => {
    const unit = KB.w / row.reduce((a, b) => a + b, 0);
    const depth = KB.d / ROWS.length;
    let x = -KB.w / 2;
    return row.map((units) => {
      const width = units * unit;
      const key = { x: x + width / 2, z: KB.z - KB.d / 2 + depth * (r + 0.5), w: width - 0.025, d: depth - 0.025 };
      x += width;
      return key;
    });
  });
  return mergeGeometries(keys.map((key) => new RoundedBoxGeometry(key.w, 0.022, key.d, 2, 0.009).translate(key.x, BASE / 2 + 0.01, key.z)));
}

function Keyboard() {
  const [geometry] = useState(keyGeometry);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <group>
      <mesh position={[0, BASE / 2 + 0.001, KB.z]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[KB.w + 0.05, KB.d + 0.05]} />
        <meshStandardMaterial color="#0b0b0c" roughness={0.8} />
      </mesh>
      <mesh geometry={geometry}>
        <meshStandardMaterial color="#121214" roughness={0.55} metalness={0.2} />
      </mesh>
    </group>
  );
}

const HOLES = { cols: 6, rows: 34 };

function Speaker({ side }: { side: -1 | 1 }) {
  const mesh = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const dot = new Object3D();
    for (let i = 0; i < HOLES.cols * HOLES.rows; i++) {
      const c = i % HOLES.cols;
      const r = Math.floor(i / HOLES.cols);
      dot.position.set(side * (KB.w / 2 + 0.09 + c * 0.037), BASE / 2 + 0.002, KB.z - KB.d / 2 + (r + 0.5) * (KB.d / HOLES.rows));
      dot.rotation.x = -Math.PI / 2;
      dot.updateMatrix();
      mesh.current!.setMatrixAt(i, dot.matrix);
    }
    mesh.current!.instanceMatrix.needsUpdate = true;
  }, [side]);
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, HOLES.cols * HOLES.rows]}>
      <circleGeometry args={[0.008, 8]} />
      <meshBasicMaterial color="#050505" />
    </instancedMesh>
  );
}

/** CSS matrix3d that maps a SCREEN-sized element onto four points (top-left, clockwise). */
function quadMatrix([a, b, c, d]: Vector3[]) {
  const dx1 = b.x - c.x, dx2 = d.x - c.x, sx = a.x - b.x + c.x - d.x;
  const dy1 = b.y - c.y, dy2 = d.y - c.y, sy = a.y - b.y + c.y - d.y;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / den;
  const h = (dx1 * sy - sx * dy1) / den;
  const { w, h: tall } = SCREEN;
  return `matrix3d(${[
    (b.x - a.x + g * b.x) / w, (b.y - a.y + g * b.y) / w, 0, g / w,
    (d.x - a.x + h * d.x) / tall, (d.y - a.y + h * d.y) / tall, 0, h / tall,
    0, 0, 1, 0,
    a.x, a.y, 0, 1,
  ].join(",")})`;
}

const resting = new WeakMap<HTMLElement, number>();

/*
 * While the console moves, the browser reuses its painted layer (cheap). Once it rests,
 * the hint is dropped so the text is painted again at its final size (sharp).
 */
function place(element: HTMLElement, transform: string) {
  element.style.willChange = "transform";
  element.style.transform = transform;
  element.style.visibility = "visible";
  window.clearTimeout(resting.get(element));
  resting.set(element, window.setTimeout(() => (element.style.willChange = "auto"), 160));
}

/*
 * Keeps the real DOM console on the 3D display: each rendered frame, project the panel's
 * corners to canvas pixels and warp the element onto them. The element stays in the page's React tree.
 */
function PinScreen({ screen }: { screen: RefObject<HTMLDivElement | null> }) {
  const anchor = useRef<Group>(null);
  const [corners] = useState(() => [new Vector3(), new Vector3(), new Vector3(), new Vector3()]);
  useFrame(({ camera, size }) => {
    if (!anchor.current || !screen.current) return;
    anchor.current.updateWorldMatrix(true, false);
    corners.forEach((corner, i) => {
      corner.set((i === 1 || i === 2 ? 0.5 : -0.5) * PANEL.w, (i < 2 ? 0.5 : -0.5) * PANEL.h, 0);
      anchor.current!.localToWorld(corner).project(camera);
      corner.set(((corner.x + 1) / 2) * size.width, ((1 - corner.y) / 2) * size.height, 0);
    });
    place(screen.current, quadMatrix(corners));
  });
  return <group ref={anchor} position={[0, LID_H / 2 + 0.015, LID / 2 + 0.004]} />;
}

function Laptop({ screen }: { screen: RefObject<HTMLDivElement | null> }) {
  return (
    <group position={[0, -LID_H / 2, 0]}>
      <RoundedBox args={[W, BASE, D]} radius={0.05} smoothness={5}>
        <meshStandardMaterial {...SPACE_BLACK} />
      </RoundedBox>
      <Keyboard />
      <Speaker side={-1} />
      <Speaker side={1} />
      {/* Trackpad */}
      <RoundedBox args={[1.6, 0.004, 0.96]} radius={0.002} position={[0, BASE / 2, 0.66]}>
        <meshStandardMaterial {...SPACE_BLACK} roughness={0.22} />
      </RoundedBox>
      {/* Lid, hinged at the back edge */}
      <group position={[0, BASE / 2, -D / 2 + 0.05]} rotation-x={LID_TILT}>
        <RoundedBox args={[W, LID_H, LID]} radius={0.024} smoothness={5} position={[0, LID_H / 2, 0]}>
          <meshStandardMaterial {...SPACE_BLACK} />
        </RoundedBox>
        <mesh position={[0, LID_H / 2, LID / 2 + 0.001]}>
          <planeGeometry args={[W - 0.04, LID_H - 0.04]} />
          <meshStandardMaterial color="#020203" roughness={0.15} />
        </mesh>
        <PinScreen screen={screen} />
      </group>
    </group>
  );
}

/* Centre of the display, measured from the origin of the group the rig moves. */
const SCREEN_AT = new Vector3(0, LID_H / 2 + 0.015, LID / 2 + 0.004)
  .applyAxisAngle(new Vector3(1, 0, 0), LID_TILT)
  .add(new Vector3(0, BASE / 2 - LID_H / 2, -D / 2 + 0.05));

/*
 * Scroll poses: tilted beside the headline, centred, left of the explanation, and for each
 * dive a turn into the display until it fills the view (rx cancels the lid's tilt).
 */
function Rig({ progress, children }: { progress: MotionValue<number>; children: React.ReactNode }) {
  const group = useRef<Group>(null);
  const [offset] = useState(() => new Vector3());
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => progress.on("change", () => invalidate()), [progress, invalidate]);

  useFrame(({ viewport }) => {
    const p = progress.get();
    const toCentre = smooth(p, ...TO_CENTRE);
    const toLeft = smooth(p, ...TO_LEFT);
    const fit = (width: number, height: number) => Math.min((viewport.width * width) / W, (viewport.height * height) / 2.75);
    const poses = [
      { x: viewport.width * 0.27, y: 0, s: fit(0.33, 0.55), rx: 0.18, ry: -0.4 },
      { x: 0, y: viewport.height * 0.04, s: fit(0.56, 0.68), rx: 0.16, ry: 0 },
      { x: -viewport.width * 0.17, y: viewport.height * 0.04, s: fit(0.49, 0.66), rx: 0.16, ry: 0.13 },
    ];
    const at = (key: keyof (typeof poses)[number]) =>
      MathUtils.lerp(MathUtils.lerp(poses[0][key], poses[1][key], toCentre), poses[2][key], toLeft);

    const { zoom, entering } = zoomAt(p);
    const swing = Math.sin(Math.PI * zoom) * (entering ? -1 : 1);
    const rx = MathUtils.lerp(at("rx"), -LID_TILT, zoom);
    const ry = MathUtils.lerp(at("ry"), 0, zoom) + swing * 0.5;
    const rz = swing * 0.06;
    const full = Math.max(viewport.width / PANEL.w, viewport.height / PANEL.h) * 1.02;
    const s = at("s") * (full / at("s")) ** zoom;

    const g = group.current!;
    g.rotation.set(rx, ry, rz);
    g.scale.setScalar(s);
    /* Inside the screen, the display's centre sits exactly in the middle of the view. */
    offset.copy(SCREEN_AT).applyEuler(g.rotation).multiplyScalar(-s);
    g.position.set(MathUtils.lerp(at("x"), offset.x, zoom), MathUtils.lerp(at("y"), offset.y, zoom), offset.z * zoom);
  }, -1);

  return <group ref={group}>{children}</group>;
}

function LaptopScene({ progress, screen }: { progress: MotionValue<number>; screen: RefObject<HTMLDivElement | null> }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 2]} camera={{ position: [0, 0, 12], fov: 26 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 6]} intensity={1.4} />
      {/* Studio reflections generated in the scene, so no HDR file is downloaded. */}
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={3} position={[0, 5, -3]} scale={[12, 2, 1]} />
        <Lightformer intensity={1.6} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer intensity={1.2} position={[6, 0, 3]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer intensity={0.6} position={[0, 2, 8]} scale={[10, 4, 1]} />
      </Environment>
      <Rig progress={progress}>
        <Laptop screen={screen} />
      </Rig>
    </Canvas>
  );
}

/* The playback re-renders the page ten times a second; the 3D scene does not depend on it. */
export default memo(LaptopScene);
