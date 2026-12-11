import { useState } from "react";
import { cn } from "@/lib/utils";

interface ImgProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  /** subtle settle-on-load (default true) */
  reveal?: boolean;
  /** eager-load above-the-fold imagery */
  priority?: boolean;
  /** custom className for internal img element */
  imgClassName?: string;
}

/** Image with a metallic shimmer skeleton while loading and a soft blur-up settle-in reveal on load. */
export default function Img({ src, alt, reveal = true, priority = false, className, imgClassName, ...rest }: ImgProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <span className={cn("relative block overflow-hidden bg-sandstone/30", className)}>
      {/* Metallic Shimmer Loading Skeleton Overlay */}
      {!loaded && (
        <span className="pointer-events-none absolute inset-0 z-10 block overflow-hidden" aria-hidden="true">
          <span className="animate-shimmer absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-pearl/70 to-transparent" />
        </span>
      )}

      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          "h-full w-full object-cover transition-all duration-1000 ease-out",
          reveal && !loaded && "scale-105 opacity-0 filter blur-[4px]",
          loaded && "scale-100 opacity-100 filter blur-0",
          !reveal && "opacity-100",
          imgClassName
        )}
        {...rest}
      />
    </span>
  );
}
