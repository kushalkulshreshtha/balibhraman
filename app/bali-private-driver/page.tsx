import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import BaliMap from "@/components/BaliMap";
import FareCalculator from "@/components/FareCalculator";
import { getIdrPerInr, formatInr, toInr, formatIdr } from "@/lib/currency";
import { AIRPORT, charters, destinations, BIG_VAN_DAY_IDR, EXTRA_HOUR_IDR } from "@/lib/transfers";
import { absoluteUrl, site, waLink } from "@/lib/site";

export const revalidate = 43200;

const title = "Private Cab & Driver in Bali for Indians: One-Way Drop or Round Trip";
const description =
  "Book a private car with a Balinese driver: one-way drops, round trips where the driver waits, full-day hire and airport pickup. Fixed fares in ₹ and IDR, pay in Bali, no advance.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/bali-private-driver" },
  openGraph: { title, description, url: "/bali-private-driver" },
};

const popular = ["Uluwatu / Pecatu / Padang Padang", "Seminyak", "Canggu", "Kintamani (Mt Batur view)", "Tanah Lot Temple", "Sanur (boats to Nusa Penida)", "Bedugul (Ulun Danu Temple)", "Amed", "Nusa Dua", "Tirta Empul Temple"];

const faqs = [
  { q: "What is the difference between one-way drop and come back along?", a: "One-way drop means the driver takes you from Ubud to your next hotel or spot and leaves. Come back along means the same driver waits while you explore, then brings you back or on to your next stop. For round trips we charge by hours (4, 8 or 10), not by distance." },
  { q: "Is fuel, parking and the driver's food included?", a: "Yes. Fuel, parking, tolls and the driver are all in the fare. Entry tickets for temples and attractions are separate and paid at the gate." },
  { q: "Do I need to pay in advance?", a: "No. Confirm on WhatsApp and pay your driver in Indonesian Rupiah (cash or QRIS) at the end of the trip. We never ask for card details." },
  { q: "How many people fit in one car?", a: "Our standard car is a 6-seater AC car, comfortable for up to 5 adults with luggage or 6 with day bags. For 7 to 14 people we send a 14-seater van." },
  { q: "My hotel is in Seminyak, not Ubud. Can I still book?", a: "Yes. Fares on this page are from the Ubud area. Send your hotel name on WhatsApp and we quote a fixed fare within minutes." },
  { q: "Can the driver suggest a veg restaurant on the way?", a: "Of course. Every driver knows Indian-friendly places with pure veg and Jain options along the main routes, and will call ahead if needed." },
  { q: "What happens if my flight is late?", a: "We track your flight number, so the driver waits at no extra cost. Pickups after 9 pm are IDR 550k instead of IDR 500k." },
];

export default async function PrivateDriverPage() {
  const rate = await getIdrPerInr();
  const r = (idr: number) => formatInr(toInr(idr, rate));

  return (
    <div className="theme theme-cab" style={{ ["--accent" as string]: "#1f7a8c" }}>
      <section className="page-hero cab-hero">
        <span className="ph"><Photo k="riceTerrace" priority sizes="100vw" /></span>
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / Private cab</nav>
          <p className="eyebrow">Private cab transfers</p>
          <h1>Your itinerary, your way</h1>
          <p className="lead hinglish" style={{ color: "#fff" }}>Book a one-way drop, or keep the driver and come back along. Bas gaadi bolo, baaki hum sambhal lenge.</p>
          <div className="cab-badges">
            <span>Fixed fares</span><span>Private AC car</span><span>Pay in Bali, no advance</span><span>Balinese drivers</span>
          </div>
        </div>
      </section>

      <section className="section cab-calc">
        <div className="container">
          <FareCalculator rate={rate} />
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="center">
            <p className="eyebrow">Three ways to ride</p>
            <h2>Pick what suits your day</h2>
          </div>
          <div className="ways">
            <article>
              <span className="way-icon" aria-hidden="true">➜</span>
              <h3>One-way drop</h3>
              <p>Changing hotels from Ubud to Seminyak or Uluwatu? We drop you and your bags, door to door.</p>
              <p className="from">Ubud to Seminyak from <b>{r(400000)}</b></p>
            </article>
            <article>
              <span className="way-icon" aria-hidden="true">⇄</span>
              <h3>Come back along</h3>
              <p>The driver waits while you see the temple, beach club or waterfall, then brings you back. Change plans any time.</p>
              <p className="from">Half day (4 hours) from <b>{r(charters[0].idr)}</b></p>
            </article>
            <article>
              <span className="way-icon" aria-hidden="true">☀</span>
              <h3>Full-day driver</h3>
              <p>Your own car and driver for 8 or 10 hours. Make your own itinerary or let the driver plan it.</p>
              <p className="from">10 hours from <b>{r(charters[2].idr)}</b>, extra hour {r(EXTRA_HOUR_IDR)}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container journey">
          <div className="journey-map">
            <p className="eyebrow">Popular drops from Ubud</p>
            <h2>Fixed fares, no meter, no haggling</h2>
            <BaliMap stops={["ubud", "uluwatu", "ubud", "seminyak", "ubud", "canggu", "ubud", "batur", "ubud", "tanahlot", "ubud", "sanur", "ubud", "bedugul", "ubud", "amed"]} className="star" />
            <p className="meta">Fares for a private 6-seater car, one way, from the Ubud area. ₹ at today&apos;s rate.</p>
          </div>
          <div className="compare" style={{ marginTop: 0 }}>
            <table style={{ minWidth: 0 }}>
              <thead><tr><th>Destination</th><th>One-way</th></tr></thead>
              <tbody>
                <tr><th scope="row">Airport pickup to Ubud</th><td className="us">{r(AIRPORT.pickup)} <small>{formatIdr(AIRPORT.pickup)}</small></td></tr>
                <tr><th scope="row">Ubud to airport drop</th><td className="us">{r(AIRPORT.drop)} <small>{formatIdr(AIRPORT.drop)}</small></td></tr>
                {popular.map((name) => {
                  const d = destinations.find((x) => x.name === name)!;
                  return <tr key={name}><th scope="row">{name}</th><td className="us">{r(d.idr)} <small>{formatIdr(d.idr)}</small></td></tr>;
                })}
                <tr><th scope="row">14-seater van, full day</th><td className="us">{r(BIG_VAN_DAY_IDR)} <small>{formatIdr(BIG_VAN_DAY_IDR)}</small></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container prose">
          <h2>Why Indian travellers hire a private driver in Bali</h2>
          <p>Bali has no metro and very few metered taxis outside the south. App cabs are not allowed to pick up in many villages, temples and beach areas, and scooters are risky if you have not ridden on Bali&apos;s narrow roads. A private car with a local driver is the easiest and safest way to get around, and for 2 to 5 people it usually costs less than booking separate tours.</p>
          <p>With a private driver you set the pace. Stop for chai and photos at the rice terraces, spend extra time at Tirta Empul, or skip a place if the kids are tired. Your driver is also your local guide, who knows when the Kecak at Uluwatu sells out, which temples need a sarong, and where to find pure veg and Jain food on the way.</p>
          <h2>How booking works</h2>
          <p>Use the fare calculator above and tap <b>Book on WhatsApp</b>. Our executive confirms the car, the driver&apos;s name and the pickup time. On the day, you pay the driver in IDR, in cash or by QRIS. No card, no advance, no hidden charges.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="center">Private cab in Bali: FAQs</h2>
          <Faq items={faqs} />
          <p className="center" style={{ marginTop: "2rem" }}>
            <a className="btn btn-wa" href={waLink("Om Swastyastu! I need a private car in Bali. Pickup: , Drop: , Date: ")} target="_blank" rel="noopener">💬 Ask for a quote on WhatsApp</a>
          </p>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "Private cab", item: absoluteUrl("/bali-private-driver") },
              ],
            },
            {
              "@type": "TaxiService",
              name: "BaliBhraman private cab and driver",
              description,
              url: absoluteUrl("/bali-private-driver"),
              areaServed: { "@type": "Place", name: "Bali, Indonesia" },
              provider: { "@type": "LocalBusiness", name: site.name, telephone: `+${site.contact.whatsapp}`, address: { "@type": "PostalAddress", addressLocality: "Ubud", addressRegion: "Bali", addressCountry: "ID" } },
              offers: [
                { "@type": "Offer", name: "Airport pickup to Ubud", price: AIRPORT.pickup, priceCurrency: "IDR" },
                ...charters.map((c) => ({ "@type": "Offer", name: `Private driver, ${c.label}`, price: c.idr, priceCurrency: "IDR" })),
              ],
            },
          ],
        }}
      />
    </div>
  );
}
