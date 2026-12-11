import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface Options {
  /** seconds between each line (default 0.09) */
  stagger?: number;
  /** extra delay before the first line */
  delay?: number;
  /** ScrollTrigger start (default "top 82%") */
  start?: string;
}

/**
 * Line-masked text reveal — the signature "crafted, not templated" move.
 * Splits the element into lines (after fonts load, so line breaks are true),
 * wraps each in an overflow-hidden mask and slides them up on scroll.
 * Reverts cleanly on unmount; respects prefers-reduced-motion.
 */
export function useSplitLines<T extends HTMLElement = HTMLElement>({
  stagger = 0.09,
  delay = 0,
  start = "top 82%",
}: Options = {}) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let split: SplitText | undefined;
    let trigger: ScrollTrigger | undefined;
    let cancelled = false;

    // Hide until split to avoid a flash of unmasked text.
    gsap.set(el, { autoAlpha: 0 });

    document.fonts.ready.then(() => {
      if (cancelled) return;
      split = SplitText.create(el, {
        type: "lines",
        linesClass: "split-line",
        autoSplit: true,
        mask: "lines",
      });
      gsap.set(el, { autoAlpha: 1 });
      const tween = gsap.from(split.lines, {
        yPercent: 112,
        duration: 1.1,
        ease: "power4.out",
        stagger,
        delay,
        scrollTrigger: { trigger: el, start, once: true },
      });
      trigger = tween.scrollTrigger;
    });

    return () => {
      cancelled = true;
      trigger?.kill();
      split?.revert();
      gsap.set(el, { clearProps: "all" });
    };
  }, [stagger, delay, start]);

  return ref;
}
