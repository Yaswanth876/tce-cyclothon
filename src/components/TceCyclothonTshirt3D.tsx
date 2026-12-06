"use client";
/**
 * TceCyclothonTshirt3D.tsx
 * ----------------------------------------------------------------------------
 * A realistic, interactive 3D preview of the plain-green TCE Cyclothon jersey.
 *
 *   • FRONT  -> race number ("07") printed on the wearer's LEFT chest
 *   • BACK   -> "TCE CYCLOTHON" centered across the upper back
 *
 * Fully self-contained and offline-safe:
 *   - The garment (body + sleeves + collar/hem ribs) is generated procedurally
 *     — no .glb/.gltf model needed.
 *   - The printed number/text are drawn onto an in-memory <canvas> texture
 *     (no external font fetch).
 *   - Lighting is plain Three.js lights — no HDRI/environment map fetch.
 * That matters: any earlier version that relied on drei's <Environment> (HDRI
 * download) or drei's <Text> (remote font download) could render nothing at
 * all if that network request stalled or was blocked — this version can't
 * hit that failure mode.
 *
 * ----------------------------------------------------------------------------
 * INSTALL
 *   npm install three @react-three/fiber @react-three/drei
 *
 * USAGE
 *   import TceCyclothonTshirt3D from "./TceCyclothonTshirt3D";
 *
 *   export default function Page() {
 *     return (
 *       <div style={{ width: "100%", height: "640px" }}>
 *         <TceCyclothonTshirt3D />
 *       </div>
 *     );
 *   }
 *
 *   // Customize if needed:
 *   <TceCyclothonTshirt3D
 *     number="07"
 *     backText="TCE CYCLOTHON"
 *     shirtColor="#1d7a3f"
 *     autoRotate={false}
 *   />
 * ----------------------------------------------------------------------------
 */

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Float } from "@react-three/drei";
import * as THREE from "three";

/* ---------------------------------------------------------------------- */
/*  Public props                                                           */
/* ---------------------------------------------------------------------- */

export interface TceCyclothonTshirt3DProps {
  /** Race number printed on the front-left chest. Default "07". */
  number?: string;
  /** Text printed across the back. Default "TCE CYCLOTHON". */
  backText?: string;
  /** Base garment color (plain green). Default "#1d7a3f". */
  shirtColor?: string;
  /** Color of the printed number / back text. Default white. */
  printColor?: string;
  /** Pause rendering when the preview is outside the viewport. */
  active?: boolean;
  /** Slowly spin the shirt automatically. Default true — drag still works. */
  autoRotate?: boolean;
  /** Canvas background color. Default a soft neutral studio grey. */
  backgroundColor?: string;
}

/* ---------------------------------------------------------------------- */
/*  Geometry helpers — build a crew-neck short-sleeve tee silhouette       */
/* ---------------------------------------------------------------------- */

/** Builds the symmetric body silhouette (no sleeves) as a THREE.Shape. */
function buildBodyShape(): THREE.Shape {
  const s = new THREE.Shape();

  s.moveTo(0.34, 2.56); // right side of neck opening
  s.lineTo(0.95, 2.48); // right shoulder
  s.quadraticCurveTo(1.18, 2.1, 1.05, 1.55); // armhole curve
  s.quadraticCurveTo(1.0, 1.42, 1.08, 1.32); // underarm
  s.lineTo(1.22, -2.35); // right side seam to hem
  s.quadraticCurveTo(0.0, -2.55, -1.22, -2.35); // hem curve
  s.lineTo(-1.08, 1.32); // left side seam up
  s.quadraticCurveTo(-1.0, 1.42, -1.05, 1.55); // underarm
  s.quadraticCurveTo(-1.18, 2.1, -0.95, 2.48); // armhole curve
  s.lineTo(-0.34, 2.56); // left shoulder
  s.quadraticCurveTo(0.0, 2.3, 0.34, 2.56); // concave neckline, close path

  return s;
}

/** Gently bows a flat extruded panel outward to fake chest/back curvature. */
function bendPanel(geometry: THREE.BufferGeometry, curveAmount: number) {
  const pos = geometry.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const falloffX = 1 - Math.min(1, (v.x * v.x) / 1.6);
    const falloffY = Math.cos((v.y / 3) * (Math.PI / 2));
    const bulge = curveAmount * Math.max(0, falloffX) * Math.max(0, falloffY);
    pos.setZ(i, v.z + bulge);
  }
  pos.needsUpdate = true;
  geometry.computeVertexNormals();
}

/* ---------------------------------------------------------------------- */
/*  Procedural fabric normal-map (adds subtle cloth micro-detail, offline) */
/* ---------------------------------------------------------------------- */

function useFabricNormalMap() {
  return useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    const img = ctx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;
        const grain = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        const noise = grain - Math.floor(grain) - 0.5;
        const weave =
          Math.sin(x * 1.5) * 0.5 + Math.sin(y * 1.5) * 0.5 + noise * 0.4;
        const n = 128 + weave * 10;
        img.data[idx] = 128;
        img.data[idx + 1] = 128;
        img.data[idx + 2] = n;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 6);
    return tex;
  }, []);
}

/* ---------------------------------------------------------------------- */
/*  Self-contained text-as-texture (no external font fetch, ever)          */
/* ---------------------------------------------------------------------- */

function usePrintTexture(
  text: string,
  color: string,
  opts: { width: number; height: number; fontPx: number; weight?: string }
) {
  const { width, height, fontPx, weight = "800" } = opts;

  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d")!;
    ctx.clearRect(0, 0, width, height);

    ctx.font = `${weight} ${fontPx}px Arial, Helvetica, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // dark outline for contrast against the green fabric
    ctx.lineJoin = "round";
    ctx.miterLimit = 2;
    ctx.lineWidth = fontPx * 0.09;
    ctx.strokeStyle = "rgba(10, 40, 22, 0.9)";
    ctx.strokeText(text, width / 2, height / 2);

    ctx.fillStyle = color;
    ctx.fillText(text, width / 2, height / 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  }, [text, color, width, height, fontPx, weight]);
}

/* ---------------------------------------------------------------------- */
/*  The shirt mesh group                                                   */
/* ---------------------------------------------------------------------- */

function Shirt({
  number,
  backText,
  shirtColor,
  printColor,
}: Required<Pick<TceCyclothonTshirt3DProps, "number" | "backText" | "shirtColor" | "printColor">>) {
  const fabricNormal = useFabricNormalMap();
  const numberTexture = usePrintTexture(number, printColor, {
    width: 256,
    height: 256,
    fontPx: 150,
  });
  const backTextTexture = usePrintTexture(backText, printColor, {
    width: 1024,
    height: 220,
    fontPx: 110,
  });

  const bodyShape = useMemo(() => buildBodyShape(), []);

  const extrudeSettings = useMemo<THREE.ExtrudeGeometryOptions>(
    () => ({
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 4,
      curveSegments: 24,
    }),
    []
  );

  const bodyGeometry = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(bodyShape, extrudeSettings);
    geo.center();
    bendPanel(geo, 0.22);
    geo.computeVertexNormals();
    return geo;
  }, [bodyShape, extrudeSettings]);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: shirtColor,
        roughness: 0.78,
        metalness: 0.02,
        normalMap: fabricNormal,
        normalScale: new THREE.Vector2(0.25, 0.25),
      }),
    [shirtColor, fabricNormal]
  );

  const ribMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: shirtColor,
        roughness: 0.65,
        metalness: 0.02,
      }),
    [shirtColor]
  );

  const numberMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: numberTexture,
        transparent: true,
        depthWrite: false,
      }),
    [numberTexture]
  );

  const backTextMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: backTextTexture,
        transparent: true,
        depthWrite: false,
      }),
    [backTextTexture]
  );

  return (
    <group>
      {/* Main torso body (front + back live on this single bowed panel) */}
      <mesh geometry={bodyGeometry} material={material} castShadow receiveShadow />

      {/* Collar rib */}
      <mesh position={[0, 2.46, 0.02]} rotation={[Math.PI / 2.1, 0, 0]} castShadow>
        <torusGeometry args={[0.36, 0.05, 12, 32, Math.PI * 1.5]} />
        <primitive object={ribMaterial} attach="material" />
      </mesh>

      {/* Viewer's-right sleeve */}
      <mesh position={[1.3, 2.05, 0]} rotation={[0, 0, -0.55]} castShadow receiveShadow>
        <cylinderGeometry args={[0.5, 0.42, 1.05, 20, 1, true]} />
        <primitive object={material} attach="material" />
      </mesh>
      <mesh position={[1.75, 1.68, 0]} rotation={[0, 0, -0.55]} castShadow>
        <circleGeometry args={[0.42, 20]} />
        <primitive object={ribMaterial} attach="material" />
      </mesh>

      {/* Viewer's-left sleeve */}
      <mesh position={[-1.3, 2.05, 0]} rotation={[0, 0, 0.55]} castShadow receiveShadow>
        <cylinderGeometry args={[0.5, 0.42, 1.05, 20, 1, true]} />
        <primitive object={material} attach="material" />
      </mesh>
      <mesh position={[-1.75, 1.68, 0]} rotation={[0, 0, 0.55]} castShadow>
        <circleGeometry args={[0.42, 20]} />
        <primitive object={ribMaterial} attach="material" />
      </mesh>

      {/* Hem rib */}
      <mesh position={[0, -2.42, 0.03]}>
        <boxGeometry args={[2.3, 0.1, 0.16]} />
        <primitive object={ribMaterial} attach="material" />
      </mesh>

      {/* -------- FRONT PRINT: race number "07" on wearer's LEFT chest -------- */}
      {/* Wearer's left chest = viewer's RIGHT side when facing the front. */}
      <mesh position={[0.5, 1.35, 0.3]}>
        <planeGeometry args={[0.6, 0.6]} />
        <primitive object={numberMaterial} attach="material" />
      </mesh>

      {/* -------- BACK PRINT: club name centered on the upper back -------- */}
      <mesh position={[0, 1.55, -0.3]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[2.0, 0.43]} />
        <primitive object={backTextMaterial} attach="material" />
      </mesh>
    </group>
  );
}

/* ---------------------------------------------------------------------- */
/*  Slow auto-rotate wrapper (drag-to-rotate always works via OrbitControls)*/
/* ---------------------------------------------------------------------- */

function Spinner({ enabled, children }: { enabled: boolean; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (enabled && ref.current) {
      ref.current.rotation.y += delta * 0.4;
    }
  });
  return <group ref={ref}>{children}</group>;
}

/* ---------------------------------------------------------------------- */
/*  Top-level exported component                                           */
/* ---------------------------------------------------------------------- */

export default function TceCyclothonTshirt3D({
  number = "07",
  backText = "TCE CYCLOTHON",
  shirtColor = "#1d7a3f",
  printColor = "#ffffff",
  active = true,
  autoRotate = true,
  backgroundColor = "#f3f4f2",
}: TceCyclothonTshirt3DProps) {
  return (
    <div className="h-full w-full min-h-0">
      <Canvas
        frameloop={active ? "always" : "never"}
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.4, 5.2], fov: 35 }}
        style={{
          width: "100%",
          height: "100%",
          background: backgroundColor,
          touchAction: "pan-y",
        }}
      >
        {/* Lights only — no HDRI/Environment fetch, so nothing here can
            ever block rendering while waiting on a network request. */}
        <hemisphereLight args={["#ffffff", "#3a3a3a", 0.7]} />
        <ambientLight intensity={0.35} />
        <directionalLight
          position={[3, 5, 4]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={512}
          shadow-mapSize-height={512}
          shadow-camera-left={-3}
          shadow-camera-right={3}
          shadow-camera-top={3}
          shadow-camera-bottom={-3}
        />
        <directionalLight position={[-4, 2, -3]} intensity={0.4} />
        <pointLight position={[0, 1, -4]} intensity={0.3} />

        <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.25}>
          <Spinner enabled={autoRotate}>
            <Shirt
              number={number}
              backText={backText}
              shirtColor={shirtColor}
              printColor={printColor}
            />
          </Spinner>
        </Float>

        <ContactShadows position={[0, -2.62, 0]} opacity={0.55} scale={8} blur={2.4} far={3} />

        <OrbitControls
          enablePan={false}
          minDistance={3.2}
          maxDistance={8}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.6}
        />
      </Canvas>
    </div>
  );
}
