import { useState, useCallback, useEffect } from "react";
import PageShell from "@/components/PageShell";
import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import Img from "@/components/Img";
import Lightbox from "@/components/Lightbox";
import MagneticButton from "@/components/MagneticButton";
import { Link } from "react-router-dom";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";

/**
 * Our Community — /our-community route.
 */

const communityGallery = [
  { src: "/projects/life-at-adc/lifeatadc1.png", alt: "Life at ADC Community 1" },
  { src: "/projects/life-at-adc/lifeatadc2.png", alt: "Life at ADC Community 2" },
  { src: "/projects/life-at-adc/lifeatadc3.png", alt: "Life at ADC Community 3" },
  { src: "/projects/life-at-adc/lifeatadc4.png", alt: "Life at ADC Community 4" },
  { src: "/projects/life-at-adc/lifeatadc5.png", alt: "Life at ADC Community 5" },
  { src: "/projects/life-at-adc/lifeatadc6.png", alt: "Life at ADC Community 6" },
  { src: "/projects/life-at-adc/lifeatadc7.png", alt: "Life at ADC Community 7" },
  { src: "/projects/life-at-adc/lifeatadc8.png", alt: "Life at ADC Community 8" },
  { src: "/projects/life-at-adc/lifeatadc9.png", alt: "Life at ADC Community 9" },
  { src: "/projects/life-at-adc/lifeatadc10.png", alt: "Life at ADC Community 10" },
  { src: "/projects/life-at-adc/lifeatadc11.png", alt: "Life at ADC Community 11" },
  { src: "/projects/life-at-adc/lifeatadc12.png", alt: "Life at ADC Community 12" },
  { src: "/projects/life-at-adc/lifeatadc13.png", alt: "Life at ADC Community 13" },
  { src: "/projects/life-at-adc/lifeatadc14.png", alt: "Life at ADC Community 14" },
];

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

export default function OurCommunity() {
  const [openSrc, setOpenSrc] = useState<string | null>(null);

  return (
    <PageShell>
      {/* ── Hero (Same style as /ananta-enclave ProjectHero) ───────────────────── */}
      <section
        className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink isolate bg-cover bg-center bg-no-repeat bg-[url('/brand/hero/life-at-ADC-mobile-hero.webp')] sm:bg-[url('/brand/hero/life-at-ADC-hero.jpg')]"
      >
        {/* Layered scrims matching ProjectHero */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-ink/40" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 to-transparent" />

        <div className="container-x relative z-10 pt-24 pb-16 sm:py-36 md:py-48 flex flex-col justify-center">
          <SplitTitle
            as="h1"
            text="LIFE AT ADC"
            className="h-display text-pearl"
          />
          <Reveal delay={0.15}>
            <p className="mt-4 max-w-xl font-body text-lg text-pearl/90 sm:text-xl">
              Where Life Unfolds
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

      {/* ── Planned Around Nature ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ivory py-24 md:py-32">
        <div className="container-x grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-7 md:-ml-[50px]">
            <Reveal>
              <div className="relative overflow-hidden rounded-[24px] shadow-lg">
                <Img
                  src="/projects/life-at-adc/lifeatadc-card.png"
                  alt="Landscaped walkway and community green space"
                  className="aspect-[16/11] w-full rounded-[24px] overflow-hidden [&>img]:rounded-[24px]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent p-3 pt-6 text-center pointer-events-none">
                  <p className="font-ui text-[0.68rem] font-light tracking-wide text-pearl/90 drop-shadow-sm">
                    These photographs capture actual events and experiences across ADC communities and spaces.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-5 md:-ml-16">
            <div className="relative bg-pearl p-8 md:p-11 rounded-[24px] md:rounded-[28px] overflow-hidden border border-charcoal/8 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
              <SplitTitle as="h2" text="A SENSE OF BELONGING" className="h-section text-charcoal" />
              <div className="mt-6 space-y-5">
                <Reveal delay={0.08}>
                  <p className="text-[1.02rem] leading-[1.85] text-charcoal/72">
                    A community begins to feel like home when people begin to know one another.
                  </p>
                </Reveal>
                <Reveal delay={0.16}>
                  <p className="text-[1.02rem] leading-[1.85] text-charcoal/72">
                    Children grow up together. Neighbours become familiar faces. Shared spaces become places to meet, talk and spend time.
                  </p>
                </Reveal>
                <Reveal delay={0.24}>
                  <p className="text-[1.02rem] leading-[1.85] text-charcoal/72">
                    Over the years, these everyday connections create something that cannot simply be planned into a masterplan: a genuine sense of belonging.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Gallery Section ────────────────────────────────────────────────── */}
      <section id="gallery" className="bg-white py-24 md:py-32 border-t border-charcoal/8 scroll-mt-24">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="kicker justify-center">GALLERY</p>
            </Reveal>
            <SplitTitle as="h2" text="LIFE, EVERY DAY" className="h-section mt-4 text-charcoal" />
            <Reveal delay={0.15}>
              <p className="mx-auto mt-5 max-w-2xl text-[0.98rem] leading-[1.8] text-charcoal/65">
                The character of a community is shaped by the moments people share every day. From morning walks and evenings outdoors to celebrations, conversations and time spent together, these experiences bring a neighbourhood to life.
              </p>
            </Reveal>
          </div>

          <GalleryCarousel items={communityGallery} onOpen={setOpenSrc} />
          <Reveal delay={0.2}>
            <p className="mt-8 text-center font-ui text-[0.88rem] font-light text-charcoal/50 tracking-wide">
              These photographs capture actual events and experiences across ADC communities and spaces.
            </p>
          </Reveal>
        </div>
        <Lightbox src={openSrc} alt="Community Gallery Image" onClose={() => setOpenSrc(null)} />
      </section>

      {/* ── Close — THE STORY CONTINUES ────────────────────────────────────── */}
      <section className="relative overflow-hidden border-t border-charcoal/8 bg-ivory py-28 md:py-40 text-center">
        {/* Left Side Architectural Faded Project Background */}
        <div className="hidden sm:block pointer-events-none absolute left-0 bottom-0 top-0 w-1/3 opacity-25 mix-blend-multiply filter sepia-[0.2]">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-ivory/60 to-ivory z-10" />
          <img
            src="/projects/ae-home-01.webp"
            alt="ADC Architecture"
            className="h-full w-full object-cover object-left"
          />
        </div>

        {/* Right Side Landscape Faded Background */}
        <div className="hidden sm:block pointer-events-none absolute right-0 bottom-0 top-0 w-1/3 opacity-25 mix-blend-multiply filter sepia-[0.2]">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-ivory/60 to-ivory z-10" />
          <img
            src="/projects/ae-park-boulevard.webp"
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
            text="FIND YOUR PLACE WITH ADC"
            className="h-display mx-auto max-w-7xl text-charcoal"
          />

          <Reveal delay={0.2}>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-[1.85] text-charcoal/72">
              A meaningful community begins with the right place to call home. Connect with us to learn more about ADC and our developments.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
              <MagneticButton to="/contact" variant="saffron">
                Get in Touch
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
