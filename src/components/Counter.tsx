import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

interface CounterProps {
  /** numeric target, e.g. 47 */
  value: number;
  /** text before/after the number, e.g. suffix "+" or " ac" */
  prefix?: string;
  suffix?: string;
  /** fixed decimal places (default 0) */
  decimals?: number;
  className?: string;
  duration?: number;
}

/** Stat counter that counts up once when scrolled into view. */
export default function Counter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
  duration = 1.8,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    const fmt = (v: number) => v.toFixed(decimals);
    if (reduce) {
      el.textContent = `${prefix}${fmt(value)}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = `${prefix}${fmt(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, prefix, suffix, decimals, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {(0).toFixed(decimals)}
      {suffix}
    </span>
  );
}
