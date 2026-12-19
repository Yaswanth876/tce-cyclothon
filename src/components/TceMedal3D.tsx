"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const ART_SIZE = 2048;

export function TceMedal3D({ active = true }: { active?: boolean }) {
  const [interacted, setInteracted] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const rafIdRef = useRef<number | null>(null);
  const animateRef = useRef<FrameRequestCallback>(() => {});

  useEffect(() => {
    const box = containerRef.current;
    if (!box || contextLost) return;

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    cam.position.set(0, 0, 9.6);

    let ren: THREE.WebGLRenderer;
    try {
      ren = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      // KitItemViewer keeps the static medal visible without WebGL.
      return;
    }
    const mobile = window.innerWidth < 640;
    const textureSize = mobile ? 1024 : 2048;
    const segments = mobile ? 64 : 128;
    const pixelRatioLimit = mobile ? 1.25 : 1.5;
    const onContextLost = () => {
      // Unmount the canvas so KitItemViewer exposes its existing static image.
      setContextLost(true);
    };
    ren.domElement.addEventListener("webglcontextlost", onContextLost);
    ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, pixelRatioLimit));
    ren.outputColorSpace = THREE.SRGBColorSpace;
    ren.toneMapping = THREE.ACESFilmicToneMapping;
    ren.toneMappingExposure = 1.05;
    ren.domElement.style.touchAction = "pan-y";
    box.appendChild(ren.domElement);

    // Studio environment for realistic metal reflections
    const ec = document.createElement("canvas");
    ec.width = 1024;
    ec.height = 512;
    const x = ec.getContext("2d")!;
    const gr = x.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, "#f4efe6");
    gr.addColorStop(0.5, "#8a8173");
    gr.addColorStop(1, "#2b2620");
    x.fillStyle = gr;
    x.fillRect(0, 0, 1024, 512);
    x.fillStyle = "#fff";
    [
      [100, 120, 150, 90],
      [400, 60, 220, 70],
      [700, 130, 160, 110],
      [900, 80, 100, 60],
    ].forEach((b) => {
      x.fillRect(b[0], b[1], b[2], b[3]);
    });
    x.fillStyle = "#ffe9b8";
    x.fillRect(250, 300, 120, 50);
    x.fillRect(780, 320, 140, 40);

    const et = new THREE.CanvasTexture(ec);
    et.colorSpace = THREE.SRGBColorSpace;
    et.mapping = THREE.EquirectangularReflectionMapping;
    const pm = new THREE.PMREMGenerator(ren);
    const environment = pm.fromEquirectangular(et);
    const env = environment.texture;
    et.dispose();
    pm.dispose();

    scene.add(new THREE.AmbientLight(0xffffff, 0.25));
    const k = new THREE.DirectionalLight(0xfff0d8, 0.9);
    k.position.set(3, 4, 6);
    scene.add(k);

    const medal = new THREE.Group();
    scene.add(medal);
    const R = 2;
    const T = 0.2;
    const goldC = 0xf0b81c;
    const C = ART_SIZE / 2;
    const FONT = '900 {S}px "Arial Black",Impact,"Helvetica Neue",Arial,sans-serif';

    const emblemImg = new Image();
    emblemImg.src = "/images/tce-medal-emblem.webp";
    const emblemLoadHandlers: Array<() => void> = [];

    function art(side: "f" | "b", mode: "c" | "h") {
      const cv = document.createElement("canvas");
      cv.width = cv.height = textureSize;
      const ctx = cv.getContext("2d")!;
      // Keep the original artwork coordinates independent of texture resolution.
      const scale = textureSize / ART_SIZE;
      ctx.scale(scale, scale);
      const tex = new THREE.CanvasTexture(cv);
      tex.anisotropy = mobile ? 2 : 8;
      const H = mode === "h";
      const bg = H ? "#303030" : "#d3a01c";
      const fg = H ? "#ffffff" : "#f9d257";
      if (!H) tex.colorSpace = THREE.SRGBColorSpace;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, ART_SIZE, ART_SIZE);
      ctx.fillStyle = fg;
      ctx.strokeStyle = fg;
      ctx.lineJoin = "round";
      if (H) {
        ctx.shadowColor = fg;
        ctx.shadowBlur = 4 * scale;
      }
      const font = (n: number) => FONT.replace("{S}", String(n));

      // Rope border
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.arc(C, C, 945, 0, 7);
      ctx.stroke();
      for (let i = 0; i < 200; i++) {
        ctx.save();
        ctx.translate(C, C);
        ctx.rotate((i * Math.PI) / 100);
        ctx.transform(1, 0, 0.7, 1, 0, 0);
        ctx.fillRect(-5, -1005, 10, 48);
        ctx.restore();
      }

      function arcText(t: string, r: number, center: number, size: number, bottom: boolean) {
        ctx.font = font(size);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const ch = [...t];
        const w = ch.map((c) => ctx.measureText(c).width + size * 0.07);
        const tot = w.reduce((p, q) => p + q, 0) / r;
        let a = bottom ? center + tot / 2 : center - tot / 2;
        ch.forEach((c, i) => {
          const d = w[i] / r;
          a += bottom ? -d / 2 : d / 2;
          ctx.save();
          ctx.translate(C, C);
          ctx.rotate(a);
          ctx.translate(0, -r);
          if (bottom) ctx.rotate(Math.PI);
          ctx.fillText(c, 0, 0);
          ctx.restore();
          a += bottom ? -d / 2 : d / 2;
        });
      }

      function star(px: number, py: number, radius: number) {
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const rr = i % 2 ? radius * 0.42 : radius;
          const an = (i * Math.PI) / 5 - Math.PI / 2;
          ctx.lineTo(px + rr * Math.cos(an), py + rr * Math.sin(an));
        }
        ctx.closePath();
        ctx.fill();
      }

      const P = (a: number, r: number) => [C + r * Math.sin(a), C - r * Math.cos(a)];

      if (side === "f") {
        arcText("THIAGARAJAR COLLEGE OF ENGINEERING", 800, 0, 122, false);
        arcText("MADURAI", 800, Math.PI, 112, true);
        [-2.5, 2.5].forEach((a) => {
          const p = P(a, 800);
          star(p[0], p[1], 62);
        });
        const ew = 1010;
        const dr = () => {
          const ratio = emblemImg.naturalHeight ? emblemImg.naturalHeight / emblemImg.naturalWidth : 1;
          const eh = ew * ratio;
          ctx.drawImage(emblemImg, C - ew / 2, C - eh / 2 - 10, ew, eh);
        };
        if (emblemImg.complete && emblemImg.naturalWidth) {
          dr();
        } else {
          const handleEmblemLoad = () => {
            ctx.save();
            if (H) ctx.shadowBlur = 0;
            dr();
            ctx.restore();
            tex.needsUpdate = true;
          };
          emblemLoadHandlers.push(handleEmblemLoad);
          emblemImg.addEventListener("load", handleEmblemLoad, { once: true });
        }
      } else {
        arcText("TCE CYCLOTHON - 2027", 800, 0, 125, false);
        arcText("PEDAL NO TO DRUG", 800, Math.PI, 120, true);
        [-1.7, 1.7].forEach((a) => {
          const p = P(a, 800);
          star(p[0], p[1], 62);
        });
        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";
        ctx.font = font(125);
        ctx.fillText("TCE", C, C - 120);
        ctx.font = font(190);
        ctx.fillText("CYCLOTHON", C, C + 60);
        ctx.font = font(88);
        ctx.fillText("PEDAL NO TO DRUG 2027", C, C + 190);
      }
      return tex;
    }

    function face(side: "f" | "b", z: number, flip: boolean) {
      const m = new THREE.MeshStandardMaterial({
        map: art(side, "c"),
        bumpMap: art(side, "h"),
        bumpScale: 3.2,
        envMap: env,
        envMapIntensity: 1,
        metalness: 0.9,
        roughness: 0.3,
      });
      const g = new THREE.CircleGeometry(R * 0.93, segments);
      if (flip) g.rotateY(Math.PI);
      const mesh = new THREE.Mesh(g, m);
      mesh.position.z = z;
      medal.add(mesh);
    }

    face("f", T / 2 + 0.004, false);
    face("b", -T / 2 - 0.004, true);

    const gold = new THREE.MeshStandardMaterial({
      color: goldC,
      envMap: env,
      envMapIntensity: 1.2,
      metalness: 1,
      roughness: 0.22,
    });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R, T, segments), gold);
    body.rotation.x = Math.PI / 2;
    medal.add(body);

    [1, -1].forEach((s) => {
      const t = new THREE.Mesh(new THREE.TorusGeometry(R * 0.955, 0.075, 24, segments), gold);
      t.position.z = s * (T / 2 + 0.004);
      medal.add(t);
      const t2 = new THREE.Mesh(new THREE.TorusGeometry(R * 0.99, 0.04, 16, segments), gold);
      t2.position.z = s * (T / 2 - 0.01);
      medal.add(t2);
    });

    const loopMesh = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.06, 16, 48), gold);
    loopMesh.position.y = R + 0.3;
    loopMesh.scale.set(1.15, 1, 1);
    medal.add(loopMesh);

    const rib = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 2.6, 0.05),
      new THREE.MeshStandardMaterial({
        color: 0x14208a,
        roughness: 0.65,
        metalness: 0,
        envMap: env,
        envMapIntensity: 0.15,
      })
    );
    rib.position.y = R + 1.6;
    medal.add(rib);

    const clip = new THREE.Mesh(
      new THREE.BoxGeometry(1, 0.32, 0.12),
      new THREE.MeshStandardMaterial({
        color: 0xb8b8be,
        metalness: 1,
        roughness: 0.3,
        envMap: env,
      })
    );
    clip.position.y = R + 2.9;
    medal.add(clip);
    medal.position.y = -0.2;

    let rx = 0;
    let ry = 0.4;
    let vx = 0;
    let vy = 0;
    let drag = false;
    let px = 0;
    let py = 0;

    const onPointerDown = (e: PointerEvent) => {
      setInteracted(true);
      drag = true;
      px = e.clientX;
      py = e.clientY;
      box.setPointerCapture(e.pointerId);
    };
    const onPointerUp = () => {
      drag = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!drag) return;
      vy = (e.clientX - px) * 0.008;
      vx = (e.clientY - py) * 0.005;
      ry += vy;
      rx = Math.max(-0.8, Math.min(0.8, rx + vx));
      px = e.clientX;
      py = e.clientY;
    };
    box.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    box.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("pointermove", onPointerMove);

    function size() {
      if (!box) return;
      const w = box.clientWidth;
      const h = box.clientHeight;
      if (w === 0 || h === 0) return;
      ren.setSize(w, h);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    }
    window.addEventListener("resize", size);
    size();

    const animate: FrameRequestCallback = () => {
      rafIdRef.current = null;
      if (!activeRef.current) return;

      if (!drag) {
        ry += vy;
        vy *= 0.95;
        if (Math.abs(vy) < 0.002) ry += 0.006;
      }
      medal.rotation.set(rx, ry, 0);
      ren.render(scene, cam);
      rafIdRef.current = requestAnimationFrame(animate);
    };
    animateRef.current = animate;
    if (activeRef.current) {
      rafIdRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      box.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      box.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", size);

      emblemLoadHandlers.forEach((handler) =>
        emblemImg.removeEventListener("load", handler)
      );
      const textures = new Set<THREE.Texture>();
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];
        materials.forEach((material) => {
          Object.values(material).forEach((value) => {
            if (value instanceof THREE.Texture && value !== env) textures.add(value);
          });
          material.dispose();
        });
      });
      textures.forEach((texture) => texture.dispose());
      environment.dispose();
      ren.domElement.removeEventListener("webglcontextlost", onContextLost);
      ren.dispose();
      if (!ren.getContext().isContextLost()) ren.forceContextLoss();
      if (ren.domElement.parentNode === box) {
        box.removeChild(ren.domElement);
      }
    };
  }, [contextLost]);

  useEffect(() => {
    if (contextLost) return;
    activeRef.current = active;
    if (!active && rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    } else if (active && rafIdRef.current === null) {
      rafIdRef.current = requestAnimationFrame(animateRef.current);
    }
  }, [active, contextLost]);

  if (contextLost) return null;

  return (
    <div className="w-full h-full flex flex-col relative select-none">
      <div
        ref={containerRef}
        className="relative min-h-0 flex-1 touch-pan-y sm:cursor-grab sm:active:cursor-grabbing"
      />
      <span
        className={`pointer-events-none absolute bottom-2 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-deep-green px-3 py-1.5 text-xs font-medium text-white motion-safe:transition-opacity motion-safe:duration-300 [.kit-preview-enter:has(canvas)_&]:block ${interacted ? "opacity-0" : ""}`}
      >
        Drag to rotate
      </span>
    </div>
  );
}
