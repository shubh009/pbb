import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { PbbThemeProvider } from "@/components/pbb/PbbThemeContext";
import { PbbShell } from "@/components/pbb/PbbShell";
import PbbHome from "@/pages/pbb/PbbHome";
import PbbComingSoon from "@/pages/pbb/PbbComingSoon";

// Existing project routes are temporarily paused while wireframe mode is active.
// import { AnimatePresence, motion } from "framer-motion";
// import SmoothScroll from "@/components/SmoothScroll";
// import StickyCTA from "@/components/StickyCTA";
// import { InquiryProvider } from "@/components/InquiryDialog";
// import Index from "@/pages/Index";
// import AnantaEnclave from "@/pages/AnantaEnclave";
// import Nivasa from "@/pages/Nivasa";
// import Jansukh from "@/pages/Jansukh";
// import AnantaStreet from "@/pages/AnantaStreet";
// import Story from "@/pages/Story";
// import Community from "@/pages/Community";
// import OurCommunity from "@/pages/OurCommunity";
// import Leadership from "@/pages/Leadership";
// import Contact from "@/pages/Contact";
// import ThankYou from "@/pages/ThankYou";
// import Communities from "@/pages/Communities";
// import VaishaliHomes from "@/pages/VaishaliHomes";
// import Legal from "@/pages/Legal";
// import Experience360 from "@/pages/Experience360";
// import NotFound from "@/pages/NotFound";

const WIREFRAMES = [
  {
    slug: "pbb-wireframe-v2",
    file: "pbb-wireframe-v2.html",
    title: "PBB Wireframe v2",
    description: "Luxury architectural wireframe v2 with ivory and midnight themes.",
  },
  {
    slug: "pbb-360-walkthrough-wireframe",
    file: "pbb-360-walkthrough-wireframe.html",
    title: "PBB 360° Walkthrough Wireframe",
    description: "Connected 360° walkthrough wireframe.",
  },
  {
    slug: "pbb-about-wireframe",
    file: "pbb-about-wireframe.html",
    title: "PBB About Wireframe",
    description: "Developer pedigree, architectural philosophy, and enterprise leasing pillars.",
  },
  {
    slug: "pbb-location-wireframe",
    file: "pbb-location-wireframe.html",
    title: "PBB 3D Location Wireframe",
    description: "Interactive corridor map, landmark filters, and commute connectivity.",
  },
  {
    slug: "pbb-building-plan-wireframe",
    file: "pbb-building-plan-wireframe.html",
    title: "PBB Building Plan Wireframe",
    description: "Interactive tower stack, 31,682 Sq. Ft. floor-plate blueprint, 21 lifts & robotic parking specs.",
  },
  {
    slug: "pbb-contact-wireframe",
    file: "pbb-contact-wireframe.html",
    title: "PBB Contact Wireframe",
    description: "Private leasing concierge inquiry form, site gallery details, and map embed.",
  },
] as const;

/** Jump to top (or to the #hash target) on every route change. */
function ScrollRestore() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function WireframeIndex() {
  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#1A1816] px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E655A]">
          Wireframe Mode Active
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          PBB Wireframes
        </h1>
        <p className="mt-2 text-sm text-[#6E655A]">
          Main project routes are currently paused. Select a wireframe below to preview.
        </p>

        <div className="mt-8 grid gap-4">
          {WIREFRAMES.map((wf) => (
            <div
              key={wf.slug}
              className="flex flex-col gap-3 rounded-xl border border-[#D7CCB9] bg-[#F2ECE1] p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h2 className="text-base font-semibold">{wf.title}</h2>
                <p className="mt-1 text-sm text-[#6E655A]">{wf.description}</p>
                <p className="mt-1 font-mono text-xs text-[#6E655A]">/{wf.slug}</p>
              </div>
              <div className="flex shrink-0 items-center">
                <Link
                  to={`/${wf.slug}`}
                  className="rounded-lg bg-[#1A1816] px-4 py-2 text-xs font-medium text-[#FAF7F2] transition hover:opacity-90"
                >
                  Open Route
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function WireframeViewer({ file, title }: { file: string; title: string }) {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-white">
      <iframe
        src={`/wireframe/${file}`}
        title={title}
        className="block h-full w-full border-0"
      />
    </div>
  );
}

function PausedRoute() {
  const { pathname } = useLocation();
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF7F2] px-6 text-[#1A1816]">
      <div className="max-w-md text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E655A]">
          Route Paused
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">
          Project routes are currently stopped
        </h1>
        <p className="mt-2 text-sm text-[#6E655A]">
          <code className="rounded bg-[#F2ECE1] px-1.5 py-0.5 text-xs">{pathname}</code> is
          temporarily disabled while wireframe routes are active.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            to="/"
            className="rounded-lg bg-[#1A1816] px-4 py-2 text-xs font-medium text-[#FAF7F2] transition hover:opacity-90"
          >
            Go to Wireframes
          </Link>
        </div>
      </div>
    </main>
  );
}

function PbbRoute({ children }: { children: React.ReactNode }) {
  return (
    <PbbThemeProvider>
      <PbbShell>{children}</PbbShell>
    </PbbThemeProvider>
  );
}

function ActiveRoutes() {
  return (
    <Routes>
      {/* Production PBB UI Routes */}
      <Route
        path="/"
        element={
          <PbbRoute>
            <PbbHome />
          </PbbRoute>
        }
      />
      <Route
        path="/about"
        element={
          <PbbRoute>
            <PbbComingSoon
              title="About Pebbles Business Bay"
              wireframeSlug="pbb-about-wireframe"
              description="Developer pedigree, architectural philosophy, and enterprise leasing pillars will be converted next."
            />
          </PbbRoute>
        }
      />
      <Route
        path="/building-plan"
        element={
          <PbbRoute>
            <PbbComingSoon
              title="Building Plan"
              wireframeSlug="pbb-building-plan-wireframe"
              description="Interactive tower stack, 31,682 sq. ft. floor-plate blueprint, 21 lifts, and robotic parking specifications will be converted next."
            />
          </PbbRoute>
        }
      />
      <Route
        path="/location"
        element={
          <PbbRoute>
            <PbbComingSoon
              title="Location & Connectivity"
              wireframeSlug="pbb-location-wireframe"
              description="Interactive corridor map, landmark filters, and commute connectivity will be converted next."
            />
          </PbbRoute>
        }
      />
      <Route
        path="/walkthrough-360"
        element={
          <PbbRoute>
            <PbbComingSoon
              title="360° Experience"
              wireframeSlug="pbb-360-walkthrough-wireframe"
              description="Connected 360° walkthrough experience will be converted next."
            />
          </PbbRoute>
        }
      />
      <Route
        path="/contact"
        element={
          <PbbRoute>
            <PbbComingSoon
              title="Contact & Leasing Concierge"
              wireframeSlug="pbb-contact-wireframe"
              description="Private leasing concierge inquiry form, site gallery details, and map embed will be converted next."
            />
          </PbbRoute>
        }
      />

      {/* Wireframe Preview Routes */}
      <Route path="/wireframes" element={<WireframeIndex />} />
      {WIREFRAMES.map((wf) => (
        <Route
          key={wf.slug}
          path={`/${wf.slug}`}
          element={<WireframeViewer file={wf.file} title={wf.title} />}
        />
      ))}
      <Route path="*" element={<PausedRoute />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <ScrollRestore />
        <ActiveRoutes />
      </MotionConfig>
    </BrowserRouter>
  );
}
