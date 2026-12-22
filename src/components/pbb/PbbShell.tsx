import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import {
  ChatCircleText,
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  LinkedinLogo,
  MapPin,
  PhoneCall,
  ShareNetwork,
  WhatsappLogo,
  YoutubeLogo,
} from "@phosphor-icons/react";
import { usePbbTheme } from "./PbbThemeContext";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Location", to: "/location" },
  { label: "Building Plan", to: "/building-plan" },
  { label: "360 Experience", to: "/walkthrough-360" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

function PbbLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-3 shrink-0">
      <img
        src="https://pebblesbusinessbay.com/wp-content/uploads/2025/12/cropped-PBB_Final-logo_symbol-2-1-270x270.png"
        alt="Pebbles Business Bay"
        className="h-10 w-10 rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
      />
      <div className={compact ? "hidden sm:block" : "block"}>
        <div className="font-serif text-sm font-semibold tracking-[0.16em] uppercase text-[var(--pbb-ink)] leading-none">
          Pebbles
        </div>
        <div className="mt-0.5 font-mono text-[9px] tracking-[0.28em] uppercase text-[var(--pbb-muted)] leading-none">
          Business Bay
        </div>
      </div>
    </Link>
  );
}

function PbbModal() {
  const { activeModal, closeModal } = usePbbTheme();
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [visitType, setVisitType] = useState<"site" | "virtual">("site");
  const [formData, setFormData] = useState({ name: "", contact: "" });

  const handleClose = () => {
    setSubmitted(false);
    setCopied(false);
    closeModal();
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-[var(--pbb-gold)]/70 bg-[var(--pbb-bg)] p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--pbb-gold)]">
                  {activeModal === "brochure"
                    ? "Private Dossier"
                    : activeModal === "concierge"
                      ? "Private Concierge"
                      : "Quick Action"}
                </p>
                <h3 className="mt-1 font-serif text-xl normal-case tracking-wide text-[var(--pbb-ink)]">
                  {activeModal === "brochure"
                    ? "Unlock E-Brochure"
                    : activeModal === "concierge"
                      ? "Schedule a Private Viewing"
                      : "Share Pebbles Business Bay"}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--pbb-line)] text-[var(--pbb-muted)] transition hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {activeModal === "share" ? (
              <div className="mt-5 space-y-4">
                <p className="text-sm text-[var(--pbb-muted)] leading-relaxed">
                  Share this flagship commercial address with your team or
                  advisors.
                </p>
                <div className="flex items-center gap-2 rounded-xl border border-[var(--pbb-line)] bg-[var(--pbb-surface)] p-2">
                  <span className="truncate px-2 font-mono text-xs text-[var(--pbb-muted)]">
                    https://pebblesbusinessbay.com/
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[var(--pbb-gold)] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--pbb-gold-ink)] transition hover:opacity-90"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : submitted ? (
              <div className="mt-6 rounded-xl border border-[var(--pbb-gold)]/50 bg-[var(--pbb-surface)] p-5 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[var(--pbb-gold)] text-[var(--pbb-gold-ink)]">
                  <Check className="h-5 w-5" />
                </div>
                <p className="mt-3 font-serif text-lg text-[var(--pbb-ink)]">
                  Request Received
                </p>
                <p className="mt-1 text-xs text-[var(--pbb-muted)]">
                  {activeModal === "brochure"
                    ? "Our concierge will share the E-Brochure access link shortly."
                    : "Our leasing team will contact you to confirm your private walkthrough."}
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-4 rounded-full bg-[var(--pbb-gold)] px-6 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--pbb-gold-ink)]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-5 space-y-3.5"
              >
                <p className="text-xs text-[var(--pbb-muted)] leading-relaxed">
                  {activeModal === "brochure"
                    ? "Enter your details to receive the architectural dossier and floor-plate PDF."
                    : "Book a curated tour of Pebbles Business Bay with our enterprise leasing desk."}
                </p>

                {activeModal === "concierge" && (
                  <input
                    required
                    type="text"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, name: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[var(--pbb-line)] bg-[var(--pbb-surface)] px-3.5 py-2.5 text-sm text-[var(--pbb-ink)] placeholder:text-[var(--pbb-muted)] focus:border-[var(--pbb-gold)] focus:outline-none"
                  />
                )}

                <input
                  required
                  type="text"
                  placeholder={
                    activeModal === "brochure"
                      ? "Mobile / Work Email"
                      : "Phone / WhatsApp Number"
                  }
                  value={formData.contact}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, contact: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[var(--pbb-line)] bg-[var(--pbb-surface)] px-3.5 py-2.5 text-sm text-[var(--pbb-ink)] placeholder:text-[var(--pbb-muted)] focus:border-[var(--pbb-gold)] focus:outline-none"
                />

                {activeModal === "concierge" && (
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setVisitType("site")}
                      className={`rounded-xl border px-3 py-2.5 font-mono text-[11px] uppercase tracking-wider transition ${
                        visitType === "site"
                          ? "border-[var(--pbb-gold)] bg-[var(--pbb-gold-soft)] text-[var(--pbb-gold)]"
                          : "border-[var(--pbb-line)] text-[var(--pbb-muted)] hover:border-[var(--pbb-gold)]/50"
                      }`}
                    >
                      Private Site Visit
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisitType("virtual")}
                      className={`rounded-xl border px-3 py-2.5 font-mono text-[11px] uppercase tracking-wider transition ${
                        visitType === "virtual"
                          ? "border-[var(--pbb-gold)] bg-[var(--pbb-gold-soft)] text-[var(--pbb-gold)]"
                          : "border-[var(--pbb-line)] text-[var(--pbb-muted)] hover:border-[var(--pbb-gold)]/50"
                      }`}
                    >
                      Virtual Tour
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-2 w-full rounded-full bg-[var(--pbb-gold)] py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-gold-ink)] transition hover:opacity-90"
                >
                  {activeModal === "brochure"
                    ? "Send Access Link"
                    : "Confirm Request"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PbbShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { theme, toggleTheme, openModal } = usePbbTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);

  useEffect(() => {
    const onScroll = () =>
      setStickyVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Fixed Architectural Navbar — ADC-style */}
      <header className="fixed inset-x-0 top-0 z-[80] border-b border-[var(--pbb-line)] bg-[var(--pbb-bg)]/95 backdrop-blur-md transition-all duration-500">
        <div className="container-x flex h-[66px] sm:h-[78px] md:h-[86px] items-center justify-between gap-4">
          <PbbLogo compact />

          {/* Right-aligned Desktop Navigation & Controls */}
          <div className="ml-auto flex items-center gap-6 lg:gap-9">
            <nav
              className="hidden lg:flex items-center gap-[30px]"
              aria-label="Primary"
            >
              {NAV_LINKS.map((link) => {
                const active = pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`relative font-ui text-[11.5px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-[var(--pbb-gold)] after:transition-all after:duration-500 ${
                      active
                        ? "text-[var(--pbb-ink)] after:w-full"
                        : "text-[var(--pbb-muted)] hover:text-[var(--pbb-ink)] after:w-0 hover:after:w-full"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => openModal("brochure")}
                className="relative font-ui text-[11.5px] font-medium uppercase tracking-[0.22em] text-[var(--pbb-gold)] transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-[var(--pbb-gold)] after:transition-all after:duration-500 hover:after:w-full"
              >
                E-Brochure
              </button>
            </nav>

            <div className="flex items-center gap-2.5">
              {/* Theme toggle paused (do not remove)
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "ivory" ? "Midnight Blueprint" : "Atelier Ivory"} theme`}
                className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-surface)] px-3 font-ui text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[var(--pbb-ink)] transition hover:border-[var(--pbb-gold)]"
              >
                {theme === "ivory" ? (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[var(--pbb-gold)]" />
                    <span className="hidden sm:inline">Midnight</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[var(--pbb-gold)]" />
                    <span className="hidden sm:inline">Ivory</span>
                  </>
                )}
              </button>
              */}

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-surface)] text-[var(--pbb-ink)] lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Editorial Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[var(--pbb-bg)]/98 backdrop-blur-lg lg:hidden"
          >
            <div className="flex h-full flex-col p-6">
              <div className="flex items-center justify-between border-b border-[var(--pbb-line)] pb-5">
                <PbbLogo />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--pbb-line)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-8 flex flex-col divide-y divide-[var(--pbb-line)] font-mono text-xs uppercase tracking-[0.2em]">
                {NAV_LINKS.map((link, idx) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-4 text-[var(--pbb-ink)] hover:text-[var(--pbb-gold)]"
                  >
                    <span>
                      0{idx + 1} · {link.label}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[var(--pbb-gold)]" />
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openModal("brochure");
                  }}
                  className="flex items-center justify-between py-4 text-left text-[var(--pbb-gold)]"
                >
                  <span>07 · E-Brochure</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 pt-[66px] sm:pt-[78px] md:pt-[86px]">{children}</main>

      {/* Architectural Footer — matches Abhinav Group section background */}
      <footer className="relative overflow-hidden bg-[#0E141B] text-pearl">
        <div className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-[#D4B47A]/12 blur-[120px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-[380px] w-[380px] rounded-full bg-[#4A593A]/20 blur-[120px]" />
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />

        <div className="container-x relative pb-24 pt-24 md:pb-12 md:pt-32">
          <div className="grid gap-14 md:grid-cols-12">
            {/* Mark + tagline + socials */}
            <div className="md:col-span-4">
              <div className="flex items-center gap-3">
                <img
                  src="https://pebblesbusinessbay.com/wp-content/uploads/2025/12/cropped-PBB_Final-logo_symbol-2-1-270x270.png"
                  alt="Pebbles Business Bay"
                  className="h-12 w-12 rounded-lg object-contain"
                />
                <div>
                  <div className="font-display text-base uppercase tracking-[0.16em] text-pearl">
                    Pebbles Business Bay
                  </div>
                  <div className="mt-0.5 font-ui text-[0.58rem] uppercase tracking-[0.26em] text-sandstone/85">
                    By Abhinav Group, Pune
                  </div>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-[0.9rem] leading-[1.85] text-pearl/65">
                Premium Grade-A office spaces in Wakad, Pune designed to
                redefine productivity. Intended solely for leasing — not
                applicable for sale.
              </p>
              <div className="mt-7 flex gap-5">
                {[
                  {
                    href: "https://www.instagram.com/abhinavgroup?igsh=MXY4bzgxNWh3bGVxdQ==",
                    label: "Instagram",
                    Icon: InstagramLogo,
                  },
                  {
                    href: "https://www.facebook.com/share/1GAVQJ6r2k/",
                    label: "Facebook",
                    Icon: FacebookLogo,
                  },
                  {
                    href: "https://www.linkedin.com/company/abhinavgroup/",
                    label: "LinkedIn",
                    Icon: LinkedinLogo,
                  },
                  {
                    href: "https://youtube.com/@abhinavgrouppune?si=OZiHj2y7r-2mpfDk",
                    label: "YouTube",
                    Icon: YoutubeLogo,
                  },
                  {
                    href: "https://wa.me/917219550090",
                    label: "WhatsApp",
                    Icon: WhatsappLogo,
                  },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="text-pearl/60 transition-colors duration-300 hover:text-saffron"
                  >
                    <Icon size={20} weight="regular" />
                  </a>
                ))}
              </div>
            </div>

            {/* Site address & contact */}
            <div className="md:col-span-4">
              <p className="font-ui text-[0.6rem] uppercase tracking-[0.3em] text-sandstone/90">
                Site Address
              </p>
              <div className="mt-4 space-y-3.5 text-[0.95rem] text-pearl/75">
                <div className="flex gap-3 leading-relaxed">
                  <MapPin
                    size={17}
                    weight="thin"
                    className="mt-1 shrink-0 text-[var(--pbb-gold)]"
                  />
                  <span>
                    Pebbles Business Bay, Sr. No. 132(P), 121(P),
                    <br />
                    Opp. Phoenix Mall of the Millennium,
                    <br />
                    Near My Car Showroom, Wakad, Pune - 411057
                  </span>
                </div>
                <a
                  href="tel:+917219550090"
                  className="flex items-center gap-3 transition-colors hover:text-pearl"
                >
                  <PhoneCall
                    size={17}
                    weight="thin"
                    className="shrink-0 text-[var(--pbb-gold)]"
                  />
                  <span>+91 7219550090</span>
                </a>
                <a
                  href="mailto:hello@pebblesbusinessbay.com"
                  className="flex items-center gap-3 break-all transition-colors hover:text-pearl"
                >
                  <EnvelopeSimple
                    size={17}
                    weight="thin"
                    className="shrink-0 text-[var(--pbb-gold)]"
                  />
                  <span>hello@pebblesbusinessbay.com</span>
                </a>
              </div>
            </div>

            {/* Important Links */}
            <nav className="md:col-span-2" aria-label="Important links">
              <p className="font-ui text-[0.6rem] uppercase tracking-[0.3em] text-sandstone/90">
                Important Links
              </p>
              <ul className="mt-6 space-y-3.5">
                {[
                  { to: "/about", label: "About / Developer" },
                  { to: "/contact", label: "Contact Us" },
                  { to: "/wireframes", label: "Wireframe Index" },
                ].map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-[0.95rem] text-pearl/75 transition-colors duration-300 hover:text-pearl"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => openModal("brochure")}
                    className="text-[0.95rem] text-pearl/75 transition-colors duration-300 hover:text-saffron"
                  >
                    E-Brochure
                  </button>
                </li>
              </ul>
            </nav>

            {/* Explore */}
            <nav className="md:col-span-2" aria-label="Explore">
              <p className="font-ui text-[0.6rem] uppercase tracking-[0.3em] text-sandstone/90">
                Explore
              </p>
              <ul className="mt-6 space-y-3.5">
                {[
                  { to: "/location", label: "Location" },
                  { to: "/building-plan", label: "Building Plan" },
                  { to: "/walkthrough-360", label: "360 Experience" },
                ].map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-[0.95rem] text-pearl/75 transition-colors duration-300 hover:text-pearl"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Small print */}
          <div className="mt-20 flex flex-col gap-4 border-t border-pearl/12 pt-7 md:flex-row md:items-center md:justify-between">
            <p className="font-ui text-[0.62rem] tracking-[0.08em] text-pearl/45">
              © {new Date().getFullYear()} Pebbles Business Bay · Abhinav Group,
              Pune. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-6 font-ui text-[0.62rem] uppercase tracking-[0.16em] text-pearl/55">
              <span>Leasing Only · Not For Sale</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Concierge Bar — ADC StickyCTA style */}
      <AnimatePresence>
        {stickyVisible && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] flex justify-center px-4 pb-[max(0.85rem,env(safe-area-inset-bottom))] md:justify-end md:px-8 md:pb-8"
          >
            <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-[var(--pbb-line)] bg-[var(--pbb-bg)]/95 p-1.5 shadow-[0_18px_44px_-16px_rgba(42,42,42,0.45)] backdrop-blur-md">
              <button
                type="button"
                onClick={() => openModal("share")}
                aria-label="Share this page"
                className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--pbb-ink)]/80 transition-colors duration-300 hover:bg-[var(--pbb-surface)] active:bg-[var(--pbb-surface)]"
              >
                <ShareNetwork size={19} weight="regular" />
              </button>
              <span className="h-6 w-px bg-[var(--pbb-line)]" />
              <a
                href="https://wa.me/917219550090"
                target="_blank"
                rel="noreferrer"
                aria-label="Chat on WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full text-[#4A593A] transition-colors duration-300 hover:bg-[#4A593A]/10 active:bg-[#4A593A]/10"
              >
                <WhatsappLogo size={21} weight="regular" />
              </a>
              <button
                type="button"
                onClick={() => openModal("concierge")}
                aria-label="Send an inquiry"
                className="ml-0.5 flex h-11 items-center gap-2 rounded-full bg-[var(--pbb-gold)] pl-4 pr-5 text-[var(--pbb-gold-ink)] transition-colors duration-300 hover:opacity-90"
              >
                <ChatCircleText size={18} weight="regular" />
                <span className="font-ui text-[0.66rem] font-semibold uppercase tracking-[0.18em]">
                  Enquire
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <PbbModal />
    </div>
  );
}

