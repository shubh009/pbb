import { useRef } from "react";
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface VelocityMarqueeProps {
  items: readonly string[];
  className?: string;
}

/**
 * Infinite marquee that skews with scroll velocity — scroll fast and the strip
 * leans into the motion, settle and it relaxes. A tactile, physical detail.
 */
export default function VelocityMarquee({ items, className }: VelocityMarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { stiffness: 120, damping: 28, mass: 0.6 });
  const skewX = useTransform(smooth, [-2200, 2200], [-7, 7], { clamp: true });

  const row = (
    <div aria-hidden className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-8 font-display text-xl uppercase tracking-[0.14em] text-charcoal/75 md:px-12 md:text-3xl">
            {item}
          </span>
          <span className="block h-1.5 w-1.5 rotate-45 bg-saffron/70" />
        </span>
      ))}
    </div>
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div style={{ skewX }} className="flex animate-marquee will-change-transform">
        {row}
        {row}
      </motion.div>
    </div>
  );
}
