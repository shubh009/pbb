import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowsOutSimple,
  BuildingOffice,
  CarProfile,
  DownloadSimple,
  Elevator,
  Fire,
  Ruler,
  Snowflake,
  Wheelchair,
  X,
} from "@phosphor-icons/react";
import { usePbbTheme } from "@/components/pbb/PbbThemeContext";
import PbbHeroWave3D from "@/components/pbb/PbbHeroWave3D";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

interface FloorLevel {
  id: string;
  code: string;
  title: string;
  area: string;
  note: string;
  img: string;
  chips: string[];
}

const LEVELS: FloorLevel[] = [
  {
    id: "exec",
    code: "Levels 14 – 18",
    title: "Executive Upper Floors",
    area: "31,682 Sq. Ft.",
    note: "Panoramic Pune West views · Full-floor CXO & enterprise HQ suites.",
    img: "/plans/plan-exec.png",
    chips: ["CXO Wing", "Skyline Views", "21 Lifts"],
  },
  {
    id: "typical",
    code: "Levels 04 – 13",
    title: "Typical Office Floor",
    area: "31,682 Sq. Ft.",
    note: "Column-free 31,682 Sq. Ft. plate with 21 lifts & chilled water AC.",
    img: "/plans/plan-typical.png",
    chips: ["Column-Free", "Chilled Water AC", "All Washrooms"],
  },
  {
    id: "podium",
    code: "Level 03",
    title: "Podium & Amenity Deck",
    area: "28,400 Sq. Ft.",
    note: "Breakout terraces, executive dining, and collaborative lounges.",
    img: "/plans/plan-podium.png",
    chips: ["Breakout Deck", "Lounges", "Cafeteria"],
  },
  {
    id: "ground",
    code: "Levels 01 – 02",
    title: "Grand Arrival & Retail",
    area: "24,500 Sq. Ft.",
    note: "Double-height concierge lobby, cafe zone, and visitor lounge.",
    img: "/plans/plan-ground.png",
    chips: ["Concierge Lobby", "Drop-Off Plaza", "Retail"],
  },
  {
    id: "core",
    code: "Vertical Core",
    title: "21 Lifts & Restroom Core",
    area: "Central Core",
    note: "21 high-speed elevators plus Male, Female & Handicapped washrooms per floor.",
    img: "/plans/plan-core.png",
    chips: ["21 Total Lifts", "M / F / Accessible", "Fire Staircases"],
  },
  {
    id: "transit",
    code: "Access Driveway",
    title: "Bus & Taxi Transit Bay",
    area: "7.5m Driveway",
    note: "Dedicated bus & taxi drop-off lane along the 7.5m wide west driveway.",
    img: "/plans/plan-transit.png",
    chips: ["Bus & Taxi Bay", "7.5m Driveway", "Smooth Drop-Off"],
  },
  {
    id: "basement",
    code: "Basement B1 – B3",
    title: "Robotic Automated Parking",
    area: "Multi-Level",
    note: "Robotic automated car parking system + conventional parking slots.",
    img: "/plans/plan-parking.png",
    chips: ["Robotic Automated", "EV Bays", "Conventional Slots"],
  },
];

const MEP_SPECS = [
  {
    code: "01 · Total Leasable Area",
    value: "5,70,308 Sq. Ft.",
    description:
      "Institutional-grade office inventory built solely for leasing.",
    icon: BuildingOffice,
  },
  {
    code: "02 · Typical Floor Area",
    value: "31,682 Sq. Ft.",
    description: "Optimized floor efficiency for large & growing enterprises.",
    icon: Ruler,
  },
  {
    code: "03 · Vertical Transit",
    value: "21 Total Lifts",
    description:
      "High-speed elevator banks minimizing peak-hour wait times.",
    icon: Elevator,
  },
  {
    code: "04 · Parking Provisions",
    value: "Robotic & Conventional",
    description:
      "Mechanical & robotic automated parking basement + conventional slots.",
    icon: CarProfile,
  },
  {
    code: "05 · Toilets Per Floor",
    value: "Male, Female & Accessible",
    description:
      "Dedicated Male, Female & Handicapped facilities on every floor.",
    icon: Wheelchair,
  },
  {
    code: "06 · Air Conditioning",
    value: "Centralised Chilled Water AC",
    description: "Energy-efficient central chilled water HVAC distribution.",
    icon: Snowflake,
  },
] as const;

const INFRA_HIGHLIGHTS = [
  {
    num: "01",
    title: "Optimized Floor Efficiency",
    description:
      "High carpet-to-chargeable efficiency with minimal structural columns.",
    featured: false,
    icon: Ruler,
  },
  {
    num: "02",
    title: "High-Speed Elevators",
    description:
      "21 zoned lifts engineered for seamless peak-hour tenant movement.",
    featured: false,
    icon: Elevator,
  },
  {
    num: "03",
    title: "Fire & Life Safety",
    description:
      "Advanced fire detection, suppression, and pressurized escape cores.",
    featured: false,
    icon: Fire,
  },
  {
    num: "04 · Flagship",
    title: "Robotic Automated Parking",
    description:
      "Robotic automated parking basement maximizing capacity and arrival speed.",
    featured: true,
    icon: CarProfile,
  },
] as const;

export default function PbbBuildingPlan() {
  const { openModal, theme } = usePbbTheme();
  const [selectedId, setSelectedId] = useState<string>("typical");
  const [zoomOpen, setZoomOpen] = useState(false);
  const towerCardRef = useRef<HTMLDivElement>(null);

  const currentLevel =
    LEVELS.find((lv) => lv.id === selectedId) ?? LEVELS[1];

  useEffect(() => {
    if (!zoomOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomOpen]);

  const scrollToStack = () => {
    document
      .getElementById("floor-stack")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="w-full">
      {/* 01. ARCHITECTURAL BUILDING HERO + SCALE KPIs */}
      <section className="relative overflow-hidden border-b border-[var(--pbb-line)] bg-[var(--pbb-bg)] py-16 md:py-24 lg:py-28">
        {/* 3D Interactive Architectural Wave Mesh */}
        <PbbHeroWave3D anchorRef={towerCardRef} />
        {/* Soft vignette so hero typography & KPI card stay crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--pbb-bg)]/85 via-[var(--pbb-bg)]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[var(--pbb-bg)] to-transparent"
        />
        <div className="container-x relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--pbb-gold)]/60 bg-[var(--pbb-surface)] px-4 py-1.5 font-ui text-[0.62rem] font-medium uppercase tracking-[0.22em] text-[var(--pbb-gold)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--pbb-gold)]" />
                <span>
                  Smart Commercial Building Planning · Exclusively for Lease
                </span>
              </div>

              <h1 className="h-display text-[var(--pbb-ink)]">
                Future-Ready Commercial Architecture
              </h1>

              <p className="max-w-xl text-base leading-[1.85] text-[var(--pbb-muted)] md:text-lg">
                Efficient column-free floor planning engineered for enterprise
                productivity, scalability, and long-term business operations in
                Pune West.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={scrollToStack}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--pbb-gold)] px-7 py-3.5 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-gold-ink)] transition-opacity duration-300 hover:opacity-90"
                >
                  <span>Explore Floor Stack</span>
                  <ArrowDown size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => openModal("brochure")}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-surface)] px-7 py-3.5 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-ink)] transition-colors duration-300 hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
                >
                  <DownloadSimple size={15} />
                  <span>Download Floor Dossier</span>
                </button>
              </div>
            </motion.div>

            {/* Right: Key Scale Summary Card — gently floating / seated in the water ripples */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative lg:col-span-5"
              style={{ perspective: 900 }}
            >
              {/* Soft submerged shadow ring directly under card base */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-5 left-1/2 h-10 w-[86%] -translate-x-1/2 rounded-full blur-xl ${
                  theme === "midnight"
                    ? "bg-[#60C4EE]/25"
                    : "bg-[#2E80B2]/20"
                }`}
              />

              <motion.div
                ref={towerCardRef}
                animate={{
                  y: [0, 6, 0],
                  rotateX: [0, 1.4, 0],
                }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`relative overflow-hidden rounded-3xl border p-7 backdrop-blur-xl sm:p-8 ${
                  theme === "midnight"
                    ? "border-[#60C4EE]/30 bg-gradient-to-b from-[#121923]/90 via-[#121923]/82 to-[#1B3A4E]/75 shadow-[0_28px_60px_-18px_rgba(56,189,248,0.28)]"
                    : "border-[#2E80B2]/25 bg-gradient-to-b from-[#F2ECE1]/92 via-[#F2ECE1]/84 to-[#D9ECF6]/78 shadow-[0_24px_55px_-16px_rgba(36,118,172,0.26)]"
                }`}
              >
                {/* Subtle waterline sheen across the lower third */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t ${
                    theme === "midnight"
                      ? "from-[#60C4EE]/18 via-[#60C4EE]/5 to-transparent"
                      : "from-[#2E80B2]/16 via-[#2E80B2]/5 to-transparent"
                  }`}
                />
                {/* Fine horizon waterline meniscus line */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-[26%] h-px ${
                    theme === "midnight"
                      ? "bg-gradient-to-r from-transparent via-[#7DD3FC]/45 to-transparent"
                      : "bg-gradient-to-r from-transparent via-[#2E80B2]/35 to-transparent"
                  }`}
                />

                <div className="relative z-10 flex items-center justify-between border-b border-[var(--pbb-line)] pb-4">
                  <span className="font-ui text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-[var(--pbb-gold)]">
                    Tower Scale
                  </span>
                  <span className="font-ui text-[0.65rem] uppercase tracking-[0.14em] text-[var(--pbb-muted)]">
                    No OTP · Open Access
                  </span>
                </div>

                <div className="relative z-10 mt-5 space-y-4">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--pbb-line)] pb-4">
                    <span className="text-sm text-[var(--pbb-muted)]">
                      Total Leasable Area
                    </span>
                    <span className="font-display text-2xl text-[var(--pbb-gold)] sm:text-[1.75rem]">
                      5,70,308 Sq. Ft.
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--pbb-line)] pb-4">
                    <span className="text-sm text-[var(--pbb-muted)]">
                      Typical Floor Plate
                    </span>
                    <span className="font-display text-xl text-[var(--pbb-ink)] sm:text-2xl">
                      31,682 Sq. Ft.
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm text-[var(--pbb-muted)]">
                      High-Speed Elevators
                    </span>
                    <span className="font-display text-xl text-[var(--pbb-ink)] sm:text-2xl">
                      21 Total Lifts
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 02. INTERACTIVE TOWER STACK & FLOOR-PLATE BLUEPRINT */}
      <section
        id="floor-stack"
        className="scroll-mt-24 border-b border-[var(--pbb-line)] bg-[var(--pbb-surface)] py-20 md:py-28"
      >
        <div className="container-x">
          <motion.div
            {...fadeUp}
            className="mb-10 flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <p className="kicker">Interactive Stack</p>
              <h2 className="h-section mt-4 text-[var(--pbb-ink)]">
                Tower Levels &amp; Floor Plan
              </h2>
            </div>
            <p className="font-ui text-xs uppercase tracking-[0.16em] text-[var(--pbb-muted)]">
              Select a level to preview plan &amp; specs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left: 4-col Clickable Vertical Tower Stack */}
            <div
              role="tablist"
              aria-label="Building tower levels"
              className="flex flex-col gap-2.5 lg:col-span-4"
            >
              {LEVELS.map((lv) => {
                const isActive = lv.id === selectedId;
                return (
                  <button
                    key={lv.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(lv.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[var(--pbb-gold)] bg-[var(--pbb-bg)] shadow-sm"
                        : "border-[var(--pbb-line)] bg-[var(--pbb-surface-alt)] hover:border-[var(--pbb-gold)]/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-ui text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[var(--pbb-gold)]">
                        {lv.code}
                      </span>
                      <span className="font-ui text-[0.65rem] text-[var(--pbb-muted)]">
                        {lv.area}
                      </span>
                    </div>
                    <div className="mt-1.5 font-display text-[0.98rem] tracking-[0.04em] text-[var(--pbb-ink)]">
                      {lv.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: 8-col Floor Plan Viewer */}
            <div className="lg:col-span-8">
              <div className="flex h-full flex-col justify-between gap-5 rounded-3xl border border-[var(--pbb-line)] bg-[var(--pbb-bg)] p-5 sm:p-7">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--pbb-line)] pb-4">
                  <div>
                    <span className="font-ui text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-[var(--pbb-gold)]">
                      {currentLevel.code}
                    </span>
                    <h3 className="mt-1 font-display text-xl text-[var(--pbb-ink)] sm:text-2xl">
                      {currentLevel.title}
                    </h3>
                  </div>
                  <div className="sm:text-right">
                    <div className="font-display text-xl text-[var(--pbb-gold)] sm:text-2xl">
                      {currentLevel.area}
                    </div>
                    <div className="mt-0.5 font-ui text-[0.64rem] uppercase tracking-[0.16em] text-[var(--pbb-muted)]">
                      Actual Building Plan View
                    </div>
                  </div>
                </div>

                {/* Floor Plan Image Frame */}
                <div className="relative overflow-hidden rounded-2xl border border-[var(--pbb-line)] bg-white">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentLevel.id}
                      src={currentLevel.img}
                      alt={`${currentLevel.title} floor plan at Pebbles Business Bay`}
                      initial={{ opacity: 0, scale: 0.99 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.25 }}
                      className="h-[280px] w-full object-contain bg-white sm:h-[360px] lg:h-[400px]"
                    />
                  </AnimatePresence>

                  {/* Bottom-Left Floor Highlight Chips */}
                  <div className="absolute bottom-3 left-3 z-10 flex max-w-[68%] flex-wrap gap-1.5">
                    {currentLevel.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-bg)]/95 px-3 py-1 font-ui text-[0.62rem] font-medium uppercase tracking-[0.1em] text-[var(--pbb-ink)] shadow-sm backdrop-blur-sm"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setZoomOpen(true)}
                    className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-[var(--pbb-gold)] bg-[var(--pbb-surface)]/95 px-3.5 py-1.5 font-ui text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[var(--pbb-ink)] shadow-md backdrop-blur-sm transition-all duration-300 hover:bg-[var(--pbb-gold)] hover:text-[var(--pbb-gold-ink)]"
                  >
                    <span>Zoom Plan</span>
                    <ArrowsOutSimple size={14} />
                  </button>
                </div>

                {/* Summary Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
                  <span className="text-[var(--pbb-muted)] sm:text-sm">
                    {currentLevel.note}
                  </span>
                  <Link
                    to="/contact"
                    className="inline-flex shrink-0 items-center gap-1.5 font-ui text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--pbb-gold)] transition-opacity hover:opacity-80"
                  >
                    <span>Enquire For This Floor</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. 6-CARD TECHNICAL & MEP MATRIX */}
      <section className="border-b border-[var(--pbb-line)] bg-[var(--pbb-bg)] py-20 md:py-28">
        <div className="container-x">
          <motion.div {...fadeUp} className="mb-12 max-w-2xl">
            <p className="kicker">Technical Specifications</p>
            <h2 className="h-section mt-4 text-[var(--pbb-ink)]">
              Building &amp; MEP Matrix
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MEP_SPECS.map((spec, i) => {
              const Icon = spec.icon;
              return (
                <motion.article
                  key={spec.code}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-3xl border border-[var(--pbb-line)] bg-[var(--pbb-surface)] p-6 transition-colors duration-300 hover:border-[var(--pbb-gold)]/70"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-ui text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[var(--pbb-gold)]">
                      {spec.code}
                    </span>
                    <Icon
                      size={22}
                      weight="thin"
                      className="shrink-0 text-[var(--pbb-gold)]"
                    />
                  </div>
                  <div className="mt-4 font-display text-xl text-[var(--pbb-ink)] sm:text-2xl">
                    {spec.value}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--pbb-muted)]">
                    {spec.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04. INFRASTRUCTURE & ROBOTIC PARKING SPOTLIGHT */}
      <section className="border-b border-[var(--pbb-line)] bg-[var(--pbb-surface)] py-20 md:py-28">
        <div className="container-x">
          <motion.div {...fadeUp} className="mb-12 max-w-2xl">
            <p className="kicker">Infrastructure Highlights</p>
            <h2 className="h-section mt-4 text-[var(--pbb-ink)]">
              Engineered for Operational Excellence
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INFRA_HIGHLIGHTS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`rounded-3xl border p-6 transition-colors duration-300 ${
                    item.featured
                      ? "border-[var(--pbb-gold)] bg-[var(--pbb-bg)] shadow-sm"
                      : "border-[var(--pbb-line)] bg-[var(--pbb-bg)] hover:border-[var(--pbb-gold)]/70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-ui text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-gold)]">
                      {item.num}
                    </span>
                    <Icon
                      size={20}
                      weight="thin"
                      className="text-[var(--pbb-gold)]"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg text-[var(--pbb-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--pbb-muted)]">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05. CLOSING CTA */}
      <section className="relative overflow-hidden bg-[var(--pbb-bg)] py-24 text-center md:py-32">
        <div className="pointer-events-none absolute -left-24 top-1/2 h-[320px] w-[320px] -translate-y-1/2 rounded-full border border-[var(--pbb-gold)]/15" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-[280px] w-[280px] rounded-full border border-[var(--pbb-gold)]/15" />

        <motion.div {...fadeUp} className="container-x relative z-10">
          <p className="kicker mx-auto justify-center">Bespoke Leasing</p>
          <h2 className="h-section mx-auto mt-5 max-w-3xl text-[var(--pbb-ink)]">
            Plan Your Office Space at Pebbles Business Bay
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-[1.8] text-[var(--pbb-muted)]">
            Connect with our leasing desk for custom floor-plate fit-outs, or
            preview the campus in 360°.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--pbb-gold)] px-8 py-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-gold-ink)] transition-opacity duration-300 hover:opacity-90"
            >
              <span>Schedule Site Visit</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/walkthrough-360"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-surface)] px-8 py-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-ink)] transition-colors duration-300 hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
            >
              Explore 360° Tour
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ZOOM FLOOR PLAN MODAL */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${currentLevel.title} enlarged floor plan`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl border border-[var(--pbb-gold)] bg-[var(--pbb-bg)] p-5 shadow-2xl sm:p-7"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <span className="font-ui text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[var(--pbb-gold)]">
                    {currentLevel.code} · {currentLevel.area}
                  </span>
                  <h3 className="mt-1 font-display text-xl text-[var(--pbb-ink)] sm:text-2xl">
                    {currentLevel.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  aria-label="Close floor plan preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--pbb-line)] text-[var(--pbb-ink)] transition-colors hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[var(--pbb-line)] bg-white">
                <img
                  src={currentLevel.img}
                  alt={`${currentLevel.title} full floor plan`}
                  className="max-h-[65vh] w-full object-contain bg-white"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {currentLevel.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-surface)] px-3 py-1 font-ui text-[0.62rem] font-medium uppercase tracking-[0.12em] text-[var(--pbb-ink)]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    to="/contact"
                    onClick={() => setZoomOpen(false)}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--pbb-gold)] px-5 py-2.5 font-ui text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--pbb-gold-ink)] transition-opacity hover:opacity-90"
                  >
                    <span>Enquire</span>
                    <ArrowRight size={14} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setZoomOpen(false)}
                    className="rounded-full border border-[var(--pbb-line)] px-5 py-2.5 font-ui text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--pbb-ink)] transition-colors hover:border-[var(--pbb-gold)]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

