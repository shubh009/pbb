import { useSplitLines } from "@/hooks/useSplitLines";
import { cn } from "@/lib/utils";

interface SplitTitleProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
}

/** Headline (or paragraph) with a GSAP line-mask reveal. */
export default function SplitTitle({ text, as: Tag = "h2", className, delay }: SplitTitleProps) {
  const ref = useSplitLines<HTMLHeadingElement>({ delay });
  return (
    <Tag ref={ref as React.Ref<HTMLHeadingElement>} className={cn("split-parent", className)}>
      {text}
    </Tag>
  );
}
