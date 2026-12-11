import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import SmoothScroll from "@/components/SmoothScroll";
import StickyCTA from "@/components/StickyCTA";
import { InquiryProvider } from "@/components/InquiryDialog";

import Index from "@/pages/Index";
import AnantaEnclave from "@/pages/AnantaEnclave";
import Nivasa from "@/pages/Nivasa";
import Jansukh from "@/pages/Jansukh";
import AnantaStreet from "@/pages/AnantaStreet";
import Story from "@/pages/Story";
import Community from "@/pages/Community";
import OurCommunity from "@/pages/OurCommunity";
import Leadership from "@/pages/Leadership";
import Contact from "@/pages/Contact";
import ThankYou from "@/pages/ThankYou";
import Communities from "@/pages/Communities";
import VaishaliHomes from "@/pages/VaishaliHomes";
import Legal from "@/pages/Legal";
import Experience360 from "@/pages/Experience360";
import NotFound from "@/pages/NotFound";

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

/** Soft ivory curtain between routes — a page turn, not a hard swap. */
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -14 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Index />} />
          <Route path="/ananta-enclave" element={<AnantaEnclave />} />
          <Route path="/nivasa" element={<Nivasa />} />
          <Route path="/jansukh" element={<Jansukh />} />
          <Route path="/ananta-street" element={<AnantaStreet />} />
          <Route path="/story" element={<Story />} />
          <Route path="/community" element={<Community />} />
          <Route path="/our-community" element={<OurCommunity />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/communities" element={<Communities />} />
          <Route path="/vaishali-homes" element={<VaishaliHomes />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/360-experience" element={<Experience360 />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <InquiryProvider>
          <SmoothScroll>
            <ScrollRestore />
            <AnimatedRoutes />
            <StickyCTA />
          </SmoothScroll>
        </InquiryProvider>
      </MotionConfig>
    </BrowserRouter>
  );
}
