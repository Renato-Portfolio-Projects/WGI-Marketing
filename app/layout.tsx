import type { Metadata } from "next";
import { Inter, Satisfy } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const satisfy = Satisfy({
  subsets: ["latin"],
  variable: "--font-dancing",
  weight: ["400"],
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
    card: "summary",
    title: "WGI Marketing",
    description:
      "Helping Ottawa businesses navigate Meta advertising with clarity. No jargon, no pressure.",
  },
  metadataBase: new URL(siteUrl),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${satisfy.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
