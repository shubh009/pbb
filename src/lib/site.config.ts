/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — every client-swappable value lives here and only here.
 *  Change a phone number, map pin, brochure link or social handle in this
 *  file and it updates everywhere on the site. No component hardcodes any
 *  of these values.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const site = {
  /** Production domain — used for canonical URLs and Open Graph tags */
  domain: "https://adcbharat.com",

  name: "ADC",
  legalName: "ADC Group",
  tagline: "TRUST. CRAFTED FOR GENERATIONS.",
  founded: 2001,

  /** Mailing address (footer + contact) */
  mailingAddress: {
    lines: ["Near Golf Link Apartments,", "Hambran Road, Ludhiana, Punjab - 141008"],
    mapLink: "https://maps.app.goo.gl/adccxH47CtgK4Bu47",
  },
  /** Registered / corporate office (footer + contact) */
  corporateOffice: {
    lines: ["Plot No. 61, Ananta Enclave,", "Canal Road, Birmi, Ludhiana - 142027"],
    mapLink: "https://maps.app.goo.gl/VLpMNF87t5kU42NA7",
  },
  city: "Ludhiana",

  phonePrimary: "+91 9753100015",
  phoneSecondary: "",
  /** digits only, country code first — used for wa.me links */
  whatsapp: "919753100015",
  email: "hello@adcbharat.com",

  /** Leave a handle empty ("") and its icon disappears from the site.
   *  Facebook & YouTube are placeholders — the client will swap them. */
  social: {
    instagram: "https://www.instagram.com/theadc.group?igsi=M2c1dnBkN3d4N205",
    facebook: "#",
    linkedin: "https://www.linkedin.com/company/ayali-developers-colonisers/",
    youtube: "#",
  },

  workingHours: ["Mon – Sat: 10 AM – 6 PM", "Sun: Off"],
} as const;

/** Google Maps — `link` opens the exact pin in a new tab; `embed` renders an
 *  interactive iframe. Short goo.gl links can't be iframed, so `embed` uses a
 *  query URL for the same place. Nivasa & Ananta Street share the Ananta
 *  Enclave / corporate pin; Jansukh's exact pin is pending, so it falls back
 *  to a location query. */
const embed = (q: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

const AE_PIN = "https://maps.app.goo.gl/VLpMNF87t5kU42NA7";
const AE_EMBED = embed("Ananta Enclave Canal Road Birmi Ludhiana");

export const maps = {
  anantaEnclave: AE_PIN,
  nivasa: AE_PIN,
  anantaStreet: AE_PIN,
  jansukh: "https://www.google.com/maps/search/?api=1&query=Hambran+Ladowal+Road+Ludhiana",
} as const;

export const mapEmbeds = {
  anantaEnclave: AE_EMBED,
  nivasa: AE_EMBED,
  anantaStreet: AE_EMBED,
  jansukh: embed("Hambran Ladowal Road Ludhiana"),
} as const;

/** Brochure downloads — swap each for the final hosted PDF when ready */
const BROCHURE_FOLDER =
  "https://drive.google.com/drive/folders/1rM9S-gGZRHdORzam2fRSADKZoiObeTaI?usp=drive_link";

export const brochures = {
  anantaEnclave: BROCHURE_FOLDER,
  nivasa: BROCHURE_FOLDER,
  jansukh: BROCHURE_FOLDER,
  anantaStreet: BROCHURE_FOLDER,
} as const;

/** Per-project Instagram (falls back to the main handle when empty) */
export const projectSocial = {
  anantaEnclave: "https://www.instagram.com/anantaenclave",
  nivasa: "https://www.instagram.com/anantaenclave",
  jansukh: "",
  anantaStreet: "",
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const telLink = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
