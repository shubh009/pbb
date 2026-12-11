import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface LogoIntroProps {
  /** 0..1 preload progress of the hero frames */
  progress: number;
  /** true once every sampled frame is decoded */
  ready: boolean;
  /** fired after the curtain has fully lifted */
  onDone: () => void;
}

const MIN_DURATION = 1900; // ms — guarantees the brand moment doesn't flash by
const MAX_DURATION = 4200; // ms — hard ceiling so the intro can never stall

/**
 * Full-screen entry animation built around the real ADC logo.
 * It is also the preloader: the curtain only lifts once the hero frames are
 * decoded AND a minimum brand-moment has elapsed, so the hero can never be
 * revealed mid-load (no white flash, no half-drawn first frame).
 */
export default function LogoIntro({ progress, ready, onDone }: LogoIntroProps) {
  const reduceMotion = useReducedMotion();
  const [minElapsed, setMinElapsed] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const doneFired = useRef(false);

  const fireDone = () => {
    if (doneFired.current) return;
    doneFired.current = true;
    onDone();
  };

  // Safety net: if the exit animation can't run (throttled rAF in a
  // background tab), force the curtain away so the page is never blocked.
  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(() => {
      setGone(true);
      fireDone();
    }, 1800);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaving]);

  // lock scrolling for the duration of the intro
  useEffect(() => {
    window.scrollTo(0, 0);
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => setMinElapsed(true), reduceMotion ? 300 : MIN_DURATION);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [reduceMotion]);

  // The intro lifts as soon as MIN_DURATION has elapsed AND the sequence is ready.
  // If preload stalls (poor network, decode issue), MAX_DURATION guarantees we don't
  // hold the page hostage. When we decide to leave, immediately unlock scroll +
  // restart Lenis so nothing races the AnimatePresence exit.
  useEffect(() => {
    if (leaving) return;
    if (ready && minElapsed) setLeaving(true);
  }, [ready, minElapsed, leaving]);

  useEffect(() => {
    const t = window.setTimeout(() => setLeaving(true), MAX_DURATION);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    document.body.style.overflow = "";
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.start();
  }, [leaving]);


  const shownProgress = Math.round(Math.min(1, progress) * 100);

  if (gone) return null;

  return (
    <AnimatePresence onExitComplete={fireDone}>
      {!leaving && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: reduceMotion ? 0.2 : 1.1, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />

          {/* logo reveal — cropped to remove the company-name line below the mark */}
          <motion.div
            className="relative overflow-hidden px-8"
            initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="mx-auto w-[min(62vw,420px)] overflow-hidden"
              style={{ aspectRatio: "1924/500" }}
            >
              <motion.img
                src="/brand/adc-logo-light.png"
                alt="ADC"
                className="h-auto w-full select-none"
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
                draggable={false}
              />
            </div>
            {/* shine sweep */}
            <motion.div
              className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-sandstone/40 to-transparent"
              initial={{ x: "-150%" }}
              animate={{ x: "350%" }}
              transition={{ duration: 1.6, ease: "easeInOut", delay: 0.6 }}
            />
          </motion.div>

          <motion.p
            className="mt-4 font-ui text-[0.62rem] uppercase tracking-[0.34em] text-pearl/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            TRUST CRAFTED FOR GENERATIONS
          </motion.p>

          <motion.p
            className="mt-8 font-ui text-[0.62rem] uppercase tracking-[0.34em] text-pearl/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.8 }}
          >
            BY ADC GROUP
          </motion.p>

          {/* preload bar */}
          <div className="absolute bottom-10 flex w-[min(80vw,320px)] flex-col items-center gap-3">
            <div className="h-px w-full overflow-hidden bg-pearl/15">
              <motion.div
                className="h-full bg-gradient-to-r from-bronze to-saffron"
                style={{ width: `${shownProgress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
            <span className="font-ui text-[0.65rem] tracking-[0.3em] text-pearl/40">
              {shownProgress.toString().padStart(3, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
