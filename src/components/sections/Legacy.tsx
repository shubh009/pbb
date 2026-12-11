import Counter from "@/components/Counter";
import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";

/**
 * Our Legacy — an inverted green panel. A responsibility statement, then the
 * numbers as large inline display figures (never cells), and a quiet CTA.
 */
const figures = [
  { value: 25, suffix: "+", label: "Years of Legacy" },
  { value: 8, suffix: "+", label: "Landmark Projects" },
  { value: 1000, suffix: "+", label: "Happy Families" }
  // { value: 15, suffix: "+", label: "Awards & Recognitions" },
];

export default function Legacy() {
  return (
    <section className="relative overflow-hidden bg-green py-28 text-pearl md:py-40">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="container-x relative">
        {/* Stacked composition: eyebrow-less title → body → figures row */}
        <div className="mx-auto max-w-4xl text-center">
          <SplitTitle as="h2" text="OUR LEGACY" className="h-display text-pearl" />
          <Reveal delay={0.15}>
            <p className="mx-auto mt-8 max-w-2xl text-[1.05rem] leading-[1.9] text-pearl/72">
              Every home we build begins with a responsibility: to create communities where people can build their lives, create memories and pass them on to the next generation.
            </p>
          </Reveal>
          {/* <Reveal delay={0.25}>
            <div className="mt-9 flex justify-center">
              <MagneticButton to="/story" variant="line" className="border-pearl/40 text-pearl hover:border-saffron hover:text-saffron">
                Our Story
              </MagneticButton>
            </div>
          </Reveal> */}
        </div>

        {/* Figures row — sits below body, centered 3-column grid */}
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-x-10 gap-y-12 border-t border-pearl/15 pt-14 sm:grid-cols-3 md:mt-20 md:gap-x-8 md:pt-16 text-center">
          {figures.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08}>
              <div className="flex flex-col items-center">
                <Counter
                  value={f.value}
                  suffix={f.suffix}
                  //decimals={f.decimals ?? 0}
                  className="font-display text-[3rem] leading-none text-pearl md:text-[3.6rem]"
                />
                <span className="mt-3 block h-px w-10 bg-saffron" />
                <p className="mt-3 font-ui text-[0.62rem] uppercase leading-relaxed tracking-[0.2em] text-sandstone/90">
                  {f.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
