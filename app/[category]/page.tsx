import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/lib/categories";
import { byCategory, experiences, getExperience, type Experience } from "@/lib/experiences";
import { packages, themeBase } from "@/lib/packages";
import { computeTrip } from "@/lib/pricing";
import PackageTiers from "@/components/PackageTiers";
import Journey from "@/components/Journey";
import JourneyTabs from "@/components/JourneyTabs";
import TripBuilder from "@/components/TripBuilder";
import AgencyCompare from "@/components/AgencyCompare";
import { getIdrPerInr } from "@/lib/currency";
import ExperienceCard from "@/components/ExperienceCard";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import Photo from "@/components/Photo";
import AtvRoute from "@/components/AtvRoute";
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

const heroPhoto = { dharma: "kecakTorches", adventure: "atv", honeymoon: "baturSunrise", culture: "lempuyang", relax: "petals", "canggu-party": "poolParty" } as const;

const copy: Record<string, { tiers: string; journey: string; builder: string; cta: string }> = {
  dharma: { tiers: "Choose your Dharma Yatra", journey: "Seven days walking with Bali's gods", builder: "Build your own yatra", cta: "Plan my Dharma Yatra" },
  adventure: { tiers: "Pick your level of thrill", journey: "Volcano to reef in one trip", builder: "Build your adventure", cta: "Build my adventure" },
  honeymoon: { tiers: "Honeymoon packages, priced honestly", journey: "Your honeymoon, day by day", builder: "Design your honeymoon", cta: "Design our honeymoon" },
  culture: { tiers: "Culture trips for curious Indians", journey: "Temples, crafts and kitchens", builder: "Build your culture trip", cta: "Build my culture trip" },
  relax: { tiers: "Slow down, the Bali way", journey: "A week to reset", builder: "Build your wellness trip", cta: "Build my wellness trip" },
  "canggu-party": { tiers: "Party packages for your gang", journey: "The Canggu weekend, sorted", builder: "Build your party trip", cta: "Plan our party trip" },
};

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
  const tiers = packages[c.key];
  const signature = tiers.find((t) => t.name === "Signature") ?? tiers[0];
  const t = copy[c.key];
  const builderXps = experiences.map(({ slug, title, priceIdr, priceUnit, duration, category }) => ({ slug, title, priceIdr, priceUnit, duration, category }));

  return (
    <div className={`theme theme-${c.key}`} style={{ ["--accent" as string]: c.accent }}>
      {c.key === "dharma" || c.key === "canggu-party" ? (
        <section className="motion-hero">
          <span className="ph"><Photo k={heroPhoto[c.key]} priority sizes="100vw" /></span>
          {c.key === "dharma" ? (
            <>
              <div className="firelight" />
              <div className="embers">
                {Array.from({ length: 22 }, (_, i) => (
                  <i key={i} style={{ left: `${30 + ((i * 37) % 45)}%`, animationDelay: `${(i * 0.45) % 7}s`, animationDuration: `${4 + (i % 4)}s`, ["--dx" as string]: `${(i % 2 ? 1 : -1) * (20 + i * 3)}px` }} />
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="beams"><i /><i /><i /></div>
              <div className="embers bokeh">
                {Array.from({ length: 12 }, (_, i) => (
                  <i key={i} style={{ left: `${(i * 29) % 95}%`, top: `${(i * 41) % 70}%`, width: `${20 + (i % 4) * 14}px`, height: `${20 + (i % 4) * 14}px`, animationDelay: `${(i * 0.7) % 5}s` }} />
                ))}
              </div>
            </>
          )}
          <div className="container">
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / {c.name}</nav>
            <p className="eyebrow" style={{ color: "#ffd68a" }}>{c.key === "dharma" ? "Our signature experience" : "Canggu after dark"}</p>
            <h1>{c.h1}</h1>
            <p className="lead hinglish" style={{ color: "#fff" }}>{c.hinglish}</p>
            <div className="cta-row"><a className="btn btn-primary" href="#packages">See packages</a><a className="btn btn-glass" href="#builder">{copy[c.key].cta}</a></div>
          </div>
        </section>
      ) : (
      <section className="page-hero" style={{ background: c.accent }}>
          <span className="ph"><Photo k={heroPhoto[c.key]} priority sizes="100vw" /></span>
          <div className="container">
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / {c.name}</nav>
            <p className="eyebrow" style={{ color: "#ffd68a" }}>{c.name} in Bali</p>
            <h1>{c.h1}</h1>
            <p className="lead hinglish" style={{ color: "#fff" }}>{c.hinglish}</p>
            <div className="cta-row"><a className="btn btn-primary" href="#packages">See packages</a><a className="btn btn-glass" href="#builder">{copy[c.key].cta}</a></div>
          </div>
        </section>
      )}

      <section className="section intro-band">
        <div className="container prose">
          {c.intro.map((p, i) => <p key={i} className={i === 0 ? "lead" : ""}>{p}</p>)}
        </div>
      </section>

      <section className="section alt" id="packages">
        <div className="container">
          <div className="center">
            <p className="eyebrow">All-inclusive packages · prices for 2</p>
            <h2>{t.tiers}</h2>
            <p className="lead" style={{ marginInline: "auto" }}>One honest ₹ total, no hidden &ldquo;per person on twin sharing&rdquo; maths. Flip the switch to see prices with or without the hotel.</p>
          </div>
          <PackageTiers tiers={tiers} theme={c.name} rate={rate} base={themeBase[c.key]} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="center"><p className="eyebrow">Day-by-day plans</p><h2>{t.journey}</h2></div>
          <JourneyTabs names={tiers.map((x) => x.name)} initial={Math.max(0, tiers.indexOf(signature))}>
            {tiers.map((x) => <Journey key={x.name} tier={x} title="" base={themeBase[c.key]} />)}
          </JourneyTabs>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2 className="center">All {c.name.toLowerCase()} experiences</h2>
          <div className="grid-cards">
            {items.map((xp) => <ExperienceCard key={xp.slug} xp={xp} rate={rate} />)}
          </div>
        </div>
      </section>

      {c.key === "dharma" && (
        <section className="section">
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
        <section className="section">
          <div className="container"><AtvRoute /></div>
        </section>
      )}

      <section className="section builder-band" id="builder">
        <span id="plan" />
        <div className="container">
          <div className="center">
            <p className="eyebrow">Trip builder</p>
            <h2>{t.builder}</h2>
            <p className="lead" style={{ marginInline: "auto" }}>Add or remove experiences, pick your stay and see the price change live. Send it to our executive on WhatsApp in one tap.</p>
          </div>
          <TripBuilder all={builderXps} themeKey={c.key} themeName={c.name} initial={signature.slugs} initialStay={signature.stay} rate={rate} base={themeBase[c.key]} />
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="center">
            <p className="eyebrow">Why book local</p>
            <h2>BaliBhraman vs a big-agency package</h2>
          </div>
          <AgencyCompare />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          {c.guide.map((g) => (
            <div key={g.heading}>
              <h2>{g.heading}</h2>
              {g.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2 className="center">{c.name} in Bali: FAQs</h2>
          <Faq items={c.faqs} />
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
            ...tiers.map((tier) => {
              const xs = tier.slugs.map(getExperience).filter(Boolean) as Experience[];
              const tot = computeTrip({ xps: xs, travellers: 2, stay: tier.stay, airport: true, base: themeBase[c.key] });
              return {
                "@type": "TouristTrip",
                name: `Bali ${c.name} ${tier.name} package: ${tier.tagline}`,
                url: absoluteUrl(`/${c.key}#packages`),
                touristType: "Indian travellers",
                itinerary: { "@type": "ItemList", itemListElement: xs.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/experiences/${x.slug}`), name: x.title })) },
                offers: { "@type": "Offer", price: tot.total, priceCurrency: "IDR", description: `Approx price for 2 travellers, ${tot.days} days` },
              };
            }),
          ],
        }}
      />
    </div>
  );
}
