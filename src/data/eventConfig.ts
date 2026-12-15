// src/data/eventConfig.ts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Central event configuration — all provisional data lives here.
// When official TCE data is confirmed, flip isOfficialDetailsConfirmed
// to true after replacing all marked placeholders.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export interface Checkpoint {
  name: string;
  kmMarker: number;
  landmark: string;
  hasWaterStation: boolean;
  imageUrl: string;
}

export interface Route {
  id: string;
  category: "10 KM" | "21 KM";
  label: string;
  distanceKm: number;
  estimatedTime: string;
  terrain: string;
  elevation: string;
  checkpoints: Checkpoint[];
}

export interface KitItem {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  includedInCategories: string[];
}

export interface Sponsor {
  name: string;
  logoUrl: string;
  tier: "organizing" | "title" | "partner";
}

export interface EventConfig {
  isOfficialDetailsConfirmed: boolean;
  coordinatorGroups: { title: string; contacts: { role: string; phone: string }[] }[];
  event: {
    name: string;
    tagline: string;
    edition: string;
    sdgTarget: string;
    isoDate: string;
    displayDate: string;
    startTimestamp: number;
    flagOffTime: string;
    registrationUrl: string;
    venue: string;
    city: string;
    state: string;
  };
  institution: {
    name: string;
    shortName: string;
    logoUrl: string;
    color: string;
  };
  routes: Route[];
  riderKit: KitItem[];
  sponsors: {
    organizingInstitution: Sponsor;
    titleSponsors: Sponsor[];
    eventPartners: Sponsor[];
  };
  socialLinks: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
    youtube?: string;
  };
}

// TODO: UPDATE WITH OFFICIAL TCE DATA
const coordinatorGroups = [
  {
    title: "Event coordinators",
    contacts: [
      { role: "Chief Coordinator 1", phone: "+91 98421 00001" },
      { role: "Chief Coordinator 2", phone: "+91 98421 00002" },
    ],
  },
  {
    title: "Student coordinators",
    contacts: [
      { role: "Student Coordinator 1", phone: "+91 98421 00003" },
      { role: "Student Coordinator 2", phone: "+91 98421 00004" },
    ],
  },
];

const isoDate = "2027-02-14"; // TODO: UPDATE WITH OFFICIAL TCE DATA
const flagOff = "06:00"; // TODO: UPDATE WITH OFFICIAL TCE DATA
const startTimestamp = Date.parse(`${isoDate}T${flagOff}:00+05:30`);
const start = new Date(startTimestamp);
const timeZone = "Asia/Kolkata";

export const eventConfig: EventConfig = {
  isOfficialDetailsConfirmed: false,
  coordinatorGroups,

  event: {
    name: "TCE Cyclothon",
    tagline: "Pedal Against Drugs",
    edition: "",
    sdgTarget: "UN SDG 3 · Target 3.5",
    isoDate,
    get displayDate() {
      return start.toLocaleDateString("en-GB", {
        day: "numeric", month: "long", year: "numeric", timeZone,
      }) + (eventConfig.isOfficialDetailsConfirmed ? "" : " (tentative)");
    },
    startTimestamp,
    flagOffTime: start.toLocaleTimeString("en-US", {
      hour: "2-digit", minute: "2-digit", hour12: true, timeZone,
    }),
    registrationUrl: "#contact-maps", // TODO: UPDATE WITH OFFICIAL TCE DATA
    venue: "Thiagarajar College of Engineering, Thiruparankundram",
    city: "Madurai",
    state: "Tamil Nadu",
  },

  institution: {
    name: "Thiagarajar College of Engineering",
    shortName: "TCE",
    logoUrl: "/images/tce-logo.png",  // TODO: UPDATE WITH OFFICIAL TCE DATA
    color: "#6E1A27",
  },

  routes: [
    {
      id: "men-21km",
      category: "21 KM",
      label: "Men",
      distanceKm: 21,
      estimatedTime: "60–75 min",
      terrain: "Urban & Bypass Road loop",
      elevation: "Moderate",
      checkpoints: [
        {
          name: "TCE Road / TCE Avaniyapuram Rd",
          kmMarker: 0,
          landmark: "Start · Thiagarajar College of Engineering",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/TCE_Madurai.JPG?width=800",
        },
        {
          name: "Veterinary University Training & Diagnostic Centre",
          kmMarker: 0.9,
          landmark: "Checkpoint 1 · TCE Avaniyapuram Rd",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Thiruparamkundram_(1).jpg?width=800",
        },
        {
          name: "Rohini Construction, Maruthu Pandiyar Nagar",
          kmMarker: 6.0,
          landmark: "Checkpoint 2 · Thiruparankundram → Palanganatham",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Thiruparankundram.jpg?width=800",
        },
        {
          name: "TANTEA Tea Stall, Vilangudi / Thathaneri",
          kmMarker: 10.7,
          landmark: "Checkpoint 3 · Northern Turnaround (Bypass Rd)",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Karaikudi_-_Madurai_Road.jpg?width=800",
        },
        {
          name: "Aavin Dairy, Bypass Rd, S.S. Colony",
          kmMarker: 14.0,
          landmark: "Checkpoint 4 · Bypass Rd Southbound",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Thiruparankundram_Temple_2024_(5).jpg?width=800",
        },
        {
          name: "Mug & Beans Cafe, Moolakarai, Pasumalai",
          kmMarker: 19.0,
          landmark: "Checkpoint 5 · S.S. Colony → Pasumalai",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Mdu_road_at_Tirumangalam.jpg?width=800",
        },
        {
          name: "10, TCE Avaniyapuram Rd (TCE TBI Rd)",
          kmMarker: 20.4,
          landmark: "Checkpoint 6 · Tirupparankundram Return",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Thiruparankundram_Railway_Station_Out.jpg?width=800",
        },
        {
          name: "Kalaithantai Centenary Library, TCE Campus",
          kmMarker: 21.0,
          landmark: "Finish · Thiruparankundram",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Thiruparankundram_Temple_2024_(2).jpg?width=800",
        },
      ],
    },
    {
      id: "women-kids-10km",
      category: "10 KM",
      label: "Women & Kids",
      distanceKm: 10,
      estimatedTime: "30–45 min",
      terrain: "Flat urban & campus approach loop",
      elevation: "Gentle",
      checkpoints: [
        {
          name: "TCE Road / TCE Avaniyapuram Rd",
          kmMarker: 0,
          landmark: "Start · Thiagarajar College of Engineering",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/TCE_Madurai.JPG?width=800",
        },
        {
          name: "Veterinary University Training & Diagnostic Centre",
          kmMarker: 0.9,
          landmark: "Checkpoint 1 · TCE Avaniyapuram Rd",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Thiruparamkundram_(1).jpg?width=800",
        },
        {
          name: "Rohini Construction, Maruthu Pandiyar Nagar",
          kmMarker: 5.0,
          landmark: "Checkpoint 2 · Palanganatham Turnaround",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Thiruparankundram.jpg?width=800",
        },
        {
          name: "Mug & Beans Cafe, Moolakarai, Pasumalai",
          kmMarker: 8.4,
          landmark: "Checkpoint 3 · Pasumalai Return",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Mdu_road_at_Tirumangalam.jpg?width=800",
        },
        {
          name: "10, TCE Avaniyapuram Rd (TCE TBI Rd)",
          kmMarker: 9.6,
          landmark: "Checkpoint 4 · Tirupparankundram Approach",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Thiruparankundram_Railway_Station_Out.jpg?width=800",
        },
        {
          name: "Kalaithantai Centenary Library, TCE Campus",
          kmMarker: 10.0,
          landmark: "Finish · Thiruparankundram",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Thiruparankundram_Temple_2024_(2).jpg?width=800",
        },
      ],
    },
  ],

  riderKit: [
    {
      id: "medal",
      name: "Finisher Medal",
      description:
        "Custom die-cast medal with an anti-drug emblem and category ribbon.",
      imageUrl: "/images/kit/medal.png",
      includedInCategories: ["Men · 21 KM", "Women & Kids · 10 KM"],
    },
    {
      id: "ecert",
      name: "E-Certificate",
      description:
        "Digital participation and completion certificate with QR verification for every rider.",
      imageUrl: "/images/kit/ecert.png",
      includedInCategories: ["Men · 21 KM", "Women & Kids · 10 KM"],
    },
  ],

  sponsors: {
    organizingInstitution: {
      name: "Thiagarajar College of Engineering",
      logoUrl: "/images/tce-logo.png",
      tier: "organizing",
    },
    titleSponsors: [
      // TODO: UPDATE WITH OFFICIAL TCE DATA
      { name: "Title sponsor", logoUrl: "/images/sponsors/placeholder-title-1.png", tier: "title" },
      { name: "Title sponsor", logoUrl: "/images/sponsors/placeholder-title-2.png", tier: "title" },
    ],
    eventPartners: [
      // TODO: UPDATE WITH OFFICIAL TCE DATA
      { name: "Event partner", logoUrl: "/images/sponsors/placeholder-partner-1.png", tier: "partner" },
      { name: "Event partner", logoUrl: "/images/sponsors/placeholder-partner-2.png", tier: "partner" },
      { name: "Event partner", logoUrl: "/images/sponsors/placeholder-partner-3.png", tier: "partner" },
      { name: "Event partner", logoUrl: "/images/sponsors/placeholder-partner-4.png", tier: "partner" },
    ],
  },

  socialLinks: {
    instagram: "#",   // TODO: UPDATE WITH OFFICIAL TCE DATA
    twitter: "#",
    linkedin: "#",
    youtube: "#",
  },
};
