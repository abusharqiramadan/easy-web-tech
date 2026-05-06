import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// 1. SIMPLIFIED STRUCTURED DATA
// Removed the "OfferCatalog" (pricing details) to keep the script small. 
// Standard business info is usually enough for Google to list you.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Easy Web Tech",
  "description": "Affordable website design and development services in Edmonton.",
  "url": "https://easywebtech.info", // Updated to your .info domain
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Edmonton",
    "addressRegion": "AB",
    "addressCountry": "CA"
  }
};

// 2. MINIMAL METADATA
export const metadata: Metadata = {
  metadataBase: new URL("https://easywebtech.info"),
  title: "EasyWeb Tech | Affordable Web Design",
  description: "Get a professional, easy-to-manage website at a price you can afford.",
  // Keywords are mostly ignored by modern Google, but a few high-level ones don't hurt
  keywords: ["affordable web design", "Edmonton web development"],
  
  // OpenGraph is the only "extra" worth keeping so links look good when shared
  openGraph: {
    title: "EasyWeb Tech | Professional & Affordable Web Design",
    description: "Modern websites made easy. Professional design at flat-rate pricing.",
    url: "https://easywebtech.info",
    siteName: "EasyWeb Tech",
    type: "website",
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}