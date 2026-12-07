import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import JsonLd from "@/components/JsonLd";
import { site, absoluteUrl } from "@/lib/site";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Bali Tour Packages for Indians | Local Balinese Driver & Guide | BaliBhraman",
    template: "%s | BaliBhraman",
  },
  description:
    "Plan your Bali trip from India with a local Balinese family. Private driver and guide, Mt Batur sunrise, Ubud ATV, honeymoon villas, temples and spa. Veg food, prices in ₹, book on WhatsApp.",
  keywords: [
    "Bali tour packages from India",
    "Bali honeymoon package for Indian couples",
    "Bali driver for Indians",
    "Bali private tour Ubud",
    "Bali trip from India",
    "Bali tour guide Hindi",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    url: site.url,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#1f4d36" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": ["TravelAgency", "LocalBusiness"],
            "@id": absoluteUrl("/#business"),
            name: site.name,
            alternateName: site.host.business,
            url: site.url,
            description: site.tagline,
            telephone: `+${site.contact.whatsapp}`,
            email: site.contact.email,
            image: absoluteUrl("/opengraph-image"),
            priceRange: "₹₹",
            currenciesAccepted: "IDR",
            paymentAccepted: "Cash, Bank transfer",
            areaServed: ["Bali", "Ubud", "Kintamani", "Amed", "Uluwatu", "Nusa Penida"],
            knowsLanguage: ["en", "id", "ban"],
            address: { "@type": "PostalAddress", addressLocality: "Ubud", addressRegion: "Bali", addressCountry: "ID" },
            geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
            sameAs: [site.contact.instagram, site.contact.youtube, site.contact.tiktok, "https://www.yasabaliexperience.com"],
          }}
        />
      </body>
    </html>
  );
}
