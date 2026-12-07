import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Bali Travel Guides for Indians: Visa, Food, Flights & Budget",
  description: "Practical Bali guides for Indian travellers written with a local Balinese family: visa on arrival, veg and Jain food, flights from India, budget and itineraries.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndex() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">India → Bali</p>
        <h1>Bali travel guides for Indian travellers</h1>
        <p className="lead">Straight answers from people who live in Bali. Updated regularly.</p>
        <div className="grid-cards">
          {guides.map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="card">
              <div className="body">
                <span className="tag">Guide</span>
                <h3>{g.title}</h3>
                <p className="meta">{g.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
