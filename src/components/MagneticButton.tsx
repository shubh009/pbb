import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: "saffron" | "line";
  className?: string;
}

/**
 * Button with a subtle magnetic pull toward the cursor — a small, tactile
 * detail that reads as bespoke rather than templated. Falls back to a static
 * button when reduced-motion is requested.
 */
export default function MagneticButton({
  children,
  to,
  href,
  onClick,
  variant = "saffron",
  className,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: MouseEvent) => {
    if (reduce || !ref.current) return;
    if (typeof window !== "undefined" && window.matchMedia && !window.matchMedia("(hover: hover)").matches) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const cls = cn(
    variant === "saffron" ? "btn-saffron" : "btn-line",
    "cursor-pointer relative z-10 inline-flex items-center justify-center select-none",
    className
  );
  const inner = <span className="relative z-10 pointer-events-none">{children}</span>;

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      onClick={onClick}
      className="inline-block relative z-10 cursor-pointer"
    >
      <motion.div style={{ x: sx, y: sy }}>
        {to ? (
          <Link to={to} className={cls} onClick={onClick}>
            {inner}
          </Link>
        ) : href ? (
          <a href={href} className={cls} onClick={onClick} target="_blank" rel="noreferrer">
            {inner}
          </a>
        ) : (
          <button type="button" className={cls} onClick={onClick}>
            {inner}
          </button>
        )}
      </motion.div>
    </div>
  );
}
