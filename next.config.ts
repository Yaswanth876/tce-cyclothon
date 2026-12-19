import { readFileSync } from "node:fs";
import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    qualities: [65, 75],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 828, 1080, 1280, 1600],
    imageSizes: [64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:all*(svg|png|jpg|jpeg|webp|avif|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Vercel uploads exclude scripts/, so enforce the placeholder check here too.
function checkOfficialData() {
  const config = readFileSync("src/data/eventConfig.ts", "utf8");
  if (/^\s*isOfficialDetailsConfirmed:\s*false\b/m.test(config)) return;

  const unresolved: string[] = [];
  for (const file of ["eventConfig.ts", "faqData.ts"]) {
    const source = file === "eventConfig.ts" ? config : readFileSync(`src/data/${file}`, "utf8");
    source.split(/\r?\n/).forEach((line, index) => {
      if (line.includes("TODO: UPDATE WITH OFFICIAL TCE DATA")) {
        unresolved.push(`${file}:${index + 1}`);
      }
    });
  }
  if (unresolved.length) {
    throw new Error(`Unresolved official data placeholders in ${unresolved.join(", ")}`);
  }
}

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD) checkOfficialData();
  return nextConfig;
}
