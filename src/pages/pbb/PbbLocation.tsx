import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Copy, MapPin } from "lucide-react";
import {
  COMMUTE_ADVANTAGES,
  HERO_DRIVE_TIMES,
  LANDMARKS,
  LANDMARK_CATEGORIES,
  PBB_GOOGLE_MAPS_URL,
  PBB_SITE_ADDRESS,
  type LandmarkCategory,
} from "@/data/pbbLocation";
import { usePbbTheme } from "@/components/pbb/PbbThemeContext";
import PbbLocationMap from "@/components/pbb/PbbLocationMap";
import PbbHeroWave3D from "@/components/pbb/PbbHeroWave3D";
import PbbBlueprintCtaBg from "@/components/pbb/PbbBlueprintCtaBg";
import PbbLocationDial from "@/components/pbb/PbbLocationDial";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
};

export default function PbbLocation() {
  const { openModal } = usePbbTheme();
  const siteCardRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<LandmarkCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(LANDMARKS[0].id);
  const [copied, setCopied] = useState(false);

  const visibleLandmarks = useMemo(() => {
    if (activeCategory === "all") return LANDMARKS;
    return LANDMARKS.filter((landmark) => landmark.cat === activeCategory);
  }, [activeCategory]);

  const selectedLandmark = useMemo(() => {
    return (
      LANDMARKS.find((landmark) => landmark.id === selectedId) ??
      visibleLandmarks[0] ??
      LANDMARKS[0]
    );
  }, [selectedId, visibleLandmarks]);

  const handleCategoryChange = (category: LandmarkCategory) => {
    setActiveCategory(category);
    const nextList =
      category === "all"
        ? LANDMARKS
        : LANDMARKS.filter((landmark) => landmark.cat === category);
    if (nextList.length > 0 && !nextList.some((item) => item.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(PBB_SITE_ADDRESS).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full">
      {/* 01. LOCATION HERO — Architectural Split */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden border-b border-[var(--pbb-line)] bg-[var(--pbb-bg)] py-16 md:py-24 lg:min-h-[620px]">
        {/* 3D Interactive Water Ripple Mesh */}
        <PbbHeroWave3D anchorRef={siteCardRef} />
        {/* Soft vignette so hero typography & card stay crisp */}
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
            {/* Left: Editorial Positioning */}
            <motion.div {...fadeUp} className="space-y-6 lg:col-span-7">
              <h1 className="h-display max-w-3xl text-[var(--pbb-ink)]">
                The Center of Business in Wakad, Pune
              </h1>

              <p className="max-w-xl text-base leading-[1.85] text-[var(--pbb-muted)] md:text-lg">
                Positioned at the Wakad–Bhumkar Chowk growth spine along
                National Highway 4 — effortless access for enterprise teams,
                leadership, and visiting clients.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={PBB_GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--pbb-gold)] px-6 py-3 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-gold-ink)] transition hover:opacity-90"
                >
                  Open in Google Maps
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-surface)] px-6 py-3 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-ink)] transition hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--pbb-gold)]" />
                      Address Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Site Address
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Right: Site Coordinates & Key Drive-Times Card (temporarily commented out — replaced by rotating orbital dial) */}
            {/*
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div
                ref={siteCardRef}
                className="space-y-5 rounded-2xl border border-[var(--pbb-line)] bg-[var(--pbb-surface)]/85 p-6 shadow-sm backdrop-blur-md sm:p-7"
              >
                <div className="flex items-start justify-between gap-3 border-b border-[var(--pbb-line)] pb-4">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--pbb-gold)]">
                      <MapPin className="h-3.5 w-3.5" />
                      Site Address
                    </span>
                    <h2 className="font-display text-lg tracking-wide text-[var(--pbb-ink)]">
                      Pebbles Business Bay
                    </h2>
                    <p className="text-xs leading-relaxed text-[var(--pbb-muted)]">
                      Sr. No. 132(P), 121(P), Opp. Phoenix Mall of the
                      Millennium, Near My Car Showroom, Wakad, Pune - 411057
                    </p>
                  </div>
                  <span className="shrink-0 rounded border border-[var(--pbb-gold)]/70 bg-[var(--pbb-bg)] px-2.5 py-1 font-mono text-[10px] text-[var(--pbb-gold)]">
                    18.60° N
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  {HERO_DRIVE_TIMES.map((item, index) => (
                    <div
                      key={item.label}
                      className={`flex items-center justify-between gap-3 ${
                        index < HERO_DRIVE_TIMES.length - 1
                          ? "border-b border-[var(--pbb-line)] pb-3"
                          : ""
                      }`}
                    >
                      <span className="text-[var(--pbb-muted)]">{item.label}</span>
                      <span className="shrink-0 font-mono text-xs font-semibold text-[var(--pbb-gold)]">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href="#corridor-map"
                  className="flex w-full items-center justify-between rounded-xl border border-[var(--pbb-line)] bg-[var(--pbb-bg)] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--pbb-ink)] transition hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
                >
                  <span>Explore Interactive Map</span>
                  <ArrowDown className="h-4 w-4 text-[var(--pbb-gold)]" />
                </a>
              </div>
            </motion.div>
            */}
          </div>
        </div>

        {/* Rotating Half-Circle Orbital Connectivity Dial (CapitaSpring-inspired) */}
        <PbbLocationDial />
      </section>

      {/* 02. INTERACTIVE CORRIDOR MAP + LANDMARK EXPLORER */}
      <section
        id="corridor-map"
        className="scroll-mt-24 border-b border-[var(--pbb-line)] bg-[var(--pbb-surface)] py-16 md:py-24"
      >
        <div className="container-x space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <motion.div {...fadeUp}>
              <p className="kicker">Interactive Corridor</p>
              <h2 className="h-section mt-3 text-[var(--pbb-ink)]">
                Connectivity &amp; Landmarks
              </h2>
            </motion.div>

            {/* Category Filter Tabs */}
            <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--pbb-line)] bg-[var(--pbb-bg)] p-1 font-mono text-[11px]">
              {LANDMARK_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                const count =
                  category.id === "all"
                    ? LANDMARKS.length
                    : LANDMARKS.filter((l) => l.cat === category.id).length;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleCategoryChange(category.id)}
                    className={`rounded-lg px-3 py-1.5 transition ${
                      isActive
                        ? "bg-[var(--pbb-gold)] font-semibold text-[var(--pbb-gold-ink)]"
                        : "text-[var(--pbb-muted)] hover:text-[var(--pbb-ink)]"
                    }`}
                  >
                    {category.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal Landmark Chips */}
          <div
            className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1"
            style={{ scrollbarWidth: "none" }}
          >
            {visibleLandmarks.map((landmark) => {
              const isSelected = landmark.id === selectedLandmark.id;
              return (
                <button
                  key={landmark.id}
                  type="button"
                  onClick={() => setSelectedId(landmark.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs transition ${
                    isSelected
                      ? "border-[var(--pbb-gold)] bg-[var(--pbb-gold)] font-medium text-[var(--pbb-gold-ink)]"
                      : "border-[var(--pbb-line)] bg-[var(--pbb-bg)] text-[var(--pbb-ink)] hover:border-[var(--pbb-gold)]"
                  }`}
                >
                  <span>{landmark.name}</span>
                  <span className="font-mono text-[10px] opacity-80">
                    · {landmark.time}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Route Map */}
          <PbbLocationMap
            visibleLandmarks={visibleLandmarks}
            selectedLandmark={selectedLandmark}
            onSelectLandmark={setSelectedId}
          />
        </div>
      </section>

      {/* 03. ENTERPRISE COMMUTE & TALENT CATCHMENT */}
      <section className="border-b border-[var(--pbb-line)] bg-[var(--pbb-bg)] py-16 md:py-24">
        <div className="container-x">
          <motion.div {...fadeUp} className="mb-10 max-w-2xl">
            <p className="kicker">Corporate Advantage</p>
            <h2 className="h-section mt-3 text-[var(--pbb-ink)]">
              Why This Micro-Market Works for Teams
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {COMMUTE_ADVANTAGES.map((advantage, index) => (
              <motion.article
                key={advantage.kicker}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="space-y-3 rounded-2xl border border-[var(--pbb-line)] bg-[var(--pbb-surface)] p-6 transition hover:border-[var(--pbb-gold)]/70 sm:p-7"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--pbb-gold)]">
                  {advantage.kicker}
                </span>
                <h3 className="font-display text-lg tracking-wide text-[var(--pbb-ink)]">
                  {advantage.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--pbb-muted)]">
                  {advantage.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 04. CLOSING CTA — matches Home page editorial design */}
      <section className="relative overflow-hidden border-t border-[var(--pbb-line)] bg-[var(--pbb-bg)] py-36 text-center md:py-48">
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 hidden w-1/3 opacity-25 sm:block">
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-transparent via-[var(--pbb-bg)]/60 to-[var(--pbb-bg)]" />
          <img
            src="/360/Entrance_360.png"
            alt=""
            className="h-full w-full object-cover object-left"
          />
        </div>

        <div className="pointer-events-none absolute bottom-0 right-0 top-0 hidden w-1/3 opacity-25 sm:block">
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-l from-transparent via-[var(--pbb-bg)]/60 to-[var(--pbb-bg)]" />
          <img
            src="/360/Office_360.png"
            alt=""
            className="h-full w-full object-cover object-right"
          />
        </div>

        <div className="pointer-events-none absolute -left-28 top-1/2 h-[350px] w-[350px] -translate-y-1/2 rounded-full border border-[var(--pbb-gold)]/20 opacity-60 sm:h-[520px] sm:w-[520px]" />
        <div className="pointer-events-none absolute -right-28 bottom-0 h-[300px] w-[300px] rounded-full border border-[var(--pbb-gold)]/15 opacity-50 sm:h-[440px] sm:w-[440px]" />

        {/* Interactive water ripple layer + architectural blueprint line-draw (trigger on scroll into view) */}
        <PbbHeroWave3D triggerOnView />
        <PbbBlueprintCtaBg />

        <motion.div {...fadeUp} className="container-x relative z-20 text-center">
          <h2 className="h-display mx-auto max-w-3xl text-[var(--pbb-ink)]">
            Visit Pebbles Business Bay
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-[1.85] text-[var(--pbb-muted)]">
            Schedule a guided site tour with our leasing concierge or preview
            the interiors in 360°.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => openModal("concierge")}
              className="inline-flex items-center justify-center gap-3 rounded-[10px] bg-[var(--pbb-gold)] px-9 py-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[var(--pbb-gold-ink)] transition-all duration-500 hover:opacity-90"
            >
              Schedule Site Visit
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/walkthrough-360"
              className="inline-flex items-center justify-center gap-3 rounded-[10px] border border-[var(--pbb-line)] px-9 py-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[var(--pbb-ink)] transition-all duration-500 hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
            >
              Explore 360° Tour
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

