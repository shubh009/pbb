import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";
import { useInquiry } from "@/components/InquiryDialog";
import { featuredProjects } from "@/lib/projects";

/**
 * Closing invitation — "Your story can begin here." One quiet line, two
 * actions. Generous vertical padding carries the moment.
 */
export default function ClosingCTA() {
  const { open } = useInquiry();
  const first = featuredProjects[0];

  return (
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
          text="Your story can begin here"
          className="h-display mx-auto max-w-3xl text-charcoal"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-[1.85] text-charcoal/68">
            Explore ADC's communities and discover a place designed for you.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <MagneticButton to={`/${first.slug}`} variant="saffron">
              Explore Projects
            </MagneticButton>
            <MagneticButton onClick={() => open()} variant="line">
              Schedule a Visit
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
