"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface StarNode {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  bright: boolean;
}

interface DataPulse {
  fromIdx: number;
  toIdx: number;
  t: number;
  speed: number;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const SLIDE_PALETTES = [
  {
    // 1. Brand — Blueprint to Live (Electric Blue & Cyan)
    primary: [22, 139, 255] as [number, number, number],
    accent: [0, 217, 255] as [number, number, number],
    tertiary: [142, 219, 255] as [number, number, number],
    orbA: "rgba(22, 139, 255, 0.30)",
    orbB: "rgba(0, 217, 255, 0.22)",
    orbC: "rgba(15, 111, 224, 0.18)",
  },
  {
    // 2. Stores — The Live Store (Cyan & Teal)
    primary: [0, 217, 255] as [number, number, number],
    accent: [20, 184, 166] as [number, number, number],
    tertiary: [22, 139, 255] as [number, number, number],
    orbA: "rgba(0, 217, 255, 0.28)",
    orbB: "rgba(20, 184, 166, 0.22)",
    orbC: "rgba(22, 139, 255, 0.18)",
  },
  {
    // 3. SEO — Climb the Search (Sky Blue & Cyan)
    primary: [56, 189, 248] as [number, number, number],
    accent: [0, 217, 255] as [number, number, number],
    tertiary: [22, 139, 255] as [number, number, number],
    orbA: "rgba(56, 189, 248, 0.28)",
    orbB: "rgba(0, 217, 255, 0.22)",
    orbC: "rgba(15, 111, 224, 0.20)",
  },
  {
    // 4. Work — Real Work (Deep Royal Blue & Sky)
    primary: [15, 111, 224] as [number, number, number],
    accent: [142, 219, 255] as [number, number, number],
    tertiary: [0, 217, 255] as [number, number, number],
    orbA: "rgba(15, 111, 224, 0.32)",
    orbB: "rgba(142, 219, 255, 0.20)",
    orbC: "rgba(0, 217, 255, 0.16)",
  },
  {
    // 5. Pricing — Clear Pricing (Electric Blue & Soft Indigo)
    primary: [22, 139, 255] as [number, number, number],
    accent: [99, 102, 241] as [number, number, number],
    tertiary: [0, 217, 255] as [number, number, number],
    orbA: "rgba(22, 139, 255, 0.28)",
    orbB: "rgba(99, 102, 241, 0.22)",
    orbC: "rgba(0, 217, 255, 0.20)",
  },
];

// Build an icosahedron (12 vertices, 30 edges) for crisp 3D wireframe geometry without WebGL
function buildIcosahedron(): { vertices: Vec3[]; edges: [number, number][] } {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw: [number, number, number][] = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ];
  const vertices = raw.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: x / len, y: y / len, z: z / len };
  });
  const edges: [number, number][] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const d = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z
      );
      if (d < 1.15) edges.push([i, j]);
    }
  }
  return { vertices, edges };
}

const ICOSA = buildIcosahedron();

function rotate3D(v: Vec3, ax: number, ay: number, az: number): Vec3 {
  // Rotate X
  const cy = Math.cos(ax);
  const sy = Math.sin(ax);
  const y1 = v.y * cy - v.z * sy;
  const z1 = v.y * sy + v.z * cy;
  // Rotate Y
  const cx = Math.cos(ay);
  const sx = Math.sin(ay);
  const x2 = v.x * cx + z1 * sx;
  const z2 = -v.x * sx + z1 * cx;
  // Rotate Z
  const cz = Math.cos(az);
  const sz = Math.sin(az);
  return {
    x: x2 * cz - y1 * sz,
    y: x2 * sz + y1 * cz,
    z: z2,
  };
}

/**
 * Multi-layered interactive 3D hero backdrop (pure 2D Canvas + CSS 3D, zero WebGL):
 * 1. Flowing glowing 3D aurora energy ribbons
 * 2. Rotating 3D wireframe polyhedron + concentric orbital rings
 * 3. Interactive mouse spotlight + 3D constellation network with traveling data pulses
 * 4. Receding 3D perspective neon horizon grid with moving light streaks
 */
export function HeroBackdrop3D({
  activeSlideIndex = 0,
}: {
  activeSlideIndex?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({
    x: 0.5,
    y: 0.45,
    targetX: 0.5,
    targetY: 0.45,
    active: false,
  });
  const paletteIndexRef = useRef(activeSlideIndex);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    paletteIndexRef.current = activeSlideIndex;
  }, [activeSlideIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const depth = 680;
    const nodeCount = width < 640 ? 34 : 64;
    const nodes: StarNode[] = Array.from({ length: nodeCount }, (_, i) => {
      const seed = (i + 1) * 1.6180339;
      const rx = (Math.sin(seed * 12.9898) * 43758.5453) % 1;
      const ry = (Math.sin(seed * 78.233) * 24634.6345) % 1;
      const rz = (Math.sin(seed * 37.719) * 19191.1919) % 1;
      const ux = rx < 0 ? rx + 1 : rx;
      const uy = ry < 0 ? ry + 1 : ry;
      const uz = rz < 0 ? rz + 1 : rz;
      return {
        x: (ux - 0.5) * 1500,
        y: (uy - 0.5) * 820,
        z: uz * depth + 70,
        vx: (ux - 0.5) * 0.28,
        vy: (uy - 0.5) * 0.2,
        vz: -0.45 - (i % 5) * 0.1,
        radius: 1.5 + (i % 3) * 0.75,
        bright: i % 3 === 0,
      };
    });

    const pulses: DataPulse[] = Array.from({ length: 10 }, (_, i) => ({
      fromIdx: (i * 5) % nodeCount,
      toIdx: (i * 5 + 3) % nodeCount,
      t: (i * 0.17) % 1,
      speed: 0.008 + (i % 4) * 0.003,
    }));

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerRef.current.targetX = (e.clientX - rect.left) / rect.width;
      pointerRef.current.targetY = (e.clientY - rect.top) / rect.height;
      pointerRef.current.active = true;
    };

    const drawFrame = (animate: boolean) => {
      if (animate) time += 0.012;
      ctx.clearRect(0, 0, width, height);

      const pal = SLIDE_PALETTES[paletteIndexRef.current % SLIDE_PALETTES.length];
      const [pr, pg, pb] = pal.primary;
      const [ar, ag, ab] = pal.accent;
      const [tr, tg, tb] = pal.tertiary;

      const ptr = pointerRef.current;
      ptr.x += (ptr.targetX - ptr.x) * 0.05;
      ptr.y += (ptr.targetY - ptr.y) * 0.05;

      const normX = (ptr.x - 0.5) * 2;
      const normY = (ptr.y - 0.5) * 2;

      // 1. Interactive Cursor Spotlight Glow
      if (ptr.active && width >= 640) {
        const mx = ptr.x * width;
        const my = ptr.y * height;
        const spot = ctx.createRadialGradient(mx, my, 0, mx, my, 320);
        spot.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0.16)`);
        spot.addColorStop(0.45, `rgba(${pr}, ${pg}, ${pb}, 0.07)`);
        spot.addColorStop(1, "rgba(6, 22, 45, 0)");
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Flowing 3D Aurora Energy Ribbons
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const ribbonCount = 4;
      for (let r = 0; r < ribbonCount; r++) {
        const baseY = height * (0.28 + r * 0.15);
        const amp = (width < 640 ? 22 : 42) + r * 10;
        const freq = 0.0022 + r * 0.00055;
        const phase = time * (0.85 + r * 0.22) + r * 1.4;

        const grad = ctx.createLinearGradient(0, baseY - amp, width, baseY + amp);
        if (r % 2 === 0) {
          grad.addColorStop(0, `rgba(${pr}, ${pg}, ${pb}, 0)`);
          grad.addColorStop(0.25, `rgba(${pr}, ${pg}, ${pb}, 0.16)`);
          grad.addColorStop(0.55, `rgba(${ar}, ${ag}, ${ab}, 0.24)`);
          grad.addColorStop(0.85, `rgba(${tr}, ${tg}, ${tb}, 0.12)`);
          grad.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);
        } else {
          grad.addColorStop(0, `rgba(${tr}, ${tg}, ${tb}, 0)`);
          grad.addColorStop(0.3, `rgba(${ar}, ${ag}, ${ab}, 0.18)`);
          grad.addColorStop(0.65, `rgba(${pr}, ${pg}, ${pb}, 0.22)`);
          grad.addColorStop(1, `rgba(${pr}, ${pg}, ${pb}, 0)`);
        }

        ctx.beginPath();
        const step = width < 640 ? 24 : 18;
        for (let x = 0; x <= width + step; x += step) {
          const wave1 = Math.sin(x * freq + phase) * amp;
          const wave2 = Math.cos(x * freq * 1.8 - phase * 0.7) * (amp * 0.35);
          const mouseLift = normY * 18 * Math.sin((x / width) * Math.PI);
          const y = baseY + wave1 + wave2 + mouseLift;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = r === 1 ? 2.2 : 1.4;
        ctx.stroke();

        // Soft glowing ribbon fill underneath
        ctx.lineTo(width, baseY + amp * 2.4);
        ctx.lineTo(0, baseY + amp * 2.4);
        ctx.closePath();
        const fillGrad = ctx.createLinearGradient(0, baseY - amp, 0, baseY + amp * 2.2);
        fillGrad.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, ${r === 1 ? 0.055 : 0.032})`);
        fillGrad.addColorStop(1, "rgba(6, 22, 45, 0)");
        ctx.fillStyle = fillGrad;
        ctx.fill();
      }
      ctx.restore();

      // 3. Rotating 3D Wireframe Polyhedron + Orbital Rings (right-center architectural anchor)
      const polyCx = width < 1024 ? width * 0.5 : width * 0.46 + normX * 26;
      const polyCy = height * 0.46 + normY * 18;
      const polyScale = Math.min(width, height) * (width < 640 ? 0.26 : 0.31);
      const ax = time * 0.32 + normY * 0.45;
      const ay = time * 0.48 + normX * 0.55;
      const az = time * 0.16;

      // Concentric tilted orbital rings
      ctx.save();
      for (let ring = 0; ring < 2; ring++) {
        ctx.beginPath();
        const rRad = polyScale * (1.28 + ring * 0.24);
        const tilt = ring === 0 ? 0.38 : -0.44;
        for (let a = 0; a <= Math.PI * 2 + 0.08; a += 0.12) {
          const rx = Math.cos(a) * rRad;
          const ry = Math.sin(a) * rRad * 0.34;
          const rotX = rx * Math.cos(tilt) - ry * Math.sin(tilt);
          const rotY = rx * Math.sin(tilt) + ry * Math.cos(tilt);
          if (a === 0) ctx.moveTo(polyCx + rotX, polyCy + rotY);
          else ctx.lineTo(polyCx + rotX, polyCy + rotY);
        }
        ctx.strokeStyle =
          ring === 0
            ? `rgba(${ar}, ${ag}, ${ab}, 0.22)`
            : `rgba(${pr}, ${pg}, ${pb}, 0.16)`;
        ctx.lineWidth = ring === 0 ? 1.2 : 0.9;
        ctx.stroke();

        // Orbiting glowing satellite dot
        const satA = time * (ring === 0 ? 0.9 : -0.65) + ring * 2.1;
        const srx = Math.cos(satA) * rRad;
        const sry = Math.sin(satA) * rRad * 0.34;
        const sx = polyCx + srx * Math.cos(tilt) - sry * Math.sin(tilt);
        const sy = polyCy + srx * Math.sin(tilt) + sry * Math.cos(tilt);
        ctx.beginPath();
        ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, 0.95)`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(sx, sy, 10, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, 0.22)`;
        ctx.fill();
      }

      // Projected 3D Icosahedron wireframe
      const transformed = ICOSA.vertices.map((v) => {
        const rv = rotate3D(v, ax, ay, az);
        const persp = 3.2 / (3.2 - rv.z);
        return {
          x: polyCx + rv.x * polyScale * persp,
          y: polyCy + rv.y * polyScale * persp,
          z: rv.z,
        };
      });

      for (const [i, j] of ICOSA.edges) {
        const a = transformed[i];
        const b = transformed[j];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.05, Math.min(0.32, (avgZ + 1.2) * 0.14));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = avgZ > 0 ? 1.15 : 0.7;
        ctx.stroke();
      }

      for (const v of transformed) {
        const alpha = Math.max(0.12, Math.min(0.7, (v.z + 1.1) * 0.32));
        ctx.beginPath();
        ctx.arc(v.x, v.y, v.z > 0 ? 2.4 : 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(142, 219, 255, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
      ctx.restore();

      // 4. 3D Depth Constellation Network + Traveling Data Pulses
      const cx = width * 0.5 + normX * 42;
      const cy = height * 0.45 + normY * 28;
      const focal = 420;

      const proj: { sx: number; sy: number; alpha: number; bright: boolean; size: number }[] = [];

      for (const pt of nodes) {
        if (animate) {
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.z += pt.vz;
          if (pt.z < 60) pt.z = depth + 70;
          if (pt.x > 780) pt.x = -780;
          if (pt.x < -780) pt.x = 780;
          if (pt.y > 440) pt.y = -440;
          if (pt.y < -440) pt.y = 440;
        }
        const scale = focal / (focal + pt.z);
        const sx = cx + pt.x * scale;
        const sy = cy + pt.y * scale;
        const alpha = Math.max(0.1, Math.min(0.95, 1 - pt.z / (depth + 90)));
        proj.push({ sx, sy, alpha, bright: pt.bright, size: pt.radius * scale * 1.5 });
      }

      const maxDist = width < 640 ? 120 : 165;
      for (let i = 0; i < proj.length; i++) {
        const a = proj[i];
        let links = 0;
        for (let j = i + 1; j < proj.length && links < 3; j++) {
          const b = proj[j];
          const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (dist < maxDist) {
            const strength = (1 - dist / maxDist) * Math.min(a.alpha, b.alpha) * 0.42;
            ctx.strokeStyle = a.bright
              ? `rgba(${ar}, ${ag}, ${ab}, ${strength.toFixed(3)})`
              : `rgba(${pr}, ${pg}, ${pb}, ${strength.toFixed(3)})`;
            ctx.lineWidth = 0.95;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
            links++;
          }
        }
      }

      // Glowing data pulses traveling between connected nodes
      for (const pulse of pulses) {
        if (animate) {
          pulse.t += pulse.speed;
          if (pulse.t >= 1) {
            pulse.t = 0;
            pulse.fromIdx = pulse.toIdx;
            pulse.toIdx = (pulse.toIdx + 5) % nodeCount;
          }
        }
        const a = proj[pulse.fromIdx];
        const b = proj[pulse.toIdx];
        if (!a || !b) continue;
        const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (dist < maxDist * 1.4) {
          const px = a.sx + (b.sx - a.sx) * pulse.t;
          const py = a.sy + (b.sy - a.sy) * pulse.t;
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, 0.95)`;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(px, py, 7, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, 0.22)`;
          ctx.fill();
        }
      }

      // Draw crisp glowing 3D star nodes
      for (const node of proj) {
        if (node.sx < -20 || node.sx > width + 20 || node.sy < -20 || node.sy > height + 20) {
          continue;
        }
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, Math.max(1.1, node.size), 0, Math.PI * 2);
        ctx.fillStyle = node.bright
          ? `rgba(${ar}, ${ag}, ${ab}, ${(node.alpha * 0.95).toFixed(3)})`
          : `rgba(142, 219, 255, ${(node.alpha * 0.78).toFixed(3)})`;
        ctx.fill();

        if (node.bright && node.size > 1.6) {
          ctx.beginPath();
          ctx.arc(node.sx, node.sy, node.size * 3.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${(node.alpha * 0.16).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    if (prefersReducedMotion) {
      drawFrame(false);
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    const loop = () => {
      if (!document.hidden) {
        drawFrame(true);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [prefersReducedMotion]);

  const pal = SLIDE_PALETTES[activeSlideIndex % SLIDE_PALETTES.length];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Dynamic volumetric aurora orbs that shift color & drift smoothly */}
      <div
        className="hero-orb-drift absolute -left-20 -top-28 h-[480px] w-[480px] rounded-full blur-[120px] transition-colors duration-1000"
        style={{ background: pal.orbA }}
      />
      <div
        className="hero-orb-drift-reverse absolute -right-16 top-1/4 h-[440px] w-[440px] rounded-full blur-[120px] transition-colors duration-1000"
        style={{ background: pal.orbB }}
      />
      <div
        className="absolute left-1/3 -bottom-24 h-[360px] w-[520px] rounded-full blur-[120px] transition-colors duration-1000"
        style={{ background: pal.orbC }}
      />

      {/* 3D Perspective Receding Neon Horizon Grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-[56%] overflow-hidden"
        style={{
          perspective: "760px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 42%, rgba(0,0,0,1) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 42%, rgba(0,0,0,1) 100%)",
        }}
      >
        <div
          className="hero-3d-grid-plane absolute -inset-x-[35%] -top-[20%] bottom-[-45%]"
          style={{
            transform: "rotateX(68deg)",
            transformOrigin: "50% 42%",
          }}
        />
      </div>

      {/* Sweeping architectural glass light beam */}
      <div className="hero-light-beam absolute -top-1/2 left-1/4 h-[200%] w-52 rotate-[24deg] bg-gradient-to-r from-transparent via-[#00D9FF]/[0.09] to-transparent blur-xl" />

      {/* Multi-layered 3D Canvas: Aurora Ribbons + Rotating Icosahedron + Orbital Rings + Constellation */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Luminous bottom horizon line */}
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#00D9FF]/60 to-transparent" />
    </div>
  );
}
