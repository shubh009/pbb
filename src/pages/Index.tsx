import { useMemo, useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LogoIntro from "@/components/LogoIntro";
import ScrollHero from "@/components/ScrollHero";
import BrandStatement from "@/components/sections/BrandStatement";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Legacy from "@/components/sections/Legacy";
import WhyChooseADC from "@/components/sections/WhyChooseADC";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { useFrameSequence } from "@/hooks/useFrameSequence";

const FRAME_COUNT = 151;

export default function Index() {
  // Mobile phones pull the light 640x360 set; everything else the 1280x720 set.
  // Locked at mount so we never re-download mid-scroll.
  const framePath = useMemo(() => {
    const isMobile =
      typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches;
    const dir = isMobile ? "mobile" : "desktop";
    const ext = isMobile ? "jpg" : "webp";
    return (i: number) => `/frames/${dir}/frame_${String(i).padStart(4, "0")}.${ext}`;
  }, []);
  const poster = framePath(0);

  const seq = useFrameSequence({ frameCount: FRAME_COUNT, path: framePath });

  const [introDone, setIntroDone] = useState(true);

  return (
    <>
      {/* <LogoIntro progress={seq.progress} ready={seq.ready} onDone={() => setIntroDone(true)} /> */}

      <Navbar />

      <main className={introDone ? "" : "pointer-events-none"}>
        <ScrollHero seq={seq} poster={poster} />
        <BrandStatement />
        <FeaturedProjects />
        <Legacy />
        <WhyChooseADC />
        <ClosingCTA />
      </main>

      <Footer />
    </>
  );
}
