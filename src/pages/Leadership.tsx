import { useState, useRef, useEffect } from "react";
import { UsersThree, Buildings, Heart, Plant, Quotes, Gear, TrendUp, HouseLine, ArrowRight, CaretLeft, CaretRight } from "@phosphor-icons/react";
import PageShell from "@/components/PageShell";
import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";
import { site } from "@/lib/site.config";
import { cn } from "@/lib/utils";

/**
 * Leadership: a founder's note (drafted from company records for client
 * review) and the leadership team — names, roles and bios verbatim.
 */

const leaders = [
  /* {
    name: "S. Harkinder Singh",
    role: "Group CEO",
    bio: "Provides strategic direction across ADC, overseeing land acquisition, long-term planning and the successful delivery of every development",
    image: "/team/harkinder-singh.jpg",
    focus: "35%",
  }, */
  {
    name: "Harpartap Singh",
    role: "PROJECT OPERATIONS HEAD",
    bio: "Leads site coordination and project operations, ensuring smooth execution across teams.",
    image: "",
    focus: "20%",
  },
  {
    name: "Udaypartap Singh",
    role: "DEVELOPMENT & BRAND HEAD",
    bio: "Oversees project development, execution, sales and brand initiatives.",
    image: "/team/uday-partap-singh.jpg",
    focus: "18%",
  },
  {
    name: "Ajay Partap Singh",
    role: "OPERATIONS & FINANCE HEAD",
    bio: "Leads financial management, internal operations and process improvements.",
    image: "/team/ajay-partap-singh.jpg",
    focus: "18%",
  },
  {
    name: "Harmeet Singh",
    role: "PROJECT HEAD",
    bio: "Leads the planning, sales and execution of Ananta Enclave, Nivasa by Ananta and Ananta Street.",
    image: "/team/harmeet-singh.jpg",
    focus: "18%",
  },
  {
    name: "Vikramjit Singh",
    role: "PROJECT HEAD",
    bio: "Leads the planning, sales and execution of Vaishali Homes and Jansukh.",
    image: "",
    focus: "20%",
  },
];

const teamCards = [
  {
    num: "01",
    name: "HARPARTAP SINGH",
    role: "PROJECT OPERATIONS HEAD",
    bio: "Leads site coordination and project operations, ensuring smooth execution across teams.",
    image: "",
    icon: Gear,
  },
  {
    num: "02",
    name: "UDAYPARTAP SINGH",
    role: "DEVELOPMENT & BRAND HEAD",
    bio: "Oversees project development, execution, sales and brand initiatives.",
    image: "/team/uday-partap-singh.jpg",
    objectPosition: "50% 0%",
    icon: Buildings,
  },
  {
    num: "03",
    name: "AJAY PARTAP SINGH",
    role: "OPERATIONS & FINANCE HEAD",
    bio: "Leads financial management, internal operations and process improvements.",
    image: "/team/ajay-partap-singh.jpg",
    objectPosition: "50% 15%",
    icon: TrendUp,
  },
  {
    num: "04",
    name: "HARMEET SINGH",
    role: "PROJECT HEAD",
    bio: "Leads the planning, sales and execution of Ananta Enclave, Nivasa by Ananta and Ananta Street.",
    image: "/team/harmeet-singh.jpg",
    objectPosition: "50% 0%",
    icon: UsersThree,
  },
  {
    num: "05",
    name: "VIKRAMJIT SINGH",
    role: "PROJECT HEAD",
    bio: "Leads the planning, sales and execution of Vaishali Homes and Jansukh.",
    image: "",
    icon: HouseLine,
  },
];

/**
 * Leadership portrait. Falls back to an initial monogram when no photo is
 * set, or if the photo fails to load — so the grid always reads as intentional.
 */
function LeaderPortrait({ name, image, focus }: { name: string; image: string; focus: string }) {
  const [failed, setFailed] = useState(false);
  const showImage = image !== "" && !failed;

  return (
    <div className="relative flex aspect-[4/5] items-end overflow-hidden bg-gradient-to-b from-sandstone/50 to-sandstone/20 transition-colors duration-700 group-hover:from-sandstone/60">
      {showImage ? (
        <img
          src={image}
          alt={name}
          onError={() => setFailed(true)}
          style={{ objectPosition: `50% ${focus}` }}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          loading="lazy"
        />
      ) : (
        <>
          <span className="grain pointer-events-none absolute inset-0 opacity-[0.05]" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[58%] font-display text-[5.5rem] uppercase leading-none text-bronze/25 transition-all duration-700 group-hover:text-bronze/40">
            {name.replace(/^S\.\s/, "").charAt(0)}
          </span>
        </>
      )}
      <span className="relative m-6 h-px w-10 bg-saffron transition-all duration-700 group-hover:w-16" />
    </div>
  );
}

export default function Leadership() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const isDesktop = window.innerWidth >= 1024;
    const cardWidth = isDesktop
      ? scrollRef.current.clientWidth / 4
      : scrollRef.current.clientWidth;
    const amount = direction === "left" ? -cardWidth : cardWidth;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <PageShell>
      {/* hero */}
      {/* hero */}
      <section
        className="relative w-full mt-[65px] min-h-[450px] sm:min-h-[360px] pb-36 pt-44 sm:pb-36 sm:pt-48 md:pb-44 md:pt-56 overflow-hidden bg-cover bg-center bg-no-repeat bg-[url('/brand/hero/Leadership-mobile-hero.webp')] sm:bg-[url('/brand/hero/Leadership.jpg')]"
      >
        {/* Dark gradient overlay for text legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/80" />

        <div className="container-x relative z-10 pb-8 sm:pb-12">
          <SplitTitle as="h1" text="OUR LEADERSHIP" className="h-display mt-6 text-pearl" />
          <Reveal delay={0.2}>
            <p className="mt-6 font-body text-lg  leading-relaxed text-pearl/80 sm:mt-8 sm:text-xl max-w-2xl">
              Guided by experience, rooted in values and committed to long-term vision.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Founder's Note — Floating White Container Card Overlapping Hero (1:1 Reference Screenshot Layout) */}
      <section className="relative z-20 -mt-16 sm:-mt-24 md:-mt-28">
        <div className="container-x">
          <div className="rounded-t-[32px] sm:rounded-t-[40px] bg-white border-t border-charcoal/8 px-6 pt-12 pb-16 sm:px-12 sm:pt-16 sm:pb-24 lg:px-16 shadow-[0_-20px_50px_rgba(0,0,0,0.06)] relative overflow-hidden">
            
            <div className="relative z-10 w-full">
              
              {/* Founder's Note Letter */}
              <div>
                <h2 className="h-display text-charcoal flex flex-col">
                  <span>A Message From</span>
                  <span>The Founder</span>
                </h2>

                {/* Letter Paragraphs */}
                <Reveal delay={0.1}>
                  <div className="mt-8 space-y-5 text-lg leading-[1.85] text-charcoal/72">
                    <p>
                      Our journey began in 2001 with Golf Link Colony, built on a simple belief that we could create something meaningful on the land we knew so well, something families could truly call their own.
                    </p>
                    <p>
                      Over the years, that belief has grown into a responsibility to build with honesty, care and respect for the people who place their trust in us.
                    </p>
                    <p>
                      I have had the privilege of watching our projects become homes, neighbourhoods and communities. Seeing that journey unfold is what makes it truly meaningful.
                    </p>
                    <p>
                      Our hope is that what we build is remembered not for its scale, but for the trust it carried, and that the generations who follow will find it worthy of their own.
                    </p>
                  </div>
                </Reveal>

                {/* Clean Sign-off */}
                <Reveal delay={0.25}>
                  <div className="mt-10 pt-6 border-t border-charcoal/15 max-w-md">
                    <p className="font-display text-[1.1rem] sm:text-[1.25rem] uppercase tracking-[0.1em] text-charcoal font-semibold">
                      S. Harkinder Singh Grewal
                    </p>
                    <p className="mt-1 font-ui text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-saffron">
                      FOUNDER & GROUP CEO
                    </p>
                  </div>
                </Reveal>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* OUR LEADERSHIP — 3-Card Carousel on Desktop (1 Card Scroll) + Hidden Scrollbar Touch Swipe on Mobile */}
      {/* <section className="bg-white py-20 sm:py-28 border-t border-charcoal/8 overflow-hidden">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="max-w-3xl">
              <SplitTitle
                as="h2"
                text="Meet Our Leaders"
                className="h-display mt-6 text-charcoal"
              />
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl text-lg leading-[1.85] text-charcoal/72">
                  ADC communities are shaped by people who believe in thoughtful decisions, strong relationships and a long-term vision.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <div className="flex items-center gap-3 self-end md:self-auto pb-1">
                <button
                  onClick={() => scroll("left")}
                  disabled={!canScrollLeft}
                  aria-label="Previous leadership card"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 bg-pearl text-charcoal shadow-sm transition-all duration-300 hover:border-saffron hover:bg-saffron hover:text-pearl active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <CaretLeft size={20} weight="bold" />
                </button>
                <button
                  onClick={() => scroll("right")}
                  disabled={!canScrollRight}
                  aria-label="Next leadership card"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 bg-pearl text-charcoal shadow-sm transition-all duration-300 hover:border-saffron hover:bg-saffron hover:text-pearl active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <CaretRight size={20} weight="bold" />
                </button>
              </div>
            </Reveal>
          </div>

          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className="flex gap-8 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 pt-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {teamCards.map((c, i) => {
              const isActive = activeCard === c.name;
              return (
                <div
                  key={c.name}
                  className="w-[calc(100%-30px)] shrink-0 sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)] snap-start"
                >
                  <Reveal delay={i * 0.06} className="w-full h-full">
                    <article
                      onClick={() => setActiveCard((prev) => (prev === c.name ? null : c.name))}
                      className={cn(
                        "group relative flex flex-col h-[420px] sm:h-[450px] w-full overflow-hidden rounded-2xl border-4 border-white bg-[#1A1D24] transition-all duration-500 hover:-translate-y-1.5 [will-change:transform] cursor-pointer",
                        isActive && "-translate-y-1.5"
                      )}
                    >
                      <div className="absolute inset-0 h-full w-full overflow-hidden bg-[#1E2229]">
                        {c.image ? (
                          <img
                            src={c.image}
                            alt={c.name}
                            style={{ objectPosition: c.objectPosition || "50% 15%" }}
                            className={cn(
                              "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105",
                              isActive && "scale-105"
                            )}
                          />
                        ) : (
                          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2A2E38] to-[#121419] pb-24">
                            <span className="grain pointer-events-none absolute inset-0 opacity-[0.05]" />
                            <div className={cn(
                              "flex h-24 w-24 items-center justify-center rounded-full border-2 border-saffron/40 bg-gradient-to-br from-saffron/30 via-charcoal/80 to-charcoal shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:border-saffron",
                              isActive && "scale-110 border-saffron"
                            )}>
                              <span className="font-display text-4xl font-bold uppercase tracking-wider text-saffron drop-shadow-md">
                                {c.name.trim().charAt(0)}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className={cn(
                        "pointer-events-none absolute inset-x-0 bottom-0 top-1/3 bg-gradient-to-t from-[#0F1115] via-[#0F1115]/85 to-transparent transition-opacity duration-500 group-hover:opacity-95",
                        isActive && "opacity-95"
                      )} />

                      <div className="relative mt-auto flex flex-col justify-end p-6 sm:p-7 z-10">
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-xl sm:text-2xl uppercase tracking-[0.04em] text-pearl font-bold drop-shadow-sm">
                            {c.name}
                          </h3>
                        </div>

                        <p className="mt-1 font-ui text-[0.68rem] uppercase tracking-[0.22em] font-semibold text-saffron">
                          {c.role}
                        </p>

                        <div className={cn(
                          "grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mt-3",
                          isActive && "grid-rows-[1fr] opacity-100 mt-3"
                        )}>
                          <div className="overflow-hidden">
                            <p className="text-xs sm:text-[0.84rem] leading-relaxed text-pearl/80">
                              {c.bio}
                            </p>
                          </div>
                        </div>
                      </div>

                    </article>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section> */}

      {/* close */}
      <section className="relative overflow-hidden border-t border-charcoal/8 bg-ivory py-36 md:py-48 text-center">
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

        <div className="container-x relative z-20 text-center">
          <SplitTitle
            as="h2"
            text="LET'S START THE CONVERSATION"
            className="h-display mx-auto max-w-3xl text-charcoal"
          />
          <Reveal delay={0.2}>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-[1.85] text-charcoal/68">
              Whether you're looking for your next home or want to learn more about ADC, we'd be happy to hear from you.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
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
