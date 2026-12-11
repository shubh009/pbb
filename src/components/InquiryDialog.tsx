import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, PaperPlaneTilt, CircleNotch } from "@phosphor-icons/react";
import { navProjects } from "@/lib/projects";
import { site } from "@/lib/site.config";
import { submitLead } from "@/lib/api";

interface InquiryContextValue {
  open: (presetProject?: string) => void;
}

const InquiryContext = createContext<InquiryContextValue>({ open: () => {} });

export const useInquiry = () => useContext(InquiryContext);

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preset, setPreset] = useState<string | undefined>();

  const open = useCallback((presetProject?: string) => {
    setPreset(presetProject);
    setIsOpen(true);
  }, []);

  return (
    <InquiryContext.Provider value={{ open }}>
      {children}
      <InquiryDialog isOpen={isOpen} preset={preset} onClose={() => setIsOpen(false)} />
    </InquiryContext.Provider>
  );
}

const field =
  "w-full border-b border-charcoal/20 bg-transparent px-0 py-3 font-body text-[1rem] text-charcoal outline-none transition-colors duration-300 placeholder:text-warmgrey focus:border-saffron";

export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isValidPhone = (v: string) => {
  const digits = v.replace(/\D+/g, "");
  return digits.length >= 7 && digits.length <= 15;
};

const countryCodes = [
  { code: "+91", country: "IN", flag: "🇮🇳" },
  { code: "+1", country: "US", flag: "🇺🇸" },
  { code: "+44", country: "GB", flag: "🇬🇧" },
  { code: "+971", country: "AE", flag: "🇦🇪" },
  { code: "+1", country: "CA", flag: "🇨🇦" },
  { code: "+61", country: "AU", flag: "🇦🇺" },
  { code: "+49", country: "DE", flag: "🇩🇪" },
  { code: "+33", country: "FR", flag: "🇫🇷" },
  { code: "+65", country: "SG", flag: "🇸🇬" },
];

function InquiryDialog({
  isOpen,
  preset,
  onClose,
}: {
  isOpen: boolean;
  preset?: string;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setInterest(preset ?? "");
      setErrors({});
      setIsSubmitting(false);
    }
  }, [isOpen, preset]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const fullPhone = `${countryCode} ${phone}`.trim();

  const validate = () => {
    const next: typeof errors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!phone.trim()) next.phone = "Please enter your phone number.";
    else if (!isValidPhone(phone)) next.phone = "Enter a valid phone number.";
    if (email.trim() && !isValidEmail(email)) next.email = "Enter a valid email address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);

    const metaParts: string[] = [];
    if (interest) metaParts.push(`Project: ${interest}`);
    if (city) metaParts.push(`City: ${city}`);
    metaParts.push(`Source: Website Popup Modal`);

    await submitLead({
      name: name.trim(),
      email: email.trim(),
      mobile: fullPhone,
      meta: metaParts.join(", "),
    });

    setIsSubmitting(false);
    onClose();
    navigate("/thank-you");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center md:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          role="dialog"
          aria-modal="true"
          aria-label="Enquire Now"
        >
          <button
            aria-label="Close"
            onClick={onClose}
            className="absolute inset-0 bg-ink/50 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ y: 48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 32, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-pearl px-6 pb-8 pt-7 sm:px-8 sm:pb-9 sm:pt-8 md:px-10 rounded-t-[24px] md:rounded-[24px] shadow-[0_24px_80px_rgba(0,0,0,0.3)]"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-bronze via-saffron to-bronze" />
            <button
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute right-5 top-5 p-1 text-charcoal/50 transition-colors hover:text-saffron"
            >
              <X size={20} />
            </button>

            <h3 className="font-display text-[1.6rem] sm:text-[1.8rem] uppercase tracking-[0.06em] text-charcoal">
              Enquire Now
            </h3>
            <p className="mt-2 text-[0.92rem] leading-relaxed text-charcoal/70">
              Fill in the following details and we will get back to you shortly.
            </p>

            <form className="mt-7 space-y-5" noValidate onSubmit={handleSubmit}>
              {/* Name */}
              <div>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name*"
                  className={field}
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className={field}
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
              </div>

              {/* City (Not mandatory) */}
              <div>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City (Optional)"
                  className={field}
                  autoComplete="address-level2"
                />
              </div>

              {/* Phone No. with Country Code */}
              <div>
                <div className="flex items-center gap-3 border-b border-charcoal/20 py-1 focus-within:border-saffron transition-colors duration-300">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="bg-transparent py-2 font-body text-[0.95rem] text-charcoal outline-none cursor-pointer"
                    aria-label="Country Code"
                  >
                    {countryCodes.map((c) => (
                      <option key={`${c.country}-${c.code}`} value={c.code}>
                        {c.flag} {c.code}
                      </option>
                    ))}
                  </select>

                  <div className="h-4 w-px shrink-0 bg-charcoal/25" />

                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone No.*"
                    className="w-full bg-transparent py-2 font-body text-[1rem] text-charcoal outline-none placeholder:text-warmgrey"
                    autoComplete="tel"
                    inputMode="tel"
                    aria-invalid={!!errors.phone}
                  />
                </div>
                {errors.phone && <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>}
              </div>

              {/* Select Project */}
              <div>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className={`${field} cursor-pointer appearance-none`}
                  aria-label="Select Project"
                >
                  <option value="">Select Project</option>
                  {navProjects.map((p) => (
                    <option key={p.slug} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <div className="pt-3">
                <button type="submit" disabled={isSubmitting} className="btn-saffron w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed">
                  {isSubmitting ? (
                    <CircleNotch size={18} className="animate-spin" />
                  ) : (
                    <PaperPlaneTilt size={16} weight="regular" />
                  )}
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
