import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/lib/categories";
import { byCategory } from "@/lib/experiences";
import { getIdrPerInr } from "@/lib/currency";
import ExperienceCard from "@/components/ExperienceCard";
import EnquiryForm from "@/components/EnquiryForm";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import SceneArt from "@/components/SceneArt";
import AtvRoute from "@/components/AtvRoute";
import KecakScene from "@/components/KecakScene";
import PartyScene from "@/components/PartyScene";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 43200;
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.key }));
}

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).category);
  if (!c) return {};
  return {
    title: { absolute: c.seoTitle },
    description: c.description,
    alternates: { canonical: `/${c.key}` },
    openGraph: { title: c.seoTitle, description: c.description, url: `/${c.key}` },
  };
}

const heroScene = { dharma: "kecak", adventure: "batur", honeymoon: "villa", culture: "temple", relax: "spa", "canggu-party": "party" } as const;

const parallels = [
  { india: "Gayatri Mantra", bali: "Puja Trisandhya", note: "Balinese pray three times a day, and the prayer opens with the Gayatri Mantra." },
  { india: "Diwali & Dussehra", bali: "Galungan", note: "The victory of dharma over adharma, celebrated with tall bamboo penjor in every street." },
  { india: "Ganga snan", bali: "Melukat", note: "Ritual cleansing under sacred spring fountains at Tirta Empul." },
  { india: "Ugadi & Gudi Padwa", bali: "Nyepi", note: "New year in the same Saka calendar, observed with a full day of silence." },
  { india: "Tilak & akshat", bali: "Bija", note: "Grains of rice pressed on the forehead after prayer, with holy water (tirta)." },
  { india: "Vasant Panchami", bali: "Hari Saraswati", note: "Books and learning are blessed in honour of Goddess Saraswati." },
  { india: "Ramlila", bali: "Kecak", note: "The Ramayana danced at sunset by a chanting circle of the vanara sena." },
  { india: "Trimurti", bali: "Tri Murti", note: "Brahma, Vishnu (Wisnu) and Shiva (Siwa) are worshipped at village temples." },
];

export default async function CategoryPage({ params }: Props) {
  const c = getCategory((await params).category);
  if (!c) notFound();
  const rate = await getIdrPerInr();
  const items = byCategory(c.key);

  return (
    <>
      {c.key === "dharma" || c.key === "canggu-party" ? (
        <section className="motion-hero">
          {c.key === "dharma" ? <KecakScene /> : <PartyScene />}
          <div className="container">
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / {c.name}</nav>
            <p className="eyebrow" style={{ color: "#ffd68a" }}>{c.emoji} {c.key === "dharma" ? "Our signature experience" : "Canggu after dark"}</p>
            <h1>{c.h1}</h1>
            <p className="lead hinglish" style={{ color: "#fff" }}>{c.hinglish}</p>
            <a className="btn btn-primary" href="#plan">{c.key === "dharma" ? "Plan my Dharma Yatra" : "Plan our party trip"}</a>
          </div>
        </section>
      ) : (
      <section className="page-hero" style={{ background: c.accent }}>
          <SceneArt scene={heroScene[c.key]} className="art" title={c.name} />
          <div className="container">
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / {c.name}</nav>
            <p className="eyebrow" style={{ color: "#ffd68a" }}>{c.emoji} {c.name} in Bali</p>
            <h1>{c.h1}</h1>
            <p className="lead hinglish" style={{ color: "#fff" }}>{c.hinglish}</p>
            <a className="btn btn-primary" href="#plan">Get a free plan</a>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="prose">
            {c.intro.map((p, i) => <p key={i} className={i === 0 ? "lead" : ""}>{p}</p>)}
          </div>
          <div className="grid-cards">
            {items.map((xp) => <ExperienceCard key={xp.slug} xp={xp} rate={rate} />)}
          </div>
        </div>
      </section>

      {c.key === "dharma" && (
        <section className="section alt">
          <div className="container center">
            <p className="eyebrow">Same roots, different branches</p>
            <h2>What you&apos;ll recognise from home</h2>
            <p className="lead">Indian travellers are often amazed by how much of Bali&apos;s dharma they already know.</p>
            <div className="parallels" style={{ textAlign: "left" }}>
              {parallels.map((p) => (
                <div key={p.bali}>
                  <span className="in">India: {p.india}</span>
                  <strong>Bali: {p.bali}</strong>
                  <span>{p.note}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {c.key === "adventure" && (
        <section className="section alt">
          <div className="container"><AtvRoute /></div>
        </section>
      )}

      <section className={`section ${c.key === "adventure" ? "" : "alt"}`}>
        <div className="container prose">
          {c.guide.map((g) => (
            <div key={g.heading}>
              <h2>{g.heading}</h2>
              {g.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="center">{c.name} in Bali: FAQs</h2>
          <Faq items={c.faqs} />
        </div>
      </section>

      <section className="section" id="plan">
        <div className="container">
          <div className="enquiry">
            <div>
              <h2>Plan your Bali {c.name.toLowerCase()} with a local</h2>
              <p className="lead">Tell us your dates and we&apos;ll send a plan and exact quote on WhatsApp.</p>
            </div>
            <EnquiryForm />
          </div>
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
                { "@type": "ListItem", position: 2, name: c.name, item: absoluteUrl(`/${c.key}`) },
              ],
            },
            {
              "@type": "ItemList",
              name: c.h1,
              itemListElement: items.map((xp, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/experiences/${xp.slug}`), name: xp.title })),
            },
          ],
        }}
      />
    </>
  );
}
