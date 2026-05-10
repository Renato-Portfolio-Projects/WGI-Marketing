import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AOSInit from "@/components/AOSInit";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

// TODO: update siteUrl to your real domain before deployment
const siteUrl = "https://wgimarketing.ca";

export const metadata: Metadata = {
  title: "WGI Marketing — Meta Advertising for Ottawa Businesses",
  description:
    "WGI Marketing helps Ottawa small businesses set up and optimize Meta advertising. Simple, honest, hands-on support. Because we get it.",
  openGraph: {
    title: "WGI Marketing — Meta Advertising for Ottawa Businesses",
    description:
      "Helping Ottawa businesses navigate Meta advertising with clarity. No jargon, no pressure. Because we get it.",
    url: siteUrl,
    siteName: "WGI Marketing",
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "WGI Marketing",
    description:
      "Helping Ottawa businesses navigate Meta advertising with clarity. No jargon, no pressure.",
  },
  metadataBase: new URL(siteUrl),
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "WGI Marketing",
  description:
    "Meta advertising consulting for Ottawa small businesses. Setup, campaign creation, and optimization — no agency overhead.",
  url: siteUrl,
  areaServed: {
    "@type": "City",
    name: "Ottawa",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ottawa",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  knowsAbout: [
    "Meta Advertising",
    "Facebook Ads",
    "Instagram Ads",
    "Meta Business Manager",
    "Meta Ads Manager",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfairDisplay.variable} h-full`}>
      <head>
        <link rel="stylesheet" href="https://unpkg.com/aos@2.3.1/dist/aos.css" />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <AOSInit />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </body>
    </html>
  );
}
