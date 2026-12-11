import { ShieldCheck, Tree, Compass, UsersThree, Sun } from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import Img from "@/components/Img";

/**
 * Why Do Families Choose ADC? — the five values as tall editorial columns,
 * each an image with an icon, the value and a single line. Columns stagger in
 * height so the row never reads as a uniform card grid.
 */
interface Value {
  name: string;
  line: string;
  icon: Icon;
  image: string;
  alt: string;
}

const values: Value[] = [
  {
    name: "Trust",
    line: "Earned Over Generations",
    icon: ShieldCheck,
    image: "/brand/pillars/Trust.png",
    alt: "Trust earned over generations",
  },
  {
    name: "Legacy",
    line: "Honouring Our Roots",
    icon: Tree,
    image: "/brand/pillars/Legacy.png",
    alt: "Honouring Our Roots",
  },
  {
    name: "Craft",
    line: "Every Detail Matters",
    icon: Compass,
    image: "/brand/pillars/Craft.png",
    alt: "Every Detail Matters",
  },
  {
    name: "Community",
    line: "Built Around People",
    icon: UsersThree,
    image: "/brand/pillars/Community.png",
    alt: "Built Around People",
  },
  {
    name: "Progress",
    line: "Looking Ahead With Purpose",
    icon: Sun,
    image: "/brand/pillars/Progress.png",
    alt: "Looking Ahead With Purpose",
  },
];

export default function WhyChooseADC() {
  return (
    <section className="bg-ivory py-24 md:py-36">
      <div className="container-x">
        <div className="max-w-3xl">
          <Reveal>
            <p className="kicker"></p>
          </Reveal>
          <SplitTitle as="h2" text="Our Five Pillars" className="h-display text-charcoal" />

          <Reveal delay={0.15}>
            <p className="mt-6 max-w-2xl text-[1.05rem] leading-[1.9] text-charcoal/72">
              These principles guide the way we think, plan and build, shaping our decisions and the communities we create.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 md:mt-20 md:grid-cols-5 md:gap-x-6">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <Reveal key={v.name} delay={i * 0.08} className={i % 2 === 1 ? "md:mt-10" : i === 2 ? "md:mt-20" : ""}>
                <article className="group">
                  <div className="overflow-hidden">
                    <Img
                      src={v.image}
                      alt={v.alt}
                      className="aspect-[3/4] w-full [&>img]:transition-transform [&>img]:[transition-duration:1.5s] [&>img]:ease-out group-hover:[&>img]:scale-[1.06]"
                    />
                  </div>
                  <Icon
                    size={30}
                    weight="thin"
                    className="mt-6 text-saffron transition-transform duration-500 group-hover:-translate-y-1"
                  />
                  <h3 className="mt-4 font-display text-[1.1rem] uppercase tracking-[0.14em] text-charcoal">
                    {v.name}
                  </h3>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-charcoal/62">{v.line}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
