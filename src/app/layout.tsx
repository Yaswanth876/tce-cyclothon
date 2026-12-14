import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "800"],
});

export const metadata: Metadata = {
  title: "TCE Cyclothon 2027 | Pedal No to Drug",
  description:
    "Join TCE Cyclothon in Madurai on 7 February 2027. Choose the 21 KM Men’s ride or the 10 KM Women & Kids ride for drug awareness under UN SDG 3, Target 3.5. Every rider receives a finisher medal and E-Certificate.",
  keywords: [
    "TCE Cyclothon",
    "Pedal No to Drug",
    "Madurai",
    "anti-drug awareness",
    "cycling event",
    "SDG 3",
    "Thiagarajar College of Engineering",
  ],
  openGraph: {
    title: "TCE Cyclothon 2027 | Pedal No to Drug",
    description:
      "TCE Cyclothon returns to Madurai in 2027. Ride 21 KM in the Men’s category or 10 KM in the Women & Kids category. Every rider receives a finisher medal and E-Certificate.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
