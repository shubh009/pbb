import { useCallback, useEffect, useRef, useState } from "react";
import { Viewer } from "@photo-sphere-viewer/core";
import {
  VirtualTourPlugin,
  type VirtualTourNode,
} from "@photo-sphere-viewer/virtual-tour-plugin";
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin";
import { GyroscopePlugin } from "@photo-sphere-viewer/gyroscope-plugin";
import "@photo-sphere-viewer/core/index.css";
import "@photo-sphere-viewer/virtual-tour-plugin/index.css";
import "@photo-sphere-viewer/markers-plugin/index.css";
import {
  Compass,
  CornersOut,
  Pause,
  Play,
  SpeakerHigh,
  SpeakerSlash,
  X,
} from "@phosphor-icons/react";
import { usePbbTheme } from "@/components/pbb/PbbThemeContext";

interface HotspotDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  showCta?: boolean;
}

interface FloorArrow {
  label: string;
  target: string;
}

interface SceneMeta {
  id: string;
  code: string;
  name: string;
  shortLabel: string;
  radarLabel: string;
  title: string;
  audioLabel: string;
  coords: [number, number];
  arrows: FloorArrow[];
  hotspots: Record<string, HotspotDetail>;
}

const SCENE_META: Record<string, SceneMeta> = {
  entrance: {
    id: "entrance",
    code: "01",
    name: "Entrance_360",
    shortLabel: "Entrance",
    radarLabel: "ENT",
    title: "Entrance Plaza (360°)",
    audioLabel: "Arrival Breeze",
    coords: [32, 62],
    arrows: [
      { label: "Step Inside to Food Court →", target: "food-court" },
      { label: "Head to Office Core →", target: "office-core" },
    ],
    hotspots: {
      "hs-ent-1": {
        id: "hs-ent-1",
        title: "Double-Height Arrival Drop-off",
        subtitle: "Arrival Experience",
        description:
          "Grand landscaped arrival court designed for VIP drop-offs and seamless pedestrian flow.",
      },
      "hs-ent-2": {
        id: "hs-ent-2",
        title: "Acoustic Glass Facade",
        subtitle: "Building Envelope",
        description:
          "High-performance double-glazed curtain wall for thermal efficiency and sound insulation.",
      },
    },
  },
  "food-court": {
    id: "food-court",
    code: "02",
    name: "Food-Court_360",
    shortLabel: "Food Court",
    radarLabel: "FOOD",
    title: "Food Court & Retail Atrium (360°)",
    audioLabel: "Soft Lounge",
    coords: [72, 32],
    arrows: [
      { label: "← Back to Entrance", target: "entrance" },
      { label: "Enter Office Core →", target: "office-core" },
    ],
    hotspots: {
      "hs-fc-1": {
        id: "hs-fc-1",
        title: "Curated F&B Plaza",
        subtitle: "Lifestyle & Dining",
        description:
          "High-footfall dining & coffee zone supporting corporate tenants and visitors.",
      },
      "hs-fc-2": {
        id: "hs-fc-2",
        title: "Daylight Atrium",
        subtitle: "Spatial Design",
        description:
          "Natural skylight geometry bringing open daylight deep into the retail concourse.",
      },
    },
  },
  "office-core": {
    id: "office-core",
    code: "03",
    name: "Office-core_360",
    shortLabel: "Office Core",
    radarLabel: "CORE",
    title: "Tower Lift Lobby & Core (360°)",
    audioLabel: "Stone Lobby Calm",
    coords: [114, 56],
    arrows: [
      { label: "← Food Court", target: "food-court" },
      { label: "Step Into Office Suite →", target: "office" },
    ],
    hotspots: {
      "hs-core-1": {
        id: "hs-core-1",
        title: "Destination-Control Elevators",
        subtitle: "Vertical Mobility",
        description:
          "High-speed elevator bank engineered for minimal peak-hour wait times.",
      },
      "hs-core-2": {
        id: "hs-core-2",
        title: "Natural Stone Cladding",
        subtitle: "Materiality",
        description:
          "Minimalist lobby finishes with warm architectural cove lighting.",
      },
    },
  },
  office: {
    id: "office",
    code: "04",
    name: "Office_360",
    shortLabel: "Office",
    radarLabel: "OFC",
    title: "Commercial Office Suite (360°)",
    audioLabel: "Acoustic Quiet",
    coords: [148, 28],
    arrows: [{ label: "← Back to Office Core", target: "office-core" }],
    hotspots: {
      "hs-ofc-1": {
        id: "hs-ofc-1",
        title: "Column-Free Floor Plate",
        subtitle: "Workspace Efficiency",
        description:
          "Flexible Grade-A commercial layout maximizing usable workspace efficiency.",
      },
      "hs-ofc-2": {
        id: "hs-ofc-2",
        title: "Floor-to-Ceiling Daylight",
        subtitle: "Panoramic Vistas",
        description:
          "Panoramic glazing offering uninterrupted city vistas and natural light.",
        showCta: true,
      },
    },
  },
};

const SCENE_ORDER = ["entrance", "food-court", "office-core", "office"] as const;

function makePinHtml(label: string) {
  return `
    <div class="pbb-hotspot-pin group relative flex items-center justify-center cursor-pointer" title="${label}">
      <span class="pbb-pin-ripple pbb-pin-ripple--gold pointer-events-none absolute inset-0 rounded-full border-2 border-[#D4B47A]"></span>
      <span class="pbb-pin-ripple pbb-pin-ripple--aqua pointer-events-none absolute inset-0 rounded-full border-2 border-[#7DD3FC]"></span>
      <span class="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#FAF7F2]/85 bg-[#0B1016]/90 text-[#D4B47A] shadow-lg transition-transform duration-200 hover:scale-110">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="transform: rotate(35deg);">
          <path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>
        </svg>
      </span>
    </div>
  `;
}

const TOUR_NODES: VirtualTourNode[] = [
  {
    id: "entrance",
    panorama: "/360/Entrance_360.png",
    name: "Entrance Plaza (360°)",
    links: [
      { nodeId: "food-court", position: { yaw: 0.25, pitch: -0.18 } },
      { nodeId: "office-core", position: { yaw: -0.45, pitch: -0.15 } },
    ],
    markers: [
      {
        id: "hs-ent-1",
        position: { yaw: 0.65, pitch: -0.05 },
        html: makePinHtml("Double-Height Arrival Drop-off"),
        tooltip: "Double-Height Arrival Drop-off",
      },
      {
        id: "hs-ent-2",
        position: { yaw: -0.95, pitch: 0.12 },
        html: makePinHtml("Acoustic Glass Facade"),
        tooltip: "Acoustic Glass Facade",
      },
    ],
  },
  {
    id: "food-court",
    panorama: "/360/Food-Court_360.png",
    name: "Food Court & Retail Atrium (360°)",
    links: [
      { nodeId: "entrance", position: { yaw: Math.PI, pitch: -0.18 } },
      { nodeId: "office-core", position: { yaw: 0.35, pitch: -0.16 } },
    ],
    markers: [
      {
        id: "hs-fc-1",
        position: { yaw: -0.7, pitch: -0.04 },
        html: makePinHtml("Curated F&B Plaza"),
        tooltip: "Curated F&B Plaza",
      },
      {
        id: "hs-fc-2",
        position: { yaw: 0.9, pitch: 0.22 },
        html: makePinHtml("Daylight Atrium"),
        tooltip: "Daylight Atrium",
      },
    ],
  },
  {
    id: "office-core",
    panorama: "/360/Office-core_360.png",
    name: "Tower Lift Lobby & Core (360°)",
    links: [
      { nodeId: "food-court", position: { yaw: Math.PI - 0.3, pitch: -0.18 } },
      { nodeId: "office", position: { yaw: 0.15, pitch: -0.15 } },
    ],
    markers: [
      {
        id: "hs-core-1",
        position: { yaw: 0.8, pitch: 0.02 },
        html: makePinHtml("Destination-Control Elevators"),
        tooltip: "Destination-Control Elevators",
      },
      {
        id: "hs-core-2",
        position: { yaw: -0.85, pitch: 0.06 },
        html: makePinHtml("Natural Stone Cladding"),
        tooltip: "Natural Stone Cladding",
      },
    ],
  },
  {
    id: "office",
    panorama: "/360/Office_360.png",
    name: "Commercial Office Suite (360°)",
    links: [{ nodeId: "office-core", position: { yaw: Math.PI, pitch: -0.18 } }],
    markers: [
      {
        id: "hs-ofc-1",
        position: { yaw: -0.6, pitch: -0.08 },
        html: makePinHtml("Column-Free Floor Plate"),
        tooltip: "Column-Free Floor Plate",
      },
      {
        id: "hs-ofc-2",
        position: { yaw: 0.75, pitch: 0.05 },
        html: makePinHtml("Floor-to-Ceiling Daylight"),
        tooltip: "Floor-to-Ceiling Daylight",
      },
    ],
  },
];

export default function PbbWalkthrough360() {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const tourRef = useRef<VirtualTourPlugin | null>(null);
  const gyroRef = useRef<GyroscopePlugin | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const currentIdRef = useRef<string>("entrance");
  const noticeTimerRef = useRef<number | null>(null);
  const isTransitioningRef = useRef<boolean>(false);

  const { openModal } = usePbbTheme();

  const [currentId, setCurrentId] = useState<string>("entrance");
  const [yawDeg, setYawDeg] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [guidedTour, setGuidedTour] = useState<boolean>(false);
  const [gyroActive, setGyroActive] = useState<boolean>(false);
  const [audioActive, setAudioActive] = useState<boolean>(false);
  const [activeHotspot, setActiveHotspot] = useState<HotspotDetail | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [clickRipples, setClickRipples] = useState<
    { id: number; x: number; y: number }[]
  >([]);
  const [showEntryRipple, setShowEntryRipple] = useState<boolean>(false);
  const rippleIdRef = useRef(0);
  const rippleTimersRef = useRef<number[]>([]);

  currentIdRef.current = currentId;

  const showNotice = useCallback((msg: string) => {
    setStatusNotice(msg);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => setStatusNotice(null), 2600);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const viewer = new Viewer({
      container: containerRef.current,
      navbar: false,
      defaultZoomLvl: 45,
      mousewheelCtrlKey: false,
      touchmoveTwoFingers: false,
      fisheye: false,
      plugins: [
        [MarkersPlugin, {}],
        [GyroscopePlugin, { touchmove: true, absolutePosition: false }],
        [
          VirtualTourPlugin,
          {
            positionMode: "manual",
            renderMode: "3d",
            transitionOptions: {
              speed: 1400,
              effect: "fade",
              rotation: true,
            },
            nodes: TOUR_NODES,
            startNodeId: "entrance",
          },
        ],
      ],
    });

    const tour = viewer.getPlugin(VirtualTourPlugin) as VirtualTourPlugin;
    const markers = viewer.getPlugin(MarkersPlugin) as MarkersPlugin;
    const gyro = viewer.getPlugin(GyroscopePlugin) as GyroscopePlugin;

    viewerRef.current = viewer;
    tourRef.current = tour;
    gyroRef.current = gyro;

    viewer.addEventListener(
      "ready",
      () => {
        setLoading(false);
        setShowEntryRipple(true);
        // Auto-start guided tour smoothly once the initial panorama is ready
        setGuidedTour(true);
        const t = window.setTimeout(() => setShowEntryRipple(false), 2600);
        rippleTimersRef.current.push(t);
      },
      { once: true },
    );

    viewer.addEventListener("position-updated", ({ position }) => {
      const deg = ((position.yaw * 180) / Math.PI + 360) % 360;
      setYawDeg(Math.round(deg));
    });

    tour.addEventListener("node-changed", ({ node }) => {
      setCurrentId(node.id);
      setActiveHotspot(null);
      isTransitioningRef.current = false;
    });

    // Pause guided tour if the user interacts with a hotspot or drags manually
    markers.addEventListener("select-marker", ({ marker }) => {
      const nodeId = tour.getCurrentNode()?.id ?? "entrance";
      const detail = SCENE_META[nodeId]?.hotspots[marker.id];
      if (detail) {
        setGuidedTour(false);
        setActiveHotspot(detail);
      }
    });

    return () => {
      viewer.destroy();
      viewerRef.current = null;
      tourRef.current = null;
      gyroRef.current = null;
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    };
  }, []);

  // Silky-smooth constant-velocity Guided Auto-Tour Loop (no ease-in-out stalling)
  useEffect(() => {
    if (!guidedTour || loading) return;

    const YAW_RAD_PER_SEC = 0.085; // calm cinematic ~5 deg/sec constant drift
    const SCENE_DWELL_MS = 10000; // 10s per space before smoothly fading to next

    let rafId = 0;
    let lastTs = performance.now();
    let elapsedInScene = 0;
    let step = SCENE_ORDER.indexOf(
      currentIdRef.current as (typeof SCENE_ORDER)[number],
    );
    if (step < 0) step = 0;

    const tick = (now: number) => {
      const dtMs = Math.min(64, Math.max(0, now - lastTs));
      lastTs = now;
      const dt = dtMs / 1000;

      const v = viewerRef.current;
      const t = tourRef.current;

      if (v && t && !isTransitioningRef.current) {
        const pos = v.getPosition();
        // Gently drift yaw at constant velocity and ease pitch smoothly toward horizon
        const nextPitch = pos.pitch + (0 - pos.pitch) * Math.min(1, dt * 1.6);
        v.rotate({
          yaw: pos.yaw + YAW_RAD_PER_SEC * dt,
          pitch: nextPitch,
        });

        elapsedInScene += dtMs;
        if (elapsedInScene >= SCENE_DWELL_MS) {
          elapsedInScene = 0;
          step = (step + 1) % SCENE_ORDER.length;
          isTransitioningRef.current = true;
          t.setCurrentNode(SCENE_ORDER[step]);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      isTransitioningRef.current = false;
    };
  }, [guidedTour, loading]);

  // Subtle synthesized ambient soundscape
  const toggleAudio = () => {
    if (!audioActive) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!audioCtxRef.current) {
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = 110;
          filter.type = "lowpass";
          filter.frequency.value = 240;
          gain.gain.value = 0.022;
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          audioCtxRef.current = ctx;
          gainRef.current = gain;
        } else if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
        if (gainRef.current) gainRef.current.gain.value = 0.022;
        setAudioActive(true);
      } catch {
        showNotice("Audio not supported in this browser");
      }
    } else {
      if (gainRef.current) gainRef.current.gain.value = 0;
      setAudioActive(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
      rippleTimersRef.current.forEach((id) => window.clearTimeout(id));
      rippleTimersRef.current = [];
    };
  }, []);

  const spawnClickRipple = (e: React.PointerEvent<HTMLElement>) => {
    // Only spawn on direct stage/canvas clicks, not HUD buttons
    if ((e.target as HTMLElement).closest("button")) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = ++rippleIdRef.current;
    setClickRipples((prev) => [...prev.slice(-4), { id, x, y }]);
    const timer = window.setTimeout(() => {
      setClickRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1250);
    rippleTimersRef.current.push(timer);
  };

  // Close hotspot modal on Escape
  useEffect(() => {
    if (!activeHotspot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveHotspot(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeHotspot]);

  const toggleGyro = async () => {
    const gyro = gyroRef.current;
    if (!gyro) return;
    try {
      const supported = await gyro.isSupported();
      if (!supported) {
        showNotice("Gyroscope is available on mobile devices");
        return;
      }
      await gyro.toggle();
      setGyroActive((v) => !v);
    } catch {
      showNotice("Gyroscope permission declined or unavailable");
    }
  };

  const goToNode = (id: string) => {
    if (id === currentId) return;
    setGuidedTour(false);
    tourRef.current?.setCurrentNode(id);
  };

  const meta = SCENE_META[currentId] ?? SCENE_META.entrance;

  return (
    <section
      aria-label="360 degree virtual walkthrough of Pebbles Business Bay"
      onPointerDown={spawnClickRipple}
      className="relative h-[calc(100vh-66px)] min-h-[540px] w-full overflow-hidden border-b border-[var(--pbb-line)] bg-[var(--pbb-surface)] sm:h-[calc(100vh-78px)] md:h-[calc(100vh-86px)]"
    >
      {/* Real Equirectangular 360° Canvas */}
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Tap / Click Concentric Water Ripples */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {clickRipples.map((rp) => (
          <span
            key={rp.id}
            style={{ left: rp.x, top: rp.y }}
            className="pointer-events-none absolute"
          >
            <span className="pbb-click-ripple block h-20 w-20 rounded-full border border-[#7DD3FC]/80 shadow-[0_0_14px_rgba(125,211,252,0.35)]" />
            <span
              className="pbb-click-ripple absolute left-0 top-0 block h-20 w-20 rounded-full border border-[var(--pbb-gold)]/75"
              style={{ animationDelay: "0.18s" }}
            />
          </span>
        ))}
      </div>

      {/* One-Time Entry Ripple (plays once after 360° viewer finishes loading) */}
      {showEntryRipple && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          <span
            style={{ left: "50%", top: "50%" }}
            className="pbb-entry-ripple pointer-events-none absolute h-[42vmin] w-[42vmin] rounded-full border-2 border-[#7DD3FC]/75 shadow-[0_0_40px_rgba(125,211,252,0.28)]"
          />
          <span
            style={{ left: "50%", top: "50%", animationDelay: "0.26s" }}
            className="pbb-entry-ripple pointer-events-none absolute h-[42vmin] w-[42vmin] rounded-full border border-[var(--pbb-gold)]/80"
          />
          <span
            style={{ left: "50%", top: "50%", animationDelay: "0.52s" }}
            className="pbb-entry-ripple pointer-events-none absolute h-[42vmin] w-[42vmin] rounded-full border border-[#7DD3FC]/55"
          />
        </div>
      )}

      {/* Initial Loader */}
      {loading && (
        <div className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center bg-[var(--pbb-bg)]/92 backdrop-blur-sm">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[var(--pbb-gold)]/30 border-t-[var(--pbb-gold)]" />
          <p className="mt-4 font-ui text-xs uppercase tracking-[0.28em] text-[var(--pbb-gold)]">
            Loading 360° Experience
          </p>
        </div>
      )}

      {/* TOP HUD: Scene Breadcrumb + Reality Controls */}
      <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex flex-wrap items-center justify-between gap-2 sm:inset-x-5 sm:top-4">
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-bg)]/92 px-3.5 py-2 shadow-sm backdrop-blur-md">
          <span className="font-ui text-[11px] font-semibold text-[var(--pbb-gold)]">
            {meta.code}
          </span>
          <span className="font-display text-xs tracking-wide text-[var(--pbb-ink)] sm:text-sm">
            {meta.name}
          </span>
          <span className="font-ui text-[11px] text-[var(--pbb-muted)]">
            · {yawDeg}°
          </span>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 font-ui text-[11px]">
          <button
            type="button"
            onClick={() => setGuidedTour((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-semibold uppercase tracking-[0.12em] shadow-sm backdrop-blur-md transition-all ${
              guidedTour
                ? "border-[var(--pbb-gold)] bg-[var(--pbb-gold)] text-[var(--pbb-gold-ink)]"
                : "border-[var(--pbb-gold)] bg-[var(--pbb-gold)] text-[var(--pbb-gold-ink)] hover:opacity-90"
            }`}
          >
            {guidedTour ? (
              <Pause size={13} weight="fill" />
            ) : (
              <Play size={13} weight="fill" />
            )}
            <span>{guidedTour ? "Stop Tour" : "Guided Tour"}</span>
          </button>

          <button
            type="button"
            onClick={toggleGyro}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 shadow-sm backdrop-blur-md transition-colors ${
              gyroActive
                ? "border-[var(--pbb-gold)] bg-[var(--pbb-surface)] text-[var(--pbb-gold)]"
                : "border-[var(--pbb-line)] bg-[var(--pbb-bg)]/92 text-[var(--pbb-ink)] hover:border-[var(--pbb-gold)]"
            }`}
          >
            <Compass size={14} />
            <span className="hidden sm:inline">
              Gyro: {gyroActive ? "ON" : "OFF"}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleAudio}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 shadow-sm backdrop-blur-md transition-colors ${
              audioActive
                ? "border-[var(--pbb-gold)] bg-[var(--pbb-surface)] text-[var(--pbb-gold)]"
                : "border-[var(--pbb-line)] bg-[var(--pbb-bg)]/92 text-[var(--pbb-ink)] hover:border-[var(--pbb-gold)]"
            }`}
          >
            {audioActive ? (
              <SpeakerHigh size={14} />
            ) : (
              <SpeakerSlash size={14} />
            )}
            <span className="hidden sm:inline">
              {audioActive ? `Ambient: ${meta.audioLabel}` : "Audio: Muted"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => viewerRef.current?.toggleFullscreen()}
            aria-label="Toggle fullscreen"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-bg)]/92 text-[var(--pbb-ink)] shadow-sm backdrop-blur-md transition-colors hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
          >
            <CornersOut size={15} />
          </button>
        </div>
      </div>

      {/* Status Notice Toast */}
      {statusNotice && (
        <div className="pointer-events-none absolute left-1/2 top-28 z-30 -translate-x-1/2 rounded-full border border-[var(--pbb-gold)] bg-[var(--pbb-bg)]/95 px-4 py-1.5 font-ui text-xs text-[var(--pbb-ink)] shadow-lg backdrop-blur-md">
          {statusNotice}
        </div>
      )}

      {/* 3D FLOOR NAVIGATION ARROWS (Connected Walkthrough) — temporarily commented out */}
      {/*
      <div className="pointer-events-none absolute inset-x-4 bottom-24 z-20 flex flex-wrap items-center justify-center gap-2.5 sm:bottom-24">
        {meta.arrows.map((arrow) => (
          <button
            key={arrow.target}
            type="button"
            onClick={() => goToNode(arrow.target)}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[var(--pbb-gold)] bg-[var(--pbb-bg)]/92 px-4 py-2 font-ui text-[11px] font-medium text-[var(--pbb-ink)] shadow-md backdrop-blur-md transition-transform hover:scale-105"
          >
            <span className="text-[var(--pbb-gold)]">◎</span>
            <span>{arrow.label}</span>
          </button>
        ))}
      </div>
      */}

      {/* BOTTOM-LEFT: Direct Scene Switcher */}
      <div className="pointer-events-auto absolute bottom-3 left-3 z-20 flex max-w-[calc(100%-11.5rem)] flex-col gap-2 sm:bottom-4 sm:left-5 sm:max-w-[65%]">

        <div
          role="tablist"
          aria-label="360 walkthrough scenes"
          className="flex items-center gap-1 overflow-x-auto rounded-xl border border-[var(--pbb-line)] bg-[var(--pbb-bg)]/92 p-1 font-ui text-[11px] shadow-sm backdrop-blur-md"
        >
          {SCENE_ORDER.map((id) => {
            const item = SCENE_META[id];
            const active = id === currentId;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => goToNode(id)}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 transition-colors ${
                  active
                    ? "bg-[var(--pbb-gold)] font-semibold text-[var(--pbb-gold-ink)]"
                    : "text-[var(--pbb-muted)] hover:text-[var(--pbb-ink)]"
                }`}
              >
                {item.code} {item.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* BOTTOM-RIGHT: Live Mini-Map + FOV Compass Radar */}
      <div className="pointer-events-auto absolute bottom-3 right-3 z-20 w-32 rounded-xl border border-[var(--pbb-gold)] bg-[var(--pbb-bg)]/92 p-2.5 shadow-lg backdrop-blur-md sm:bottom-4 sm:right-5 sm:w-48">
        <div className="mb-1 flex items-center justify-between font-ui text-[10px]">
          <span className="font-semibold uppercase tracking-wider text-[var(--pbb-gold)]">
            Floor Radar
          </span>
          <span className="text-[var(--pbb-muted)]">{yawDeg}°</span>
        </div>
        <svg viewBox="0 0 180 90" className="h-16 w-full sm:h-20">
          {/* Architectural Floor Outline */}
          <rect
            x="8"
            y="8"
            width="164"
            height="74"
            rx="8"
            fill="none"
            stroke="var(--pbb-line)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          {/* Connection Paths */}
          <polyline
            points="32,62 72,32 114,56 148,28"
            fill="none"
            stroke="var(--pbb-gold)"
            strokeWidth="1.2"
            strokeDasharray="3 2"
            opacity="0.7"
          />
          {/* Live FOV Cone */}
          <g
            transform={`translate(${meta.coords[0]},${meta.coords[1]}) rotate(${yawDeg})`}
          >
            <path
              d="M0,0 L-14,-28 A30,30 0 0,1 14,-28 Z"
              fill="var(--pbb-gold)"
              opacity="0.28"
            />
          </g>
          {/* 4 Interactive Nodes */}
          {SCENE_ORDER.map((id) => {
            const sc = SCENE_META[id];
            const active = id === currentId;
            const labelY =
              id === "entrance"
                ? 77
                : id === "food-court"
                  ? 22
                  : id === "office-core"
                    ? 72
                    : 19;
            const labelX = sc.coords[0] - 9;
            return (
              <g
                key={id}
                onClick={() => goToNode(id)}
                className="cursor-pointer"
              >
                {active && (
                  <>
                    <circle
                      cx={sc.coords[0]}
                      cy={sc.coords[1]}
                      r="5"
                      fill="none"
                      stroke="#7DD3FC"
                      strokeWidth="1.2"
                      className="pbb-radar-pulse pointer-events-none"
                    />
                    <circle
                      cx={sc.coords[0]}
                      cy={sc.coords[1]}
                      r="5"
                      fill="none"
                      stroke="var(--pbb-gold)"
                      strokeWidth="1.2"
                      className="pbb-radar-pulse pointer-events-none"
                      style={{ animationDelay: "1.1s" }}
                    />
                  </>
                )}
                <circle
                  cx={sc.coords[0]}
                  cy={sc.coords[1]}
                  r={active ? 5.5 : 4}
                  fill={active ? "var(--pbb-gold)" : "var(--pbb-surface)"}
                  stroke="var(--pbb-gold)"
                  strokeWidth="1.5"
                />
                <text
                  x={labelX}
                  y={labelY}
                  fontSize="7"
                  fill="var(--pbb-muted)"
                  fontFamily="monospace"
                >
                  {sc.radarLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* IN-SCENE HOTSPOT DETAIL MODAL */}
      {activeHotspot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeHotspot.title}
          onClick={() => setActiveHotspot(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm space-y-3 rounded-2xl border border-[var(--pbb-gold)] bg-[var(--pbb-bg)] p-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--pbb-gold)]">
                  Architectural Detail
                </span>
                <h3 className="mt-0.5 font-display text-lg text-[var(--pbb-ink)]">
                  {activeHotspot.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveHotspot(null)}
                aria-label="Close hotspot detail"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--pbb-line)] text-[var(--pbb-ink)] transition-colors hover:border-[var(--pbb-gold)]"
              >
                <X size={13} />
              </button>
            </div>
            <p className="text-xs leading-relaxed text-[var(--pbb-muted)]">
              {activeHotspot.description}
            </p>
            {activeHotspot.showCta && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveHotspot(null);
                    openModal("concierge");
                  }}
                  className="w-full rounded-full bg-[var(--pbb-gold)] py-2.5 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-[var(--pbb-gold-ink)] transition-opacity hover:opacity-90"
                >
                  Book Viewing for This Space
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

