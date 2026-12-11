import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";

/**
 * Brand Statement — no card, no icons, just high-end typography (as briefed).
 * Text carries the section on scale and whitespace alone.
 */
export default function BrandStatement() {
  return (
    <section className="border-t border-charcoal/8 bg-pearl py-32 md:py-44">
      <div className="container-x">
        <div className="mx-auto max-w-4xl text-center">
          <SplitTitle
            as="h2"
            text="Places We Build  Lives They Shape"
            className="h-display text-charcoal"
          />
          <Reveal delay={0.25}>
            <div className="mx-auto mt-10 h-px w-16 bg-saffron" />
          </Reveal>
          <Reveal delay={0.35}>
            <p className="mx-auto mt-10 max-w-2xl text-lg leading-[1.9] text-charcoal/72 md:text-xl">
              Behind every lasting community is a simple belief: build with care, lead with
              integrity and create places people are proud to call home.
            </p>
          </Reveal>
          <Reveal delay={0.45}>
            <div className="mt-10 flex justify-center">
              <MagneticButton to="/story" variant="saffron">
                Our Story
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
