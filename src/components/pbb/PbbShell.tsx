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
        src="/logos/pbb-logo.png"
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
  const [countryCode, setCountryCode] = useState("+91");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "",
    phone: "",
    interest: "",
  });
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
  }>({});

  const modalField =
    "w-full border-b border-[var(--pbb-line)] bg-transparent px-0 py-3 font-body text-[1rem] text-[var(--pbb-ink)] outline-none transition-colors duration-300 placeholder:text-[var(--pbb-muted)]/70 focus:border-[var(--pbb-gold)]";

  const COUNTRY_CODES = [
    { code: "+91", country: "IN", flag: "🇮🇳" },
    { code: "+1", country: "US", flag: "🇺🇸" },
    { code: "+44", country: "GB", flag: "🇬🇧" },
    { code: "+971", country: "AE", flag: "🇦🇪" },
    { code: "+65", country: "SG", flag: "🇸🇬" },
    { code: "+61", country: "AU", flag: "🇦🇺" },
    { code: "+49", country: "DE", flag: "🇩🇪" },
    { code: "+33", country: "FR", flag: "🇫🇷" },
  ];

  const SPACE_OPTIONS = [
    "Full Floor Plate (31,682 Sq. Ft.)",
    "Half Floor / Wing",
    "Boutique Enterprise Suite",
    "Retail / F&B Atrium",
    "Custom Built-to-Suit Lease",
  ];

  const handleClose = () => {
    setSubmitted(false);
    setCopied(false);
    setErrors({});
    closeModal();
  };

  useEffect(() => {
    if (!activeModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeModal]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!formData.name.trim()) next.name = "Please enter your name.";
    const digits = formData.phone.replace(/\D+/g, "");
    if (!formData.phone.trim()) next.phone = "Please enter your phone number.";
    else if (digits.length < 7 || digits.length > 15)
      next.phone = "Enter a valid phone number.";
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())
    ) {
      next.email = "Enter a valid email address.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label={
            activeModal === "share" ? "Share Pebbles Business Bay" : "Enquire Now"
          }
          className="fixed inset-0 z-[90] flex items-end justify-center bg-black/55 backdrop-blur-[2px] md:items-center md:p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ y: 48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 32, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-[24px] bg-[var(--pbb-bg)] px-6 pb-8 pt-7 shadow-[0_24px_80px_rgba(0,0,0,0.3)] sm:px-8 sm:pb-9 sm:pt-8 md:rounded-[24px] md:px-10"
          >
            {/* ADC-style top gold accent bar */}
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[var(--pbb-gold)]/70 via-[var(--pbb-gold)] to-[var(--pbb-gold)]/70" />

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close dialog"
              className="absolute right-5 top-5 p-1 text-[var(--pbb-muted)] transition-colors hover:text-[var(--pbb-gold)]"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="pr-8 font-display text-[1.25rem] uppercase tracking-[0.05em] text-[var(--pbb-ink)] sm:text-[1.45rem] sm:whitespace-nowrap">
              {activeModal === "share"
                ? "Share Pebbles Business Bay"
                : activeModal === "brochure"
                  ? "Download E-Brochure"
                  : "Enquire Now"}
            </h3>

            {activeModal === "share" ? (
              <div className="mt-4 space-y-4">
                <p className="text-[0.92rem] leading-relaxed text-[var(--pbb-muted)]">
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
              <div className="mt-6 rounded-2xl border border-[var(--pbb-gold)]/50 bg-[var(--pbb-surface)] p-6 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[var(--pbb-gold)] text-[var(--pbb-gold-ink)]">
                  <Check className="h-5 w-5" />
                </div>
                <p className="mt-3 font-display text-lg text-[var(--pbb-ink)]">
                  Request Received
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--pbb-muted)]">
                  {activeModal === "brochure"
                    ? "Our leasing desk will share the E-Brochure access link shortly."
                    : "Thank you! Our team will get back to you shortly."}
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-5 rounded-[10px] bg-[var(--pbb-gold)] px-7 py-2.5 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-gold-ink)] transition hover:opacity-90"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--pbb-muted)] sm:whitespace-nowrap">
                  {activeModal === "brochure"
                    ? "Enter your details to receive the E-Brochure."
                    : "Fill in your details and we will get back to you."}
                </p>

                <form
                  className="mt-7 space-y-5"
                  noValidate
                  onSubmit={handleSubmit}
                >
                  {/* Name */}
                  <div>
                    <input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="Name*"
                      className={modalField}
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="Email"
                      className={modalField}
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* City (Optional) */}
                  <div>
                    <input
                      value={formData.city}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, city: e.target.value }))
                      }
                      placeholder="City (Optional)"
                      className={modalField}
                      autoComplete="address-level2"
                    />
                  </div>

                  {/* Phone No. with Country Code */}
                  <div>
                    <div className="flex items-center gap-3 border-b border-[var(--pbb-line)] py-1 transition-colors duration-300 focus-within:border-[var(--pbb-gold)]">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="cursor-pointer bg-transparent py-2 font-body text-[0.95rem] text-[var(--pbb-ink)] outline-none"
                        aria-label="Country Code"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option
                            key={`${c.country}-${c.code}`}
                            value={c.code}
                            className="bg-[var(--pbb-bg)] text-[var(--pbb-ink)]"
                          >
                            {c.flag} {c.code}
                          </option>
                        ))}
                      </select>

                      <div className="h-4 w-px shrink-0 bg-[var(--pbb-line)]" />

                      <input
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, phone: e.target.value }))
                        }
                        placeholder="Phone No.*"
                        className="w-full bg-transparent py-2 font-body text-[1rem] text-[var(--pbb-ink)] outline-none placeholder:text-[var(--pbb-muted)]/70"
                        autoComplete="tel"
                        inputMode="tel"
                        aria-invalid={!!errors.phone}
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Space Requirement */}
                  <div>
                    <select
                      value={formData.interest}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, interest: e.target.value }))
                      }
                      className={`${modalField} cursor-pointer appearance-none`}
                      aria-label="Select Space Requirement"
                    >
                      <option
                        value=""
                        className="bg-[var(--pbb-bg)] text-[var(--pbb-muted)]"
                      >
                        Select space requirement
                      </option>
                      {SPACE_OPTIONS.map((opt) => (
                        <option
                          key={opt}
                          value={opt}
                          className="bg-[var(--pbb-bg)] text-[var(--pbb-ink)]"
                        >
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-[10px] bg-[var(--pbb-gold)] py-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[var(--pbb-gold-ink)] transition-opacity duration-300 hover:opacity-90"
                    >
                      {activeModal === "brochure"
                        ? "Download E-Brochure"
                        : "Submit"}
                    </button>
                  </div>
                </form>
              </>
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

      {/* Discrete Edge-Tucked Theme Toggle (hidden by default, slides out on hover) */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "ivory" ? "Midnight Blueprint" : "Atelier Ivory"} theme`}
        title={`Switch to ${theme === "ivory" ? "Midnight Blueprint" : "Atelier Ivory"} mode`}
        className="fixed bottom-6 left-0 z-40 inline-flex -translate-x-[calc(100%-34px)] items-center gap-2.5 rounded-r-full border border-l-0 border-[var(--pbb-line)] bg-[var(--pbb-surface)]/95 py-2.5 pl-4 pr-3 font-ui text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[var(--pbb-ink)] shadow-lg backdrop-blur-md transition-transform duration-300 hover:translate-x-0 hover:border-[var(--pbb-gold)] focus-visible:translate-x-0"
      >
        <span>{theme === "ivory" ? "Dark Mode" : "Light Mode"}</span>
        {theme === "ivory" ? (
          <Moon className="h-4 w-4 shrink-0 text-[var(--pbb-gold)]" />
        ) : (
          <Sun className="h-4 w-4 shrink-0 text-[var(--pbb-gold)]" />
        )}
      </button>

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
                  src="/logos/pbb-logo.png"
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
              <a
                href="https://maharera.mahaonline.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-md border border-pearl/15 bg-pearl/[0.04] px-3 py-1.5 font-ui text-[0.68rem] tracking-[0.06em] text-pearl/85 transition-colors hover:border-[#D4B47A]/60 hover:text-[#D4B47A]"
              >
                <span className="text-[0.6rem] uppercase tracking-[0.14em] text-[#D4B47A]">
                  MahaRERA
                </span>
                <span className="font-semibold">PC1260002602561</span>
              </a>
              <p className="mt-5 max-w-sm text-[0.9rem] leading-[1.85] text-pearl/65">
                Premium Grade-A office spaces in Wakad, Pune designed to
                redefine productivity.
              </p>
              <div className="mt-7 flex gap-5">
                {[
                  {
                    href: "https://www.instagram.com/abhinavgroup?igsh=MXY4bzgxNWh3bGVxdQ==",
                    label: "Instagram",
                    Icon: InstagramLogo,
                  },
                  {
                    href: "https://www.facebook.com/AbhinavGroup/",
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
            {/* <div className="flex flex-wrap gap-6 font-ui text-[0.62rem] uppercase tracking-[0.16em] text-pearl/55">
              <span>Leasing Only · Not For Sale</span>
            </div> */}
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

