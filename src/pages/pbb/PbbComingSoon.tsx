import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

interface PbbComingSoonProps {
  title: string;
  wireframeSlug: string;
  description: string;
}

export default function PbbComingSoon({
  title,
  wireframeSlug,
  description,
}: PbbComingSoonProps) {
  return (
    <section className="pbb-draft-grid flex min-h-[70vh] items-center justify-center px-6 py-20">
      <div className="max-w-lg rounded-3xl border border-[var(--pbb-line)] bg-[var(--pbb-bg)] p-8 text-center shadow-sm sm:p-12">
        <span className="inline-block rounded-full border border-[var(--pbb-gold)]/70 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--pbb-gold)]">
          UI Page Next in Queue
        </span>
        <h1 className="mt-4 font-serif text-3xl font-normal normal-case tracking-wide text-[var(--pbb-ink)]">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--pbb-muted)]">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--pbb-gold)] px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-gold-ink)] transition hover:opacity-90"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
          <Link
            to={`/${wireframeSlug}`}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--pbb-line)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--pbb-ink)] transition hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
          >
            <Compass className="h-3.5 w-3.5" />
            Preview Wireframe
          </Link>
        </div>
      </div>
    </section>
  );
}

