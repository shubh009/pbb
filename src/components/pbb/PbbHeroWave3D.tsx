import { useEffect, useRef, type RefObject } from "react";
import { usePbbTheme } from "@/components/pbb/PbbThemeContext";

interface Ripple {
  /** World X coordinate on the water plane */
  wx: number;
  /** World Z coordinate on the water plane */
  wz: number;
  /** Elapsed time since pebble impact */
  age: number;
  /** Initial amplitude of the ripple packet */
  strength: number;
}

interface PbbHeroWave3DProps {
  /** Optional element (e.g. Tower Scale card) that radiates ripples and feels seated in the water. */
  anchorRef?: RefObject<HTMLElement | null>;
  /** When true, delays the initial ripple until the section scrolls into view. */
  triggerOnView?: boolean;
}

/**
 * Theme-aware 3D concentric pebble-drop water ripple mesh rendered on Canvas 2D.
 * Ambient pebbles drop periodically across the surface; moving or clicking the
 * hero also creates live expanding ripples. When anchorRef is provided, gentle
 * buoyancy ripples continuously radiate directly from under that card.
 */
export default function PbbHeroWave3D({
  anchorRef,
  triggerOnView = false,
}: PbbHeroWave3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = usePbbTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let isLoopRunning = false;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let time = 0;
    let lastPointerRipple = -10;

    // 3D Water Plane grid parameters
    const COLS = 44;
    const ROWS = 30;
    const SPACING_X = 52;
    const SPACING_Z = 48;
    const FOV = 540;
    const WAVE_SPEED = 240; // world units per second
    const WAVE_FREQ = 0.055; // radians per world unit
    const RIPPLE_LIFE = 4.6; // seconds before fading out

    // Single initial pebble-drop ripple that plays once and settles into calm water
    const ripples: Ripple[] = triggerOnView
      ? []
      : [{ wx: 200, wz: 30, age: 0.15, strength: 1.0 }];
    let hasTriggeredViewRipple = !triggerOnView;

    const addRipple = (wx: number, wz: number, strength = 1.0) => {
      ripples.push({ wx, wz, age: 0, strength });
      if (ripples.length > 7) ripples.shift();
      ensureLoop();
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Approximate screen → world (water plane y = 0) mapping for interactive ripples
    const screenToWorld = (sx: number, sy: number) => {
      const nx = (sx / Math.max(1, width) - 0.56) * 2;
      const ny = (sy / Math.max(1, height) - 0.56) * 2;
      return {
        wx: nx * 580,
        wz: ny * 460,
      };
    };

    const getAnchorWorld = () => {
      const anchor = anchorRef?.current;
      const parent = canvas.parentElement;
      if (!anchor || !parent) return null;
      const pRect = parent.getBoundingClientRect();
      const aRect = anchor.getBoundingClientRect();
      const sx = aRect.left - pRect.left + aRect.width * 0.5;
      // Anchor slightly near the lower third so it looks like the base is dipping in water
      const sy = aRect.top - pRect.top + aRect.height * 0.72;
      return {
        sx,
        sy,
        rx: aRect.width * 0.5,
        ...screenToWorld(sx, sy),
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      targetX = (sx / rect.width - 0.5) * 2;
      targetY = (sy / rect.height - 0.5) * 2;

      if (!prefersReducedMotion && time - lastPointerRipple > 0.35) {
        const w = screenToWorld(sx, sy);
        addRipple(w.wx, w.wz, 0.85);
        lastPointerRipple = time;
      } else {
        ensureLoop();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const w = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
      addRipple(w.wx, w.wz, 1.15);
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      ensureLoop();
    };

    const palette =
      theme === "midnight"
        ? {
            grid: "56, 132, 184", // deep ocean slate-blue base mesh
            crest: "96, 196, 238", // luminous aqua water crests
            ring: "125, 211, 252", // crisp sky-aqua ripple rings
            drop: "186, 230, 253", // bright water droplet glint
            gridAlpha: 0.16,
            crestAlpha: 0.56,
            ringAlpha: 0.44,
          }
        : {
            grid: "74, 130, 168", // soft steel-aqua water base
            crest: "46, 128, 178", // clear cerulean crests
            ring: "36, 118, 172", // crisp concentric water rings
            drop: "26, 98, 152", // deeper splash core
            gridAlpha: 0.15,
            crestAlpha: 0.48,
            ringAlpha: 0.36,
          };

    const project = (x: number, y: number, z: number) => {
      const tiltX = 0.58 + pointerY * 0.05;
      const tiltY = -0.08 + pointerX * 0.07;

      const cosY = Math.cos(tiltY);
      const sinY = Math.sin(tiltY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const camZ = z2 + 800;
      if (camZ <= 50) return null;
      const scale = FOV / camZ;

      return {
        sx: width * 0.56 + x1 * scale,
        sy: height * 0.62 + y2 * scale,
        scale,
        depth: Math.max(0, Math.min(1, 1 - (camZ - 260) / 1180)),
      };
    };

    /** Computes total water height (y) from all active concentric ripples at (wx, wz). */
    const getRippleHeight = (wx: number, wz: number) => {
      let y = 0;
      let energy = 0;

      for (let i = 0; i < ripples.length; i++) {
        const rp = ripples[i];
        const dx = wx - rp.wx;
        const dz = wz - rp.wz;
        const dist = Math.hypot(dx, dz);

        const front = rp.age * WAVE_SPEED;
        const delta = dist - front;

        // Gaussian ring envelope traveling outward like a real pebble splash
        const bandWidth = 105 + rp.age * 24;
        const envelope = Math.exp(-(delta * delta) / (2 * bandWidth * bandWidth));
        const ageFade = Math.max(0, 1 - rp.age / RIPPLE_LIFE);
        const distFade = 1 / (1 + dist * 0.0022);

        const wave = Math.sin(delta * WAVE_FREQ);
        const amp = 38 * rp.strength * envelope * ageFade * ageFade * distFade;
        y += wave * amp;
        energy += Math.abs(amp);
      }

      // Very subtle ambient water breathing
      y += Math.sin(wx * 0.008 + time * 0.5) * Math.cos(wz * 0.009 - time * 0.4) * 4;

      return { y, energy };
    };

    const drawConcentricRings = () => {
      const SEGMENTS = 64;
      for (let i = 0; i < ripples.length; i++) {
        const rp = ripples[i];
        const ageFade = Math.max(0, 1 - rp.age / RIPPLE_LIFE);
        if (ageFade <= 0.02) continue;

        const baseRadius = rp.age * WAVE_SPEED;

        // Draw 3 crisp concentric expanding crests per pebble impact
        for (let k = 0; k < 3; k++) {
          const r = baseRadius - k * 54;
          if (r < 6 || r > 900) continue;

          const ringFade = ageFade * ageFade * (1 - k * 0.28) * rp.strength;
          const alpha = ringFade * palette.ringAlpha;
          if (alpha < 0.015) continue;

          ctx.strokeStyle = `rgba(${palette.ring}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = k === 0 ? 1.5 : 1;
          ctx.beginPath();

          let started = false;
          for (let s = 0; s <= SEGMENTS; s++) {
            const ang = (s / SEGMENTS) * Math.PI * 2;
            const px = rp.wx + Math.cos(ang) * r;
            const pz = rp.wz + Math.sin(ang) * r;
            // Crest slightly raised above resting water plane
            const py = -8 * ringFade * (k === 0 ? 1.2 : 0.7);
            const proj = project(px, py, pz);
            if (!proj) {
              started = false;
              continue;
            }
            if (!started) {
              ctx.moveTo(proj.sx, proj.sy);
              started = true;
            } else {
              ctx.lineTo(proj.sx, proj.sy);
            }
          }
          ctx.stroke();
        }

        // Brief glowing impact ring where pebble hit the water
        if (rp.age < 1.1) {
          const coreFade = Math.max(0, 1 - rp.age / 1.1);
          const center = project(rp.wx, -6 * coreFade, rp.wz);
          if (center) {
            ctx.fillStyle = `rgba(${palette.drop}, ${(coreFade * 0.75).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(center.sx, center.sy, Math.max(1.5, center.scale * 4.2 * coreFade), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      pointerX += (targetX - pointerX) * 0.05;
      pointerY += (targetY - pointerY) * 0.05;

      // Advance active ripple physics (no infinite auto-drops; plays once then waits for cursor)
      if (!prefersReducedMotion) {
        const dt = 0.016;
        time += dt;
        for (let i = ripples.length - 1; i >= 0; i--) {
          ripples[i].age += dt;
          if (ripples[i].age >= RIPPLE_LIFE) {
            ripples.splice(i, 1);
          }
        }
      }

      const halfCols = (COLS - 1) / 2;
      const halfRows = (ROWS - 1) / 2;

      type GridPt = {
        sx: number;
        sy: number;
        scale: number;
        depth: number;
        energy: number;
      } | null;

      const grid: GridPt[][] = [];

      for (let r = 0; r < ROWS; r++) {
        const row: GridPt[] = [];
        const wz = (r - halfRows) * SPACING_Z;

        for (let c = 0; c < COLS; c++) {
          const wx = (c - halfCols) * SPACING_X;
          const { y, energy } = getRippleHeight(wx, wz);
          const p = project(wx, y + 28, wz);
          row.push(p ? { ...p, energy } : null);
        }
        grid.push(row);
      }

      // 1) Draw 3D perspective water surface mesh (lights up golden on ripple crests)
      ctx.lineWidth = 1;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS - 1; c++) {
          const a = grid[r][c];
          const b = grid[r][c + 1];
          if (!a || !b) continue;

          const depth = (a.depth + b.depth) * 0.5;
          const energy = Math.min(1, ((a.energy + b.energy) * 0.5) / 18);
          const alpha = depth * (palette.gridAlpha + energy * palette.crestAlpha);
          if (alpha < 0.015) continue;

          const color = energy > 0.14 ? palette.crest : palette.grid;
          ctx.strokeStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }

      // Cross-lines for subtle 3D depth grid
      for (let c = 0; c < COLS; c += 2) {
        for (let r = 0; r < ROWS - 1; r++) {
          const a = grid[r][c];
          const b = grid[r + 1][c];
          if (!a || !b) continue;

          const depth = (a.depth + b.depth) * 0.5;
          const energy = Math.min(1, ((a.energy + b.energy) * 0.5) / 20);
          const alpha = depth * (palette.gridAlpha * 0.75 + energy * palette.crestAlpha * 0.55);
          if (alpha < 0.012) continue;

          const color = energy > 0.18 ? palette.crest : palette.grid;
          ctx.strokeStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }

      // 2) Draw crisp concentric elliptical pebble ripple rings on top
      drawConcentricRings();

      // 3) Subtle waterline halo directly beneath the anchored Tower Scale card
      const anchorHalo = getAnchorWorld();
      if (anchorHalo) {
        const pulse = 1 + Math.sin(time * 1.6) * 0.05;
        const grad = ctx.createRadialGradient(
          anchorHalo.sx,
          anchorHalo.sy + 14,
          12,
          anchorHalo.sx,
          anchorHalo.sy + 14,
          anchorHalo.rx * 1.25 * pulse,
        );
        const haloAlpha = theme === "midnight" ? 0.24 : 0.16;
        grad.addColorStop(0, `rgba(${palette.ring}, ${haloAlpha})`);
        grad.addColorStop(0.55, `rgba(${palette.crest}, ${(haloAlpha * 0.45).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${palette.grid}, 0)`);

        ctx.save();
        ctx.translate(anchorHalo.sx, anchorHalo.sy + 14);
        ctx.scale(1, 0.36);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, anchorHalo.rx * 1.25 * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Only keep running animation loop while ripples are active or camera is settling
      const isCameraMoving =
        Math.abs(targetX - pointerX) > 0.002 ||
        Math.abs(targetY - pointerY) > 0.002;
      if (!prefersReducedMotion && (ripples.length > 0 || isCameraMoving)) {
        isLoopRunning = true;
        rafId = window.requestAnimationFrame(draw);
      } else {
        isLoopRunning = false;
      }
    };

    const ensureLoop = () => {
      if (prefersReducedMotion || isLoopRunning) return;
      isLoopRunning = true;
      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (!isLoopRunning) draw();
    });
    const parent = canvas.parentElement;
    if (parent) ro.observe(parent);
    parent?.addEventListener("pointermove", onPointerMove, { passive: true });
    parent?.addEventListener("pointerdown", onPointerDown, { passive: true });
    parent?.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let io: IntersectionObserver | null = null;
    if (triggerOnView && parent && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (hasTriggeredViewRipple) return;
          if (entries.some((entry) => entry.isIntersecting)) {
            hasTriggeredViewRipple = true;
            if (!prefersReducedMotion) {
              addRipple(180, 20, 1.0);
            }
            io?.disconnect();
          }
        },
        { threshold: 0.25 },
      );
      io.observe(parent);
    }

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io?.disconnect();
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerdown", onPointerDown);
      parent?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [theme, anchorRef, triggerOnView]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
