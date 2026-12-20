import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { eventConfig } from "@/data/eventConfig";
import { siteUrl } from "./sitemap";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const { event, routes } = eventConfig;
const title = `${event.name} ${event.isoDate.slice(0, 4)} | Pedal Against Drugs`;
const description = `Join ${event.name} in ${event.city} on ${event.displayDate}. Choose the ${routes[0].category} Men’s ride or the ${routes[1].category} Women & Kids ride for drug awareness under UN SDG 3, Target 3.5. Every rider receives a finisher medal and E-Certificate.`;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  formatDetection: { telephone: false },
  keywords: [
    "TCE Cyclothon",
    "Pedal Against Drugs",
    "Madurai",
    "anti-drug awareness",
    "cycling event",
    "SDG 3",
    "Thiagarajar College of Engineering",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased`}
    >
      <head>
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
