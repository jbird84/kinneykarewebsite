import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SITE } from "./lib/site";

// Served from our own domain and preloaded, so text shows right away.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const DESCRIPTION = `Mac, Windows and iPhone repair in ${SITE.address.city}, Missouri. $${SITE.diagnosticFee} diagnostic. Drop off by appointment or we come to you within ${SITE.radiusMiles} miles.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `Computer and iPhone Repair in ${SITE.address.city}, MO | ${SITE.name}`,
    template: `%s | ${SITE.name}`,
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
