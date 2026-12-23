import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  SpeakerHigh,
  SpeakerSlash,
  Tree,
  Compass,
  UsersThree,
  Sun,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import { usePbbTheme } from "@/components/pbb/PbbThemeContext";
import Counter from "@/components/Counter";
import PbbBeforeAfter360 from "@/components/pbb/PbbBeforeAfter360";
import PbbHeroWave3D from "@/components/pbb/PbbHeroWave3D";
import PbbBlueprintCtaBg from "@/components/pbb/PbbBlueprintCtaBg";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
};

const LEGACY_FIGURES = [
  { value: 30, suffix: "+", label: "Years in Business" },
  { value: 10, suffix: "M", label: "Sq. Ft. Area Developed" },
  { value: 27, suffix: "+", label: "Projects Completed" },
  { value: 5, suffix: "M", label: "Sq. Ft. Under Construction" },
] as const;

interface Pillar {
  name: string;
  line: string;
  icon: Icon;
  image: string;
  alt: string;
}

const AMENITIES: Pillar[] = [
  {
    name: "Entrance Lobby",
    line: "Double-Height Grand Arrival",
    icon: ShieldCheck,
    image:
      "https://pebblesbusinessbay.com/wp-content/uploads/2026/01/Mask-group-10.png",
    alt: "Entrance Lobby at Pebbles Business Bay",
  },
  {
    name: "Indoor - Food Court",
    line: "Curated Dining & Hospitality",
    icon: UsersThree,
    image:
      "https://pebblesbusinessbay.com/wp-content/uploads/2026/01/Mask-group-11.png",
    alt: "Indoor Food Court at Pebbles Business Bay",
  },
  {
    name: "Cafeteria",
    line: "Refreshed Breakouts & Dining",
    icon: Tree,
    image:
      "https://pebblesbusinessbay.com/wp-content/uploads/2026/01/Mask-group-13.png",
    alt: "Cafeteria at Pebbles Business Bay",
  },
  {
    name: "Fastag Entry System",
    line: "Seamless Automated Access",
    icon: Compass,
    image:
      "https://pebblesbusinessbay.com/wp-content/uploads/2026/01/Mask-group-23.png",
    alt: "Fastag Entry System at Pebbles Business Bay",
  },
  {
    name: "Bus Drop Off",
    line: "Dedicated Transit Connectivity",
    icon: Sun,
    image:
      "https://pebblesbusinessbay.com/wp-content/uploads/2026/01/Mask-group-19.png",
    alt: "Bus Drop Off zone at Pebbles Business Bay",
  },
];

function ShowcasePanel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);

  return (
    <div ref={ref} className="group relative">
      <div className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
        <Link
          to="/building-plan"
          aria-label="Explore Pebbles Business Bay"
          className="relative block overflow-hidden rounded-2xl md:col-span-8 md:-ml-6 lg:-ml-16"
        >
          <motion.div style={{ y }} className="-my-[6%]">
            <img
              src="/projects/pbb-showcase.png"
              alt="Pebbles Business Bay commercial office floor plate"
              className="aspect-[16/10] w-full rounded-2xl object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
          <span className="absolute left-0 top-6 rounded-r-lg bg-[var(--pbb-bg)]/95 px-5 py-2 font-ui text-[0.56rem] font-semibold uppercase tracking-[0.26em] text-[var(--pbb-gold)]">
            Leasing Only · Grade-A Tower
          </span>
        </Link>

        <div className="md:col-span-4 md:pl-10">
          <motion.div {...fadeUp}>
            <p className="font-ui text-[0.6rem] uppercase tracking-[0.28em] text-[var(--pbb-gold)]">
              PBB · Commercial
            </p>
            <h3 className="mt-3 font-display text-[1.9rem] uppercase leading-[1.05] tracking-[0.04em] text-[var(--pbb-ink)] md:text-[2.3rem]">
              Pebbles Business Bay
            </h3>
            <p className="mt-4 font-body text-[1.05rem] italic text-[var(--pbb-gold)]">
              Designed exclusively for leasing — never for sale.
            </p>
            <p className="mt-5 max-w-sm text-[0.98rem] leading-[1.8] text-[var(--pbb-muted)]">
              Expansive 31,682 sq. ft. column-free floor plates, 21 high-speed
              lifts, automated robotic parking, and a curated retail podium
              crafted for modern enterprises.
            </p>
            <Link
              to="/building-plan"
              className="group/cta mt-7 inline-flex items-center gap-3 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[var(--pbb-ink)] transition-colors duration-300 hover:text-[var(--pbb-gold)]"
            >
              <span className="relative">
                Explore
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-[var(--pbb-gold)] transition-transform duration-500 group-hover/cta:scale-x-0" />
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-[var(--pbb-ink)] transition-transform duration-500 group-hover/cta:scale-x-100" />
              </span>
              <ArrowRight
                size={15}
                className="transition-transform duration-500 group-hover/cta:translate-x-1.5"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function PbbHome() {
  const { openModal } = usePbbTheme();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (videoRef.current) {
      videoRef.current.muted = next;
    }
  };

  return (
    <div className="w-full">
      {/* 01. HERO — Full-screen autoplay video (default muted with sound toggle) */}
      <section className="relative h-[calc(100vh-66px)] sm:h-[calc(100vh-78px)] md:h-[calc(100vh-86px)] min-h-[420px] w-full overflow-hidden border-b border-[var(--pbb-line)] bg-[#0B1016]">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={muted}
          playsInline
          poster="/360/Entrance_360.png"
          aria-label="Pebbles Business Bay architectural film"
          className="h-full w-full object-cover"
        >
          <source src="/brand/pbb-banner-video.mp4" type="video/mp4" />
        </video>

        {/* Mute / Unmute Icon-Only Floating Control */}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute hero video" : "Mute hero video"}
          title={muted ? "Unmute" : "Mute"}
          className="absolute bottom-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0B1016]/60 text-[#F8F5EE] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#D4B47A] hover:text-[#D4B47A] sm:bottom-8 sm:right-8"
        >
          {muted ? (
            <SpeakerSlash size={18} weight="duotone" />
          ) : (
            <SpeakerHigh size={18} weight="duotone" />
          )}
        </button>
      </section>

      {/* 02. BRAND STATEMENT — ADC-style pure typography, no card */}
      <section className="border-t border-[var(--pbb-line)] bg-[var(--pbb-bg)] py-32 md:py-44">
        <div className="container-x">
          <motion.div {...fadeUp} className="mx-auto max-w-4xl text-center">
            <h2 className="h-display text-[var(--pbb-ink)]">
              Spaces Designed for Modern Business
            </h2>
            <div className="mx-auto mt-10 h-px w-16 bg-[var(--pbb-gold)]" />
            <p className="mx-auto mt-10 max-w-2xl text-lg leading-[1.9] text-[var(--pbb-muted)] md:text-xl">
              Pebbles Business Bay pairs timeless architectural restraint with
              next-generation commercial infrastructure—creating an environment
              where clarity, focus, and enduring enterprise value converge.
            </p>
            <div className="mt-10 flex justify-center">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-3 rounded-[10px] bg-[var(--pbb-gold)] px-9 py-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[var(--pbb-gold-ink)] transition-all duration-500 hover:opacity-90"
              >
                About Developer
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 03. FEATURED SHOWCASE — ADC-style editorial band, no card chrome */}
      <section className="overflow-hidden bg-[var(--pbb-surface)] py-24 md:py-36">
        <div className="container-x">
          <motion.div {...fadeUp} className="mb-16 max-w-3xl md:mb-24">
            <p className="kicker">Flagship Landmark</p>
            <h2 className="h-display mt-6 text-[var(--pbb-ink)]">
              Building Different Stories
            </h2>
          </motion.div>
          <ShowcasePanel />
        </div>
      </section>

      {/* 04. OUR LEGACY — Frosted Glass Overlay (no background image) */}
      <section className="relative overflow-hidden border-y border-[var(--pbb-line)] bg-[#0E141B] py-24 md:py-36">
        {/* Subtle Architectural Ambient Glows */}
        <div className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-[#D4B47A]/12 blur-[120px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-[380px] w-[380px] rounded-full bg-[#4A593A]/20 blur-[120px]" />
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />

        <div className="container-x relative z-10">
          {/* Frosted Glass Narrative Panel */}
          <motion.div
            {...fadeUp}
            className="mx-auto max-w-4xl rounded-3xl border border-white/20 bg-white/[0.08] p-8 text-center text-[#F8F5EE] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-12 md:p-16"
          >
            <p className="font-ui text-[0.65rem] font-medium uppercase tracking-[0.34em] text-[#D4B47A]">
              Developer Vision &amp; Credibility
            </p>
            <h2 className="h-display mt-4 whitespace-nowrap text-[#F8F5EE]">
              Abhinav Group
            </h2>
            <span className="mx-auto mt-7 block h-px w-16 bg-[#D4B47A]" />
            <p className="mx-auto mt-7 max-w-2xl text-[1.02rem] leading-[1.9] text-white/85">
              A known name for over 28+ years, Abhinav Group has stood as an
              example of integrity in real estate — delivering commercial,
              residential, and built-to-suit developments across Pune&apos;s
              skyline.
            </p>
            {/*
            <p className="mx-auto mt-4 max-w-xl text-[0.94rem] leading-[1.8] text-white/70">
              Guided by ethical practices, timely delivery, and meticulous
              financial planning, every development reflects thoughtful design
              and long-lasting value.
            </p>
            */}
            <div className="mt-9">
              <Link
                to="/about"
                className="inline-flex items-center gap-3 rounded-full border border-[#D4B47A]/60 bg-[#D4B47A]/15 px-7 py-3 font-ui text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#F8F5EE] backdrop-blur-md transition-all duration-300 hover:border-[#D4B47A] hover:bg-[#D4B47A] hover:text-[#0B1016]"
              >
                Explore Developer Legacy
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>

          {/* 4 Frosted Glass Metric Cards */}
          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-4 md:mt-10 md:grid-cols-4 md:gap-5">
            {LEGACY_FIGURES.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center rounded-2xl border border-white/20 bg-white/[0.08] px-5 py-7 text-center text-[#F8F5EE] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.5)] backdrop-blur-lg transition-all duration-300 hover:border-[#D4B47A]/70 hover:bg-white/[0.12]"
              >
                <Counter
                  value={f.value}
                  suffix={f.suffix}
                  className="font-display text-[2.4rem] leading-none text-[#F8F5EE] sm:text-[3rem]"
                />
                <span className="mt-3 block h-px w-9 bg-[#D4B47A]" />
                <p className="mt-3 font-ui text-[0.6rem] uppercase leading-relaxed tracking-[0.2em] text-white/75">
                  {f.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. OUR TOP AMENITIES — Tall staggered editorial columns, no card box */}
      <section className="bg-[var(--pbb-bg)] py-24 md:py-36">
        <div className="container-x">
          <motion.div {...fadeUp} className="max-w-3xl">
            <h2 className="h-display text-[var(--pbb-ink)]">
              Our Top Amenities
            </h2>
            <p className="mt-6 max-w-2xl text-[1.05rem] leading-[1.9] text-[var(--pbb-muted)]">
              Thoughtfully curated spaces and smart infrastructure designed to
              elevate everyday business experiences at Pebbles Business Bay.
            </p>
          </motion.div>

          <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 md:mt-20 md:grid-cols-5 md:gap-x-6">
            {AMENITIES.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={
                    i % 2 === 1 ? "md:mt-10" : i === 2 ? "md:mt-20" : ""
                  }
                >
                  <article className="group">
                    <div className="overflow-hidden">
                      <img
                        src={v.image}
                        alt={v.alt}
                        className="aspect-[3/4] w-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-[1.06]"
                      />
                    </div>
                    <Icon
                      size={30}
                      weight="thin"
                      className="mt-6 text-[var(--pbb-gold)] transition-transform duration-500 group-hover:-translate-y-1"
                    />
                    <h3 className="mt-4 font-display text-[1.1rem] uppercase tracking-[0.14em] text-[var(--pbb-ink)]">
                      {v.name}
                    </h3>
                    <p className="mt-2 text-[0.86rem] leading-relaxed text-[var(--pbb-muted)]">
                      {v.line}
                    </p>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05.5. INTERACTIVE 360° BEFORE & AFTER SPLIT-SLIDER */}
      <PbbBeforeAfter360 />

      {/* 06. CLOSING CTA — ADC-style faded side imagery & golden arcs */}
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
            Your Business Belongs Here
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-[1.85] text-[var(--pbb-muted)]">
            Explore Pebbles Business Bay and discover a workspace designed for
            your enterprise.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => openModal("brochure")}
              className="inline-flex items-center justify-center gap-3 rounded-[10px] bg-[var(--pbb-gold)] px-9 py-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[var(--pbb-gold-ink)] transition-all duration-500 hover:opacity-90"
            >
              Download E-Brochure
            </button>
            <button
              type="button"
              onClick={() => openModal("concierge")}
              className="inline-flex items-center justify-center gap-3 rounded-[10px] border border-[var(--pbb-line)] px-9 py-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[var(--pbb-ink)] transition-all duration-500 hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
            >
              Schedule a Visit
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
