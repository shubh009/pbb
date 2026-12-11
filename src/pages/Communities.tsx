import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import PageShell from "@/components/PageShell";
import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import Lightbox from "@/components/Lightbox";
import Img from "@/components/Img";
import { pastDevelopments } from "@/lib/projects";
import { Buildings, Tree, HouseLine, Handshake, CaretLeft, CaretRight } from "@phosphor-icons/react";
import MagneticButton from "@/components/MagneticButton";

/**
 * Communities — /communities route listing delivered communities and past developments.
 */
export default function Communities() {
  return (
    <PageShell>
      {/* ── Hero Banner ─────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden mt-[60px] min-h-[450px] sm:min-h-[360px] pb-36 pt-44 sm:pb-32 sm:pt-48 md:pb-40 md:pt-60 bg-cover bg-center bg-no-repeat bg-[url('/brand/hero/delivered-communities-mobile-hero.webp')] sm:bg-[url('/brand/hero/delivered-communities.jpg')]"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/40 to-charcoal/80" />

        <div className="container-x relative z-10">
          {/* <Reveal>
            <p className="font-ui text-[0.68rem] font-semibold tracking-[0.34em] text-saffron uppercase">
              DELIVERED COMMUNITIES
            </p>
          </Reveal> */}
          <SplitTitle
            as="h1"
            text="DELIVERED COMMUNITIES"
            className="h-display mt-5 max-w-3xl text-pearl"
          />
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-pearl/85 sm:mt-8 sm:text-xl">
              Over the years, every community has reflected ADC's commitment to thoughtful planning, quality craftsmanship and lasting relationships.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Delivered Communities — Featured Project Panels */}
      <section className="overflow-hidden bg-ivory py-24 md:py-36">
        <div className="container-x">
          <div className="flex flex-col gap-20 md:gap-32">
            {[
              {
                name: "GOLF LINK COLONY",
                tagline: "Where the Journey Began",
                body: "Acquired in 1999, Golf Link Colony marked an early chapter in ADC’s journey. Spread across more than 50 acres, the development grew into an established residential community now home to approximately 250 to 300 families.",
                badge: "1999 → The Beginning",
                image: "/projects/delivered-communities/golf-link-colony.jpg",
                alt: "Golf Link Colony residential township",
              },
              {
                name: "GOLF LINK APARTMENTS",
                tagline: "A New Way of Living for Ludhiana",
                body: "Completed in 2007, Golf Link Apartments was one of the early high-rise residential communities on Hambran Road, introducing spacious, thoughtfully planned apartment living to the city with three-side open homes.",
                badge: "134 Families → A Thriving Community",
                image: "/projects/delivered-communities/golf-link-apartments.jpg",
                alt: "Golf Link Apartments high-rise living",
              },
              {
                name: "LUDHIANA GREENS",
                tagline: "A Community Designed to Grow",
                body: "Launched in 2011, Ludhiana Greens was planned as a peaceful plotted community spread across approximately 10 acres on Hambran Road, with wide roads, landscaped spaces and ready infrastructure.",
                badge: "115 Plots → Delivered",
                image: "/projects/delivered-communities/ludhiana-greens.jpg",
                alt: "Ludhiana Greens plotted community",
              },
            ].map((item, index) => (
              <DeliveredPanel key={item.name} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Interactive Project Gallery Section (Matching ProjectPage.tsx) ─────────────────── */}
      <CommunitiesGallerySection />

      {/* close — THE NEXT CHAPTER */}
      <section className="relative overflow-hidden border-t border-charcoal/8 bg-ivory py-28 md:py-40 text-center">
        {/* Left Side Architectural Faded Project Background */}
        <div className="hidden sm:block pointer-events-none absolute left-0 bottom-0 top-0 w-1/3 opacity-25 mix-blend-multiply filter sepia-[0.2]">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-ivory/60 to-ivory z-10" />
          <img
            src="/projects/delivered-communities/delivered-communities-1.jpg"
            alt="ADC Architecture"
            className="h-full w-full object-cover object-left"
          />
        </div>

        {/* Right Side Landscape Faded Background */}
        <div className="hidden sm:block pointer-events-none absolute right-0 bottom-0 top-0 w-1/3 opacity-25 mix-blend-multiply filter sepia-[0.2]">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-ivory/60 to-ivory z-10" />
          <img
            src="/projects/delivered-communities/delivered-communities-2.jpg"
            alt="ADC Landscape"
            className="h-full w-full object-cover object-right"
          />
        </div>

        {/* Decorative Golden Arc Overlay Lines */}
        <div className="pointer-events-none absolute -left-28 top-1/2 h-[350px] w-[350px] sm:h-[520px] sm:w-[520px] -translate-y-1/2 rounded-full border border-saffron/20 opacity-60" />
        <div className="pointer-events-none absolute -right-28 bottom-0 h-[300px] w-[300px] sm:h-[440px] sm:w-[440px] rounded-full border border-saffron/15 opacity-50" />

        <div className="container-x relative z-20">
          <SplitTitle
            as="h2"
            text="THE NEXT CHAPTER"
            className="h-display mx-auto max-w-5xl text-charcoal sm:whitespace-nowrap"
          />

          <Reveal delay={0.2}>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-[1.85] text-charcoal/72">
              Discover the new communities ADC is creating, thoughtfully shaped around the way people want to live.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
              <MagneticButton to="/nivasa" variant="saffron">
                Explore Projects →
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}

const galleryImages = [
  { src: "/projects/delivered-communities/golf-link-colony.jpg", alt: "Golf Link Colony" },
  { src: "/projects/delivered-communities/golf-link-apartments.jpg", alt: "Golf Link Apartments" },
  { src: "/projects/delivered-communities/delivered-communities-1.jpg", alt: "Delivered Communities Overview 1" },
  { src: "/projects/delivered-communities/delivered-communities-2.jpg", alt: "Delivered Communities Overview 2" },
  { src: "/projects/delivered-communities/delivered-communities-3.jpg", alt: "Delivered Communities Overview 3" },
  { src: "/projects/delivered-communities/delivered-communities-4.jpg", alt: "Delivered Communities Overview 4" },
  { src: "/projects/delivered-communities/delivered-communities-5.jpg", alt: "Delivered Communities Overview 5" },
];

type DeliveredItem = {
  name: string;
  tagline: string;
  body: string;
  badge: string;
  image?: string;
  alt: string;
};

function DeliveredPanel({ item, index }: { item: DeliveredItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  const flip = index % 2 === 1;

  if (!item.image) {
    return (
      <div ref={ref} className="group relative rounded-2xl border border-charcoal/8 bg-pearl/60 p-8 sm:p-12">
        <div className="max-w-2xl">
          <span className="inline-block bg-bronze/10 px-4 py-1.5 font-ui text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-bronze rounded-full">
            {item.badge}
          </span>
          <SplitTitle as="h3" text={item.name} className="mt-4 font-display text-[1.9rem] uppercase leading-[1.05] tracking-[0.04em] text-charcoal md:text-[2.3rem]" />
          <Reveal delay={0.1}>
            <p className="mt-2 font-body text-[1.05rem] italic text-bronze">{item.tagline}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.8] text-charcoal/70">
              {item.body}
            </p>
          </Reveal>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className="group relative">
      <div className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
        <div
          className={`relative block overflow-hidden rounded-2xl md:col-span-8 ${
            flip ? "md:order-2 md:-mr-6 lg:-mr-16" : "md:-ml-6 lg:-ml-16"
          }`}
        >
          <motion.div style={{ y }} className="-my-[6%]">
            <Img
              src={item.image}
              alt={item.alt}
              className="aspect-[16/10] w-full rounded-2xl [&>img]:rounded-2xl [&>img]:transition-transform [&>img]:[transition-duration:1.6s] [&>img]:ease-out group-hover:[&>img]:scale-[1.03]"
            />
          </motion.div>
          <span
            className={`absolute top-6 bg-pearl/95 px-5 py-2 font-ui text-[0.56rem] font-semibold uppercase tracking-[0.26em] text-bronze ${
              flip ? "right-0 rounded-l-lg" : "left-0 rounded-r-lg"
            }`}
          >
            {item.badge}
          </span>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent p-3 pt-6 text-center pointer-events-none">
            <p className="font-ui text-[0.68rem] font-light tracking-wide text-pearl/90 drop-shadow-sm">
              {item.name === "LUDHIANA GREENS"
                ? "Representative image for illustrative purposes only. It may not reflect the actual project or development."
                : "These are actual photographs of the project site."}
            </p>
          </div>
        </div>

        <div className={`md:col-span-4 ${flip ? "md:order-1 md:pr-10" : "md:pl-10"}`}>
          <SplitTitle as="h3" text={item.name} className="mt-3 font-display text-[1.9rem] uppercase leading-[1.05] tracking-[0.04em] text-charcoal md:text-[2.3rem]" />
          <Reveal delay={0.1}>
            <p className="mt-4 font-body text-[1.05rem] italic text-bronze">{item.tagline}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-sm text-[0.98rem] leading-[1.8] text-charcoal/70">
              {item.body}
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function CommunitiesGallerySection() {
  const [openSrc, setOpenSrc] = useState<string | null>(null);

  return (
    <section className="border-t border-charcoal/8 bg-pearl py-24 md:py-32">
      <div className="container-x text-center mb-14">
          <SplitTitle as="h2" text="A Closer Look" className="h-section text-charcoal" />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-4xl text-lg leading-[1.85] text-charcoal/72">
              Spaces, landscapes and details that reflect how these communities have grown over time.
            </p>
          </Reveal>
        </div>
        <div className="container-x">
          <GalleryCarousel items={galleryImages} onOpen={setOpenSrc} />
          <Reveal delay={0.2}>
            <p className="mt-8 text-center font-ui text-[0.88rem] font-light text-charcoal/50 tracking-wide">
              These are actual photographs of the project site.
            </p>
          </Reveal>
      </div>
      <Lightbox src={openSrc} alt="Community Gallery Image" onClose={() => setOpenSrc(null)} />
    </section>
  );
}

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
      className="mt-14 md:mt-20"
      role="region"
      aria-roledescription="carousel"
      aria-label="Community gallery"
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
                className="min-w-0 shrink-0 grow-0 basis-full px-2 sm:basis-[85%] sm:px-3 lg:basis-[72%] lg:px-4"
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
                  <img
                    src={g.src}
                    alt={g.alt}
                    className="aspect-[16/10] w-full object-cover rounded-[20px]"
                  />
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-6 md:mt-10">
        <button
          onClick={scrollPrev}
          aria-label="Previous image"
          className="text-charcoal/50 transition-colors duration-300 hover:text-saffron"
        >
          <CaretLeft size={22} weight="light" />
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
          <CaretRight size={22} weight="light" />
        </button>
      </div>
    </div>
  );
}
