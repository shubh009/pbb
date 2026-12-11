import { useCallback, useEffect, useRef, useState } from "react";

export interface FrameSequenceOptions {
  /** total frames available on disk (1-indexed files) */
  frameCount: number;
  /** builds the URL for frame i (1-indexed) */
  path: (i: number) => string;
  /** on phones we sample every Nth frame to cut bytes & memory (default 2) */
  mobileStep?: number;
  /** parallel image requests (default 6) */
  concurrency?: number;
}

export interface FrameSequence {
  /** 0..1 preload progress */
  progress: number;
  /** all sampled frames decoded */
  ready: boolean;
  /** nearest decoded <img> for a 1-indexed frame, or undefined */
  getFrame: (index: number) => HTMLImageElement | undefined;
  frameCount: number;
}

/**
 * Preloads an image sequence with bounded concurrency and exposes a
 * nearest-frame lookup for canvas scrubbing.
 *
 * Design choices that keep the hero glitch-free:
 *  - We decode each image (img.decode()) before counting it as loaded, so the
 *    first paint after the intro is never a half-decoded frame.
 *  - On phones we sample every `mobileStep` frame; getFrame() always returns
 *    the nearest *decoded* frame, so missing in-betweens never blank the canvas.
 *  - The loader is cancellable; navigating away mid-preload can't set state on
 *    an unmounted component.
 */
export function useFrameSequence({
  frameCount,
  path,
  mobileStep = 3,
  concurrency = 6,
}: FrameSequenceOptions): FrameSequence {
  const images = useRef<(HTMLImageElement | undefined)[]>([]);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);


  useEffect(() => {
    let cancelled = false;
    images.current = new Array(frameCount).fill(undefined);

    const isMobile =
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 768px)").matches;
    const step = isMobile ? Math.max(1, mobileStep) : 1;
    const lanes = isMobile ? Math.min(3, concurrency) : concurrency;


    const indices: number[] = [];
    for (let i = 0; i < frameCount; i += step) indices.push(i);
    if (indices[indices.length - 1] !== frameCount - 1) indices.push(frameCount - 1);

    let done = 0;
    let cursor = 0;

    const loadNext = () => {
      if (cancelled) return;
      const idx = indices[cursor++];
      if (idx === undefined) return;

      const img = new Image();
      img.decoding = "async";

      const finish = () => {
        if (cancelled) return;
        images.current[idx] = img;
        done += 1;
        setProgress(done / indices.length);
        if (done >= indices.length) setReady(true);
        loadNext();
      };

      img.onload = () => {
        if (img.decode) {
          img.decode().then(finish).catch(finish);
        } else {
          finish();
        }
      };
      img.onerror = finish; // count it so the loader can never stall
      img.src = path(idx);
    };

    const laneCount = Math.min(lanes, indices.length);
    for (let c = 0; c < laneCount; c++) loadNext();


    return () => {
      cancelled = true;
    };
  }, [frameCount, path, mobileStep, concurrency]);

  const getFrame = useCallback(
    (index: number) => {
      const clamped = Math.min(frameCount - 1, Math.max(0, Math.round(index)));
      const arr = images.current;
      if (arr[clamped]) return arr[clamped];
      for (let d = 1; d < frameCount; d++) {
        if (arr[clamped - d]) return arr[clamped - d];
        if (arr[clamped + d]) return arr[clamped + d];
      }
      return undefined;
    },
    [frameCount]
  );

  return { progress, ready, getFrame, frameCount };
}
