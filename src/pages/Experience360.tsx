import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Viewer } from "@photo-sphere-viewer/core";
import { VirtualTourPlugin, type VirtualTourNode } from "@photo-sphere-viewer/virtual-tour-plugin";
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin";
import { GyroscopePlugin } from "@photo-sphere-viewer/gyroscope-plugin";
import "@photo-sphere-viewer/core/index.css";
import "@photo-sphere-viewer/virtual-tour-plugin/index.css";
import "@photo-sphere-viewer/markers-plugin/index.css";
import {
  ArrowLeft,
  Compass,
  CornersOut,
  Pause,
  Play,
  SpeakerHigh,
  SpeakerSlash,
  X,
} from "@phosphor-icons/react";
import { useInquiry } from "@/components/InquiryDialog";

interface HotspotDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  showCta?: boolean;
}

interface SceneMeta {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  coords: [number, number];
  hotspots: Record<string, HotspotDetail>;
}

const SCENE_META: Record<string, SceneMeta> = {
  entrance: {
    id: "entrance",
    code: "01",
    shortLabel: "Entrance",
    title: "Grand Entrance Plaza",
    coords: [32, 64],
    hotspots: {
      "hs-ent-1": {
        id: "hs-ent-1",
        title: "Double-Height Arrival Drop-off",
        subtitle: "Arrival Experience",
        description:
          "Landscaped VIP arrival plaza engineered for seamless vehicular drop-offs and an unmistakable architectural first impression.",
      },
      "hs-ent-2": {
        id: "hs-ent-2",
        title: "Acoustic Double-Glazed Facade",
        subtitle: "Building Envelope",
        description:
          "High-performance curtain wall glazing designed for thermal efficiency, UV control, and quiet interior acoustics.",
      },
    },
  },
  "food-court": {
    id: "food-court",
    code: "02",
    shortLabel: "Food Court",
    title: "Food Court & Retail Atrium",
    coords: [74, 30],
    hotspots: {
      "hs-fc-1": {
        id: "hs-fc-1",
        title: "Curated F&B Concourse",
        subtitle: "Lifestyle & Dining",
        description:
          "Dedicated culinary and cafe zone supporting corporate teams, client meetings, and high daily footfall.",
      },
      "hs-fc-2": {
        id: "hs-fc-2",
        title: "Daylight Atrium Geometry",
        subtitle: "Spatial Design",
        description:
          "Open-volume circulation bringing natural daylight deep into the retail and hospitality concourse.",
      },
    },
  },
  "office-core": {
    id: "office-core",
    code: "03",
    shortLabel: "Office Core",
    title: "Tower Lift Lobby & Core",
    coords: [116, 56],
    hotspots: {
      "hs-core-1": {
        id: "hs-core-1",
        title: "High-Speed Destination Elevators",
        subtitle: "Vertical Mobility",
        description:
          "Smart elevator bank engineered for minimal peak-hour wait times and smooth executive access.",
      },
      "hs-core-2": {
        id: "hs-core-2",
        title: "Stone-Clad Executive Lobby",
        subtitle: "Materiality",
        description:
          "Refined natural stone surfaces paired with warm architectural cove lighting.",
      },
    },
  },
  office: {
    id: "office",
    code: "04",
    shortLabel: "Office",
    title: "Commercial Office Suite",
    coords: [150, 28],
    hotspots: {
      "hs-ofc-1": {
        id: "hs-ofc-1",
        title: "Column-Free Floor Plate",
        subtitle: "Workspace Efficiency",
        description:
          "Flexible Grade-A commercial footprint allowing bespoke executive suites or open collaborative layouts.",
      },
      "hs-ofc-2": {
        id: "hs-ofc-2",
        title: "Floor-to-Ceiling Daylight",
        subtitle: "Panoramic Vistas",
        description:
          "Expansive perimeter glazing delivering abundant natural light and uninterrupted views.",
        showCta: true,
      },
    },
  },
};

const SCENE_ORDER = ["entrance", "food-court", "office-core", "office"] as const;

function makePinHtml(label: string) {
  return `
    <div class="group relative flex items-center justify-center cursor-pointer" title="${label}">
      <span class="absolute inset-0 rounded-full bg-[#C8A464]/40 animate-ping"></span>
      <span class="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#FAF7F2]/80 bg-[#141414]/90 text-[#E0C184] shadow-lg transition-transform duration-200 hover:scale-110">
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
    name: "Grand Entrance Plaza",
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
        html: makePinHtml("Acoustic Double-Glazed Facade"),
        tooltip: "Acoustic Double-Glazed Facade",
      },
    ],
  },
  {
    id: "food-court",
    panorama: "/360/Food-Court_360.png",
    name: "Food Court & Retail Atrium",
    links: [
      { nodeId: "entrance", position: { yaw: Math.PI, pitch: -0.18 } },
      { nodeId: "office-core", position: { yaw: 0.35, pitch: -0.16 } },
    ],
    markers: [
      {
        id: "hs-fc-1",
        position: { yaw: -0.7, pitch: -0.04 },
        html: makePinHtml("Curated F&B Concourse"),
        tooltip: "Curated F&B Concourse",
      },
      {
        id: "hs-fc-2",
        position: { yaw: 0.9, pitch: 0.22 },
        html: makePinHtml("Daylight Atrium Geometry"),
        tooltip: "Daylight Atrium Geometry",
      },
    ],
  },
  {
    id: "office-core",
    panorama: "/360/Office-core_360.png",
    name: "Tower Lift Lobby & Core",
    links: [
      { nodeId: "food-court", position: { yaw: Math.PI - 0.3, pitch: -0.18 } },
      { nodeId: "office", position: { yaw: 0.15, pitch: -0.15 } },
    ],
    markers: [
      {
        id: "hs-core-1",
        position: { yaw: 0.8, pitch: 0.02 },
        html: makePinHtml("High-Speed Destination Elevators"),
        tooltip: "High-Speed Destination Elevators",
      },
      {
        id: "hs-core-2",
        position: { yaw: -0.85, pitch: 0.06 },
        html: makePinHtml("Stone-Clad Executive Lobby"),
        tooltip: "Stone-Clad Executive Lobby",
      },
    ],
  },
  {
    id: "office",
    panorama: "/360/Office_360.png",
    name: "Commercial Office Suite",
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

export default function Experience360() {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const tourRef = useRef<VirtualTourPlugin | null>(null);
  const gyroRef = useRef<GyroscopePlugin | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const { open } = useInquiry();

  const [currentId, setCurrentId] = useState<string>("entrance");
  const [yawDeg, setYawDeg] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [guidedTour, setGuidedTour] = useState<boolean>(false);
  const [gyroActive, setGyroActive] = useState<boolean>(false);
  const [audioActive, setAudioActive] = useState<boolean>(false);
  const [activeHotspot, setActiveHotspot] = useState<HotspotDetail | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const showNotice = useCallback((msg: string) => {
    setStatusNotice(msg);
    window.setTimeout(() => setStatusNotice(null), 2600);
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
              speed: "1100ms",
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

    viewer.addEventListener("ready", () => setLoading(false), { once: true });

    viewer.addEventListener("position-updated", ({ position }) => {
      const deg = ((position.yaw * 180) / Math.PI + 360) % 360;
      setYawDeg(Math.round(deg));
    });

    tour.addEventListener("node-changed", ({ node }) => {
      setCurrentId(node.id);
      setActiveHotspot(null);
    });

    markers.addEventListener("select-marker", ({ marker }) => {
      const nodeId = tour.getCurrentNode()?.id ?? "entrance";
      const detail = SCENE_META[nodeId]?.hotspots[marker.id];
      if (detail) setActiveHotspot(detail);
    });

    return () => {
      viewer.destroy();
      viewerRef.current = null;
      tourRef.current = null;
      gyroRef.current = null;
    };
  }, []);

  // Guided Auto-Tour Loop
  useEffect(() => {
    if (!guidedTour) return;
    let step = SCENE_ORDER.indexOf(currentId as (typeof SCENE_ORDER)[number]);
    if (step < 0) step = 0;

    const panAndAdvance = () => {
      const v = viewerRef.current;
      const t = tourRef.current;
      if (!v || !t) return;
      const pos = v.getPosition();
      v.animate({ yaw: pos.yaw + 0.9, pitch: 0, speed: "3200ms" });
    };

    panAndAdvance();
    const interval = window.setInterval(() => {
      const t = tourRef.current;
      if (!t) return;
      step = (step + 1) % SCENE_ORDER.length;
      t.setCurrentNode(SCENE_ORDER[step]);
      window.setTimeout(panAndAdvance, 1200);
    }, 5200);

    return () => window.clearInterval(interval);
  }, [guidedTour, currentId]);

  // Subtle synthesized ambient soundscape
  const toggleAudio = () => {
    if (!audioActive) {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioCtxRef.current) {
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = 110;
          filter.type = "lowpass";
          filter.frequency.value = 240;
          gain.gain.value = 0.025;
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          audioCtxRef.current = ctx;
          gainRef.current = gain;
        } else if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
        if (gainRef.current) gainRef.current.gain.value = 0.025;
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
    };
  }, []);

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
    setGuidedTour(false);
    tourRef.current?.setCurrentNode(id);
  };

  const meta = SCENE_META[currentId] ?? SCENE_META.entrance;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#0B1016] text-[#F3EFE6]">
      {/* 360° Canvas */}
      <div ref={containerRef} className="h-full w-full" />

      {/* Initial Loader */}
      {loading && (
        <div className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#0B1016]/90 backdrop-blur-sm">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#C8A464]/30 border-t-[#C8A464]" />
          <p className="mt-4 font-ui text-xs uppercase tracking-[0.28em] text-[#C8A464]">
            Loading 360° Experience
          </p>
        </div>
      )}

      {/* Top HUD */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex flex-wrap items-center justify-between gap-3 p-4 sm:p-6">
        <div className="pointer-events-auto flex items-center gap-3">
          <Link
            to="/"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EFE6]/15 bg-[#0B1016]/75 text-[#F3EFE6] backdrop-blur-md transition-colors hover:border-[#C8A464] hover:text-[#C8A464]"
            aria-label="Back to Home"
          >
            <ArrowLeft size={16} />
          </Link>
          <div className="rounded-full border border-[#F3EFE6]/15 bg-[#0B1016]/75 px-4 py-2 backdrop-blur-md">
            <span className="font-ui text-[10px] uppercase tracking-[0.24em] text-[#C8A464]">
              Pebbles Business Bay · {meta.code}
            </span>
            <p className="font-display text-xs tracking-wide text-[#F3EFE6] sm:text-sm">
              {meta.title}
            </p>
          </div>
        </div>

        {/* Reality Controls */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <button
            onClick={() => setGuidedTour((v) => !v)}
            className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-ui text-[11px] uppercase tracking-[0.18em] backdrop-blur-md transition-colors ${
              guidedTour
                ? "border-[#C8A464] bg-[#C8A464] text-[#0B1016]"
                : "border-[#F3EFE6]/20 bg-[#0B1016]/75 text-[#F3EFE6] hover:border-[#C8A464]"
            }`}
          >
            {guidedTour ? <Pause size={13} weight="fill" /> : <Play size={13} weight="fill" />}
            <span>{guidedTour ? "Stop Tour" : "Guided Tour"}</span>
          </button>

          <button
            onClick={toggleGyro}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-2 font-ui text-[11px] uppercase tracking-[0.16em] backdrop-blur-md transition-colors ${
              gyroActive
                ? "border-[#C8A464] bg-[#C8A464]/20 text-[#C8A464]"
                : "border-[#F3EFE6]/20 bg-[#0B1016]/75 text-[#F3EFE6] hover:border-[#C8A464]"
            }`}
            title="Toggle Mobile Gyroscope"
          >
            <Compass size={14} />
            <span className="hidden sm:inline">Gyro</span>
          </button>

          <button
            onClick={toggleAudio}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-2 font-ui text-[11px] uppercase tracking-[0.16em] backdrop-blur-md transition-colors ${
              audioActive
                ? "border-[#C8A464] bg-[#C8A464]/20 text-[#C8A464]"
                : "border-[#F3EFE6]/20 bg-[#0B1016]/75 text-[#F3EFE6] hover:border-[#C8A464]"
            }`}
            title="Toggle Ambient Sound"
          >
            {audioActive ? <SpeakerHigh size={14} /> : <SpeakerSlash size={14} />}
          </button>

          <button
            onClick={() => viewerRef.current?.toggleFullscreen()}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EFE6]/20 bg-[#0B1016]/75 text-[#F3EFE6] backdrop-blur-md transition-colors hover:border-[#C8A464] hover:text-[#C8A464]"
            title="Fullscreen"
          >
            <CornersOut size={15} />
          </button>

          <button
            onClick={() => open()}
            className="rounded-full bg-[#C8A464] px-4 py-2 font-ui text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B1016] transition-opacity hover:opacity-90"
          >
            Enquire
          </button>
        </div>
      </header>

      {/* Status Notice Toast */}
      {statusNotice && (
        <div className="pointer-events-none absolute left-1/2 top-20 z-40 -translate-x-1/2 rounded-full border border-[#C8A464]/50 bg-[#0B1016]/90 px-4 py-1.5 font-ui text-xs text-[#F3EFE6] shadow-lg backdrop-blur-md">
          {statusNotice}
        </div>
      )}

      {/* Bottom-Left: Node Switcher */}
      <div className="pointer-events-auto absolute bottom-4 left-4 z-30 flex max-w-[calc(100vw-2rem)] items-center gap-1.5 overflow-x-auto rounded-full border border-[#F3EFE6]/15 bg-[#0B1016]/80 p-1.5 backdrop-blur-md sm:bottom-6 sm:left-6">
        {SCENE_ORDER.map((id) => {
          const item = SCENE_META[id];
          const active = id === currentId;
          return (
            <button
              key={id}
              onClick={() => goToNode(id)}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 font-ui text-[11px] uppercase tracking-[0.16em] transition-colors ${
                active
                  ? "bg-[#C8A464] font-semibold text-[#0B1016]"
                  : "text-[#F3EFE6]/75 hover:text-[#F3EFE6]"
              }`}
            >
              {item.code} · {item.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Bottom-Right: Live Mini-Map + FOV Compass Radar */}
      <div className="pointer-events-auto absolute bottom-20 right-4 z-30 w-40 rounded-2xl border border-[#C8A464]/45 bg-[#0B1016]/85 p-3 shadow-2xl backdrop-blur-md sm:bottom-6 sm:right-6 sm:w-48">
        <div className="mb-1.5 flex items-center justify-between font-ui text-[10px] uppercase tracking-[0.2em]">
          <span className="text-[#C8A464]">Floor Radar</span>
          <span className="text-[#F3EFE6]/60">{yawDeg}°</span>
        </div>
        <svg viewBox="0 0 180 90" className="h-20 w-full">
          <rect
            x="8"
            y="8"
            width="164"
            height="74"
            rx="8"
            fill="none"
            stroke="rgba(243,239,230,0.2)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <polyline
            points="32,64 74,30 116,56 150,28"
            fill="none"
            stroke="#C8A464"
            strokeWidth="1.2"
            strokeDasharray="3 2"
            opacity="0.75"
          />
          <g transform={`translate(${meta.coords[0]},${meta.coords[1]}) rotate(${yawDeg})`}>
            <path d="M0,0 L-14,-28 A30,30 0 0,1 14,-28 Z" fill="#C8A464" opacity="0.32" />
          </g>
          {SCENE_ORDER.map((id) => {
            const sc = SCENE_META[id];
            const active = id === currentId;
            return (
              <g key={id} onClick={() => goToNode(id)} className="cursor-pointer">
                <circle
                  cx={sc.coords[0]}
                  cy={sc.coords[1]}
                  r={active ? 5.5 : 4}
                  fill={active ? "#C8A464" : "#121923"}
                  stroke="#C8A464"
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* In-Scene Hotspot Detail Card */}
      {activeHotspot && (
        <div className="pointer-events-auto absolute left-4 top-24 z-40 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-[#C8A464]/60 bg-[#0B1016]/92 p-5 shadow-2xl backdrop-blur-md sm:left-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-ui text-[10px] uppercase tracking-[0.24em] text-[#C8A464]">
                {activeHotspot.subtitle}
              </p>
              <h3 className="mt-1 font-display text-lg text-[#F3EFE6]">{activeHotspot.title}</h3>
            </div>
            <button
              onClick={() => setActiveHotspot(null)}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F3EFE6]/20 text-[#F3EFE6]/70 hover:text-[#F3EFE6]"
              aria-label="Close detail"
            >
              <X size={13} />
            </button>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[#F3EFE6]/75">
            {activeHotspot.description}
          </p>
          {activeHotspot.showCta && (
            <button
              onClick={() => open()}
              className="mt-4 w-full rounded-full bg-[#C8A464] py-2.5 font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B1016] transition-opacity hover:opacity-90"
            >
              Book Viewing for This Space
            </button>
          )}
        </div>
      )}
    </div>
  );
}

