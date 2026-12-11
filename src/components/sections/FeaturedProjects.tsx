import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { featuredProjects, type Project } from "@/lib/projects";
import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import Img from "@/components/Img";

/**
 * Featured Projects — "Building Different Stories". Three large landscape
 * panels, each a full editorial band with a parallax image and the copy
 * riding in the counter-column. Alternating sides, no card chrome.
 */
function Panel({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  const flip = index % 2 === 1;

  return (
    <div ref={ref} className="group relative">
      <div className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
        <Link
          to={`/${project.slug}`}
          aria-label={`Explore ${project.name}`}
          className={`relative block overflow-hidden rounded-2xl md:col-span-8 ${
            flip ? "md:order-2 md:-mr-6 lg:-mr-16" : "md:-ml-6 lg:-ml-16"
          }`}
        >
          <motion.div style={{ y }} className="-my-[6%]">
            <Img
              src={project.cardImage}
              alt={project.cardAlt}
              className="aspect-[16/10] w-full rounded-2xl [&>img]:rounded-2xl [&>img]:transition-transform [&>img]:[transition-duration:1.6s] [&>img]:ease-out group-hover:[&>img]:scale-[1.03]"
            />
          </motion.div>
          <span
            className={`absolute top-6 bg-pearl/95 px-5 py-2 font-ui text-[0.56rem] font-semibold uppercase tracking-[0.26em] text-bronze ${
              flip ? "right-0 rounded-l-lg" : "left-0 rounded-r-lg"
            }`}
          >
            {project.cardStat}
          </span>
          {project.slug === "nivasa" && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent p-3 pt-6 text-center pointer-events-none">
              <p className="font-ui text-[0.68rem] font-light tracking-wide text-pearl/90 drop-shadow-sm">
                This is an actual photograph of the project site.
              </p>
            </div>
          )}
          {project.slug === "jansukh" && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent p-3 pt-6 text-center pointer-events-none">
              <p className="font-ui text-[0.68rem] font-light tracking-wide text-pearl/90 drop-shadow-sm">
                This architectural render is for illustrative purposes only and may vary from the actual development.
              </p>
            </div>
          )}
          {project.slug === "ananta-street" && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent p-3 pt-6 text-center pointer-events-none">
              <p className="font-ui text-[0.68rem] font-light tracking-wide text-pearl/90 drop-shadow-sm">
                This AI-generated visual is for conceptual and illustrative purposes only. The final architectural design may vary.
              </p>
            </div>
          )}
        </Link>

        <div className={`md:col-span-4 ${flip ? "md:order-1 md:pr-10" : "md:pl-10"}`}>
          <Reveal>
            <p className="font-ui text-[0.6rem] uppercase tracking-[0.28em] text-bronze">
              {project.sub}
            </p>
          </Reveal>
          <SplitTitle as="h3" text={project.name} className="mt-3 font-display text-[1.9rem] uppercase leading-[1.05] tracking-[0.04em] text-charcoal md:text-[2.3rem]" />
          <Reveal delay={0.1}>
            <p className="mt-4 font-body text-[1.05rem] italic text-bronze">{project.heroTagline}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-sm text-[0.98rem] leading-[1.8] text-charcoal/70">
              {project.cardLine}
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <Link
              to={`/${project.slug}`}
              className="group/cta mt-7 inline-flex items-center gap-3 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-charcoal transition-colors duration-300 hover:text-saffron"
            >
              <span className="relative">
                Explore
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-saffron transition-transform duration-500 group-hover/cta:scale-x-0" />
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-charcoal transition-transform duration-500 group-hover/cta:scale-x-100" />
              </span>
              <ArrowRight size={15} className="transition-transform duration-500 group-hover/cta:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  return (
    <section className="overflow-hidden bg-ivory py-24 md:py-36">
      <div className="container-x">
        <div className="mb-16 max-w-3xl md:mb-24">
          <Reveal>
            <p className="kicker">Featured Projects</p>
          </Reveal>
          <SplitTitle as="h2" text="Building Different Stories" className="h-display mt-6 text-charcoal" />
        </div>
        <div className="flex flex-col gap-20 md:gap-32">
          {featuredProjects.map((p, i) => (
            <Panel key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
