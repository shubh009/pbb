import { useState, useEffect } from "react";
import PageShell from "@/components/PageShell";
import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import { Link } from "react-router-dom";
import { ArrowRight, Tree, UsersThree, Handshake, HouseLine } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Community — /community route.
 */

const moments = [
  {
    title: "Morning Walks",
    caption: "A quiet start to the day.",
    image: "/projects/niv-walkway.webp",
    alt: "Residents on a morning walk through landscaped pathways",
  },
  {
    title: "Children at Play",
    caption: "Spaces where memories begin.",
    image: "/projects/js-central-park.webp",
    alt: "Children playing in the central park",
  },
  {
    title: "Evenings Outdoors",
    caption: "Where neighbours become friends.",
    image: "/projects/ae-evening-street.webp",
    alt: "Families gathering outdoors in the evening",
  },
  {
    title: "Celebrations",
    caption: "Moments shared, traditions made.",
    image: "/projects/ae-clubhouse.webp",
    alt: "Community celebrations at the clubhouse",
  },
];

const connectionSpaces = [
  {
    title: "Parks",
    desc: "Expansive green central parks designed for morning relaxation, family picnics, and peaceful leisure walks surrounded by curated nature.",
    image: "/projects/js-central-park.webp",
    alt: "Central park green space",
  },
  {
    title: "Courtyards",
    desc: "Intimately landscaped social hubs that foster open conversations, neighborhood gatherings, and quiet moments within safe residential pockets.",
    image: "/projects/ae-park-boulevard.webp",
    alt: "Landscaped courtyard space",
  },
  {
    title: "Walking Trails",
    desc: "Tree-shaded pedestrian pathways and dedicated jogging tracks seamlessly connecting every corner of the township for active daily living.",
    image: "/projects/niv-walkway-1.webp",
    alt: "Tree-lined walking trails",
  },
  {
    title: "Open Greens",
    desc: "Uninterrupted manicured lawns and open spaces providing clean air, recreational freedom, and vibrant natural surroundings for all generations.",
    image: "/projects/ae-avenue.webp",
    alt: "Open green lawn spaces",
  },
  {
    title: "Places Where Community Comes Naturally",
    desc: "Thoughtfully planned common spaces where relationships flourish, children play freely, and everyday interactions turn neighbors into lifelong friends.",
    image: "/projects/js-sco-street.webp",
    alt: "Community gathering spaces",
  },
];

export default function Community() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Preload all slider images on mount so switching is instant without any network lag
  useEffect(() => {
    connectionSpaces.forEach((space) => {
      const img = new Image();
      img.src = space.image;
    });
  }, []);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % connectionSpaces.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <PageShell>
      {/* ── Hero (Same style as /ananta-enclave ProjectHero) ───────────────────── */}
      <section
        className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink isolate"
        style={{
          backgroundImage: "url('/brand/community-hero-banner.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Layered scrims matching ProjectHero */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-ink/40" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 to-transparent" />

        <div className="container-x relative z-10 pt-24 pb-16 sm:py-36 md:py-48 flex flex-col justify-center">
          <SplitTitle
            as="h1"
            text="COMMUNITY"
            className="h-display text-pearl"
          />
          <Reveal delay={0.15}>
            <p className="mt-4 max-w-xl font-body text-lg text-pearl/90 sm:text-xl">
              Where Life Unfolds.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-pearl/75">
              A place finds its meaning in the life lived within it, through the everyday moments, familiar faces and shared spaces that slowly turn a neighbourhood into a community.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#gallery"
                className="btn-saffron"
              >
                Explore Gallery
              </a>
              <Link
                to="/contact"
                className="btn-line border-pearl/40 text-pearl hover:border-saffron hover:text-saffron"
              >
                Get in Touch
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Scroll indicator */}
        <div className="pointer-events-none absolute bottom-7 right-6 hidden items-center gap-3 text-pearl/50 md:flex">
          <span className="font-ui text-[0.58rem] uppercase tracking-[0.3em]">Scroll</span>
          <span className="block h-8 w-px animate-pulse bg-pearl/40" />
        </div>
      </section>

      {/* ── Moments that Matter ────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ivory py-20 sm:py-28 md:py-36">

        {/* ── Decorative background elements ── */}
        {/* Grain texture overlay */}
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.035]" />
        {/* Large faded saffron arc — top-left */}
        <div className="pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full border border-saffron/20 opacity-60" />
        {/* Smaller arc inside it */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-[280px] w-[280px] rounded-full border border-saffron/12 opacity-50" />
        {/* Large faded arc — bottom-right */}
        <div className="pointer-events-none absolute -bottom-48 -right-48 h-[560px] w-[560px] rounded-full border border-saffron/15 opacity-50" />
        {/* Soft warm radial glow — center */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_60%,hsl(var(--sandstone)/0.18),transparent)]" />

        <div className="container-x relative z-10">

          {/* Section header */}
          <div className="max-w-2xl">
            {/* <Reveal>
              <p className="kicker">Moments that matter</p>
            </Reveal> */}
            <SplitTitle
              as="h2"
              text="Life, Every Day"
              className="h-section mt-5 text-charcoal capitalize"
            />
            <Reveal delay={0.12}>
              <p className="mt-5 text-[1rem] leading-[1.85] text-charcoal/65 sm:text-[1.05rem]">
                Communities come alive through the moments people share every day.
              </p>
            </Reveal>
          </div>

          {/* 4-in-a-row Editorial Grid */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 sm:mt-16 md:gap-6 lg:grid-cols-4">
            {moments.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.08}>
                <article className="group relative overflow-hidden rounded-2xl border border-charcoal/8 bg-pearl shadow-[0_4px_24px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:border-saffron/30 hover:shadow-[0_16px_40px_rgba(0,0,0,0.09)]">
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden sm:h-60 md:h-64">
                    <img
                      src={m.image}
                      alt={m.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </div>

                  {/* Caption */}
                  <div className="px-5 py-5">
                    <h3 className="font-display text-[1.05rem] uppercase tracking-[0.07em] text-charcoal sm:text-[1.12rem]">
                      {m.title}
                    </h3>
                    <div className="my-2.5 h-[2px] w-7 rounded-full bg-saffron transition-all duration-500 group-hover:w-12" />
                    <p className="font-body text-[0.85rem] italic leading-relaxed text-charcoal/60">
                      {m.caption}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Spaces that Bring People Together (Auto-slider + Hover Interactive) ─────────────────── */}
      <section className="bg-pearl py-16 sm:py-24 md:py-32">
        <div className="container-x grid gap-10 md:grid-cols-12 md:gap-16 items-center">
          {/* Left Side: Kicker + Headline + Animated Image Slider */}
          <div className="md:col-span-5 flex flex-col justify-between h-full">
            <div>
            
              <SplitTitle
                as="h2"
                text="DESIGNED FOR CONNECTION"
                className="mt-6 font-display text-[1.6rem] sm:text-[2.2rem] md:text-[3rem] leading-[1.12] text-charcoal max-w-md"
              />
              <Reveal delay={0.12}>
                <p className="mt-4 max-w-md text-[0.95rem] sm:text-[1.05rem] leading-[1.8] text-charcoal/75">
                  Thoughtful planning creates more than beautiful spaces. It creates opportunities to meet, gather and belong.
                </p>
              </Reveal>
            </div>

            {/* Vertical Portrait Image Slider with Preloaded & Smooth Framer Motion */}
            <Reveal delay={0.2} className="mt-8 sm:mt-10 flex-1 flex flex-col justify-end">
              <div className="relative overflow-hidden rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-charcoal/5 aspect-[4/5] min-h-[320px] sm:min-h-[380px] md:min-h-[440px] max-h-[440px] bg-charcoal/5">
                {/* Pre-render all images stacked to eliminate any network/blank delay on switch */}
                {connectionSpaces.map((item, idx) => (
                  <motion.img
                    key={item.image}
                    src={item.image}
                    alt={item.alt}
                    initial={false}
                    animate={{
                      opacity: activeIndex === idx ? 1 : 0,
                      scale: activeIndex === idx ? 1 : 1.04,
                      zIndex: activeIndex === idx ? 2 : 1,
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="h-full w-full object-cover absolute inset-0 pointer-events-none"
                  />
                ))}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-saffron z-10" />
              </div>
            </Reveal>
          </div>

          {/* Right Side: Stacked List Items with Hover Active Syncing */}
          <div className="md:col-span-7 space-y-0">
            {connectionSpaces.map((item, i) => {
              const isActive = activeIndex === i;
              return (
                <Reveal key={item.title} delay={i * 0.06}>
                  <div
                    onMouseEnter={() => {
                      setIsHovered(true);
                      setActiveIndex(i);
                    }}
                    onMouseLeave={() => setIsHovered(false)}
                    className={`group flex items-start gap-4 sm:gap-6 border-b py-4.5 sm:py-6 last:border-b-0 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "border-saffron bg-saffron/[0.02] pl-2 rounded-r-xl"
                        : "border-charcoal/10 hover:border-saffron/50"
                    }`}
                  >
                    {/* Circular Icon Badge */}
                    <div
                      className={`flex h-11 w-11 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border transition-all duration-500 ${
                        isActive
                          ? "border-saffron bg-saffron text-pearl shadow-md scale-105"
                          : "border-saffron/40 bg-saffron/[0.04] text-saffron group-hover:border-saffron group-hover:bg-saffron group-hover:text-pearl group-hover:shadow-md"
                      }`}
                    >
                      <span className="font-display text-[1rem] sm:text-[1.15rem] font-medium">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Vertical Separator Line */}
                    <div
                      className={`h-10 sm:h-12 w-px shrink-0 mt-1 transition-colors duration-500 ${
                        isActive ? "bg-saffron" : "bg-saffron/30 group-hover:bg-saffron/70"
                      }`}
                    />

                    {/* Title & Subtext Content */}
                    <div className="flex-1">
                      <h3
                        className={`font-display text-[1.1rem] sm:text-[1.25rem] md:text-[1.4rem] uppercase tracking-[0.08em] transition-colors duration-300 ${
                          isActive ? "text-saffron" : "text-charcoal"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`mt-1 text-[0.85rem] leading-relaxed transition-colors duration-300 sm:mt-1.5 sm:text-[0.9rem] sm:leading-[1.75] ${
                          isActive ? "text-charcoal/90 font-normal" : "text-charcoal/70 group-hover:text-charcoal/90"
                        }`}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Designed With Nature (Option 1: Full-Width Cinematic Drone Section) ─────────────────── */}
      <section className="relative overflow-hidden py-24 sm:py-32 md:py-44 text-pearl">
        {/* Full-bleed Drone Aerial Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/projects/niv-aerial.webp"
            alt="Aerial drone view of green township landscape"
            className="h-full w-full object-cover object-center scale-105 transition-transform duration-1000 hover:scale-100"
          />
          {/* Multi-layered Vignette & Dark Gradient Overlay for optimal legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/60 to-charcoal/80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,hsl(var(--charcoal)/0.7)_100%)]" />
        </div>

        <div className="container-x relative z-10">
          {/* Section Header */}
          <div className="max-w-3xl">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-saffron" />
                <p className="font-ui text-[0.7rem] sm:text-[0.75rem] font-semibold tracking-[0.32em] text-saffron uppercase">
                  DESIGNED WITH NATURE
                </p>
              </div>
            </Reveal>

            <SplitTitle
              as="h2"
              text="NATURE, WOVEN INTO EVERYDAY LIFE"
              className="mt-5 font-display text-[1.8rem] sm:text-[2.6rem] md:text-[3.6rem] leading-[1.1] text-pearl"
            />

            <Reveal delay={0.15}>
              <p className="mt-5 max-w-xl text-[1rem] sm:text-[1.15rem] leading-relaxed text-pearl/80 font-body italic">
                A community where nature isn't just preserved, but experienced.
              </p>
            </Reveal>
          </div>

          {/* 4 Glassmorphism Feature Badges Grid */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                title: "Tree-lined streets",
                subtitle: "Shaded avenues bringing natural beauty to every morning walk.",
              },
              {
                title: "Open landscapes",
                subtitle: "Expansive green views and open skies right outside your home.",
              },
              {
                title: "Walking paths",
                subtitle: "Dedicated pedestrian trails winding seamlessly through nature.",
              },
              {
                title: "Quiet places to pause",
                subtitle: "Peaceful seating nooks and lush corners designed for reflection.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={0.2 + index * 0.08} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-pearl/15 bg-pearl/10 p-6 sm:p-7 backdrop-blur-md transition-all duration-500 hover:border-saffron/60 hover:bg-pearl/15 hover:-translate-y-1">
                  <div className="mb-4 h-[2px] w-8 shrink-0 rounded-full bg-saffron transition-all duration-500 group-hover:w-14" />
                  <h3 className="font-display text-[1.1rem] sm:text-[1.2rem] uppercase tracking-[0.06em] text-pearl min-h-[3.2rem] flex items-center">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.85rem] sm:text-[0.9rem] leading-relaxed text-pearl/70 group-hover:text-pearl/90 transition-colors duration-300 flex-1">
                    {item.subtitle}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Growing Together (Exact Design Reference Replica) ─────────────────── */}
      <section className="relative overflow-hidden border-t border-charcoal/8 bg-ivory/60 py-20 sm:py-28 md:py-36">
        {/* Subtle grain texture */}
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.03]" />

        <div className="container-x relative z-10 grid gap-12 lg:grid-cols-12 lg:gap-8 items-start">
          {/* Left Column: Fixed Header Text + Villa Watermark Background */}
          <div className="lg:col-span-5 flex flex-col center items-start h-full relative lg:sticky lg:top-32">
            <div>
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-bronze/60" />
                  <p className="font-ui text-[0.72rem] font-semibold tracking-[0.3em] text-bronze uppercase">
                    OUR JOURNEY
                  </p>
                  <span className="h-px w-8 bg-bronze/60" />
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h2 className="mt-6 font-display text-[1.8rem] sm:text-[2.6rem] md:text-[3.2rem] leading-[1.12] text-charcoal uppercase">
                  A COMMUNITY THAT GROWS <span className="text-saffron">WITH TIME</span>
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="my-5 h-[2px] w-10 rounded-full bg-saffron" />
              </Reveal>

              <Reveal delay={0.16}>
                <p className="max-w-md text-[0.95rem] sm:text-[1.05rem] leading-[1.85] text-charcoal/70">
                  From the roots we plant today to the legacies we build for tomorrow—every step is mindful, every space is meaningful, and every community is forever.
                </p>
              </Reveal>
            </div>

            {/* Bottom Left Faded Villa Watermark with Concentric Arc Lines */}
            <Reveal delay={0.24} className="mt-12 lg:mt-16 relative overflow-hidden rounded-2xl">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden opacity-40 mix-blend-multiply transition-opacity duration-700 hover:opacity-60">
                <img
                  src="/projects/ae-home-02.webp"
                  alt="ADC Villa Architecture"
                  className="h-full w-full object-cover object-center"
                />
                {/* Vignette fade to blend into ivory bg */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ivory via-transparent to-ivory" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ivory via-transparent to-ivory" />
              </div>
              {/* Concentric Golden Arc Overlays */}
              <div className="pointer-events-none absolute -left-16 -bottom-16 h-64 w-64 rounded-full border border-saffron/25" />
              <div className="pointer-events-none absolute -left-8 -bottom-8 h-48 w-48 rounded-full border border-saffron/20" />
            </Reveal>
          </div>

          {/* Right Column: Center Timeline Line & Stacked Horizontal Cards */}
          <div className="lg:col-span-7 relative pl-0 sm:pl-10 lg:pl-12">
            {/* Center Vertical Saffron Timeline Line */}
            <span className="hidden sm:block absolute left-[26px] top-6 h-[calc(100%-48px)] w-[2px] -translate-x-1/2 bg-saffron/80 shadow-[0_0_8px_rgba(226,115,22,0.3)]" />

            <div className="space-y-6 sm:space-y-8">
              {[
                {
                  step: "01",
                  title: "TREES GROW TALLER",
                  body: "Saplings planted with care mature into lush green canopies, providing shade, fresh air, and enduring natural beauty for generations.",
                  image: "/projects/ae-park-boulevard.webp",
                  alt: "Lush mature trees in community boulevard",
                  icon: Tree,
                },
                {
                  step: "02",
                  title: "FAMILIES GROW TOGETHER",
                  body: "Families take their first steps in safe parks, grow up on friendly streets, and build cherished family memories in places built to last.",
                  image: "/projects/ae-home-01.webp",
                  alt: "Family homes and peaceful neighborhoods",
                  icon: UsersThree,
                },
                {
                  step: "03",
                  title: "FRIENDSHIPS DEEPEN",
                  body: "Vibrant neighborhoods create countless moments that turn neighbors into lifelong friends and communities into extended families.",
                  image: "/projects/ae-evening-street.webp",
                  alt: "Evening street gatherings and friendships",
                  icon: Handshake,
                },
                {
                  step: "04",
                  title: "NEW MEMORIES ARE MADE",
                  body: "From festive celebrations to quiet morning walks, every passing year writes another chapter in the rich legacy of ADC communities.",
                  image: "/projects/js-amphitheatre.webp",
                  alt: "Community amphitheatre celebrations",
                  icon: HouseLine,
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="relative flex items-center gap-4 sm:gap-6">
                    {/* Timeline Node Badge with Number */}
                    <span className="hidden sm:flex absolute -left-[26px] top-1/2 z-10 h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-saffron/60 bg-pearl font-display text-[0.85rem] font-semibold text-saffron shadow-sm">
                      {item.step}
                    </span>

                    {/* Horizontal Card matching reference design */}
                    <Reveal delay={index * 0.08} className="w-full">
                      <div className="group relative overflow-hidden rounded-2xl border border-charcoal/8 bg-pearl p-4 sm:p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-500 hover:-translate-y-1 hover:border-saffron/40 hover:shadow-[0_12px_32px_rgba(200,120,40,0.08)]">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 sm:gap-4.5">
                          {/* Left Inside Image */}
                          <div className="relative h-40 sm:h-36 w-full sm:w-48 shrink-0 overflow-hidden rounded-xl">
                            <img
                              src={item.image}
                              alt={item.alt}
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                            />
                          </div>

                          {/* Right Inside Content */}
                          <div className="flex-1">
                            <div className="flex items-center gap-2.5">
                              {/* Icon Badge */}
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-saffron/30 bg-saffron/[0.06] text-saffron transition-colors duration-500 group-hover:bg-saffron group-hover:text-pearl">
                                <Icon size={18} weight="duotone" />
                              </div>
                              {/* Title */}
                              <h3 className="font-display text-[1.05rem] sm:text-[1.18rem] uppercase tracking-[0.06em] text-charcoal">
                                {item.title}
                              </h3>
                            </div>

                            {/* Underline Bar */}
                            <div className="my-2 h-[2px] w-7 rounded-full bg-saffron transition-all duration-500 group-hover:w-12" />

                            {/* Descriptive Text */}
                            <p className="text-[0.84rem] sm:text-[0.88rem] leading-relaxed text-charcoal/70 group-hover:text-charcoal/90 transition-colors duration-300">
                              {item.body}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
