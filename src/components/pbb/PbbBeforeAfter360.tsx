import { useEffect, useRef, useState } from "react";
import { ArrowsLeftRight } from "@phosphor-icons/react";

const BEFORE_SRC = "/360/Office-core_360.png";
const AFTER_SRC = "/360/Office_360.png";

export default function PbbBeforeAfter360() {
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingSplitRef = useRef(false);
  const pausedRef = useRef(false);
  const panPhaseRef = useRef(0);

  const [split, setSplit] = useState(50);
  const [translateX, setTranslateX] = useState(0);

  const updateSplitFromClientX = (clientX: number) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(4, Math.min(96, pct)));
  };

  // Smooth GPU auto-pan oscillating left <-> right (synced for Before & After)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!pausedRef.current && !draggingSplitRef.current) {
        // Complete smooth sweep ~22 seconds
        panPhaseRef.current += dt * 0.28;
        const offset = Math.sin(panPhaseRef.current) * 8.5; // -8.5% to +8.5%
        setTranslateX(offset);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!draggingSplitRef.current) return;
      updateSplitFromClientX(e.clientX);
    };
    const onUp = () => {
      draggingSplitRef.current = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const imgTransform = {
    transform: `scale(1.2) translateX(${translateX.toFixed(3)}%)`,
    willChange: "transform" as const,
  };

  return (
    <section
      ref={frameRef}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      className="relative h-[calc(68vh+50px)] min-h-[510px] max-h-[870px] w-full overflow-hidden border-y border-[var(--pbb-line)] bg-[#0B1016] select-none sm:h-[calc(76vh+50px)]"
    >
      {/* Base Layer — Before (Office_360.png) */}
      <img
        src={BEFORE_SRC}
        alt="Office space before transformation"
        draggable={false}
        style={imgTransform}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay Layer — After (Office-core_360.png), clipped & synced */}
      <div
        className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
        style={{ clipPath: `inset(0 0 0 ${split}%)` }}
      >
        <img
          src={AFTER_SRC}
          alt="Office space after transformation"
          draggable={false}
          style={imgTransform}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Soft Top/Bottom Vignette */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B1016]/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1016]/50 to-transparent" />

      {/* Top-Left BEFORE Glass Badge */}
      <div className="pointer-events-none absolute left-5 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0B1016]/55 px-4 py-1.5 font-ui text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[#F8F5EE] backdrop-blur-md sm:left-8 sm:top-8">
        <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
        Before
      </div>

      {/* Top-Right AFTER Glass Badge */}
      <div className="pointer-events-none absolute right-5 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-[#D4B47A]/50 bg-[#0B1016]/55 px-4 py-1.5 font-ui text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[#D4B47A] backdrop-blur-md sm:right-8 sm:top-8">
        <span className="h-1.5 w-1.5 rounded-full bg-[#D4B47A]" />
        After
      </div>

      {/* Draggable Vertical Gold Divider & Frosted Handle */}
      <div
        className="pointer-events-none absolute inset-y-0 z-30 flex items-center"
        style={{ left: `${split}%` }}
      >
        <div className="h-full w-[2px] -translate-x-1/2 bg-[var(--pbb-gold)] shadow-[0_0_20px_rgba(212,180,122,0.85)]" />
        <button
          type="button"
          aria-label="Drag to compare before and after"
          onPointerDown={(e) => {
            e.stopPropagation();
            draggingSplitRef.current = true;
            updateSplitFromClientX(e.clientX);
          }}
          className="pointer-events-auto absolute left-0 flex h-12 w-12 -translate-x-1/2 cursor-ew-resize items-center justify-center rounded-full border border-[#D4B47A] bg-[#0B1016]/65 text-[#D4B47A] shadow-[0_8px_30px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          <ArrowsLeftRight size={20} weight="bold" />
        </button>
      </div>
    </section>
  );
}
