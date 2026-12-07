import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { experiences, getExperience, byCategory } from "@/lib/experiences";
import { getCategory } from "@/lib/categories";
import { formatIdr, formatInr, getIdrPerInr, toInr } from "@/lib/currency";
import { absoluteUrl, site, waLink } from "@/lib/site";
import SceneArt from "@/components/SceneArt";
import EnquiryForm from "@/components/EnquiryForm";
import ExperienceCard from "@/components/ExperienceCard";
import JsonLd from "@/components/JsonLd";
import AtvRoute from "@/components/AtvRoute";

export const revalidate = 43200;
export const dynamicParams = false;

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const xp = getExperience((await params).slug);
  if (!xp) return {};
  return {
    title: { absolute: xp.seoTitle },
    description: xp.summary.slice(0, 155),
    alternates: { canonical: `/experiences/${xp.slug}` },
    openGraph: { title: xp.seoTitle, description: xp.summary, url: `/experiences/${xp.slug}` },
  };
}

export default async function ExperiencePage({ params }: Props) {
  const xp = getExperience((await params).slug);
  if (!xp) notFound();
  const cat = getCategory(xp.category)!;
  const rate = await getIdrPerInr();
  const inr = toInr(xp.priceIdr, rate);
  const related = byCategory(xp.category).filter((e) => e.slug !== xp.slug).slice(0, 3);
  const waText = `Om Swastyastu Yasa! I'm interested in "${xp.title}". My dates are: `;

  return (
    <>
      <section className="page-hero" style={{ background: cat.accent }}>
        <SceneArt scene={xp.scene} className="art" title={xp.title} />
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href={`/${cat.key}`}>{cat.name}</Link> / {xp.title}
          </nav>
          <h1>{xp.title}</h1>
          <p className="lead hinglish" style={{ color: "#fff" }}>{xp.hinglish}</p>
        </div>
      </section>

      <section className="section">
        <div className="container xp-layout">
          <article className="prose">
            <p className="lead">{xp.summary}</p>

            <h2>Highlights</h2>
            <ul className="ticks">{xp.highlights.map((h) => <li key={h}>{h}</li>)}</ul>

            <h2>Your day, step by step</h2>
            <ol className="timeline">
              {xp.itinerary.map((s) => (
                <li key={s.time + s.text}><time>{s.time}</time>{s.text}</li>
              ))}
            </ol>

            <h2>What&apos;s included</h2>
            <ul className="ticks">{xp.includes.map((h) => <li key={h}>{h}</li>)}</ul>

            <h2>Desi touch</h2>
            <p className="callout">🇮🇳 {xp.indianTouch}</p>

            <h2>Pickup areas</h2>
            <p>{xp.pickup}. Staying somewhere else? Message us and we&apos;ll work it out.</p>
          </article>

          <aside className="book-box">
            <small>From approx</small>
            <div className="inr">{formatInr(inr)}</div>
            <small>{xp.priceUnit} · about {formatIdr(xp.priceIdr)}</small>
            <small>⏱ {xp.duration}</small>
            <a className="btn btn-wa" href={waLink(waText)} target="_blank" rel="noopener">💬 Check availability</a>
            <a className="btn btn-ghost" href="#plan" style={{ color: "var(--green)" }}>Get a full trip plan</a>
            <small>Pay in IDR directly to your local host in Bali. No online card payment. ₹ shown at today&apos;s rate (₹1 ≈ IDR {Math.round(rate)}).</small>
          </aside>
        </div>
      </section>

      {xp.scene === "atv" && (
        <section className="section alt"><div className="container"><AtvRoute showCta={false} /></div></section>
      )}

      {related.length > 0 && (
        <section className="section alt">
          <div className="container">
            <h2>More {cat.name.toLowerCase()} in Bali</h2>
            <div className="grid-cards">{related.map((r) => <ExperienceCard key={r.slug} xp={r} rate={rate} />)}</div>
          </div>
        </section>
      )}

      <section className="section" id="plan">
        <div className="container">
          <div className="enquiry">
            <div>
              <h2>Book {xp.title}</h2>
              <p className="lead">Send your dates and hotel area. Yasa confirms availability and the exact price on WhatsApp.</p>
            </div>
            <EnquiryForm preset={xp.title} />
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "TouristTrip",
              name: xp.title,
              description: xp.summary,
              url: absoluteUrl(`/experiences/${xp.slug}`),
              touristType: cat.name,
              itinerary: {
                "@type": "ItemList",
                itemListElement: xp.itinerary.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: `${s.time} ${s.text}` })),
              },
              provider: { "@id": absoluteUrl("/#business") },
              offers: {
                "@type": "Offer",
                price: xp.priceIdr,
                priceCurrency: "IDR",
                availability: "https://schema.org/InStock",
                url: absoluteUrl(`/experiences/${xp.slug}`),
                seller: { "@type": "Organization", name: site.host.business },
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: cat.name, item: absoluteUrl(`/${cat.key}`) },
                { "@type": "ListItem", position: 3, name: xp.title, item: absoluteUrl(`/experiences/${xp.slug}`) },
              ],
            },
          ],
        }}
      />
    </>
  );
}
