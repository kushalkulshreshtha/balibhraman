import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, getGuide } from "@/lib/guides";
import { absoluteUrl, site, waLink } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return {
    title: { absolute: g.seoTitle },
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { type: "article", title: g.seoTitle, description: g.description },
  };
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  return (
    <section className="section">
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/guides">Guides</Link></nav>
        <article className="prose">
          <h1>{g.title}</h1>
          <p className="meta" style={{ color: "var(--muted)" }}>By the {site.name} team in Ubud · Updated {new Date(g.updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
          <p className="lead">{g.description}</p>
          {g.sections.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          ))}
          <p className="callout">
            Planning a trip? <a href={waLink(`Om Swastyastu! I read your guide "${g.title}" and have a question:`)} target="_blank" rel="noopener">Ask our executive on WhatsApp</a> or{" "}
            <Link href="/#plan">get a free trip plan</Link>.
          </p>
        </article>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.description,
          dateModified: g.updated,
          datePublished: g.updated,
          mainEntityOfPage: absoluteUrl(`/guides/${g.slug}`),
          author: { "@type": "Organization", name: site.name },
          publisher: { "@id": absoluteUrl("/#business") },
        }}
      />
    </section>
  );
}
