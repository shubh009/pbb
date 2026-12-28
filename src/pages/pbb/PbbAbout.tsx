import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Buildings,
  Handshake,
  Leaf,
  SquaresFour,
} from "@phosphor-icons/react";
import Counter from "@/components/Counter";
import PbbHeroWave3D from "@/components/pbb/PbbHeroWave3D";
import PbbBlueprintCtaBg from "@/components/pbb/PbbBlueprintCtaBg";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

const PEDIGREE_METRICS = [
  {
    value: 28,
    suffix: "+",
    label: "Years of Delivery",
    detail: "Proven commercial & landmark developments",
  },
  {
    value: 10,
    suffix: "M+",
    label: "Sq. Ft. Developed",
    detail: "Single-owner institutional asset governance",
  },
  {
    value: 100,
    suffix: "%",
    label: "Leasing Model",
    detail: "Curated tenant mix · Not applicable for sale",
  },
] as const;

const PILLARS = [
  {
    num: "01",
    title: "Next-Gen Corporate Office Spaces",
    description:
      "Double-glazed facade, high-speed elevators, and 100% power backup.",
    icon: Buildings,
  },
  {
    num: "02",
    title: "Flexible Floor Plates",
    description:
      "Configurable suites from boutique studios to full-floor corporate HQs.",
    icon: SquaresFour,
  },
  {
    num: "03",
    title: "Green & Certified",
    description:
      "Energy-efficient HVAC, rainwater harvesting, and wellness-first air quality.",
    icon: Leaf,
  },
  {
    num: "04",
    title: "Concierge Leasing",
    description:
      "Dedicated relationship desk for bespoke fit-outs and seamless onboarding.",
    icon: Handshake,
  },
] as const;

const TEAM_MEMBERS = [
  {
    num: "01",
    role: "Managing Director",
    subtitle: "Founder & Strategy",
    bio: "Steers institutional development vision, capital governance, and flagship commercial asset delivery.",
  },
  {
    num: "02",
    role: "Head of Leasing",
    subtitle: "Enterprise Relations",
    bio: "Leads corporate tenant partnerships, custom floor-plate planning, and concierge onboarding.",
  },
  {
    num: "03",
    role: "Lead Architect",
    subtitle: "Design & Sustainability",
    bio: "Oversees Grade-A facade engineering, daylight optimization, and green building certifications.",
  },
  {
    num: "04",
    role: "Asset Operations",
    subtitle: "Facility & Execution",
    bio: "Manages site coordination, MEP reliability, and 24/7 enterprise facility standards.",
  },
] as const;

export default function PbbAbout() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const heroCardRef = useRef<HTMLDivElement>(null);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const scrollTeam = (dir: -1 | 1) => {
    carouselRef.current?.scrollBy({ left: dir * 300, behavior: "smooth" });
  };

  return (
    <div className="w-full">
      {/* 01. ABOUT HERO & ARCHITECTURAL PHILOSOPHY */}
      <section className="relative overflow-hidden border-b border-[var(--pbb-line)] bg-[var(--pbb-bg)] py-16 md:py-24 lg:py-28">
        {/* 3D Interactive Water Ripple Mesh (same as /building-plan) */}
        <PbbHeroWave3D anchorRef={heroCardRef} />
        {/* Soft vignette so hero typography & visual stay crisp */}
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
              <p className="kicker">About Pebbles Business Bay</p>

              <h1 className="h-display text-[var(--pbb-ink)]">
                ARCHITECTURAL EXCELLENCE, BUILT FOR BUSINESS.
              </h1>

              <p className="max-w-xl text-base leading-[1.85] text-[var(--pbb-muted)] md:text-lg">
               A premium commercial destination where thoughtful architecture meets exceptional business potential. Designed around natural daylight, column free floor plates, and institutional grade property management, Pebbles Business Bay offers a space that adapts to the ambitions of businesses, investors, and enterprises alike.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--pbb-gold)] px-7 py-3.5 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-gold-ink)] transition-opacity duration-300 hover:opacity-90"
                >
                  Contact Leasing Desk
                </Link>
                <Link
                  to="/walkthrough-360"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-surface)] px-7 py-3.5 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-ink)] transition-colors duration-300 hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
                >
                  <span>Explore 360° Tour</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>

            {/* Right Architectural Visual */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-5"
            >
              <div
                ref={heroCardRef}
                className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[var(--pbb-line)] bg-[var(--pbb-surface)] shadow-lg"
              >
                <img
                  src="/projects/pbb-showcase.png"
                  alt="Pebbles Business Bay flagship commercial tower"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B1016]/90 via-[#0B1016]/45 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full border border-[var(--pbb-gold)]/70 bg-[var(--pbb-bg)]/92 px-3.5 py-1.5 font-ui text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-gold)] backdrop-blur-sm">
                  Leasing Only · Grade-A Tower
                </span>
                <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/15 bg-[#0B1016]/75 p-4 text-center text-[#FAF7F2] backdrop-blur-md">
                  <div className="font-display text-sm tracking-[0.08em]">
                    PBB Flagship Tower
                  </div>
                  <div className="mt-1 font-ui text-[0.66rem] uppercase tracking-[0.16em] text-[#D4B47A]">
                    Developer &amp; Asset Overview
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 02. DEVELOPER LEGACY & CREDIBILITY STRIP */}
      <section className="border-b border-[var(--pbb-line)] bg-[var(--pbb-surface)] py-20 md:py-28">
        <div className="container-x">
          <motion.div
            {...fadeUp}
            className="mx-auto mb-12 max-w-xl text-center"
          >
            <p className="kicker mx-auto justify-center">Developer Pedigree</p>
            <h2 className="h-section mt-4 text-[var(--pbb-ink)]">
              Institutional Stewardship
            </h2>
          </motion.div>

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
            {PEDIGREE_METRICS.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center rounded-3xl border border-[var(--pbb-line)] bg-[var(--pbb-bg)] p-7 text-center transition-colors duration-300 hover:border-[var(--pbb-gold)]/70"
              >
                <Counter
                  value={item.value}
                  suffix={item.suffix}
                  className="font-display text-4xl leading-none text-[var(--pbb-gold)] sm:text-5xl"
                />
                <span className="mt-4 font-ui text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-ink)]">
                  {item.label}
                </span>
                <p className="mt-2 text-xs leading-relaxed text-[var(--pbb-muted)]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. VISION & GOVERNANCE — 4-CARD EDITORIAL GRID */}
      <section className="border-b border-[var(--pbb-line)] bg-[var(--pbb-bg)] py-20 md:py-28">
        <div className="container-x">
          <motion.div
            {...fadeUp}
            className="mb-12 flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <p className="kicker">Vision &amp; Governance</p>
              <h2 className="h-section mt-4 text-[var(--pbb-ink)]">
                BUILT AROUND THE WAY BUSINESS GROWS
              </h2>
            </div>
            {/* <p className="font-ui text-xs uppercase tracking-[0.16em] text-[var(--pbb-muted)]">
              Built for long-term enterprise operations
            </p> */}
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-3xl border border-[var(--pbb-line)] bg-[var(--pbb-surface)] p-6 transition-colors duration-300 hover:border-[var(--pbb-gold)]/70"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-ui text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-gold)]">
                      {pillar.num}
                    </span>
                    <Icon
                      size={22}
                      weight="thin"
                      className="text-[var(--pbb-gold)]"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-lg text-[var(--pbb-ink)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--pbb-muted)]">
                    {pillar.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04. OUR TEAM — LEADERSHIP CAROUSEL */}
      {/* <section className="border-b border-[var(--pbb-line)] bg-[var(--pbb-surface)] py-20 md:py-28">
        <div className="container-x">
          <motion.div
            {...fadeUp}
            className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
          >
            <div className="max-w-xl">
              <p className="kicker">Leadership</p>
              <h2 className="h-section mt-4 text-[var(--pbb-ink)]">
                Our Team
              </h2>
              <p className="mt-3 text-sm leading-[1.8] text-[var(--pbb-muted)] sm:text-base">
                Shaped by leaders who believe in thoughtful architecture,
                institutional governance, and long-term tenant relationships.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollTeam(-1)}
                aria-label="Previous team member"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-bg)] text-[var(--pbb-ink)] transition-colors hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollTeam(1)}
                aria-label="Next team member"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-bg)] text-[var(--pbb-ink)] transition-colors hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>

          <div
            ref={carouselRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {TEAM_MEMBERS.map((member) => {
              const isExpanded = expandedCard === member.num;
              return (
                <article
                  key={member.num}
                  onClick={() =>
                    setExpandedCard((prev) =>
                      prev === member.num ? null : member.num,
                    )
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setExpandedCard((prev) =>
                        prev === member.num ? null : member.num,
                      );
                    }
                  }}
                  aria-expanded={isExpanded}
                  className="group relative flex h-[360px] w-[82%] shrink-0 cursor-pointer snap-start flex-col justify-end overflow-hidden rounded-3xl border border-[var(--pbb-line)] bg-[var(--pbb-bg)] transition-colors duration-300 hover:border-[var(--pbb-gold)] sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]"
                >
                  <div className="pbb-draft-grid pointer-events-none absolute inset-0 opacity-60" />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center pb-24">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--pbb-gold)] bg-[var(--pbb-surface)] font-display text-2xl text-[var(--pbb-gold)] shadow-sm transition-transform duration-500 group-hover:scale-105">
                      {member.num}
                    </div>
                  </div>
                  <div className="relative z-10 bg-gradient-to-t from-[#0B1016]/95 via-[#0B1016]/72 to-transparent p-5 pt-16 text-[#FAF7F2]">
                    <h3 className="font-display text-base tracking-[0.06em]">
                      {member.role}
                    </h3>
                    <p className="mt-1 font-ui text-[0.62rem] uppercase tracking-[0.22em] text-[#D4B47A]">
                      {member.subtitle}
                    </p>
                    <p
                      className={`mt-2.5 text-xs leading-relaxed text-[#FAF7F2]/80 ${
                        isExpanded ? "block" : "hidden group-hover:block"
                      }`}
                    >
                      {member.bio}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section> */}

      {/* 05. CLOSING INVITATION TO CONTACT — matching Home page faded side imagery & golden arcs */}
      <section className="relative overflow-hidden border-t border-[var(--pbb-line)] bg-[var(--pbb-bg)] py-28 text-center md:py-36">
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

        {/* Interactive water ripple layer + architectural blueprint line-draw (both trigger on scroll into view) */}
        <PbbHeroWave3D triggerOnView />
        <PbbBlueprintCtaBg />

        <motion.div {...fadeUp} className="container-x relative z-20 text-center">
          <p className="kicker mx-auto justify-center">Next Step</p>
          <h2 className="h-section mx-auto mt-5 max-w-3xl text-[var(--pbb-ink)]">
            YOUR NEXT COMMERCIAL MILESTONE BEGINS HERE.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-[1.8] text-[var(--pbb-muted)]">
           Discover an address that brings together architectural distinction, modern infrastructure, and lasting commercial potential. Enquire to explore available spaces and ownership opportunities.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--pbb-gold)] px-8 py-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-gold-ink)] transition-opacity duration-300 hover:opacity-90"
            >
              <span>Enquiry Form</span>
              <ArrowRight size={15} />
            </Link>
            {/* <Link
              to="/"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-surface)] px-8 py-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-ink)] transition-colors duration-300 hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
            >
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </Link> */}
          </div>
        </motion.div>
      </section>
    </div>
  );
}

