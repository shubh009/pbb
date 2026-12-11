import PageShell from "@/components/PageShell";
import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";

export default function NotFound() {
  return (
    <PageShell>
      <section className="flex min-h-[80svh] items-center bg-ivory pt-32">
        <div className="container-x text-center">
          <Reveal>
            <p className="kicker justify-center [&::before]:hidden">Page not found</p>
          </Reveal>
          <SplitTitle
            as="h1"
            text="This plot is still open land"
            className="h-display mx-auto mt-6 max-w-3xl text-charcoal"
          />
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-md text-lg leading-[1.85] text-charcoal/65">
              The page you're after doesn't exist — but the addresses that do are worth
              the detour.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-11 flex flex-wrap items-center justify-center gap-5">
              <MagneticButton to="/" variant="saffron">
                Back to home
              </MagneticButton>
              <MagneticButton to="/ananta-enclave" variant="line">
                See the projects
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
