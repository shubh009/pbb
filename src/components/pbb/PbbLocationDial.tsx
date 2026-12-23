import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CaretDown, CaretUp } from "@phosphor-icons/react";

export interface DialItem {
  id: string;
  label: string;
  time: string;
  detail: string;
}

const DEFAULT_ITEMS: DialItem[] = [
  {
    id: "it-park",
    label: "IT Park",
    time: "8 min drive",
    detail: "Hinjewadi Phase 1 · 2.8 km",
  },
  {
    id: "highway",
    label: "Highway",
    time: "2 min drive",
    detail: "NH-4 / Expressway · 0.6 km",
  },
  {
    id: "retail",
    label: "Retail",
    time: "1 min walk",
    detail: "Phoenix Mall · Opposite Site",
  },
  {
    id: "metro",
    label: "Metro",
    time: "6 min drive",
    detail: "Wakad Corridor · 2.1 km",
  },
  {
    id: "hospital",
    label: "Hospital",
    time: "7 min drive",
    detail: "Lifepoint Multi-Specialty",
  },
  {
    id: "airport",
    label: "Airport",
    time: "35 min drive",
    detail: "Pune Intl Airport · 18 km",
  },
];

interface PbbLocationDialProps {
  items?: DialItem[];
  onSelect?: (item: DialItem) => void;
}

/**
 * CapitaSpring-inspired large rotating half-circle orbital dial with 6 evenly
 * spaced nodes (60° apart). Labels sit strictly OUTSIDE (to the left of) the
 * ring dots with bold editorial typography.
 */
export default function PbbLocationDial({
  items = DEFAULT_ITEMS,
  onSelect,
}: PbbLocationDialProps) {
  const [activeIndex, setActiveIndex] = useState(1); // Start with "Highway" centered
  const [isPaused, setIsPaused] = useState(false);

  const count = items.length;
  const stepDeg = 360 / count; // 60° for 6 nodes

  useEffect(() => {
    if (isPaused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => prev + 1);
    }, 3800);
    return () => window.clearInterval(id);
  }, [isPaused]);

  const normalizedActive = ((activeIndex % count) + count) % count;

  // Rotate wheel so active node sits at 180° (leftmost center of right-edge arc)
  const wheelRotation = -activeIndex * stepDeg;
  const RADIUS = 285; // Large sweeping arc matching reference

  const handleStep = (delta: number) => {
    setActiveIndex((prev) => prev + delta);
  };

  const handleNodeClick = (idx: number) => {
    let diff = idx - normalizedActive;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    setActiveIndex((prev) => prev + diff);
    onSelect?.(items[idx]);
  };

  return (
    <>
      {/* Desktop Large Half-Circle Rotating Orbital Dial (right edge of hero) */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-[500px] items-center justify-end overflow-hidden lg:flex xl:w-[560px]"
        aria-label="Location connectivity orbital dial"
      >
        {/* Top chevron (next) matching reference */}
        <button
          type="button"
          onClick={() => handleStep(-1)}
          aria-label="Previous location point"
          className="pointer-events-auto absolute right-6 top-5 z-30 flex h-9 w-9 items-center justify-center rounded-full text-[var(--pbb-muted)] transition hover:text-[var(--pbb-gold)]"
        >
          <CaretDown size={22} weight="light" />
        </button>

        {/* Bottom chevron (prev) matching reference */}
        <button
          type="button"
          onClick={() => handleStep(1)}
          aria-label="Next location point"
          className="pointer-events-auto absolute bottom-5 right-6 z-30 flex h-9 w-9 items-center justify-center rounded-full text-[var(--pbb-muted)] transition hover:text-[var(--pbb-gold)]"
        >
          <CaretUp size={22} weight="light" />
        </button>

        {/* Circle anchor pushed far right so only the sweeping left arc shows */}
        <div
          className="relative flex items-center justify-center"
          style={{
            width: RADIUS * 2,
            height: RADIUS * 2,
            marginRight: -RADIUS * 1.15,
          }}
        >
          {/* Main sweeping guide ring */}
          <div className="absolute inset-0 rounded-full border border-[var(--pbb-line)]" />

          {/* Rotating Wheel with 6 Nodes */}
          <motion.div
            animate={{ rotate: wheelRotation }}
            transition={{ type: "spring", stiffness: 48, damping: 16 }}
            className="relative h-full w-full"
          >
            {items.map((item, idx) => {
              const angleDeg = 180 + idx * stepDeg;
              const angleRad = (angleDeg * Math.PI) / 180;
              const x = RADIUS + Math.cos(angleRad) * RADIUS;
              const y = RADIUS + Math.sin(angleRad) * RADIUS;
              const isActive = idx === normalizedActive;

              return (
                <div
                  key={item.id}
                  style={{ left: x, top: y }}
                  className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
                >
                  {/* Counter-rotate wrapper so text stays horizontal & upright */}
                  <motion.div
                    animate={{ rotate: -wheelRotation }}
                    transition={{ type: "spring", stiffness: 48, damping: 16 }}
                    className="relative flex items-center justify-center"
                  >
                    {/* Label positioned STRICTLY OUTSIDE (left of) the dot */}
                    <button
                      type="button"
                      onClick={() => handleNodeClick(idx)}
                      className="group absolute right-full mr-7 text-right focus:outline-none sm:mr-9"
                    >
                      <span
                        className={`block whitespace-nowrap font-display font-bold leading-none tracking-[0.04em] transition-all duration-300 ${
                          isActive
                            ? "text-[2.1rem] text-[var(--pbb-gold)] xl:text-[2.45rem]"
                            : "text-[1.45rem] text-[var(--pbb-ink)]/85 group-hover:text-[var(--pbb-gold)] xl:text-[1.65rem]"
                        }`}
                      >
                        {item.label}
                      </span>

                      <span
                        className={`mt-1.5 block whitespace-nowrap text-xs font-medium tracking-wide transition-colors duration-300 ${
                          isActive
                            ? "text-[var(--pbb-ink)]"
                            : "text-[var(--pbb-muted)]"
                        }`}
                      >
                        {item.time}
                      </span>

                      {isActive && (
                        <span className="mt-2.5 block border-t border-[var(--pbb-line)] pt-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--pbb-gold)]">
                          {item.detail}
                        </span>
                      )}
                    </button>

                    {/* Outer translucent halo disc + inner crisp dot centered right on the ring */}
                    <button
                      type="button"
                      onClick={() => handleNodeClick(idx)}
                      aria-label={`Select ${item.label}`}
                      className={`flex items-center justify-center rounded-full transition-all duration-300 ${
                        isActive
                          ? "h-14 w-14 bg-[var(--pbb-surface-alt)] shadow-[0_0_28px_rgba(212,180,122,0.28)]"
                          : "h-12 w-12 bg-[var(--pbb-surface)] hover:scale-110"
                      }`}
                    >
                      <span
                        className={`block rounded-full transition-all duration-300 ${
                          isActive
                            ? "h-4 w-4 bg-[var(--pbb-gold)] shadow-[0_0_12px_rgba(212,180,122,0.85)]"
                            : "h-3.5 w-3.5 bg-[var(--pbb-ink)]"
                        }`}
                      />
                    </button>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Mobile / Tablet Compact Horizontal Strip */}
      <div className="relative z-10 mt-8 flex gap-2 overflow-x-auto pb-1 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item, idx) => {
          const isActive = idx === normalizedActive;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNodeClick(idx)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-xs transition ${
                isActive
                  ? "border-[var(--pbb-gold)] bg-[var(--pbb-gold)] font-semibold text-[var(--pbb-gold-ink)]"
                  : "border-[var(--pbb-line)] bg-[var(--pbb-surface)] text-[var(--pbb-ink)]"
              }`}
            >
              <span className="font-display font-bold uppercase tracking-[0.08em]">
                {item.label}
              </span>
              <span className="ml-2 font-mono text-[10px] opacity-85">
                · {item.time}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}
