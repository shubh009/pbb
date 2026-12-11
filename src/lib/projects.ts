import { maps, mapEmbeds, brochures, projectSocial } from "@/lib/site.config";

/**
 * Single source of truth for the four ADC projects.
 * Copy is taken verbatim from the client requirements document; figures come
 * from the official brochures. Each project defines its own ordered list of
 * content sections, so no two project pages share the same skeleton.
 * Pricing is deliberately absent; growth appears only in relative terms.
 */

export type ProjectStatus = "Completed" | "Upcoming" | "DELIVERED" | "\n";

export interface Amenity {
  icon: string;
  label: string;
}
export interface AmenityGroup {
  title?: string;
  items: Amenity[];
}
export interface GalleryItem {
  src: string;
  alt: string;
}
export interface Stat {
  value: string;
  label: string;
  note?: string;
}
export interface Highlight {
  icon: string;
  label: string;
}
export interface ExperienceCard {
  title: string;
  body: string;
  image: string;
  alt: string;
}

export type Section =
  | { type: "intro"; kicker: string; heading: string; body: string[]; image: string; alt: string }
  | {
      type: "township";
      kicker: string;
      heading: string;
      body: string[];
      highlights: Highlight[];
      image: string;
      alt: string;
    }
  | {
      type: "masterplanGallery";
      kicker: string;
      heading: string;
      body: string;
      masterplan: GalleryItem[];
      gallery: GalleryItem[];
    }
  | { type: "amenities"; kicker: string; heading: string; body: string; groups: AmenityGroup[] }
  | { type: "successStrip"; kicker: string; heading: string; body: string; stats: Stat[] }
  | { type: "threeExperiences"; kicker: string; heading: string; cards: ExperienceCard[] }
  | {
      type: "location";
      kicker: string;
      heading: string;
      body: string;
      pointers: string[];
      mapLink: string;
      mapEmbed: string;
    }
  | { type: "developer"; body: string; closingTitle: string; closingBody: string };

export interface HeroCta {
  label: string;
  action: "brochure" | "enquire" | "explore";
}

/** Optional co-developer lockup (e.g. Jansukh × IVM) */
export interface CoDeveloper {
  name: string;
  note: string;
  logoDark: string;
  logoLight: string;
}

export interface Project {
  slug: string;
  name: string;
  sub: string;
  status: ProjectStatus;
  statusLine: string;
  order: number;
  featured: boolean; // shown in the homepage Featured Projects trio
  logo?: string;
  logoLight?: string;
  logoBlend?: boolean;
  heroImage: string;
  heroImageMobile?: string;
  heroAlt: string;
  cardImage: string;
  cardAlt: string;
  /** homepage featured-card sub-line + one-liner */
  cardStat: string;
  cardLine: string;
  heroTagline: string;
  heroSub: string;
  heroCtas: HeroCta[];
  location: string;
  mapsLink: string;
  brochureLink: string;
  instagram?: string;
  coDeveloper?: CoDeveloper;
  reraNo?: string;
  sections: Section[];
}

/* ── connectivity pointers, pulled from the official brochures ── */
const AE_POINTERS = [
  "Direct frontage on South Canal Road",
  "Quick access to Ferozepur Road & the New Canal Bypass",
  "Delhi Public School, Sacred Heart School & BCM School nearby",
  "Dayanand Medical College & Hospital within a short drive",
  "Bordered by South City, Janpath & established neighbourhoods",
];
const NIV_POINTERS = [
  "On South Canal Road, minutes from Ladowal Bypass",
  "Close to Delhi Public School, Shri Ram Global & Indus World School",
  "Mahal Multispeciality & Orison Super Speciality Hospital nearby",
  "MBD Neopolis, Wave Mall & Hyatt Regency within easy reach",
  "30 minutes to Ludhiana Junction, 15 to Baddowal Station",
];
const JS_POINTERS = [
  "5 minutes to NH-44, the Delhi–Jammu highway",
  "5 minutes to the Ludhiana Bypass & Chandigarh highway",
  "10 minutes to Ludhiana city centre, 7 to PAU",
  "5 minutes to the railway station & Sahnewal airport",
  "Beside Hardy's World, Golf Link & DMC Hospital",
];
const AS_POINTERS = [
  "Canal Road frontage with 500+ ft of waterfront",
  "Immediate catchment of Ananta Enclave, Rajgadh Estates & South City",
  "Delhi Public School & Sacred Heart School close by",
  "Paras Hospital & Deep Hospital nearby",
  "Connected to NH-95 and the Delhi–Katra corridor",
];

export const projects: Project[] = [
  /* ─────────────────────────── NIVASA ─────────────────────────── */
  {
    slug: "nivasa",
    name: "Nivasa by Ananta",
    sub: "\n",
    status: "\n",
    statusLine: "\n",
    order: 1,
    featured: true,
    // logo: "/logos/nivasa.svg",
    heroImage: "/brand/hero/Nivasa-hero.jpg",
    heroImageMobile: "/brand/hero/nivasa-mobile-hero.jpg",
    heroAlt: "Nivasa by Ananta entrance framed by water and landscaped gardens",
    cardImage: "/projects/nivasa/nivasa-home-page.png",
    cardAlt: "Aerial of Nivasa by Ananta villa township at dusk",
    cardStat: "70% Open Green Spaces",
    cardLine: "Luxury villa township on South Canal Road.",
    heroTagline: "Where Nature Feels Like Home",
    heroSub:
      "A luxury villa township shaped by open landscapes, waterfront views and a quieter way of living.",
    heroCtas: [
      { label: "Explore Nivasa by Ananta", action: "explore" },
      { label: "Enquire Now", action: "enquire" },
    ],
    location: "South Canal Road, Village Birmi, Ludhiana",
    mapsLink: maps.nivasa,
    brochureLink: brochures.nivasa,
    instagram: projectSocial.nivasa,
    sections: [
      {
        type: "intro",
        kicker: "",
        heading: "Planned Around Nature",
        body: [
          "Nivasa by Ananta brings together space, greenery and thoughtful planning to create a community where everyday life feels more open, peaceful and connected.",
        ],
        image: "/projects/nivasa/nivasa-card-1.jpg",
        alt: "Landscaped walkway between park-facing plots at Nivasa",
      },
      {
        type: "township",
        kicker: "",
        heading: "A New Chapter on Canal Road",
        body: [
          "An extension of the trusted Ananta Enclave, Nivasa reimagines luxury villa living with expansive open spaces, park-facing plots and a nature-first approach.",
          "Every detail has been planned to create a community where nature and everyday living exist in perfect balance.",
        ],
        highlights: [
          { icon: "House", label: "Luxury Villa Plots" },
          { icon: "Waves", label: "Nearly 2 km Canal Frontage" },
          { icon: "Tree", label: "70% Open Green Spaces" },
          { icon: "Park", label: "80% Park-Facing Plots" },
          { icon: "Leaf", label: "Nature-Inspired Township" },
          { icon: "LockKey", label: "Gated Community" },
          { icon: "Drop", label: "Waterfront Living" },
          { icon: "SealCheck", label: "Punjab RERA Approved" },
        ],
        image: "/projects/nivasa/nivasa-card-2.jpg",
        alt: "Aerial view of Nivasa showing parks, water bodies and villa plots",
      },
      {
        type: "masterplanGallery",
        kicker: "\u00a0GALLERY",
        heading: "Discover Nivasa",
        body: "Explore a community where landscapes, water and architecture come together as one.",
        masterplan: [
          { src: "/projects/niv-master-plan.webp", alt: "Nivasa by Ananta township masterplan" },
        ],
        gallery: [
          { src: "/projects/nivasa/nivasa-1.jpg", alt: "Nivasa by Ananta Gallery Image 1" },
          { src: "/projects/nivasa/nivasa-2.jpg", alt: "Nivasa by Ananta Gallery Image 2" },
          { src: "/projects/nivasa/nivasa-3.jpg", alt: "Nivasa by Ananta Gallery Image 3" },
          { src: "/projects/nivasa/nivasa-4.jpg", alt: "Nivasa by Ananta Gallery Image 4" },
          { src: "/projects/nivasa/nivasa-5.jpg", alt: "Nivasa by Ananta Gallery Image 5" },
          { src: "/projects/nivasa/nivasa-6.jpg", alt: "Nivasa by Ananta Gallery Image 6" },
          { src: "/projects/nivasa/nivasa-7.jpg", alt: "Nivasa by Ananta Gallery Image 7" },
          { src: "/projects/nivasa/nivasa-8.jpg", alt: "Nivasa by Ananta Gallery Image 8" },
          { src: "/projects/nivasa/nivasa-9.jpg", alt: "Nivasa by Ananta Gallery Image 9" },
          { src: "/projects/nivasa/nivasa-10.jpg", alt: "Nivasa by Ananta Gallery Image 10" },
          { src: "/projects/nivasa/nivasa-11.jpg", alt: "Nivasa by Ananta Gallery Image 11" },
          { src: "/projects/nivasa/nivasa-12.jpg", alt: "Nivasa by Ananta Gallery Image 12" },
          { src: "/projects/nivasa/nivasa-13.jpg", alt: "Nivasa by Ananta Gallery Image 13" },
          { src: "/projects/nivasa/nivasa-14.jpg", alt: "Nivasa by Ananta Gallery Image 14" },
          { src: "/projects/nivasa/nivasa-16.jpg", alt: "Nivasa by Ananta Gallery Image 16" },
          { src: "/projects/nivasa/nivasa-17.jpg", alt: "Nivasa by Ananta Gallery Image 17" },
          { src: "/projects/nivasa/nivasa-18.jpg", alt: "Nivasa by Ananta Gallery Image 18" },
          { src: "/projects/nivasa/nivasa-19.jpg", alt: "Nivasa by Ananta Gallery Image 19" },
          
        ],
      },
      {
        type: "amenities",
        kicker: "",
        heading: "AMENITIES",
        body: "Spaces designed for wellness, recreation and everyday moments.",
        groups: [
          {
            items: [
              { icon: "Plant", label: "Ecological Gardens" },
              { icon: "Waves", label: "Water Bodies" },
              { icon: "Path", label: "Bamboo Walkways" },
              { icon: "Stairs", label: "Step Gardens" },
              { icon: "MicrophoneStage", label: "Open Amphitheatre" },
              { icon: "Buildings", label: "Clubhouse" },
              { icon: "SwimmingPool", label: "Swimming Pool" },
              { icon: "Barbell", label: "Gymnasium" },
              { icon: "FlowerLotus", label: "Yoga Studio" },
              { icon: "TennisBall", label: "Tennis Court" },
              { icon: "Basketball", label: "Basketball Court" },
              { icon: "PersonSimpleRun", label: "Jogging & Cycling Tracks" },
            ],
          },
        ],
      },
      {
        type: "location",
        kicker: "LOCATION",
        heading: "Connected to the City, Surrounded by Nature",
        body: "Located on South Canal Road, Nivasa by Ananta offers seamless connectivity while remaining close to some of Ludhiana's leading schools, healthcare and lifestyle destinations.",
        pointers: NIV_POINTERS,
        mapLink: maps.nivasa,
        mapEmbed: mapEmbeds.nivasa,
      },
      {
        type: "developer",
        body: "Nivasa by Ananta carries forward ADC Group's commitment to creating communities that are thoughtfully planned, beautifully connected and built to last.",
        closingTitle: "Find Your Place at Nivasa",
        closingBody:
          "Download the brochure or connect with our team to know more about Nivasa by Ananta.",
      },
    ],
  },

  /* ─────────────────────────── JANSUKH ─────────────────────────── */
  {
    slug: "jansukh",
    name: "Jansukh",
    sub: "\n",
    status: "\n",
    statusLine: "\n",
    order: 2,
    featured: true,
    // logo: "/logos/jansukh-full.png",
    logoLight: "/logos/jansukh-full.png",
    logoBlend: true,
    heroImage: "/brand/hero/Jansukh-hero.jpg",
    heroImageMobile: "/brand/hero/Jansukh-mobile-hero.jpg",
    heroAlt: "Jansukh township entrance on Hambran–Ladowal Road",
    cardImage: "/projects/Jansukh/jansukh-home-page.png",
    cardAlt: "Jansukh integrated township masterplan view",
    cardStat: "47-Acre Integrated Township",
    cardLine: "Designed around space, community and everyday living.",
    heroTagline: "The Peace of the People",
    heroSub:
      "A premium integrated township where open spaces, thoughtful planning and everyday comfort come together.",
    heroCtas: [
      { label: "Explore Jansukh", action: "explore" },
      { label: "Enquire", action: "enquire" },
    ],
    location: "Hambran–Ladowal Road, Ludhiana",
    mapsLink: maps.jansukh,
    brochureLink: brochures.jansukh,
    coDeveloper: {
      name: "IVM Realtors Pvt. Ltd.",
      note: "In association with",
      logoDark: "/logos/ivm-dark.png",
      logoLight: "/logos/ivm-light.png",
    },
    sections: [
      {
        type: "intro",
        kicker: "",
        heading: "Space, Designed for Life",
        body: [
          "Spread across 47 acres on Ludhiana's western growth corridor, Jansukh is a master-planned township designed to bring together homes, nature and community. Every road, park and shared space has been planned to make everyday living feel more open and effortless.",
        ],
        image: "/projects/Jansukh/Jansukh-card-1.jpg",
        alt: "Central park at the heart of the Jansukh master plan",
      },
      {
        type: "township",
        kicker: "",
        heading: "A Township That Gives You More Room to Live",
        body: [
          "Jansukh is designed around space. Wide roads, generous green areas and carefully planned infrastructure create a neighbourhood that feels connected today and prepared for tomorrow.",
        ],
        highlights: [
          { icon: "Ruler", label: "47-acre integrated township" },
          { icon: "Tree", label: "52% open & green spaces" },
          { icon: "RoadHorizon", label: "Roads up to 130 ft. wide" },
          { icon: "Plugs", label: "Underground utilities" },
          { icon: "Buildings", label: "Clubhouse & sports amenities" },
          { icon: "Storefront", label: "SCO Market" },
        ],
        image: "/projects/Jansukh/Jansukh-card-2.jpg",
        alt: "Tree-lined avenue planned through Jansukh",
      },
      {
        type: "masterplanGallery",
        kicker: "\u00a0GALLERY",
        heading: "See the Vision Come to Life",
        body: "Explore the thoughtfully designed landscape and spaces that will shape life at Jansukh.",
        masterplan: [
          { src: "/projects/js-master-plan.webp", alt: "Jansukh 47-acre township master plan" },
        ],
        gallery: [
          { src: "/projects/Jansukh/jansukh-1.jpg", alt: "Jansukh Township Image 1" },
          { src: "/projects/Jansukh/jansukh-2.jpg", alt: "Jansukh Township Image 2" },
          { src: "/projects/Jansukh/jansukh-3.jpg", alt: "Jansukh Township Image 3" },
          { src: "/projects/Jansukh/jansukh-4.jpg", alt: "Jansukh Township Image 4" },
          { src: "/projects/Jansukh/jansukh-5.jpg", alt: "Jansukh Township Image 5" },
          { src: "/projects/Jansukh/jansukh-6.jpg", alt: "Jansukh Township Image 6" },
          { src: "/projects/Jansukh/jansukh-7.jpg", alt: "Jansukh Township Image 7" },
          { src: "/projects/Jansukh/jansukh-8.jpg", alt: "Jansukh Township Image 8" },
          { src: "/projects/Jansukh/jansukh-9.jpg", alt: "Jansukh Township Image 9" },
          { src: "/projects/Jansukh/jansukh-10.jpg", alt: "Jansukh Township Image 10" },
        ],
      },
      {
        type: "amenities",
        kicker: "",
        heading: "AMENITIES",
        body: "From recreation and wellness to everyday convenience, every amenity has been planned to support a balanced lifestyle for every generation.",
        groups: [
          {
            items: [
              { icon: "Buildings", label: "Clubhouse" },
              { icon: "SwimmingPool", label: "Swimming Pool" },
              { icon: "TennisBall", label: "Sports Courts" },
              { icon: "MicrophoneStage", label: "Open Amphitheatre" },
              { icon: "PuzzlePiece", label: "Kids' Play Area" },
              { icon: "PersonSimpleRun", label: "Jogging Track" },
              { icon: "Tree", label: "Landscaped Gardens" },
              { icon: "FlowerLotus", label: "Yoga Room" },
              { icon: "ShieldCheck", label: "24×7 Security" },
              { icon: "Lightning", label: "Power Backup" },
              { icon: "Lamp", label: "Street Lighting" },
              { icon: "Plugs", label: "Underground Wiring" },
            ],
          },
        ],
      },
      {
        type: "location",
        kicker: "LOCATION",
        heading: "Well Connected Well Positioned",
        body: "Located on Ludhiana's fast-growing western corridor, Jansukh keeps you close to the city's key destinations while giving you the space to enjoy a quieter way of living.",
        pointers: JS_POINTERS,
        mapLink: maps.jansukh,
        mapEmbed: mapEmbeds.jansukh,
      },
      {
        type: "developer",
        body: "ADC Group has been shaping communities across Ludhiana for decades. With a portfolio of residential and commercial developments, Jansukh continues that legacy with a township designed for the future.",
        closingTitle: "A better life begins with the right space",
        closingBody: "Download the brochure or connect with our team to know more about Jansukh.",
      },
    ],
  },

  /* ─────────────────────────── ANANTA STREET ─────────────────────────── */
  {
    slug: "ananta-street",
    name: "Ananta Street",
    sub: "\n",
    status: "\n",
    statusLine: "\n",
    order: 3,
    featured: true,
    // logo: "/logos/ananta-street-gold.png",
    logoLight: "/logos/ananta-street-gold.jpg",
    logoBlend: true,
    heroImage: "/brand/hero/Ananta Street-hero.jpg",
    heroImageMobile: "/brand/hero/Ananta-street-mobile-hero.webp",
    heroAlt: "Ananta Street mixed-use development on Canal Road at dusk",
    cardImage: "/projects/ananta-street/ananta-street-home-page.png",
    cardAlt: "Ananta Street canal-front commercial landmark render",
    cardStat: "500+ ft Canal Frontage",
    cardLine: "Retail, offices and lifestyle in one destination.",
    heroTagline: "Where Business Finds Its Address",
    heroSub:
      "A landmark destination bringing together premium retail, modern workspaces and lifestyle experiences in one connected environment.",
    heroCtas: [
      { label: "Explore Ananta Street", action: "explore" },
      { label: "Enquire Now", action: "enquire" },
    ],
    location: "Canal Road, Ludhiana",
    mapsLink: maps.anantaStreet,
    brochureLink: brochures.anantaStreet,
    reraNo: "PBRERA-LDH45-PC0445-082026",
    sections: [
      {
        type: "intro",
        kicker: "",
        heading: "More Than a Commercial Development",
        body: [
          "Ananta Street is envisioned as a destination that becomes part of everyday life, bringing business, lifestyle and leisure together while creating more reasons for people to arrive, stay and return.",
          "Designed to bring people together throughout the day, it moves seamlessly from work and shopping to dining and recreation. Each space has a purpose, creating a destination that feels active from morning to night.",
        ],
        image: "/projects/ananta-street/qnanta-street-card-1.jpg",
        alt: "Ananta Street facade lit at night",
      },
      {
        type: "township",
        kicker: "",
        heading: "Three Experiences One Destination",
        body: [
          "Retail, offices and a luxury sports club come together in one integrated destination. Together, they attract professionals, shoppers, entrepreneurs and families, creating activity throughout the day.",
          
        ],
        highlights: [
          { icon: "Storefront", label: "First Mixed-Use Commercial Destination" },
          { icon: "Waves", label: "500+ ft Canal Frontage" },
          { icon: "ShoppingBag", label: "Premium Retail Spaces" },
          { icon: "Buildings", label: "Grade-A Office Spaces" },
          { icon: "Barbell", label: "Luxury Sports & Lifestyle Club" },
          { icon: "CarProfile", label: "Double Basement Parking" },
          { icon: "Elevator", label: "High-Speed Elevators" },
          { icon: "Lightning", label: "24×7 Power Backup" },
        ],
        image: "/projects/ananta-enclave/ananta-enclave-card-2.jpg",
        alt: "Central atrium with open escalators at Ananta Street",
      },
      {
        type: "threeExperiences",
        kicker: "",
        heading: "Built Around Three Experiences",
        cards: [
          {
            title: "Premium Retail",
            body: "Designed for brands seeking visibility, premium surroundings and a discerning customer base.",
            image: "/projects/as-retail.webp",
            alt: "Double-height retail frontage at Ananta Street",
          },
          {
            title: "Grade-A Offices",
            body: "Modern workspaces built for businesses of every scale, from growing enterprises to established organisations.",
            image: "/projects/as-office.webp",
            alt: "Grade-A office interiors at Ananta Street",
          },
          {
            title: "Sports & Lifestyle Club",
            body: "Spaces for wellness, recreation and meaningful connections beyond the workplace.",
            image: "/projects/as-club.webp",
            alt: "Luxury sports club interiors at Ananta Street",
          },
        ],
      },
      {
        type: "masterplanGallery",
        kicker: "\u00a0GALLERY",
        heading: "Designed to Work Together",
        body: "Every space has been thoughtfully planned to create a seamless experience where business, lifestyle and community come together.",
        masterplan: [
          { src: "/projects/as-master-plan.webp", alt: "Ananta Street floor and zoning plan" },
        ],
        gallery: [
          { src: "/projects/ananta-street/ananta-street-1.jpg", alt: "Ananta Street Gallery Image 1" },
          { src: "/projects/ananta-street/ananta-street-2.jpg", alt: "Ananta Street Gallery Image 2" },
          { src: "/projects/ananta-street/ananta-street-3.jpg", alt: "Ananta Street Gallery Image 3" },
          { src: "/projects/ananta-street/ananta-street-4.jpg", alt: "Ananta Street Gallery Image 4" },
          { src: "/projects/ananta-street/ananta-street-5.jpg", alt: "Ananta Street Gallery Image 5" },
        ],
      },
      {
        type: "amenities",
        kicker: "",
        heading: "AMENITIES",
        body: "Each amenity is thoughtfully planned to enhance the experience of businesses, visitors and members alike.",
        groups: [
          {
            title: "Sports & Leisure",
            items: [
              { icon: "SwimmingPool", label: "Swimming Pool" },
              { icon: "Barbell", label: "Gymnasium" },
              { icon: "TennisBall", label: "Pickleball" },
              { icon: "TennisBall", label: "Squash" },
              { icon: "TennisBall", label: "Badminton" },
              { icon: "Coffee", label: "Café" },
              { icon: "ForkKnife", label: "Restaurant" },
              { icon: "Wine", label: "Bar" },
              { icon: "Armchair", label: "Business Lounge" },
              { icon: "FilmSlate", label: "Entertainment Zones" },
              { icon: "Coffee", label: "Pantries" },
              { icon: "Toilet", label: "Dedicated Restrooms" },
            ],
          },
          {
            title: "Facilities",
            items: [
              { icon: "CarProfile", label: "Double Basement Parking" },
              { icon: "CarProfile", label: "Ground Parking" },
              { icon: "Elevator", label: "High-Speed Elevators" },
              { icon: "Escalator", label: "Escalators" },
              { icon: "ShieldCheck", label: "Advanced Security" },
              { icon: "Lightning", label: "Power Backup" },
            ],
          },
        ],
      },
      {
        type: "location",
        kicker: "LOCATION",
        heading: "Positioned Where Ludhiana Is Growing",
        body: "Located on Canal Road, Ananta Street offers strong connectivity, with established neighbourhoods and emerging developments around it, positioning it for long-term growth.",
        pointers: AS_POINTERS,
        mapLink: maps.anantaStreet,
        mapEmbed: mapEmbeds.anantaStreet,
      },
      {
        type: "developer",
        body: "ADC Group has shaped communities across Ludhiana for decades. Ananta Street carries this journey forward with a destination designed for the city’s next chapter.",
        closingTitle: "The next landmark starts here",
        closingBody:
          "Grow your business, invest with confidence and be part of Ludhiana's next commercial landmark.  Download the brochure or connect with our team to know more about Ananta Street.",
      },
    ],
  },

  /* ─────────────────────────── ANANTA ENCLAVE ─────────────────────────── */
  {
    slug: "ananta-enclave",
    name: "Ananta Enclave",
    sub: "\n",
    status: "\n",
    statusLine: "\n",
    order: 4,
    featured: false,
    // logo: "/logos/ananta-enclave.svg",
    heroImage: "/brand/hero/Ananta-Encalve-hero.jpg",
    heroImageMobile: "/brand/hero/Ananta-enclave-mobile-hero.jpg",
    heroAlt: "Ananta Enclave township entrance framed by landscaped boulevards",
    cardImage: "/projects/ananta-enclave-card.jpg",
    cardAlt: "Ananta Enclave delivered township at golden hour",
    cardStat: "40-Acre Gated Township",
    cardLine: "The community that set ADC's benchmark in South Ludhiana.",
    heroTagline: "A Community That Set the Benchmark",
    heroSub:
      "A premium residential township where generous open spaces, quality infrastructure and a strong sense of community come together.",
    heroCtas: [
      { label: "Explore Ananta Enclave", action: "explore" },
      { label: "Enquire", action: "enquire" },
    ],
    location: "South Canal Road, Village Birmi, Ludhiana",
    mapsLink: maps.anantaEnclave,
    brochureLink: brochures.anantaEnclave,
    instagram: projectSocial.anantaEnclave,
    sections: [
      {
        type: "intro",
        kicker: "",
        heading: "Where a Vision Became a Community",
        body: [
          "Ananta Enclave began with a simple idea: create a neighbourhood where families could enjoy space, greenery and a better way of living.",
          "Today, it stands as one of South Ludhiana's most established residential townships, reflecting the values that continue to shape every ADC development.",
        ],
        image: "/projects/ananta-enclave/ananta-enclave-card-1.jpg",
        alt: "Private residence built at Ananta Enclave",
      },
      {
        type: "township",
        kicker: "",
        heading: "Designed for Everyday Living",
        body: [
          "Spread across approximately 40 acres on South Canal Road, Ananta Enclave brings together wide roads, landscaped parks and premium infrastructure to create a neighbourhood that continues to thrive.",
        ],
        highlights: [
          { icon: "Ruler", label: "40-Acre Township" },
          { icon: "Waves", label: "1 km Canal Frontage" },
          { icon: "House", label: "Premium Residential Plots" },
          { icon: "Tree", label: "Landscaped Green Spaces" },
          { icon: "RoadHorizon", label: "Wide Internal Roads" },
          { icon: "Plugs", label: "Underground Utilities" },
          { icon: "LockKey", label: "Gated Community" },
          { icon: "SealCheck", label: "Punjab RERA Approved" },
        ],
        image: "/projects/ananta-street/qnanta-street-card-2.jpg",
        alt: "Canal-side boulevard with landscaping at Ananta Enclave",
      },
      {
        type: "masterplanGallery",
        kicker: "\u00a0GALLERY",
        heading: "Thoughtfully Planned Beautifully Delivered",
        body: "Explore Ananta Enclave and see how the community has taken shape today.",
        masterplan: [
          { src: "/projects/ae-master-plan.webp", alt: "Ananta Enclave township masterplan" },
        ],
        gallery: [
          { src: "/projects/ananta-enclave/ananta-enclave-1.jpg", alt: "Ananta Enclave Image 1" },
          { src: "/projects/ananta-enclave/ananta-enclave-2.jpg", alt: "Ananta Enclave Image 2" },
          { src: "/projects/ananta-enclave/ananta-enclave-3.jpg", alt: "Ananta Enclave Image 3" },
          { src: "/projects/ananta-enclave/ananta-enclave-4.jpg", alt: "Ananta Enclave Image 4" },
          { src: "/projects/ananta-enclave/ananta-enclave-5.jpg", alt: "Ananta Enclave Image 5" },
          { src: "/projects/ananta-enclave/ananta-enclave-6.jpg", alt: "Ananta Enclave Image 6" },
          { src: "/projects/ananta-enclave/ananta-enclave-7.jpg", alt: "Ananta Enclave Image 7" },
          { src: "/projects/ananta-enclave/ananta-enclave-8.jpg", alt: "Ananta Enclave Image 8" },
          { src: "/projects/ananta-enclave/ananta-enclave-9.jpg", alt: "Ananta Enclave Image 9" },
          { src: "/projects/ananta-enclave/ananta-enclave-10.jpg", alt: "Ananta Enclave Image 10" },
          { src: "/projects/ananta-enclave/ananta-enclave-11.jpg", alt: "Ananta Enclave Image 11" },
          { src: "/projects/ananta-enclave/ananta-enclave-12.jpg", alt: "Ananta Enclave Image 12" },
          { src: "/projects/ananta-enclave/ananta-enclave-13.jpg", alt: "Ananta Enclave Image 13" },
          { src: "/projects/ananta-enclave/ananta-enclave-14.jpg", alt: "Ananta Enclave Image 14" },
          { src: "/projects/ananta-enclave/ananta-enclave-15.jpg", alt: "Ananta Enclave Image 15" },
          { src: "/projects/ananta-enclave/ananta-enclave-16.jpg", alt: "Ananta Enclave Image 16" },
          { src: "/projects/ananta-enclave/ananta-enclave-17.jpg", alt: "Ananta Enclave Image 17" },
          { src: "/projects/ananta-enclave/ananta-enclave-18.jpg", alt: "Ananta Enclave Image 18" },
          { src: "/projects/ananta-enclave/ananta-enclave-19.jpg", alt: "Ananta Enclave Image 19" },
          { src: "/projects/ananta-enclave/ananta-enclave-20.jpg", alt: "Ananta Enclave Image 20" },
          { src: "/projects/ananta-enclave/ananta-enclave-21.jpg", alt: "Ananta Enclave Image 21" },
          { src: "/projects/ananta-enclave/ananta-enclave-22.jpg", alt: "Ananta Enclave Image 22" },
        ],
      },
      {
        type: "amenities",
        kicker: "",
        heading: "AMENITIES",
        body: "Every element has been carefully planned to create a comfortable, secure and connected living experience.",
        groups: [
          {
            items: [
              { icon: "Door", label: "Grand Gated Entrance" },
              { icon: "Tree", label: "Tree-Lined Internal Roads" },
              { icon: "Tree", label: "Landscaped Parks" },
              { icon: "Bicycle", label: "Walking & Cycling Tracks" },
              { icon: "Buildings", label: "Clubhouse" },
              { icon: "Waves", label: "Canal-side Landscaping" },
              { icon: "Plugs", label: "Underground Utilities" },
              { icon: "Drop", label: "Working Sewerage System" },
              { icon: "ShieldCheck", label: "24×7 Security" },
              { icon: "VideoCamera", label: "CCTV Surveillance" },
              { icon: "Lamp", label: "LED Street Lighting" },
              { icon: "RoadHorizon", label: "Wide Internal Roads" },
            ],
          },
        ],
      },
      {
        type: "successStrip",
        kicker: "",
        heading: "A Legacy You Can Walk Through",
        body: "Ananta Enclave is more than a completed project. It is a reflection of the trust placed in ADC and the enduring value of a thoughtfully planned community.",
        stats: [
          { value: "103", label: "Families Call It Home" },
          { value: "100%", label: "Sold Out" },
          { value: "2021", label: "Successfully Delivered" },
        ],
      },
      {
        type: "location",
        kicker: "LOCATION",
        heading: "At the Heart of South Ludhiana",
        body: "Located on South Canal Road, Ananta Enclave enjoys excellent connectivity while remaining close to established residential neighbourhoods, schools, healthcare and everyday conveniences.",
        pointers: AE_POINTERS,
        mapLink: maps.anantaEnclave,
        mapEmbed: mapEmbeds.anantaEnclave,
      },
      {
        type: "developer",
        body: "Ananta Enclave reflects ADC Group's commitment to creating communities that combine thoughtful planning, quality infrastructure and lasting value. The same philosophy continues to guide every project we build.",
        closingTitle: "Looking for your next address?",
        closingBody: "Explore ADC's latest communities and discover what we're building next.",
      },
    ],
  },

  /* ─────────────────────────── Vaishali Homes ─────────────────────────── */
  {
    slug: "vaishali-homes",
    name: "Vaishali",
    sub: "Plotted Residential Community",
    status: "\n",
    statusLine: "\n",
    order: 5,
    featured: false,
    // logo: "/logos/ananta-enclave.svg",
    heroImage: "/projects/vaishali/vaishali-desktop-hero.jpg",
    heroImageMobile: "/projects/vaishali/vaishali-mobile-hero.jpeg",
    heroAlt: "Vaishali Homes residential township entrance",
    cardImage: "/projects/vaishali/vaishali-homes-card.jpg",
    cardAlt: "Vaishali Homes residential street",
    cardStat: "Spacious Plotted Living",
    cardLine: "A thoughtfully planned residential community by ADC Group.",
    heroTagline: "A Place Where Life Finds Space to Grow",
    heroSub:
      "Premium residential villa plots in a gated community where greenery, thoughtful planning and everyday comfort come together.",
    heroCtas: [
      { label: "Explore Vaishali", action: "explore" },
      { label: "Enquire Now", action: "enquire" },
    ],
    location: "Hambran Road, Ludhiana",
    mapsLink: maps.anantaEnclave,
    brochureLink: brochures.anantaEnclave,
    instagram: projectSocial.anantaEnclave,
    sections: [
      {
        type: "intro",
        kicker: "TOWNSHIP LEGACY",
        heading: "NEIGHBOURHOOD MADE FOR LIVING",
        body: [
          "Spread across 28.03 acres, Vaishali Homes is a premium gated residential development designed around spacious living, green surroundings and everyday convenience.",
          "Wide internal roads, landscaped parks and quality infrastructure create a neighbourhood where families can build their future.",
        ],
        image: "/projects/vaishali/vaishali-homes-card.jpg",
        alt: "Private home architecture in Vaishali Homes",
      },
      {
        type: "township",
        kicker: "INFRASTRUCTURE",
        heading: "A NEW CHAPTER OF COMMUNITY LIVING",
        body: [
          "Building on the vision of Vaishali Homes, Vaishali Residency extends the community with 15.87 acres of premium residential plots, landscaped parks and essential infrastructure.",
          "Designed for families seeking a peaceful, well-connected neighbourhood, Vaishali Residency brings together space, security and everyday convenience.",
        ],
         highlights: [
          { icon: "Ruler", label: "43.90 Acres Across Two Phases" },
          { icon: "Waves", label: "Premium Villa Plots" },
          { icon: "House", label: "Gated Community" },
          { icon: "Tree", label: "Plot Sizes: 180–315 sq. yd." },
          { icon: "RoadHorizon", label: "Roads up to 72 ft. Wide" },
          { icon: "Plugs", label: "Underground Utilities" },
          { icon: "LockKey", label: "Landscaped Green Spaces" },
          { icon: "SealCheck", label: "Underground Electric Wiring" },
        ],
        image: "/projects/vaishali/vaishali-res-card.jpg",
        alt: "Green boulevard in Vaishali Homes",
      },
      {
        type: "masterplanGallery",
        kicker: "GALLERY",
        heading: "A CLOSER LOOK AT VAISHALI",
        body: "Explore the open spaces, wide roads and thoughtfully planned surroundings that bring the Vaishali community to life.",
        masterplan: [
          { src: "/projects/ae-master-plan.webp", alt: "Vaishali Homes masterplan" },
        ],
        gallery: [
          { src: "/projects/vaishali/vaishali-1.jpg", alt: "Vaishali Homes street view" },
          { src: "/projects/vaishali/vaishali-2.jpg", alt: "Vaishali Homes central garden" },
          { src: "/projects/vaishali/vaishali-3.jpg", alt: "Vaishali Homes pedestrian walkway" },
          { src: "/projects/vaishali/vaishali-4.jpg", alt: "Vaishali Homes evening street" },
          { src: "/projects/vaishali/vaishali-5.jpg", alt: "Vaishali Homes evening street" },
          { src: "/projects/vaishali/vaishali-6.jpg", alt: "Vaishali Homes evening street" },
          { src: "/projects/vaishali/vaishali-7.jpg", alt: "Vaishali Homes evening street" },
          { src: "/projects/vaishali/vaishali-8.jpg", alt: "Vaishali Homes evening street" },
          { src: "/projects/vaishali/vaishali-9.jpg", alt: "Vaishali Homes evening street" },
          { src: "/projects/vaishali/vaishali-10.jpg", alt: "Vaishali Homes evening street" },
          { src: "/projects/vaishali/vaishali-11.jpg", alt: "Vaishali Homes evening street" },
          { src: "/projects/vaishali/vaishali-12.jpg", alt: "Vaishali Homes evening street" },
        ],
      },

       {
        type: "amenities",
        kicker: "",
        heading: "AMENITIES",
        body: "Vaishali brings together green parks, recreation and security for a comfortable, connected lifestyle.",
        groups: [
          {
            items: [
              
              { icon: "Tree", label: "Landscaped Parks" },
              { icon: "PersonSimpleRun", label: "Children's Play Area" },
              { icon: "TennisBall", label: "Pickleball Court" },
              { icon: "Buildings", label: "Community Centre" },
              { icon: "ShieldCheck", label: "24x7 Security" },
              { icon: "Lamp", label: "LED Street Lighting" },
              { icon: "Drop", label: "Rainwater Harvesting" },
              { icon: "VideoCamera", label: "CCTV Surveillance" },
              { icon: "Temple", label: "Shri Shantinath Jain Mandir" },
            ],
          },
        ],
      },
      
      {
        type: "location",
        kicker: "LOCATION",
        heading: "CONNECTED TO WHAT MATTERS",
        body: "Located at Golf Link, Hambran Road, Vaishali offers convenient access to schools, healthcare facilities and key destinations across Ludhiana, keeping everyday essentials within easy reach.",
        pointers: [
          "Schools within 1-2 minutes",
          "Hospitals within 5-7 minutes",
          "Ladhowal Bypass within 2 minutes",
          "Bus Stand within 15 minutes",
          "Railway Station within 20 minutes",
          "International Airport within 30 minutes",
        ],
        mapLink: maps.anantaEnclave,
        mapEmbed: mapEmbeds.anantaEnclave,
      },
      {
        type: "developer",
        body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. ADC Group continues to deliver quality infrastructure and thriving residential spaces.",
        closingTitle: "Discover Your Next Address with ADC",
        closingBody: "Explore our delivered and upcoming communities across Ludhiana.",
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Nav dropdown / footer order = declared order (Nivasa, Jansukh, Ananta Street, Ananta Enclave) */
export const navProjects = [...projects].sort((a, b) => a.order - b.order);

/** Homepage Featured Projects trio (Nivasa, Jansukh, Ananta Street) */
export const featuredProjects = navProjects.filter((p) => p.featured);

/** Past developments — names only, not clickable (from the requirements doc) */
export const pastDevelopments = [
  "Golf Links Colony",
  "Golf Link Apartments",
  "Vaishali Homes",
  "Ludhiana Greens",
];

export const nextProject = (slug: string): Project => {
  const i = navProjects.findIndex((p) => p.slug === slug);
  return navProjects[(i + 1) % navProjects.length];
};
