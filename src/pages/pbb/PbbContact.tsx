import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  CircleNotch,
  Clock,
  EnvelopeSimple,
  MapPin,
  PaperPlaneTilt,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { PBB_GOOGLE_MAPS_URL, PBB_SITE_ADDRESS } from "@/data/pbbLocation";
import { usePbbTheme } from "@/components/pbb/PbbThemeContext";
import PbbHeroWave3D from "@/components/pbb/PbbHeroWave3D";

const field =
  "w-full border-b border-[var(--pbb-line)] bg-transparent px-0 py-3.5 font-body text-[1rem] text-[var(--pbb-ink)] outline-none transition-colors duration-300 placeholder:text-[var(--pbb-muted)]/70 focus:border-[var(--pbb-gold)]";

const COUNTRY_CODES = [
  { code: "+91", country: "IN", flag: "🇮🇳" },
  { code: "+1", country: "US", flag: "🇺🇸" },
  { code: "+44", country: "GB", flag: "🇬🇧" },
  { code: "+971", country: "AE", flag: "🇦🇪" },
  { code: "+65", country: "SG", flag: "🇸🇬" },
  { code: "+61", country: "AU", flag: "🇦🇺" },
  { code: "+49", country: "DE", flag: "🇩🇪" },
  { code: "+33", country: "FR", flag: "🇫🇷" },
] as const;

const SPACE_REQUIREMENTS = [
  "Full Floor Plate (31,682 Sq. Ft.)",
  "Half Floor / Wing",
  "Boutique Enterprise Suite",
  "Retail / F&B Atrium",
  "Custom Built-to-Suit Lease",
] as const;

const PBB_CONTACT = {
  email: "hello@pebblesbusinessbay.com",
  phone: "+91 7219550090",
  whatsappNumber: "917219550090",
  hours: "Mon - Sat: 10 AM - 6 PM",
  closedDay: "Sun: Off",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Phoenix+Mall+of+the+Millennium+Wakad+Pune&output=embed",
};

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

const isValidPhone = (phone: string) =>
  phone.replace(/\D/g, "").length >= 7;

export default function PbbContact() {
  const { theme } = usePbbTheme();
  const formCardRef = useRef<HTMLFormElement>(null);
  const [countryCode, setCountryCode] = useState("+91");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "",
    message: "",
  });
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
      if (key in errors) {
        setErrors((prev) => ({ ...prev, [key]: undefined }));
      }
    };

  const validate = () => {
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.phone.trim()) next.phone = "Please enter your phone number.";
    else if (!isValidPhone(form.phone))
      next.phone = "Enter a valid phone number.";
    if (form.email.trim() && !isValidEmail(form.email))
      next.email = "Enter a valid email address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;
    setIsSubmitting(true);
    // Simulate quick confirmation until backend endpoint is wired
    await new Promise((r) => window.setTimeout(r, 500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const whatsappHref = `https://wa.me/${PBB_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    "Hello Pebbles Business Bay, I would like to enquire about office leasing.",
  )}`;

  const telHref = `tel:${PBB_CONTACT.phone.replace(/\s+/g, "")}`;

  return (
    <div className="w-full">
      {/* 01. CONTACT US — ADC-style Info (Left) + Inquiry Form Card (Right) */}
      <section
        className={`relative overflow-hidden border-b border-[var(--pbb-line)] py-16 md:py-24 lg:py-28 ${
          theme === "midnight" ? "bg-[var(--pbb-bg)]" : "bg-white"
        }`}
      >
        {/* 3D Interactive Water Ripple Mesh */}
        <PbbHeroWave3D anchorRef={formCardRef} />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${
            theme === "midnight"
              ? "from-[var(--pbb-bg)]/85 via-[var(--pbb-bg)]/35 to-transparent"
              : "from-white/85 via-white/35 to-transparent"
          }`}
        />
        <div className="container-x relative z-10">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* LEFT: Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8 lg:col-span-6"
            >
              <div>
                <h1 className="font-display text-[2.2rem] leading-[1.12] text-[var(--pbb-ink)] sm:text-[3rem] md:text-[3.5rem]">
                  Contact Us
                </h1>
                <div className="my-5 h-[2px] w-10 rounded-full bg-[var(--pbb-gold)]" />
                <p className="max-w-lg text-sm leading-[1.8] text-[var(--pbb-muted)] sm:text-base">
                  Connect with our leasing concierge for floor-plate
                  availability, custom fit-outs, and private site visits at
                  Pebbles Business Bay.
                </p>
              </div>

              <div className="space-y-0">
                {/* Site Address */}
                <div className="flex items-start gap-4 border-b border-[var(--pbb-line)] py-5 sm:gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--pbb-gold)]/35 bg-[var(--pbb-gold)]/[0.06] text-[var(--pbb-gold)]">
                    <MapPin size={22} weight="duotone" />
                  </div>
                  <div className="mt-1 h-10 w-px shrink-0 bg-[var(--pbb-gold)]/30" />
                  <div>
                    <p className="font-ui text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--pbb-gold)]">
                      Site Address
                    </p>
                    <a
                      href={PBB_GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1.5 block text-[0.95rem] leading-relaxed text-[var(--pbb-ink)]/85 transition-colors hover:text-[var(--pbb-gold)] sm:text-[1rem]"
                    >
                      {PBB_SITE_ADDRESS}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 border-b border-[var(--pbb-line)] py-5 sm:gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--pbb-gold)]/35 bg-[var(--pbb-gold)]/[0.06] text-[var(--pbb-gold)]">
                    <EnvelopeSimple size={22} weight="duotone" />
                  </div>
                  <div className="mt-1 h-10 w-px shrink-0 bg-[var(--pbb-gold)]/30" />
                  <div>
                    <p className="font-ui text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--pbb-gold)]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PBB_CONTACT.email}`}
                      className="mt-1.5 inline-block break-all text-[0.95rem] text-[var(--pbb-ink)]/85 transition-colors hover:text-[var(--pbb-gold)] sm:text-[1rem]"
                    >
                      {PBB_CONTACT.email}
                    </a>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-4 border-b border-[var(--pbb-line)] py-5 sm:gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--pbb-gold)]/35 bg-[var(--pbb-gold)]/[0.06] text-[var(--pbb-gold)]">
                    <Clock size={22} weight="duotone" />
                  </div>
                  <div className="mt-1 h-10 w-px shrink-0 bg-[var(--pbb-gold)]/30" />
                  <div>
                    <p className="font-ui text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--pbb-gold)]">
                      Working Hours
                    </p>
                    <p className="mt-1.5 space-x-3 text-[0.95rem] text-[var(--pbb-ink)]/85 sm:text-[1rem]">
                      <span>{PBB_CONTACT.hours}</span>
                      <span className="text-[var(--pbb-muted)]/50">|</span>
                      <span>{PBB_CONTACT.closedDay}</span>
                    </p>
                  </div>
                </div>

                {/* Call Us */}
                <div className="flex items-start gap-4 py-5 sm:gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--pbb-gold)]/35 bg-[var(--pbb-gold)]/[0.06] text-[var(--pbb-gold)]">
                    <Phone size={22} weight="duotone" />
                  </div>
                  <div className="mt-1 h-10 w-px shrink-0 bg-[var(--pbb-gold)]/30" />
                  <div>
                    <p className="font-ui text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--pbb-gold)]">
                      Call Us
                    </p>
                    <a
                      href={telHref}
                      className="mt-1.5 inline-block text-[0.95rem] text-[var(--pbb-ink)]/85 transition-colors hover:text-[var(--pbb-gold)] sm:text-[1rem]"
                    >
                      {PBB_CONTACT.phone}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: Get in Touch Form Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-6"
            >
              <form
                ref={formCardRef}
                noValidate
                onSubmit={handleSubmit}
                className="rounded-[25px] border border-[var(--pbb-line)] bg-[var(--pbb-surface)]/92 p-7 shadow-md backdrop-blur-md transition-all duration-500 hover:shadow-[0_16px_50px_rgba(0,0,0,0.08)] sm:p-10 md:p-12"
              >
                <h2 className="font-display text-[1.9rem] uppercase leading-[1.05] tracking-[0.04em] text-[var(--pbb-ink)] md:text-[2.2rem]">
                  Get in Touch
                </h2>
                <p className="mt-3 text-[0.95rem] leading-[1.85] text-[var(--pbb-muted)] sm:text-[1rem]">
                  Share your details, and our leasing team will connect with
                  you.
                </p>

                {submitted ? (
                  <div className="mt-8 space-y-4 rounded-2xl border border-[var(--pbb-gold)]/50 bg-[var(--pbb-bg)] p-6 text-center">
                    <CheckCircle
                      size={40}
                      weight="duotone"
                      className="mx-auto text-[var(--pbb-gold)]"
                    />
                    <h3 className="font-display text-lg text-[var(--pbb-ink)]">
                      Thank You for Reaching Out
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--pbb-muted)]">
                      Your leasing enquiry has been noted. Our concierge team
                      will connect with you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: "",
                          phone: "",
                          email: "",
                          interest: "",
                          message: "",
                        });
                      }}
                      className="mt-2 inline-flex items-center justify-center rounded-full border border-[var(--pbb-line)] px-6 py-2.5 font-ui text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--pbb-ink)] transition-colors hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)]"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mt-8 space-y-6">
                      <div>
                        <input
                          placeholder="Name*"
                          value={form.name}
                          onChange={set("name")}
                          className={field}
                          autoComplete="name"
                          aria-invalid={!!errors.name}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-red-500">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Phone with Country Code */}
                      <div>
                        <div className="flex items-center gap-3 border-b border-[var(--pbb-line)] py-1.5 transition-colors duration-300 focus-within:border-[var(--pbb-gold)]">
                          <select
                            value={countryCode}
                            onChange={(e) => setCountryCode(e.target.value)}
                            className="cursor-pointer bg-transparent py-2.5 font-body text-[0.95rem] text-[var(--pbb-ink)] outline-none"
                            aria-label="Country Code"
                          >
                            {COUNTRY_CODES.map((c) => (
                              <option
                                key={`${c.country}-${c.code}`}
                                value={c.code}
                                className="bg-[var(--pbb-surface)] text-[var(--pbb-ink)]"
                              >
                                {c.flag} {c.code}
                              </option>
                            ))}
                          </select>
                          <div className="h-5 w-px shrink-0 bg-[var(--pbb-line)]" />
                          <input
                            placeholder="Phone No.*"
                            value={form.phone}
                            onChange={set("phone")}
                            className="w-full bg-transparent py-2.5 font-body text-[1rem] text-[var(--pbb-ink)] outline-none placeholder:text-[var(--pbb-muted)]/70"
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

                      {/* Email */}
                      <div>
                        <input
                          type="email"
                          placeholder="Email"
                          value={form.email}
                          onChange={set("email")}
                          className={field}
                          autoComplete="email"
                          aria-invalid={!!errors.email}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-500">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* Space Requirement */}
                      <select
                        value={form.interest}
                        onChange={set("interest")}
                        className={`${field} cursor-pointer appearance-none`}
                        aria-label="Space requirement"
                      >
                        <option
                          value=""
                          className="bg-[var(--pbb-surface)] text-[var(--pbb-muted)]"
                        >
                          Select space requirement
                        </option>
                        {SPACE_REQUIREMENTS.map((item) => (
                          <option
                            key={item}
                            value={item}
                            className="bg-[var(--pbb-surface)] text-[var(--pbb-ink)]"
                          >
                            {item}
                          </option>
                        ))}
                      </select>

                      <textarea
                        rows={4}
                        placeholder="Message"
                        value={form.message}
                        onChange={set("message")}
                        className={`${field} min-h-[120px] resize-none`}
                      />
                    </div>

                    <div className="mt-9 flex flex-wrap items-center gap-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex w-full items-center justify-center gap-2.5 rounded-[10px] bg-[var(--pbb-gold)] px-8 py-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[var(--pbb-gold-ink)] transition-opacity duration-300 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                      >
                        {isSubmitting ? (
                          <CircleNotch size={18} className="animate-spin" />
                        ) : (
                          <PaperPlaneTilt size={16} />
                        )}
                        <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
                      </button>

                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2.5 rounded-[10px] border border-[var(--pbb-line)] bg-transparent px-7 py-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--pbb-ink)] transition-colors duration-300 hover:border-[var(--pbb-gold)] hover:text-[var(--pbb-gold)] sm:w-auto"
                      >
                        <WhatsappLogo size={18} weight="fill" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 02. FIND US ON GOOGLE MAP */}
      <section className="bg-[var(--pbb-surface)] py-16 md:py-24">
        <div className="container-x">
          <motion.div
            {...fadeUp}
            className="mx-auto mb-10 max-w-4xl text-center"
          >
            <h2 className="h-section text-[var(--pbb-ink)]">
              Find Us on Google Map
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.85] text-[var(--pbb-muted)] sm:text-lg">
              Visit Pebbles Business Bay in Wakad, Pune. Our leasing team will
              be happy to welcome you and assist with your enquiries.
            </p>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="w-full overflow-hidden rounded-[24px] border-4 border-[var(--pbb-bg)] shadow-[0_25px_60px_rgba(0,0,0,0.12)] sm:rounded-[32px]"
          >
            <iframe
              title="Pebbles Business Bay — Wakad, Pune Location"
              src={PBB_CONTACT.mapEmbedUrl}
              className="h-[460px] w-full border-0 sm:h-[540px] md:h-[600px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}

