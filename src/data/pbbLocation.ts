export type LandmarkCategory = "all" | "transit" | "business" | "lifestyle";

export interface Landmark {
  id: string;
  name: string;
  query: string;
  cat: Exclude<LandmarkCategory, "all">;
  dist: string;
  time: string;
  lat: number;
  lng: number;
  note: string;
}

export const PBB_COORDS: [number, number] = [18.6006, 73.751];
export const PBB_ORIGIN_QUERY = "Pebbles+Business+Bay+Wakad+Pune";
export const PBB_GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Pebbles+Business+Bay+Wakad+Pune";

export const PBB_SITE_ADDRESS =
  "Pebbles Business Bay, Sr. No. 132(P), 121(P), Opp. Phoenix Mall of the Millennium, Near My Car Showroom, Wakad, Pune - 411057";

export const HERO_DRIVE_TIMES = [
  { label: "NH-4 & Bhumkar Chowk", time: "2 – 3 mins" },
  { label: "Phoenix Mall of the Millennium", time: "5 mins" },
  { label: "Hinjewadi IT Park", time: "12 mins" },
] as const;

export const LANDMARK_CATEGORIES: { id: LandmarkCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "transit", label: "Transit" },
  { id: "business", label: "IT & Hubs" },
  { id: "lifestyle", label: "Lifestyle" },
];

export const LANDMARKS: Landmark[] = [
  {
    id: "nh4",
    name: "National Highway 4",
    query: "National+Highway+4+Wakad+Pune",
    cat: "transit",
    dist: "0.8 km",
    time: "2 mins",
    lat: 18.6015,
    lng: 73.7475,
    note: "Direct arterial access to Mumbai–Pune corridor.",
  },
  {
    id: "bhumkar",
    name: "Bhumkar Chowk",
    query: "Bhumkar+Chowk+Wakad+Pune",
    cat: "transit",
    dist: "1.2 km",
    time: "3 mins",
    lat: 18.6042,
    lng: 73.7524,
    note: "Major West Pune commercial junction.",
  },
  {
    id: "metro",
    name: "Nearest Metro Station",
    query: "PCMC+Metro+Station+Pune",
    cat: "transit",
    dist: "2.4 km",
    time: "6 mins",
    lat: 18.6298,
    lng: 73.7997,
    note: "Rapid transit connectivity across Pune.",
  },
  {
    id: "wakad",
    name: "Wakad",
    query: "Wakad+Pune",
    cat: "business",
    dist: "1.5 km",
    time: "4 mins",
    lat: 18.5987,
    lng: 73.764,
    note: "High-density residential & commercial hub.",
  },
  {
    id: "hinjewadi",
    name: "Hinjewadi IT Park",
    query: "Rajiv+Gandhi+Infotech+Park+Hinjewadi+Pune",
    cat: "business",
    dist: "5.8 km",
    time: "12 mins",
    lat: 18.5913,
    lng: 73.7389,
    note: "Pune's flagship IT & enterprise campus belt.",
  },
  {
    id: "ravet",
    name: "Ravet",
    query: "Ravet+Pune",
    cat: "business",
    dist: "3.6 km",
    time: "8 mins",
    lat: 18.6472,
    lng: 73.7493,
    note: "Fast-growing residential catchment.",
  },
  {
    id: "phoenix",
    name: "Phoenix Millennium",
    query: "Phoenix+Mall+of+the+Millennium+Wakad+Pune",
    cat: "lifestyle",
    dist: "2.1 km",
    time: "5 mins",
    lat: 18.5993,
    lng: 73.7596,
    note: "Premier retail, dining & client hospitality.",
  },
  {
    id: "balewadi",
    name: "Balewadi Stadium",
    query: "Shree+Shiv+Chhatrapati+Sports+Complex+Balewadi+Pune",
    cat: "lifestyle",
    dist: "4.2 km",
    time: "9 mins",
    lat: 18.5778,
    lng: 73.7606,
    note: "Sports & high-street F&B corridor.",
  },
];

export const COMMUTE_ADVANTAGES = [
  {
    kicker: "01 · Intercity",
    title: "NH-4 Highway Access",
    description:
      "Direct arterial access to Mumbai–Pune Expressway and Baner–Balewadi commercial belt.",
  },
  {
    kicker: "02 · Transit",
    title: "Metro & Bhumkar Chowk",
    description:
      "Effortless daily employee commute via nearby Metro corridor and major bus/cab junctions.",
  },
  {
    kicker: "03 · Talent",
    title: "IT & Lifestyle Ecosystem",
    description:
      "Surrounded by Hinjewadi IT Park, Phoenix Millennium, and high-density Wakad–Ravet catchment.",
  },
] as const;

export function getGoogleMapsDirectionsUrl(destinationQuery: string): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${PBB_ORIGIN_QUERY}&destination=${destinationQuery}`;
}

