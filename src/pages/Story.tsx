import PageShell from "@/components/PageShell";
import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";
import Img from "@/components/Img";
import { site } from "@/lib/site.config";
import { Link } from "react-router-dom";
import {
  Scroll,
  Plant,
  Handshake,
  HouseLine,
  SealCheck,
  Eye,
  Target,
  ShieldCheck,
  Tree,
  Compass,
  UsersThree,
  Sun,
  Buildings,
  ArrowRight,
} from "@phosphor-icons/react";

/**
 * Our Story: Our Journey (the Ayali timeline, 1846 → 2006) followed by
 * Our Philosophy (Vision, Mission, Values). Copy verbatim from the brief.
 */

const journey = [
  {
    year: "1846",
    label: "Where the Story Begins",
    icon: Scroll,
    image: "/projects/ae-canal-boulevard.webp",
    alt: "Origins of Ayali Khurd",
    body: "Following the Anglo-Sikh War, Raja Ran Mahesh was exiled to Kala Pani. His wife entrusted their land to the elders of Ayali family, who shared it with the people around them. From that act of generosity, the village of Ayali Khurd was born.",
  },
  {
    year: "",
    label: "The Land Shaped Our Values",
    icon: Plant,
    image: "/projects/ae-park-boulevard.webp",
    alt: "Connection to the land through agriculture",
    body: "For generations, the family remained connected to the land through agriculture. Farming instilled patience, responsibility and respect for growth, values that continue to shape the way ADC builds today.",
  },
  {
    year: "1982–1997",
    label: "Service Before Business",
    icon: Handshake,
    image: "/brand/brand-trust.webp",
    alt: "Generations of trust and service",
    body: "Before building communities, the family served one. As the head of the village, Sardar Gurcharanjit Singh dedicated fifteen years to strengthening the community through trust, responsibility and service.",
  },
  {
    year: "2001",
    label: "The first Foundation",
    icon: HouseLine,
    image: "/projects/ae-home-02.webp",
    alt: "First real estate foundation at Golf Link Colony",
    body: "Golf Link Colony marked the family's first step into real estate. It was the beginning of bringing generations of values into thoughtfully planned communities.",
  },
  {
    year: "2006",
    label: "ADC Begins",
    icon: SealCheck,
    image: "/projects/ae-security-gate.webp",
    alt: "Establishment of ADC Group",
    body: "ADC Group was established with a vision to transform a legacy of trust, craftsmanship and community into places that stand the test of time.",
  },
];

const values = [
  {
    name: "Trust",
    line: "We build trust through transparency, consistency and promises kept.",
    icon: ShieldCheck,
  },
  {
    name: "Legacy",
    line: "Our past shapes how we build today, with responsibility for what we leave behind.",
    icon: Tree,
  },
  {
    name: "Craft",
    line: "Thoughtful planning, quality and attention to detail shape everything we create.",
    icon: Compass,
  },
  {
    name: "Community",
    line: "We create places that encourage connection, belonging and a shared way of life.",
    icon: UsersThree,
  },
  {
    name: "Progress",
    line: "We continue to evolve, creating spaces that adapt to changing needs and last over time.",
    icon: Sun,
  },
];

export default function Story() {
  return (
    <PageShell>
      {/* hero */}
      <section
        className="relative w-full mt-[65px] min-h-[450px] sm:min-h-[360px] pb-36 pt-44 sm:pb-28 sm:pt-48 md:pb-36 md:pt-68 overflow-hidden bg-cover bg-center bg-no-repeat bg-[url('/brand/hero/our-story-mobile-hero.webp')] sm:bg-[url('/brand/hero/our-story-hero.jpg')]"
      >
        {/* Dark gradient overlay for text legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/80" />

        <div className="container-x relative z-10">
          <Reveal>
            <div className="flex items-center justify-between">
              <p className="kicker text-pearl/70"></p>
            </div>
          </Reveal>
          <SplitTitle as="h1" text="OUR JOURNEY" className="h-display mt-6 text-pearl" />
          <Reveal delay={0.2}>
            <p className="mt-6 font-body text-lg  leading-relaxed text-pearl/80 sm:mt-8 sm:text-xl max-w-2xl">
              Some stories begin with a company, ours began generations earlier.
            </p>
          </Reveal>
        </div>
      </section>

      {/* the timeline — alternating editorial milestone cards on a bronze thread */}
      <section className="relative overflow-hidden border-t border-charcoal/8 bg-ivory/40 py-14 sm:py-20 md:py-28">
        <div className="container-x">
          <div className="relative mx-auto max-w-5xl">
            {/* Premium vertical gradient thread line with subtle golden glow */}
            <span className="absolute left-[22px] top-6 h-[calc(100%-48px)] w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-saffron/75 to-transparent shadow-[0_0_10px_rgba(226,115,22,0.35)] sm:left-[26px] md:left-1/2" />
            <div className="space-y-10 sm:space-y-12 md:space-y-16">
              {journey.map((step, i) => {
                const right = i % 2 === 1;
                const Icon = step.icon;
                return (
                  <div key={step.label} className="relative items-center md:grid md:grid-cols-2 md:gap-16">
                    {/* Premium glowing node badge */}
                    <span className="absolute left-[22px] top-9 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-pearl/90 ring-1 ring-saffron/50 shadow-[0_2px_10px_rgba(0,0,0,0.08)] backdrop-blur-sm sm:left-[26px] sm:top-10 sm:h-7 sm:w-7 md:left-1/2">
                      <span className="h-2 w-2 rounded-full bg-saffron shadow-[0_0_8px_rgba(226,115,22,0.8)] sm:h-2.5 sm:w-2.5" />
                    </span>
                    <Reveal className={`pl-12 sm:pl-14 md:pl-0 ${right ? "md:col-start-2" : "md:col-start-1"}`}>
                      <div className="group relative rounded-xl border border-charcoal/10 bg-pearl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1 hover:border-saffron/40 hover:shadow-[0_12px_32px_rgba(200,120,40,0.08)] sm:p-6 md:p-8">
                        <div className="flex items-center justify-between gap-3 border-b border-charcoal/8 pb-3.5 sm:pb-4">
                          <div className="flex items-center gap-2.5 sm:gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-saffron/10 text-saffron transition-colors duration-500 group-hover:bg-saffron group-hover:text-pearl sm:h-10 sm:w-10">
                              <Icon size={20} weight="duotone" className="sm:text-[22px]" />
                            </div>
                            {step.year && (
                              <span className="font-display text-[1.75rem] leading-none tracking-[0.06em] text-charcoal sm:text-[2rem] md:text-[2.5rem]">
                                {step.year}
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="mt-3.5 font-ui text-[0.74rem] font-semibold tracking-wider text-saffron uppercase sm:mt-4 sm:text-[0.78rem]">
                          {step.label}
                        </p>
                        <p className="mt-2.5 text-[0.88rem] leading-relaxed text-charcoal/75 sm:mt-3 sm:text-[0.95rem] sm:leading-[1.8]">{step.body}</p>
                      </div>
                    </Reveal>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy — Vision + Mission redesigned cards matching reference image */}
      <section className="relative overflow-hidden bg-ivory/60 pt-6 pb-16 text-charcoal sm:pt-10 sm:pb-24 md:pt-14 md:pb-28">
        <div className="container-x relative">
          <div className="mx-auto max-w-4xl text-center">
            {/* <Reveal>
              <p className="kicker">OUR PHILOSOPHY</p>
            </Reveal> */}
            <SplitTitle
              as="h2"
              text="OUR PHILOSOPHY"
              className="mt-5 h-display text-charcoal"
            />
            <Reveal delay={0.1}>
              <p className="mx-auto mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-charcoal/75 sm:mt-6 sm:text-[1.05rem] sm:leading-[1.85]">
                We create communities with care, built around the people who call them home.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-8 md:grid-cols-2 md:gap-8">
            {/* Vision Card */}
            <Reveal delay={0.1}>
              <div className="group relative h-full overflow-hidden rounded-[20px] border border-saffron/25 bg-pearl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.03)] transition-all duration-500 hover:border-saffron/50 hover:shadow-[0_12px_32px_rgba(200,120,40,0.08)] sm:rounded-[24px] sm:p-7 md:p-9">
                {/* Background arc decoration */}
                <div className="pointer-events-none absolute -left-12 -top-12 h-44 w-44 rounded-full border border-saffron/15 bg-saffron/[0.03] transition-transform duration-700 group-hover:scale-110" />

                <div className="relative flex flex-row items-center gap-4 sm:gap-6">
                  {/* Left Circular Badge */}
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-saffron/30 bg-saffron/[0.04] text-saffron shadow-sm transition-all duration-500 group-hover:border-saffron group-hover:bg-saffron group-hover:text-pearl sm:h-22 sm:w-22 md:h-28 md:w-28">
                    <Eye size={28} weight="thin" className="sm:hidden" />
                    <Eye size={36} weight="thin" className="hidden sm:block" />
                  </div>

                  {/* Right Content */}
                  <div className="flex-1">
                    {/* <span className="font-ui text-[0.62rem] font-semibold tracking-[0.2em] text-saffron uppercase sm:text-[0.66rem] sm:tracking-[0.24em]">
                      GUIDING DIRECTION
                    </span> */}
                    <h3 className="mt-0.5 font-display text-[1.4rem] uppercase tracking-[0.08em] text-charcoal sm:mt-1 sm:text-[1.8rem] md:text-[2rem]">
                      VISION
                    </h3>
                    <div className="my-2 h-[2px] w-6 rounded-full bg-saffron/70 transition-all duration-500 group-hover:w-10 group-hover:bg-saffron sm:my-2.5 sm:w-8 sm:group-hover:w-12" />
                    <p className="text-[0.88rem] leading-relaxed text-charcoal/75 sm:text-[0.92rem] sm:leading-[1.75]">
                      To shape communities that endure for generations where every development becomes a
                      cherished part of people's lives and the cities they call home.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Mission Card */}
            <Reveal delay={0.2}>
              <div className="group relative h-full overflow-hidden rounded-[20px] border border-saffron/25 bg-pearl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.03)] transition-all duration-500 hover:border-saffron/50 hover:shadow-[0_12px_32px_rgba(200,120,40,0.08)] sm:rounded-[24px] sm:p-7 md:p-9">
                {/* Background arc decoration */}
                <div className="pointer-events-none absolute -left-12 -top-12 h-44 w-44 rounded-full border border-saffron/15 bg-saffron/[0.03] transition-transform duration-700 group-hover:scale-110" />

                <div className="relative flex flex-row items-center gap-4 sm:gap-6">
                  {/* Left Circular Badge */}
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-saffron/30 bg-saffron/[0.04] text-saffron shadow-sm transition-all duration-500 group-hover:border-saffron group-hover:bg-saffron group-hover:text-pearl sm:h-22 sm:w-22 md:h-28 md:w-28">
                    <Target size={28} weight="thin" className="sm:hidden" />
                    <Target size={36} weight="thin" className="hidden sm:block" />
                  </div>

                  {/* Right Content */}
                  <div className="flex-1">
                    {/* <span className="font-ui text-[0.62rem] font-semibold tracking-[0.2em] text-saffron uppercase sm:text-[0.66rem] sm:tracking-[0.24em]">
                      DAILY COMMITMENT
                    </span> */}
                    <h3 className="mt-0.5 font-display text-[1.4rem] uppercase tracking-[0.08em] text-charcoal sm:mt-1 sm:text-[1.8rem] md:text-[2rem]">
                      MISSION
                    </h3>
                    <div className="my-2 h-[2px] w-6 rounded-full bg-saffron/70 transition-all duration-500 group-hover:w-10 group-hover:bg-saffron sm:my-2.5 sm:w-8 sm:group-hover:w-12" />
                    <p className="text-[0.88rem] leading-relaxed text-charcoal/75 sm:text-[0.92rem] sm:leading-[1.75]">
                      To create thoughtfully designed spaces that stand the test of time,
                      strengthening communities and enriching everyday life through quality, trust, and
                      lasting craftsmanship.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-pearl py-16 sm:py-24 md:py-32">
        <div className="container-x grid gap-10 md:grid-cols-12 md:gap-16 items-center">
          {/* Left Side: Kicker + Headline + Faded Architectural Image */}
          <div className="md:col-span-5 flex flex-col justify-between h-full">
            <div>
              {/* <Reveal>
                <p className="kicker">OUR VALUES</p>
              </Reveal> */}
              <SplitTitle
                as="h2"
                text="Our Values"
                className="mt-6 font-display text-[1.9rem] uppercase leading-[1.05] tracking-[0.04em] text-charcoal md:text-[2.3rem] max-w-md"
              />
              <Reveal delay={0.1}>
                <p className="mx-auto mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-charcoal/75 sm:mt-6 sm:text-[1.05rem] sm:leading-[1.85]">
                  These principles are reflected in the way we build and the relationships we create along the way.
                </p>
              </Reveal>
            </div>

            {/* Integrated Architectural Image with Top & Bottom Fade Overlays */}
            <Reveal delay={0.2} className="mt-6 sm:mt-8 md:mt-10">
              <div className="relative overflow-hidden opacity-75 transition-opacity duration-700 hover:opacity-95">
                <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 sm:h-16 bg-gradient-to-b from-pearl via-pearl/70 to-transparent" />
                <img
                  src="/brand/pillars/Values.webp"
                  alt="Our Values"
                  className="h-auto max-h-[220px] sm:max-h-[260px] md:max-h-[300px] w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-12 sm:h-16 bg-gradient-to-t from-pearl via-pearl/70 to-transparent" />
              </div>
            </Reveal>
          </div>

          {/* Right Side: 5 Value Rows */}
          <div className="md:col-span-7 space-y-0">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.name} delay={i * 0.06}>
                  <div className="group flex items-start gap-3.5 sm:gap-5 border-b border-charcoal/10 py-4.5 sm:py-6 last:border-b-0 transition-all duration-300 hover:border-saffron/50">
                    {/* Icon Box */}
                    <div className="flex h-11 w-11 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border border-saffron/40 bg-saffron/[0.04] text-saffron transition-all duration-500 group-hover:border-saffron group-hover:bg-saffron group-hover:text-pearl group-hover:shadow-md">
                      <Icon size={22} weight="thin" className="sm:hidden" />
                      <Icon size={26} weight="thin" className="hidden sm:block" />
                    </div>

                    {/* Vertical Separator Line */}
                    <div className="h-10 sm:h-12 w-px shrink-0 bg-saffron/30 mt-1 transition-colors duration-500 group-hover:bg-saffron/70" />

                    {/* Text Content */}
                    <div className="flex-1">
                      <h3 className="font-display text-[1.2rem] uppercase tracking-[0.1em] text-charcoal sm:text-[1.35rem] md:text-[1.5rem]">
                        {v.name}
                      </h3>
                      <p className="mt-1 text-[0.85rem] leading-relaxed text-charcoal/70 transition-colors duration-300 group-hover:text-charcoal/90 sm:mt-1.5 sm:text-[0.9rem] sm:leading-[1.75]">
                        {v.line}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* close — THE STORY CONTINUES */}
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
            text="THE STORY CONTINUES"
            className="h-display mx-auto max-w-5xl text-charcoal sm:whitespace-nowrap"
          />

          <Reveal delay={0.2}>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-[1.85] text-charcoal/72">
              Discover the communities and people carrying this legacy forward.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
              <MagneticButton to="/communities" variant="saffron">
                Explore Communities
              </MagneticButton>
              <MagneticButton to="/leadership" variant="line">
                Meet the Leadership
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
