import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageShell from "@/components/PageShell";
import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import { navProjects } from "@/lib/projects";
import { site, telLink, whatsappLink, mapEmbeds } from "@/lib/site.config";
import { isValidEmail, isValidPhone } from "@/components/InquiryDialog";
import { submitLead } from "@/lib/api";
import { MapPin, PaperPlaneTilt, Phone, EnvelopeSimple, Clock, WhatsappLogo, CircleNotch } from "@phosphor-icons/react";

const field =
  "w-full border-b border-charcoal/20 bg-transparent px-0 py-3.5 font-body text-[1rem] text-charcoal outline-none transition-colors duration-300 placeholder:text-warmgrey focus:border-saffron";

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

/** Contact: Contact us (info) · Get in Touch (form) · Location (embedded map). */
export default function Contact() {
  const navigate = useNavigate();
  const [countryCode, setCountryCode] = useState("+91");
  const [form, setForm] = useState({ name: "", phone: "", email: "", interest: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const set =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.phone.trim()) next.phone = "Please enter your phone number.";
    else if (!isValidPhone(form.phone)) next.phone = "Enter a valid phone number.";
    if (form.email.trim() && !isValidEmail(form.email)) next.email = "Enter a valid email address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const fullPhone = `${countryCode} ${form.phone}`.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);

    const metaParts: string[] = [];
    if (form.interest) metaParts.push(`Project: ${form.interest}`);
    if (form.message) metaParts.push(`Message: ${form.message}`);
    metaParts.push(`Source: Contact Us Page`);

    await submitLead({
      name: form.name.trim(),
      email: form.email.trim(),
      mobile: fullPhone,
      meta: metaParts.join(", "),
    });

    setIsSubmitting(false);
    navigate("/thank-you");
  };

  const body = [
    form.message || "Hello ADC, I would like to talk about your projects.",
    "",
    form.name && `Name: ${form.name}`,
    form.phone && `Phone: ${fullPhone}`,
    form.email && `Email: ${form.email}`,
    form.interest && `Interested in: ${form.interest}`,
  ]
    .filter(Boolean)
    .join("\n");

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Website inquiry${form.interest ? ` — ${form.interest}` : ""}`,
  )}&body=${encodeURIComponent(body)}`;

  const mapEmbed = mapEmbeds.anantaEnclave;

  return (
    <PageShell>
      {/* Contact us */}
      <section className="relative overflow-hidden bg-ivory pb-20 pt-40 md:pb-28 md:pt-52">
        <div className="container-x relative z-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            
            {/* info — left (Screenshot Replica) */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                {/* <Reveal>
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-saffron" />
                    <p className="font-ui text-[0.72rem] font-semibold tracking-[0.3em] text-saffron uppercase">
                      LET'S CONNECT
                    </p>
                  </div>
                </Reveal> */}

                <SplitTitle as="h1" text="Contact Us" className="mt-4 font-display text-[2.2rem] sm:text-[3rem] md:text-[3.6rem] leading-[1.12] text-charcoal capitalize" />
                
                <Reveal delay={0.05}>
                  <div className="my-5 h-[2px] w-10 rounded-full bg-saffron" />
                </Reveal>

                
              </div>

              {/* Info Rows matching exact screenshot layout */}
              <div className="space-y-0">
                {/* Mailing Address */}
                <Reveal delay={0.12}>
                  <div className="flex items-start gap-4 sm:gap-5 border-b border-charcoal/10 py-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-saffron/30 bg-saffron/[0.04] text-saffron">
                      <MapPin size={22} weight="duotone" />
                    </div>
                    <div className="h-10 w-px shrink-0 bg-saffron/30 mt-1" />
                    <div>
                      <p className="font-ui text-[0.68rem] font-semibold tracking-[0.24em] text-saffron uppercase">
                        MAILING ADDRESS
                      </p>
                      <a
                        href={site.mailingAddress.mapLink}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1.5 block text-[0.95rem] sm:text-[1rem] leading-relaxed text-charcoal/80 transition-colors hover:text-saffron"
                      >
                        {site.mailingAddress.lines.map((l) => (
                          <span key={l} className="block">{l}</span>
                        ))}
                      </a>
                    </div>
                  </div>
                </Reveal>

                {/* Corporate Office */}
                <Reveal delay={0.16}>
                  <div className="flex items-start gap-4 sm:gap-5 border-b border-charcoal/10 py-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-saffron/30 bg-saffron/[0.04] text-saffron">
                      <MapPin size={22} weight="duotone" />
                    </div>
                    <div className="h-10 w-px shrink-0 bg-saffron/30 mt-1" />
                    <div>
                      <p className="font-ui text-[0.68rem] font-semibold tracking-[0.24em] text-saffron uppercase">
                        CORPORATE OFFICE
                      </p>
                      <a
                        href={site.corporateOffice.mapLink}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1.5 block text-[0.95rem] sm:text-[1rem] leading-relaxed text-charcoal/80 transition-colors hover:text-saffron"
                      >
                        {site.corporateOffice.lines.map((l) => (
                          <span key={l} className="block">{l}</span>
                        ))}
                      </a>
                    </div>
                  </div>
                </Reveal>

                {/* Email */}
                <Reveal delay={0.2}>
                  <div className="flex items-start gap-4 sm:gap-5 border-b border-charcoal/10 py-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-saffron/30 bg-saffron/[0.04] text-saffron">
                      <EnvelopeSimple size={22} weight="duotone" />
                    </div>
                    <div className="h-10 w-px shrink-0 bg-saffron/30 mt-1" />
                    <div>
                      <p className="font-ui text-[0.68rem] font-semibold tracking-[0.24em] text-saffron uppercase">
                        EMAIL
                      </p>
                      <a
                        className="mt-1.5 inline-block break-all text-[0.95rem] sm:text-[1rem] text-charcoal/80 transition-colors hover:text-saffron"
                        href={`mailto:${site.email}`}
                      >
                        {site.email}
                      </a>
                    </div>
                  </div>
                </Reveal>

                {/* Working Hours */}
                <Reveal delay={0.24}>
                  <div className="flex items-start gap-4 sm:gap-5 border-b border-charcoal/10 py-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-saffron/30 bg-saffron/[0.04] text-saffron">
                      <Clock size={22} weight="duotone" />
                    </div>
                    <div className="h-10 w-px shrink-0 bg-saffron/30 mt-1" />
                    <div>
                      <p className="font-ui text-[0.68rem] font-semibold tracking-[0.24em] text-saffron uppercase">
                        WORKING HOURS
                      </p>
                      <p className="mt-1.5 space-x-3 text-[0.95rem] sm:text-[1rem] text-charcoal/80">
                        <span>Mon - Sat: 10 AM - 6 PM</span>
                        <span className="text-charcoal/40">|</span>
                        <span>Sun: Off</span>
                      </p>
                    </div>
                  </div>
                </Reveal>

                {/* Call Us */}
                <Reveal delay={0.28}>
                  <div className="flex items-start gap-4 sm:gap-5 py-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-saffron/30 bg-saffron/[0.04] text-saffron">
                      <Phone size={22} weight="duotone" />
                    </div>
                    <div className="h-10 w-px shrink-0 bg-saffron/30 mt-1" />
                    <div>
                      <p className="font-ui text-[0.68rem] font-semibold tracking-[0.24em] text-saffron uppercase">
                        CALL US
                      </p>
                      <p className="mt-1.5 text-[0.95rem] sm:text-[1rem] text-charcoal/80">
                        <a className="transition-colors hover:text-saffron" href={telLink(site.phonePrimary)}>
                          {site.phonePrimary}
                        </a>
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>

            </div>

            {/* Get in Touch — form right (Rounded Card Design + Country Dropdown) */}
            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <form
                  className="rounded-[25px] border border-charcoal/10 bg-pearl p-7 sm:p-10 md:p-12 shadow-md transition-all duration-500 hover:shadow-[0_16px_50px_rgba(0,0,0,0.08)]"
                  noValidate
                  onSubmit={handleSubmit}
                >
                  {/* <div className="flex items-center gap-3">
                    <span className="h-px w-6 bg-saffron" />
                    <p className="font-ui text-[0.68rem] font-semibold tracking-[0.28em] text-saffron uppercase">
                      INQUIRY FORM
                    </p>
                  </div> */}

                  <SplitTitle
                    as="h2"
                    text="GET IN TOUCH"
                    className="mt-3 font-display text-[1.9rem] uppercase leading-[1.05] tracking-[0.04em] text-charcoal md:text-[2.3rem]"
                  />

                  <p className="mt-3 text-[0.95rem] sm:text-[1rem] leading-[1.85] text-charcoal/80">
                    Share your details, and our team will connect with you.
                  </p>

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
                      {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
                    </div>

                    {/* Phone Input with Country Code Select Dropdown (Full Width) */}
                    <div>
                      <div className="flex items-center gap-3 border-b border-charcoal/20 py-1.5 focus-within:border-saffron transition-colors duration-300">
                        <select
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="bg-transparent py-2.5 font-body text-[0.95rem] text-charcoal outline-none cursor-pointer"
                          aria-label="Country Code"
                        >
                          {countryCodes.map((c) => (
                            <option key={`${c.country}-${c.code}`} value={c.code}>
                              {c.flag} {c.code}
                            </option>
                          ))}
                        </select>

                        {/* Clean Vertical Divider */}
                        <div className="h-5 w-px shrink-0 bg-charcoal/25" />

                        <input
                          placeholder="Phone No.*"
                          value={form.phone}
                          onChange={set("phone")}
                          className="w-full bg-transparent py-2.5 font-body text-[1rem] text-charcoal outline-none placeholder:text-warmgrey"
                          autoComplete="tel"
                          inputMode="tel"
                          aria-invalid={!!errors.phone}
                        />
                      </div>
                      {errors.phone && <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>}
                    </div>

                    {/* Email Input (Full Width) */}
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
                      {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
                    </div>

                    <select
                      value={form.interest}
                      onChange={set("interest")}
                      className={`${field} cursor-pointer appearance-none`}
                      aria-label="Project of interest"
                    >
                      <option value="">Select a project</option>
                      {navProjects.map((p) => (
                        <option key={p.slug} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>

                    <textarea
                      rows={4}
                      placeholder="Message"
                      value={form.message}
                      onChange={set("message")}
                      className={`${field} resize-none min-h-[120px]`}
                    />
                  </div>

                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <button type="submit" disabled={isSubmitting} className="btn-saffron w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed">
                      {isSubmitting ? (
                        <CircleNotch size={18} className="animate-spin" />
                      ) : (
                        <PaperPlaneTilt size={16} />
                      )}
                      {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                    <a
                      href={whatsappLink("Hello ADC, I would like to talk about your projects.")}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-line group gap-2.5 hover:bg-saffron hover:text-pearl hover:border-saffron [&:hover_*]:text-pearl w-full sm:w-auto"
                    >
                      <WhatsappLogo size={18} weight="fill" className="text-charcoal/70 group-hover:text-pearl transition-colors duration-300" />
                      <span>CHAT ON WHATSAPP</span>
                    </a>
                  </div>
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Location — embedded map */}
      <section className="border-t border-charcoal/8 bg-pearl pb-24 pt-16 md:pb-32 md:pt-20">
        <div className="container-x">
          <div className="mb-10 max-w-5xl mx-auto text-center">
            <SplitTitle as="h2" text="FIND US ON GOOGLE MAP" className="font-display text-[1.4rem] sm:text-[2.1rem] md:text-[2.6rem] lg:text-[3rem] uppercase leading-tight tracking-[0.04em] text-charcoal" />
            <Reveal delay={0.1}>
              <p className="mx-auto mt-6 max-w-3xl text-lg sm:text-xl leading-[1.85] text-charcoal/72">
                Visit us and experience our communities firsthand. <br/> Our team will be happy to welcome you and assist with your enquiries.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="overflow-hidden rounded-[24px] sm:rounded-[32px] border-4 border-white shadow-[0_25px_60px_rgba(0,0,0,0.14)] w-full">
              <iframe
                title="ADC — Corporate Office & Location"
                src={mapEmbed}
                className="h-[480px] sm:h-[560px] md:h-[620px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
