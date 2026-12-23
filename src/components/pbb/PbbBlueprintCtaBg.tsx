import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Architectural Blueprint Line-Draw background.
 * Thin gold perspective/elevation lines draw themselves in on scroll
 * and respond subtly to cursor parallax.
 */
export default function PbbBlueprintCtaBg() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 70, damping: 18 });
  const y = useSpring(rawY, { stiffness: 70, damping: 18 });

  useEffect(() => {
    const parent = containerRef.current?.parentElement;
    if (!parent) return;

    const onMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rawX.set(nx * -18);
      rawY.set(ny * -12);
    };

    const onLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    parent.addEventListener("pointermove", onMove, { passive: true });
    parent.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, [rawX, rawY]);

  const draw = (delay: number, duration = 1.6) => ({
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.svg
        style={{ x, y }}
        viewBox="0 0 1200 520"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full text-[var(--pbb-gold)]"
      >
        {/* Horizontal structural datum lines */}
        <motion.line
          x1="40"
          y1="110"
          x2="1160"
          y2="110"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeOpacity="0.22"
          strokeDasharray="6 6"
          {...draw(0.05)}
        />
        <motion.line
          x1="40"
          y1="415"
          x2="1160"
          y2="415"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.32"
          {...draw(0.1)}
        />

        {/* Perspective converging floor rays */}
        <motion.line
          x1="600"
          y1="260"
          x2="0"
          y2="520"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeOpacity="0.16"
          {...draw(0.15, 1.8)}
        />
        <motion.line
          x1="600"
          y1="260"
          x2="1200"
          y2="520"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeOpacity="0.16"
          {...draw(0.15, 1.8)}
        />
        <motion.line
          x1="600"
          y1="260"
          x2="0"
          y2="0"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeOpacity="0.14"
          {...draw(0.2, 1.8)}
        />
        <motion.line
          x1="600"
          y1="260"
          x2="1200"
          y2="0"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeOpacity="0.14"
          {...draw(0.2, 1.8)}
        />

        {/* Left architectural elevation wireframe tower */}
        <motion.path
          d="M120 415 L120 140 L210 112 L210 415"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeOpacity="0.48"
          {...draw(0.25, 1.9)}
        />
        <motion.path
          d="M210 112 L268 134 L268 415"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.34"
          {...draw(0.35, 1.7)}
        />
        {[175, 225, 275, 325, 370].map((yy, i) => (
          <motion.line
            key={`l-${yy}`}
            x1="120"
            y1={yy}
            x2="268"
            y2={yy + 8}
            stroke="currentColor"
            strokeWidth="0.65"
            strokeOpacity="0.25"
            {...draw(0.45 + i * 0.06, 0.9)}
          />
        ))}

        {/* Right architectural elevation wireframe tower */}
        <motion.path
          d="M1080 415 L1080 155 L985 118 L985 415"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeOpacity="0.48"
          {...draw(0.28, 1.9)}
        />
        <motion.path
          d="M985 118 L930 142 L930 415"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.34"
          {...draw(0.38, 1.7)}
        />
        {[180, 230, 280, 330, 375].map((yy, i) => (
          <motion.line
            key={`r-${yy}`}
            x1="930"
            y1={yy + 8}
            x2="1080"
            y2={yy}
            stroke="currentColor"
            strokeWidth="0.65"
            strokeOpacity="0.25"
            {...draw(0.48 + i * 0.06, 0.9)}
          />
        ))}

        {/* Center subtle framing brackets around headline */}
        <motion.path
          d="M360 150 L360 110 L400 110"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.52"
          {...draw(0.4, 1.0)}
        />
        <motion.path
          d="M840 150 L840 110 L800 110"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.52"
          {...draw(0.4, 1.0)}
        />
        <motion.path
          d="M360 375 L360 415 L400 415"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.52"
          {...draw(0.5, 1.0)}
        />
        <motion.path
          d="M840 375 L840 415 L800 415"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.52"
          {...draw(0.5, 1.0)}
        />
      </motion.svg>
    </div>
  );
}

