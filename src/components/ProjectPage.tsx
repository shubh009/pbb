import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, DownloadSimple, MapPin, InstagramLogo, CaretLeft, CaretRight } from "@phosphor-icons/react";
import { nextProject, type Project, type Section } from "@/lib/projects";
import PageShell from "@/components/PageShell";
import SplitTitle from "@/components/SplitTitle";
import Counter from "@/components/Counter";
import { Reveal } from "@/components/Reveal";
import Img from "@/components/Img";
import AmenityIcon from "@/components/AmenityIcon";
import Lightbox from "@/components/Lightbox";
import MagneticButton from "@/components/MagneticButton";
import { useInquiry } from "@/components/InquiryDialog";

/**
 * Section-driven project page. Each project supplies its own ordered list of
 * sections (from the requirements doc); every section type has a distinct,
 * high-end composition so no two blocks read as the same left-right template.
 */

/* helper: count-up for figures like "40" / "103" / "100%" / "4×+".
   Years (4-digit) render static — watching a year tick up looks wrong. */
function StatFigure({ value, className }: { value: string; className?: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const n = m ? parseInt(m[1], 10) : NaN;
  const isYear = m && m[1].length === 4 && n >= 1900;
  if (m && !isYear) {
    return (
      <span className={className}>
        <Counter value={n} />
        {m[2]}
      </span>
    );
  }
  return <span className={className}>{value}</span>;
}

/* ── HERO — image is the star, text sits quiet in the lower third ── */
function ProjectHero({ project, onEnquire }: { project: Project; onEnquire: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const cta = (label: string, action: string, i: number) => {
    const cls =
      i === 0
        ? "btn-saffron"
        : "btn-line border-pearl/40 text-pearl hover:border-saffron hover:text-saffron";
    if (action === "brochure")
      return (
        <button key={label} onClick={onEnquire} className={cls}>
          <DownloadSimple size={16} />
          {label}
        </button>
      );
    if (action === "explore")
      return (
        <a key={label} href="#project-gallery" className={cls}>
          {label}
        </a>
      );
    return (
      <button key={label} onClick={onEnquire} className={cls}>
        {label}
      </button>
    );
  };

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink isolate">
      <motion.div style={{ y }} className="absolute inset-0 w-full overflow-hidden will-change-transform">
        {project.heroImageMobile ? (
          <>
            <Img
              src={project.heroImageMobile}
              alt={project.heroAlt}
              priority
              reveal={false}
              className="h-full w-full sm:hidden"
              imgClassName="object-cover object-center w-full h-full"
            />
            <Img
              src={project.heroImage}
              alt={project.heroAlt}
              priority
              reveal={false}
              className="hidden h-full w-full sm:block"
              imgClassName="object-cover object-center w-full h-full pt-[130px]"
            />
          </>
        ) : (
          <Img
            src={project.heroImage}
            alt={project.heroAlt}
            priority
            reveal={false}
            className="h-full w-full"
            imgClassName="object-cover object-center w-full h-full pt-0 sm:pt-[130px]"
          />
        )}
      </motion.div>

      {/* layered scrims: soft top, deeper bottom third — keeps the image dominant */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-ink/40" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 to-transparent" />

      <motion.div style={{ opacity: fade }} className="container-x relative pt-24 pb-16 sm:py-36 md:py-48 flex flex-col justify-center">
        
        {/* 1. Project Logo (No bottom margin) */}
        {project.logo && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img
              src={project.logo}
              alt={`${project.name} Logo`}
              className="h-24 sm:h-32 md:h-40 w-auto max-w-[260px] sm:max-w-[360px] md:max-w-[440px] object-contain rounded-full drop-shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
            />
          </motion.div>
        )}

        {/* 2. Status Line Eyebrow */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="font-ui text-[0.62rem] sm:text-[0.68rem] uppercase tracking-[0.34em] text-saffron font-bold"
        >
          {project.statusLine}
        </motion.p>

        {/* 3. Project Name with h-display class */}
        <SplitTitle
          as="h1"
          text={project.name}
          className="h-display mt-[100px] sm:mt-[220px] text-pearl"
          delay={0.5}
        />

        {/* 4. Tagline & Hero Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-4 max-w-xl font-body text-lg text-pearl/80 sm:text-xl"
        >
          {project.heroTagline}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-pearl/75"
        >
          {project.heroSub}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          {/* Explore / Secondary CTA on Left */}
          {project.heroCtas
            .filter((c) => !c.label.toLowerCase().includes("enquire"))
            .map((c) => cta(c.label, c.action, project.slug === "ananta-enclave" ? 0 : 1))}

          {/* Primary Enquire Now Button on Right */}
          {project.slug !== "ananta-enclave" && (
            <button onClick={onEnquire} className="btn-saffron">
              Enquire Now
            </button>
          )}
        </motion.div>

        {project.reraNo && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05 }}
            className="mt-4 text-xs italic text-pearl/70 tracking-wide"
          >
            RERA Registration No. {project.reraNo}
          </motion.p>
        )}
      </motion.div>

      <div className="pointer-events-none absolute bottom-7 right-6 hidden items-center gap-3 text-pearl/50 md:flex">
        <span className="font-ui text-[0.58rem] uppercase tracking-[0.3em]">Scroll</span>
        <span className="block h-8 w-px animate-pulse bg-pearl/40" />
      </div>
    </section>
  );
}

const getCardDisclaimer = (slug?: string) => {
  if (slug === "ananta-enclave" || slug === "nivasa") {
    return "These are actual photographs of the project site.";
  }
  if (slug === "ananta-street") {
    return "AI-generated visual for conceptual and illustrative purposes only. The final architectural design may vary.";
  }
  if (slug === "jansukh") {
    return "Architectural renders are for illustrative purposes only and may vary from the actual development.";
  }
  return null;
};

/* ── INTRO — asymmetric editorial: large image, offset text card ── */
function IntroSection({ s, flip, projectSlug }: { s: Extract<Section, { type: "intro" }>; flip: boolean; projectSlug?: string }) {
  const disclaimer = getCardDisclaimer(projectSlug);
  return (
    <section className="relative overflow-hidden bg-ivory py-24 md:py-32">
      <div className="container-x grid items-center gap-10 md:grid-cols-12">
        <div className={`md:col-span-7 ${flip ? "md:order-2 md:col-start-6" : "md:-ml-[50px]"}`}>
          <Reveal>
            <div className="relative overflow-hidden rounded-[24px] shadow-lg">
              <Img src={s.image} alt={s.alt} className="aspect-[16/11] w-full rounded-[24px] overflow-hidden [&>img]:rounded-[24px]" />
              {disclaimer && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent p-3 pt-6 text-center pointer-events-none">
                  <p className="font-ui text-[0.68rem] font-light tracking-wide text-pearl/90 drop-shadow-sm">
                    {disclaimer}
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
        <div className={`md:col-span-5 ${flip ? "md:order-1 md:row-start-1" : "md:-ml-16 md:pt-10"}`}>
          <div className="relative bg-pearl p-8 md:p-11 rounded-[24px] md:rounded-[28px] overflow-hidden border border-charcoal/8 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
            <Reveal>
              <p className="kicker">{s.kicker}</p>
            </Reveal>
            <SplitTitle as="h2" text={s.heading} className="h-section mt-5 text-charcoal" />
            <div className="mt-6 space-y-5">
              {s.body.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className="text-[1.02rem] leading-[1.85] text-charcoal/72">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── TOWNSHIP / WHY / THE IDEA — heading + body + highlight ledger + image ── */
function TownshipSection({ s, projectSlug }: { s: Extract<Section, { type: "township" }>; projectSlug?: string }) {
  const disclaimer = getCardDisclaimer(projectSlug);
  return (
    <section className="relative overflow-hidden bg-pearl py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12 items-center">
          <div className="md:col-span-6">
            <Reveal>
              <p className="kicker">{s.kicker}</p>
            </Reveal>
            <SplitTitle as="h2" text={s.heading} className="h-section mt-5 max-w-xl text-charcoal" />
            <div className="mt-7 space-y-5">
              {s.body.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className="max-w-xl text-[1.02rem] leading-[1.85] text-charcoal/72">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="md:col-span-6">
            <Reveal>
              <div className="relative overflow-hidden rounded-[24px] shadow-lg">
                <Img src={s.image} alt={s.alt} className="aspect-[16/10] w-full rounded-[24px] overflow-hidden [&>img]:rounded-[24px]" />
                {disclaimer && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent p-3 pt-6 text-center pointer-events-none">
                    <p className="font-ui text-[0.68rem] font-light tracking-wide text-pearl/90 drop-shadow-sm">
                      {disclaimer}
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {/* highlight ledger — 3 points in a row grid */}
        <div className="mt-16 grid grid-cols-2 gap-x-10 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3">
          {s.highlights.map((h, i) => (
            <Reveal key={h.label} delay={(i % 3) * 0.06} y={18}>
              <div className={`group flex items-center gap-4 py-5 transition-colors duration-500 hover:border-saffron/60 ${
                i < 2 ? "border-t-0" : "border-t border-charcoal/12"
              } ${
                i >= 2 && i < 3 ? "sm:border-t-0" : i >= 3 ? "sm:border-t sm:border-charcoal/12" : ""
              }`}>
                <AmenityIcon
                  name={h.icon}
                  size={26}
                  className="shrink-0 text-bronze transition-all duration-500 group-hover:-translate-y-0.5 group-hover:text-saffron"
                />
                <span className="text-[0.9rem] leading-snug text-charcoal/80">{h.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── THREE EXPERIENCES (Ananta Street) — staggered tall image cards ── */
function ThreeExperiences({ s }: { s: Extract<Section, { type: "threeExperiences" }> }) {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <p className="kicker">{s.kicker}</p>
          </Reveal>
          <SplitTitle as="h2" text={s.heading} className="h-display mt-5 text-charcoal" />
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {s.cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1} className={i === 1 ? "md:mt-14" : ""}>
              <article className="group">
                <div className="overflow-hidden">
                  <Img
                    src={c.image}
                    alt={c.alt}
                    className="aspect-[3/4] w-full [&>img]:transition-transform [&>img]:[transition-duration:1.5s] [&>img]:ease-out group-hover:[&>img]:scale-[1.05]"
                  />
                </div>
                <h3 className="mt-6 font-display text-[1.3rem] uppercase tracking-[0.05em] text-charcoal">
                  {c.title}
                </h3>
                <p className="mt-3 text-[0.98rem] leading-[1.8] text-charcoal/70">{c.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── GALLERY CAROUSEL — single hero image, whispered side previews ── */
function GalleryCarousel({
  items,
  onOpen,
}: {
  items: { src: string; alt: string }[];
  onOpen: (src: string) => void;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    loop: true,
    dragFree: false,
    containScroll: false,
    duration: 32,
  });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext]
  );

  const count = items.length;
  const isAdjacent = (i: number) =>
    count > 1 && ((i + 1) % count === selected || (i - 1 + count) % count === selected);

  return (
    <div
      className="mt-20 md:mt-28"
      role="region"
      aria-roledescription="carousel"
      aria-label="Project gallery"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y items-center">
          {items.map((g, i) => {
            const active = i === selected;
            return (
              <div
                key={g.src}
                className="min-w-0 shrink-0 grow-0 basis-full px-2 sm:basis-[88%] sm:px-3 lg:basis-[75%] lg:px-4"
              >
                <motion.button
                  onClick={() => (active ? onOpen(g.src) : emblaApi?.scrollTo(i))}
                  aria-label={active ? `Open image: ${g.alt}` : `Show image: ${g.alt}`}
                  animate={{
                    scale: active ? 1 : 0.92,
                    opacity: active ? 1 : isAdjacent(i) ? 0.85 : 0.5,
                    filter: active ? "brightness(1) blur(0px)" : "brightness(0.92) blur(1.5px)",
                  }}
                  whileHover={active ? { scale: 1.02 } : undefined}
                  transition={{ type: "spring", stiffness: 120, damping: 22, mass: 0.9 }}
                  className={`block w-full origin-center overflow-hidden rounded-[20px] ${
                    active
                      ? "z-10 cursor-pointer shadow-[0_28px_70px_-30px_rgba(28,25,22,0.45)]"
                      : "z-0 cursor-pointer"
                  }`}
                  style={{ willChange: "transform, opacity" }}
                >
                  <Img
                    src={g.src}
                    alt={g.alt}
                    priority={active || isAdjacent(i)}
                    className="aspect-[16/10] w-full rounded-[20px]"
                  />
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-6 md:mt-12">
        <button
          onClick={scrollPrev}
          aria-label="Previous image"
          className="text-charcoal/50 transition-colors duration-300 hover:text-saffron"
        >
          <CaretLeft size={20} weight="light" />
        </button>
        <div className="flex items-center gap-2.5">
          {items.map((g, i) => (
            <button
              key={g.src}
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Go to image ${i + 1}`}
              aria-current={i === selected}
              className="grid h-4 w-4 place-items-center"
            >
              <motion.span
                animate={{
                  scale: i === selected ? 1 : 0.62,
                  opacity: i === selected ? 1 : 0.32,
                }}
                transition={{ type: "spring", stiffness: 160, damping: 20 }}
                className={`block h-2 w-2 rounded-full ${
                  i === selected ? "bg-saffron" : "bg-charcoal"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          onClick={scrollNext}
          aria-label="Next image"
          className="text-charcoal/50 transition-colors duration-300 hover:text-saffron"
        >
          <CaretRight size={20} weight="light" />
        </button>
      </div>
    </div>
  );
}


/* ── GALLERY SECTION — centered heading + carousel ── */
function MasterplanGallery({
  s,
  projectSlug,
}: {
  s: Extract<Section, { type: "masterplanGallery" }>;
  projectSlug?: string;
}) {
  const [openSrc, setOpenSrc] = useState<string | null>(null);
  const getGalleryDisclaimer = () => {
    if (projectSlug === "ananta-enclave" || projectSlug === "nivasa") {
      return "These are actual photographs of the project site.";
    }
    if (projectSlug === "ananta-street") {
      return "AI-generated visual for conceptual and illustrative purposes only. The final architectural design may vary.";
    }
    if (projectSlug === "jansukh") {
      return "Architectural renders are for illustrative purposes only and may vary from the actual development.";
    }
    return null;
  };
  const galleryDisclaimer = getGalleryDisclaimer();

  return (
    <section id="project-gallery" className="bg-ivory py-24 md:py-32 scroll-mt-24">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          {s.kicker && (
            <Reveal>
              <p className="kicker justify-center">{s.kicker}</p>
            </Reveal>
          )}
          <SplitTitle as="h2" text={s.heading} className="h-section mt-5 text-charcoal" />
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-2xl text-[0.98rem] leading-[1.8] text-charcoal/65">{s.body}</p>
          </Reveal>
        </div>

        {s.gallery.length > 0 && <GalleryCarousel items={s.gallery} onOpen={setOpenSrc} />}

        {galleryDisclaimer && (
          <Reveal delay={0.2}>
            <p className="mt-8 text-center font-ui text-[0.88rem] font-light text-charcoal/50 tracking-wide">
              {galleryDisclaimer}
            </p>
          </Reveal>
        )}
      </div>
      <Lightbox src={openSrc} alt="" onClose={() => setOpenSrc(null)} />
    </section>
  );
}

/* ── AMENITIES — editorial ledger, sticky heading, thin icons, grouped ── */
function AmenitiesSection({ s, onEnquire }: { s: Extract<Section, { type: "amenities" }>; onEnquire: () => void }) {
  return (
    <section className="relative overflow-hidden bg-sandstone/30 py-24 md:py-32">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.04]" />
      <div className="container-x relative grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <Reveal>
              <p className="kicker">{s.kicker}</p>
            </Reveal>
            <SplitTitle as="h2" text={s.heading} className="h-section mt-5 text-charcoal" />
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xs text-[0.98rem] leading-[1.8] text-bronze">{s.body}</p>
            </Reveal>
          </div>
        </div>
        <div className="space-y-12 md:col-span-8">
          {s.groups.map((group) => (
            <div key={group.title ?? "all"}>
              {group.title && (
                <Reveal>
                  <p className="mb-5 font-ui text-[0.6rem] uppercase tracking-[0.28em] text-bronze">
                    {group.title}
                  </p>
                </Reveal>
              )}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3">
                {group.items.map((a, i) => (
                  <Reveal key={a.label + i} delay={(i % 3) * 0.05} y={16}>
                    <div className="group relative flex h-full flex-col items-start gap-4 border border-charcoal/10 bg-pearl/80 p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-saffron/50 hover:bg-pearl hover:shadow-[0_18px_40px_-24px_rgba(42,42,42,0.35)]">
                      <span className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-saffron/0 transition-colors duration-500 group-hover:bg-saffron" />
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sandstone/25 transition-colors duration-500 group-hover:bg-saffron/15">
                        <AmenityIcon
                          name={a.icon}
                          size={22}
                          weight="light"
                          className="text-bronze transition-colors duration-500 group-hover:text-saffron"
                        />
                      </span>
                      <span className="font-display text-[0.82rem] uppercase leading-snug tracking-[0.08em] text-charcoal/85 transition-colors duration-500 group-hover:text-charcoal">
                        {a.label}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
          <Reveal delay={0.1}>
            <div className="pt-4">
              <MagneticButton onClick={onEnquire} variant="saffron">
                View All Amenities
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── SUCCESS STRIP (AE) — the emotional centre, big figures on green ── */
function SuccessStrip({ s }: { s: Extract<Section, { type: "successStrip" }> }) {
  return (
    <section className="relative overflow-hidden bg-green py-24 text-pearl text-center md:py-36">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          {s.kicker && (
            <Reveal>
              <p className="kicker justify-center text-sandstone [&::before]:bg-sandstone/70 [&::after]:bg-sandstone/70">{s.kicker}</p>
            </Reveal>
          )}
          <SplitTitle as="h2" text={s.heading} className="h-display mt-5 text-pearl" />
          <Reveal delay={0.15}>
            <p className="mx-auto mt-7 max-w-2xl text-[1.05rem] leading-[1.85] text-pearl/72">{s.body}</p>
          </Reveal>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-16 gap-y-12 text-center">
          {s.stats.map((st, i) => (
            <Reveal key={st.label} delay={i * 0.08}>
              <div className="max-w-[240px] text-center flex flex-col items-center">
                <StatFigure
                  value={st.value}
                  className="font-display text-[3rem] leading-none text-pearl md:text-[3.8rem]"
                />
                <span className="mt-3 block h-px w-10 bg-saffron" />
                <p className="mt-3 font-ui text-[0.66rem] uppercase leading-relaxed tracking-[0.18em] text-sandstone/90">
                  {st.label}
                </p>
                {st.note && <p className="mt-2 text-[0.82rem] italic text-pearl/55">{st.note}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── LOCATION — heading + pointers, then a full-bleed embedded map with a
      floating exact-pin card. High-end, interactive, not a bare link. ── */
function LocationSection({ s }: { s: Extract<Section, { type: "location" }> }) {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="kicker">{s.kicker}</p>
            </Reveal>
            <SplitTitle as="h2" text={s.heading} className="h-section mt-5 text-charcoal" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-lg text-[1rem] leading-[1.85] text-charcoal/70">{s.body}</p>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ul>
              {s.pointers.map((pt, i) => (
                <Reveal key={pt} delay={i * 0.06}>
                  <li className="group flex items-baseline gap-4 border-t border-charcoal/12 py-5 text-[0.98rem] text-charcoal/78 transition-colors duration-400 last:border-b hover:text-charcoal">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-saffron/80 transition-transform duration-400 group-hover:scale-150" />
                    {pt}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        {/* interactive map with a floating exact-pin card */}
        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] border border-charcoal/8 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
            <iframe
              title={`${s.heading} — map`}
              src={s.mapEmbed}
              className="block h-[380px] w-full grayscale-[0.15] md:h-[520px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            {/* <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-4 md:bottom-7 md:left-7 md:right-auto md:max-w-sm">
              <div className="pointer-events-auto rounded-2xl bg-pearl/95 px-6 py-5 shadow-[0_20px_50px_-24px_rgba(42,42,42,0.4)] backdrop-blur-sm border border-charcoal/8">
                <p className="font-ui text-[0.56rem] uppercase tracking-[0.28em] text-bronze">
                  Exact location
                </p>
                <p className="mt-2 max-w-[220px] text-[0.9rem] leading-snug text-charcoal/80">
                  {s.heading}
                </p>
                <a
                  href={s.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 font-ui text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-charcoal transition-colors duration-300 hover:text-saffron"
                >
                  <MapPin size={14} />
                  Open the pin in Google Maps
                </a>
              </div>
            </div> */}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── DEVELOPER — closing editorial + CTAs + next-project strip ── */
function DeveloperSection({
  s,
  project,
  onEnquire,
}: {
  s: Extract<Section, { type: "developer" }>;
  project: Project;
  onEnquire: () => void;
}) {
  const next = nextProject(project.slug);
  return (
    <>
      <section className="border-t border-charcoal/8 bg-pearl py-24 text-center md:py-32">
        <div className="container-x">
          <Reveal>
            <p className="mx-auto max-w-6xl text-lg leading-[1.9] text-charcoal/72 md:text-xl">{s.body}</p>
          </Reveal>

          {project.coDeveloper && (
            <Reveal delay={0.1}>
              <div className="mx-auto  mt-12 flex flex-col items-center gap-4">
                <span className="font-ui text-[0.56rem] uppercase tracking-[0.3em] text-bronze">
                  {project.name} · {project.coDeveloper.note} {project.coDeveloper.name}
                </span>
                <img
                  src={project.coDeveloper.logoDark}
                  alt={project.coDeveloper.name}
                  className="h-10 w-auto object-contain opacity-80"
                />
              </div>
            </Reveal>
          )}

          <SplitTitle
            as="h2"
            text={s.closingTitle}
            className="h-section mx-auto mt-8 max-w-3xl text-charcoal"
          />
          <Reveal delay={0.18}>
            <p className="mx-auto mt-5 max-w-2xl text-[1rem] leading-[1.8] text-charcoal/65">
              {s.closingBody}
            </p>
          </Reveal>
          <Reveal delay={0.26}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton to="/contact" variant="saffron">
                CONTACT US
              </MagneticButton>
              {project.slug !== "ananta-enclave" && (
                <MagneticButton onClick={onEnquire} variant="line">
                  Download Brochure
                </MagneticButton>
              )}
              {/* {project.instagram && (
                <a
                  href={project.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-ui text-[0.68rem] uppercase tracking-[0.22em] text-charcoal/60 transition-colors hover:text-saffron"
                >
                  <InstagramLogo size={17} />
                  Follow
                </a>
              )} */}
            </div>
          </Reveal>
        </div>
      </section>

      <Link
        to={`/${next.slug}`}
        className="group relative block overflow-hidden border-t border-charcoal/8 bg-ivory"
        aria-label={`Next project: ${next.name}`}
      >
        <div className="container-x flex items-center justify-between gap-6 py-12 md:py-16">
          <div>
            <p className="font-ui text-[0.6rem] uppercase tracking-[0.3em] text-warmgrey">Next project</p>
            <p className="mt-3 font-display text-[1.8rem] uppercase tracking-[0.05em] text-charcoal transition-colors duration-500 group-hover:text-saffron md:text-[2.6rem]">
              {next.name}
            </p>
          </div>
          <ArrowRight
            size={30}
            className="shrink-0 text-charcoal/35 transition-all duration-500 group-hover:translate-x-2 group-hover:text-saffron"
          />
        </div>
      </Link>
    </>
  );
}

export default function ProjectPage({ project }: { project: Project }) {
  const { open } = useInquiry();
  const onEnquire = () => open(project.name);
  let introFlips = 0;

  return (
    <PageShell>
      <ProjectHero project={project} onEnquire={onEnquire} />
      <div id="project-body">
        {project.sections.map((s, i) => {
          switch (s.type) {
            case "intro":
              return <IntroSection key={i} s={s} flip={introFlips++ % 2 === 1} projectSlug={project.slug} />;
            case "township":
              return <TownshipSection key={i} s={s} projectSlug={project.slug} />;
            // case "threeExperiences":
            //   return <ThreeExperiences key={i} s={s} />;
            case "masterplanGallery":
              return <MasterplanGallery key={i} s={s} projectSlug={project.slug} />;
            case "amenities":
              return <AmenitiesSection key={i} s={s} onEnquire={onEnquire} />;
            case "successStrip":
              return <SuccessStrip key={i} s={s} />;
            case "location":
              return <LocationSection key={i} s={s} />;
            case "developer":
              return <DeveloperSection key={i} s={s} project={project} onEnquire={onEnquire} />;
            default:
              return null;
          }
        })}
      </div>
    </PageShell>
  );
}
