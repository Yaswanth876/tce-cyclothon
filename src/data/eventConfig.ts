// src/data/eventConfig.ts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Central event configuration — all provisional data lives here.
// When official TCE data is confirmed, flip isOfficialDetailsConfirmed
// to true and update each // TODO: UPDATE WITH OFFICIAL TCE DATA field.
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
  category: "5 KM" | "15 KM" | "20.2 KM" | "25 KM";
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
  event: {
    name: string;
    tagline: string;
    edition: string;
    sdgTarget: string;
    date: string | null;
    flagOffTime: string | null;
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

export const eventConfig: EventConfig = {
  isOfficialDetailsConfirmed: false,

  event: {
    name: "TCE Cyclothon",
    tagline: "Pedal No to Drug",
    edition: "Madurai District Edition",
    sdgTarget: "UN SDG 3 · Target 3.5",
    date: null,                       // TODO: UPDATE WITH OFFICIAL TCE DATA
    flagOffTime: "06:00 AM",          // TODO: UPDATE WITH OFFICIAL TCE DATA
    registrationUrl: "#register",     // TODO: UPDATE WITH OFFICIAL TCE DATA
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
      id: "adults-route",
      category: "20.2 KM",
      label: "Adults Cyclothon",
      distanceKm: 20.2,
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
          kmMarker: 13.6,
          landmark: "Checkpoint 4 · Bypass Rd Southbound",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Thiruparankundram_Temple_2024_(5).jpg?width=800",
        },
        {
          name: "Mug & Beans Cafe, Moolakarai, Pasumalai",
          kmMarker: 18.6,
          landmark: "Checkpoint 5 · S.S. Colony → Pasumalai",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Mdu_road_at_Tirumangalam.jpg?width=800",
        },
        {
          name: "10, TCE Avaniyapuram Rd (TCE TBI Rd)",
          kmMarker: 19.8,
          landmark: "Checkpoint 6 · Tirupparankundram Return",
          hasWaterStation: false,
          imageUrl:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Thiruparankundram_Railway_Station_Out.jpg?width=800",
        },
        {
          name: "Kalaithantai Centenary Library, TCE Campus",
          kmMarker: 20.2,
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
      id: "jersey",
      name: "SDG 3 Green Jersey",
      description:
        "Kelly Green cycling jersey with UN SDG 3 branding and the Pedal No to Drug message.",
      imageUrl: "/images/kit/jersey.png",   // TODO: UPDATE WITH OFFICIAL TCE DATA
      includedInCategories: ["5 KM", "15 KM", "25 KM"],
    },
    {
      id: "medal",
      name: "Finisher Medal",
      description:
        "Custom die-cast medal with an anti-drug emblem and a category-color ribbon.",
      imageUrl: "/images/kit/medal.png",
      includedInCategories: ["5 KM", "15 KM", "25 KM"],
    },
    {
      id: "ecert",
      name: "E-Certificate",
      description:
        "Digital participation or completion certificate with QR verification, ready to share.",
      imageUrl: "/images/kit/ecert.png",
      includedInCategories: ["5 KM", "15 KM", "25 KM"],
    },
  ],

  sponsors: {
    organizingInstitution: {
      name: "Thiagarajar College of Engineering",
      logoUrl: "/images/sponsors/tce-logo.png",  // TODO: UPDATE WITH OFFICIAL TCE DATA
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
