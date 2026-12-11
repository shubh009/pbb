import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import type { FrameSequence } from "@/hooks/useFrameSequence";

interface ScrollHeroProps {
  seq: FrameSequence;
  /** the first hero frame as a static src, used as instant poster + reduced-motion fallback */
  poster: string;
}

/**
 * Understated captions pinned to the lower-left — a small kicker and a single
 * quiet line. The film is the hero; the words only annotate the journey.
 */
const beats = [
  { at: 0.07, kicker: "Ludhiana · Punjab", text: "Where Communities Begin" },
  { at: 0.5, kicker: "Trust. Crafted for Generations.", text: "Where Nature Finds Its Place" },
  { at: 0.88, kicker: "ADC Group", text: "Where Every Day Feels Like Home" },
];

function Caption({
  progress,
  at,
  kicker,
  text,
}: {
  progress: MotionValue<number>;
  at: number;
  kicker: string;
  text: string;
}) {
  const span = 0.13;
  const opacity = useTransform(progress, (p) => {
    const dist = Math.abs(p - at);
    if (dist <= span * 0.45) return 1;
    if (dist >= span) return 0;
    return 1 - (dist - span * 0.45) / (span * 0.55);
  });
  const y = useTransform(progress, (p) => (at - p) * 140);

  return (
    <motion.div
      style={{ opacity, y }}
      className="pointer-events-none absolute bottom-[11vh] left-6 max-w-md md:left-16"
    >
      <p className="mb-3 font-ui text-[0.62rem] uppercase tracking-[0.34em] text-sandstone/90">
        {kicker}
      </p>
      <p className="font-display text-xl uppercase leading-snug tracking-[0.05em] text-pearl/95 drop-shadow-[0_1px_18px_rgba(0,0,0,0.45)] md:text-[1.7rem]">
        {text}
      </p>
    </motion.div>
  );
}

export default function ScrollHero({ seq, poster }: ScrollHeroProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastDrawn = useRef<number>(-1);
  const reduceMotion = useReducedMotion();
  // Mounted flag → canvas renders client-only, avoiding hydration mismatch
  // (server renders no canvas; the poster <img> keeps the first paint intact).
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Draw a frame with object-fit: cover math shifted slightly down to account for top navbar.
  const draw = (img: HTMLImageElement | undefined) => {
    const canvas = canvasRef.current;
    if (!canvas || !img) return;
    if (!img.complete || img.naturalWidth === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width: cw, height: ch } = canvas;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const w = iw * scale;
    const h = ih * scale;
    // 32px vertical offset
    const navOffset = 32;
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2 + navOffset, w, h);
  };

  // Cross-blends adjacent frames at the fractional scrub position, so a
  // 20fps film reads as continuous motion — no visible stepping, and the
  // gate-to-interior cut dissolves instead of snapping.
  const renderAt = (p: number) => {
    const exact = Math.min(seq.frameCount - 1, Math.max(0, p * (seq.frameCount - 1)));
    const key = Math.round(exact * 50); // redraw only when the blend visibly changes
    if (key === lastDrawn.current) return;
    const lower = Math.floor(exact);
    const upper = Math.min(seq.frameCount - 1, lower + 1);
    const t = exact - lower;
    const imgA = seq.getFrame(lower);
    if (!imgA) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    draw(imgA);
    if (ctx && t > 0.03 && upper !== lower) {
      const imgB = seq.getFrame(upper);
      if (imgB && imgB !== imgA) {
        ctx.globalAlpha = t;
        draw(imgB);
        ctx.globalAlpha = 1;
      }
    }
    lastDrawn.current = key;
  };

  // Size the canvas to the viewport at device pixel ratio.
  // Gated on `mounted` so the canvas ref actually exists when this runs.
  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.floor((rect.width || window.innerWidth) * dpr);
      canvas.height = Math.floor((rect.height || window.innerHeight) * dpr);
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      lastDrawn.current = -1; // force a redraw at new size
      renderAt(scrollYProgress.get());
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });
    return () => window.removeEventListener("resize", resize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted]);



  // Redraw whenever scroll progress moves.
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (reduceMotion) return;
    requestAnimationFrame(() => renderAt(p));
  });

  // Once frames finish decoding, paint the current position.
  useEffect(() => {
    if (seq.ready) renderAt(scrollYProgress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seq.ready]);

  // Journey progress line (right edge) + scroll hint
  const lineScale = useTransform(scrollYProgress, [0, 0.02, 1], [0, 0, 1]);

  return (
    <section ref={sectionRef} className="relative h-[250vh] bg-ink">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Poster underneath = instant first paint + reduced-motion fallback */}
        <img
          src={poster}
          alt="ADC — the journey home"
          className="absolute inset-0 h-full w-full object-cover object-[center_54%]"
          aria-hidden
        />

        {mounted && !reduceMotion && (
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />
        )}

        {/* the lightest possible grade — keep the film in charge */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-ink/25" />

        {/* quiet captions, lower-left */}
        {beats.map((b) => (
          <Caption key={b.at} progress={scrollYProgress} {...b} />
        ))}

        {/* journey progress line, right edge */}
        <div className="absolute bottom-[12vh] right-6 top-[18vh] hidden w-px bg-pearl/15 md:right-14 md:block">
          <motion.div
            style={{ scaleY: lineScale }}
            className="h-full w-full origin-top bg-saffron/80"
          />
        </div>
      </div>
    </section>
  );
}
