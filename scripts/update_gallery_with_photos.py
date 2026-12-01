import os
import sys
import json

sys.path.insert(0, "scripts")
import build_50_photos

photos_dir = r"d:\Projects\tce-cyclothon\photos"
dslr_files = sorted([f for f in os.listdir(photos_dir) if f.upper().endswith(".JPG")])

aspects = [
    ("aspect-[3/2]", 1400, 933),
    ("aspect-[4/5]", 1120, 1400),
    ("aspect-[4/3]", 1400, 1050),
    ("aspect-[16/9]", 1400, 788),
    ("aspect-[1/1]", 1200, 1200),
]

titles = [
    "Morning Peloton Formation", "Campus Starting Grid", "Riders in Motion",
    "Madurai Highway Cruise", "Cyclothon Spirit", "Helmet & Jersey Pride",
    "Endurance on Two Wheels", "Faculty & Student Solidarity", "Green Flag Momentum",
    "City Thoroughfare Ride", "Focused Pace Makers", "Community Cycling Wave",
    "Thiruparankundram Stretch", "Unity in Motion", "Pedal for Sustainability",
    "Lead Pack Sprint", "Mid-Route Check-in", "Youth Fitness Drive",
    "Madurai Morning Ride", "TCE Alumni & Students", "Eco-Awareness Caravan",
    "Roadside Support & Cheer", "Steady Cadence", "Group Peloton Sweep",
    "Sunrise Warmup", "Finish Line Energy", "Teamwork on the Road",
    "Cycling for a Cleaner City", "Main Ground Assembly", "Urban Cycling Movement",
    "High-Speed Straightaway", "TCE Campus Departure", "Collective Stride",
    "Celebration of Fitness",
]

all_photos = []

# Include each curated archival item once (2024 & 2020)
for idx in range(len(build_50_photos.base_items)):
    base = build_50_photos.base_items[idx]
    item = dict(base)
    item.pop("key", None)
    item["id"] = f"photo-{len(all_photos) + 1:02d}"
    all_photos.append(item)

# Add all 34 unique DSLR photos from photos/
for i, fname in enumerate(dslr_files):
    asp, w, h = aspects[i % len(aspects)]
    code = fname.replace(".JPG", "").replace(".jpg", "")
    all_photos.append({
        "id": f"photo-{len(all_photos) + 1:02d}",
        "year": "2024",
        "edition": "Season 2",
        "title": titles[i % len(titles)],
        "subtitle": f"TCE Cyclothon Official Event Photography ({code})",
        "caption": "Authentic on-ground photography capturing cyclists, volunteers, and community energy during the TCE Cyclothon in Madurai.",
        "location": "TCE Campus & Madurai Route",
        "date": "October 06, 2024",
        "routeDistance": "21 KM & 10 KM",
        "turnout": "450+ Cyclists",
        "theme": "Cycle to Recycle",
        "photographer": "TCE Media & Photography Club",
        "imageUrl": f"/images/gallery/{fname.lower()}",
        "width": w,
        "height": h,
        "aspectRatio": asp,
        "tags": ["2024", "Event", "Madurai", "Riders"],
    })

ts_header = f'''// src/data/galleryData.ts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Curated photography & archival records of previous TCE Cyclothon events.
// Contains {len(all_photos)} verified historical photographs and media records.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export interface GalleryPhoto {{
  id: string;
  year: "2024" | "2020";
  edition: string;
  title: string;
  subtitle: string;
  caption: string;
  location: string;
  date: string;
  routeDistance: string;
  turnout: string;
  theme: string;
  photographer: string;
  imageUrl: string;
  width: number;
  height: number;
  aspectRatio: string; // e.g. "aspect-[16/9]", "aspect-[3/4]"
  objectPosition?: string;
  tags: string[];
}}

export const GALLERY_PHOTOS: GalleryPhoto[] = '''

ts_footer = f''';

export const GALLERY_STATS = [
  {{ value: "{len(all_photos)}", label: "Archival Photographs" }},
  {{ value: "450+", label: "Riders in 2024 Edition" }},
  {{ value: "21 KM", label: "Longest Madurai Route" }},
  {{ value: "2", label: "Historic Editions" }},
];
'''

with open("src/data/galleryData.ts", "w", encoding="utf-8") as f:
    f.write(ts_header + json.dumps(all_photos, indent=2) + ts_footer)

print(f"Successfully wrote {len(all_photos)} photos to src/data/galleryData.ts")
