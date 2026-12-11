import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChatCircleText, WhatsappLogo, ShareNetwork, Check } from "@phosphor-icons/react";
import { useInquiry } from "@/components/InquiryDialog";
import { site, whatsappLink } from "@/lib/site.config";

/**
 * Persistent contact controls: Share · WhatsApp · Enquire.
 * Desktop → a quiet vertical rail, bottom-right.
 * Mobile → one cohesive floating bar (grouped, not three scattered buttons),
 * bottom-centred and safe-area aware, so it reads as a single considered element.
 */
export default function StickyCTA() {
  const { open } = useInquiry();
  const [visible, setVisible] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shareUrl = "https://adcbharat.com";

  const onShare = async () => {
    const data = {
      title: `${site.name} — ${site.tagline}`,
      text: "ADC — thoughtfully planned communities across Ludhiana.",
      url: shareUrl,
    };
    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setShared(true);
        setTimeout(() => setShared(false), 1800);
      }
    } catch {
      /* user dismissed the share sheet — no action needed */
    }
  };

  const waHref = whatsappLink("Hello ADC, I would like to know more about your projects.");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] flex justify-center md:justify-end px-4 md:px-8 pb-[max(0.85rem,env(safe-area-inset-bottom))] md:pb-8"
        >
          <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-charcoal/10 bg-pearl/95 p-1.5 shadow-[0_18px_44px_-16px_rgba(42,42,42,0.45)] backdrop-blur-md">
            <button
              onClick={onShare}
              aria-label="Share this page"
              className="flex h-11 w-11 items-center justify-center rounded-full text-charcoal/80 transition-colors duration-300 hover:bg-charcoal/5 active:bg-charcoal/5"
            >
              {shared ? <Check size={19} className="text-saffron" /> : <ShareNetwork size={19} weight="regular" />}
            </button>
            <span className="h-6 w-px bg-charcoal/10" />
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-full text-green transition-colors duration-300 hover:bg-green/10 active:bg-green/10"
            >
              <WhatsappLogo size={21} weight="regular" />
            </a>
            <button
              onClick={() => open()}
              aria-label="Send an inquiry"
              className="ml-0.5 flex h-11 items-center gap-2 rounded-full bg-saffron pl-4 pr-5 text-pearl transition-colors duration-300 hover:bg-bronze"
            >
              <ChatCircleText size={18} weight="regular" />
              <span className="font-ui text-[0.66rem] font-semibold uppercase tracking-[0.18em]">Enquire</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

