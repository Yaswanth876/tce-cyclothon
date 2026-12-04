"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function TceMedal3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [title, setTitle] = useState("Thiagarajar College of Engineering");
  const [autoRotate, setAutoRotate] = useState(true);
  const controlsRef = useRef<{
    goFront: () => void;
    goBack: () => void;
    toggleAuto: () => void;
  } | null>(null);

  useEffect(() => {
    const box = containerRef.current;
    if (!box) return;

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    cam.position.set(0, 0, 9);

    const ren = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    ren.outputColorSpace = THREE.SRGBColorSpace;
    ren.toneMapping = THREE.ACESFilmicToneMapping;
    ren.toneMappingExposure = 1.05;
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
    const env = pm.fromEquirectangular(et).texture;

    scene.add(new THREE.AmbientLight(0xffffff, 0.25));
    const k = new THREE.DirectionalLight(0xfff0d8, 0.9);
    k.position.set(3, 4, 6);
    scene.add(k);

    const medal = new THREE.Group();
    scene.add(medal);
    const R = 2;
    const T = 0.2;
    const goldC = 0xf0b81c;
    const S = 2048;
    const C = 1024;
    const FONT = '900 {S}px "Arial Black",Impact,"Helvetica Neue",Arial,sans-serif';

    const emblemImg = new Image();
    emblemImg.src = "/images/tce-medal-emblem.png";

    function art(side: "f" | "b", mode: "c" | "h") {
      const cv = document.createElement("canvas");
      cv.width = cv.height = S;
      const ctx = cv.getContext("2d")!;
      const tex = new THREE.CanvasTexture(cv);
      tex.anisotropy = 8;
      const H = mode === "h";
      const bg = H ? "#303030" : "#d3a01c";
      const fg = H ? "#ffffff" : "#f9d257";
      if (!H) tex.colorSpace = THREE.SRGBColorSpace;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = fg;
      ctx.strokeStyle = fg;
      ctx.lineJoin = "round";
      if (H) {
        ctx.shadowColor = fg;
        ctx.shadowBlur = 4;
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
          emblemImg.addEventListener("load", () => {
            ctx.save();
            if (H) ctx.shadowBlur = 0;
            dr();
            ctx.restore();
            tex.needsUpdate = true;
          });
        }
      } else {
        arcText("TCE CYCLOTHON - 2026", 800, 0, 125, false);
        arcText("CYCLE TO RECYCLE", 800, Math.PI, 120, true);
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
        ctx.fillText("PEDAL TO NO DRUG 2026", C, C + 190);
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
      const g = new THREE.CircleGeometry(R * 0.93, 128);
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
    const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R, T, 128), gold);
    body.rotation.x = Math.PI / 2;
    medal.add(body);

    [1, -1].forEach((s) => {
      const t = new THREE.Mesh(new THREE.TorusGeometry(R * 0.955, 0.075, 24, 128), gold);
      t.position.z = s * (T / 2 + 0.004);
      medal.add(t);
      const t2 = new THREE.Mesh(new THREE.TorusGeometry(R * 0.99, 0.04, 16, 128), gold);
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
    medal.position.y = -0.9;

    let rx = 0;
    let ry = 0.4;
    let vx = 0;
    let vy = 0;
    let auto = true;
    let drag = false;
    let px = 0;
    let py = 0;
    let target: number | null = null;

    const onPointerDown = (e: PointerEvent) => {
      drag = true;
      px = e.clientX;
      py = e.clientY;
      target = null;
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
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      cam.position.z = Math.max(5, Math.min(14, cam.position.z + e.deltaY * 0.01));
    };

    box.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointermove", onPointerMove);
    box.addEventListener("wheel", onWheel, { passive: false });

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

    controlsRef.current = {
      goFront: () => {
        ry = ((ry % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        if (ry > Math.PI) ry -= 2 * Math.PI;
        target = 0;
        rx = 0;
        setTitle("Thiagarajar College of Engineering");
      },
      goBack: () => {
        ry = ((ry % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        target = Math.PI;
        rx = 0;
        setTitle("TCE Cyclothon 2026");
      },
      toggleAuto: () => {
        auto = !auto;
        setAutoRotate(auto);
      },
    };

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (target !== null) {
        ry += (target - ry) * 0.1;
        if (Math.abs(target - ry) < 0.005) {
          ry = target;
          target = null;
        }
      } else if (!drag) {
        ry += vy;
        vy *= 0.95;
        if (auto && Math.abs(vy) < 0.002) ry += 0.006;
      }
      medal.rotation.set(rx, ry, 0);
      const n = ((ry % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      if (target === null && auto) {
        setTitle(
          n > Math.PI / 2 && n < 1.5 * Math.PI
            ? "TCE Cyclothon 2026"
            : "Thiagarajar College of Engineering"
        );
      }
      ren.render(scene, cam);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      box.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointermove", onPointerMove);
      box.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", size);
      ren.dispose();
      pm.dispose();
      if (ren.domElement.parentNode === box) {
        box.removeChild(ren.domElement);
      }
    };
  }, []);

  return (
    <div className="w-full h-full flex flex-col relative bg-[#f3f1ec] select-none">
      <div ref={containerRef} className="flex-1 min-h-0 touch-none cursor-grab active:cursor-grabbing relative" />
      <div className="px-3 py-2 text-center bg-[#f3f1ec]/90 border-t border-black/10 flex flex-wrap items-center justify-center gap-2 z-10">
        <span className="text-xs font-semibold text-[#1d1d1f] mr-2">{title}</span>
        <button
          type="button"
          onClick={() => controlsRef.current?.goFront()}
          className="px-3 py-1 rounded-full bg-[#1d1d1f] text-white text-xs cursor-pointer"
        >
          Front
        </button>
        <button
          type="button"
          onClick={() => controlsRef.current?.goBack()}
          className="px-3 py-1 rounded-full bg-[#1d1d1f] text-white text-xs cursor-pointer"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => controlsRef.current?.toggleAuto()}
          className="px-3 py-1 rounded-full bg-[#1d1d1f] text-white text-xs cursor-pointer"
        >
          Auto-rotate: {autoRotate ? "On" : "Off"}
        </button>
      </div>
    </div>
  );
}
