import PageShell from "@/components/PageShell";
import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import { Link } from "react-router-dom";
import { Check, ArrowRight, House } from "@phosphor-icons/react";
import { motion } from "framer-motion";

/**
 * ThankYou — /thank-you route displayed after inquiry submission.
 */
export default function ThankYou() {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-ivory min-h-[90vh] flex items-center justify-center py-28 sm:py-36 md:py-44">
        {/* Subtle grain texture */}
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.08]" />

        {/* Top Left Faded Arc Line Overlay */}
        <div className="pointer-events-none absolute -left-36 -top-36 h-[500px] w-[500px] rounded-full border border-saffron/20 opacity-50" />

        {/* Top Right Concentric Faded Arc Line Overlays (Matching screenshot top-right) */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-[550px] w-[550px] rounded-full border border-saffron/20 opacity-50" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-[380px] w-[380px] rounded-full border border-saffron/15 opacity-40" />

        {/* Full-Page Background Architectural Image Overlay with Framer Motion Ken Burns Animation */}
        <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.38] mix-blend-multiply filter sepia-[0.12] overflow-hidden">
          <motion.img
            src="/projects/ae-gate-night.webp"
            alt="ADC Township Architectural Background"
            initial={{ scale: 1.05, y: 0 }}
            animate={{ scale: 1.15, y: -15 }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
            className="h-full w-full object-cover object-center"
          />
          {/* Soft multi-side gradient fade for clean text readability while keeping image visible */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ivory via-transparent to-ivory/80" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ivory/60 via-transparent to-ivory/60" />
        </div>

        <div className="container-x relative z-20">
          <div className="mx-auto max-w-4xl text-center">
            
            {/* 1. Main Display Headline (THANK YOU! at top) */}
            <SplitTitle
              as="h1"
              text="THANK YOU!"
              className="font-display text-[2.8rem] sm:text-[3.8rem] md:text-[4.6rem] uppercase tracking-[0.05em] text-charcoal"
            />

            {/* 2. Sub-headline kicker (FOR GETTING IN TOUCH) */}
            <Reveal delay={0.08}>
              <div className="mt-4 flex items-center justify-center gap-4">
                <span className="h-px w-12 bg-saffron/40" />
                <p className="font-ui text-[0.72rem] sm:text-[0.78rem] font-semibold tracking-[0.32em] text-saffron uppercase">
                  FOR GETTING IN TOUCH
                </p>
                <span className="h-px w-12 bg-saffron/40" />
              </div>
            </Reveal>

            {/* 3. Centered Circular Check Icon Badge (Tick logo) */}
            <Reveal delay={0.14}>
              <div className="mx-auto my-8 flex h-24 w-24 items-center justify-center rounded-full bg-pearl p-2 ring-1 ring-saffron/30 shadow-[0_10px_35px_rgba(226,115,22,0.12)]">
                <div className="flex h-full w-full items-center justify-center rounded-full border border-saffron/40 bg-saffron/[0.03] text-saffron">
                  <Check size={32} weight="bold" />
                </div>
              </div>
            </Reveal>

            {/* Decorative Diamond Line Divider */}
            <Reveal delay={0.18}>
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className="h-px w-10 bg-saffron/40" />
                <span className="h-1.5 w-1.5 rotate-45 border border-saffron bg-saffron/20" />
                <span className="h-px w-10 bg-saffron/40" />
              </div>
            </Reveal>

            {/* Subtitle Body Text */}
            <Reveal delay={0.22}>
              <p className="mx-auto max-w-none text-base sm:text-lg md:text-xl leading-relaxed text-charcoal/80 sm:whitespace-nowrap">
                Our team will connect with you shortly to assist you further.
              </p>
            </Reveal>

            {/* CTA Buttons */}
            <Reveal delay={0.28}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
                <Link
                  to="/"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-saffron px-7 py-3.5 font-ui text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-pearl shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-saffron/90 hover:shadow-lg"
                >
                  <House size={16} />
                  BACK TO HOME
                </Link>
                <Link
                  to="/story"
                  className="group inline-flex items-center gap-2.5 rounded-xl border border-saffron/40 bg-pearl/80 px-7 py-3.5 font-ui text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-saffron hover:text-saffron"
                >
                  EXPLORE OUR STORY
                  <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
