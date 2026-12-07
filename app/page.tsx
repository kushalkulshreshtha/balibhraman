import Link from "next/link";
import HeroIntro from "@/components/HeroIntro";
import AtvRoute from "@/components/AtvRoute";
import ExperienceCard from "@/components/ExperienceCard";
import EnquiryForm from "@/components/EnquiryForm";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import Photo from "@/components/Photo";
import { categories } from "@/lib/categories";
import { experiences } from "@/lib/experiences";
import { getIdrPerInr } from "@/lib/currency";
import { site } from "@/lib/site";

export const revalidate = 43200;

const catPhoto = { dharma: "kecakCircle", adventure: "atv", honeymoon: "swing", culture: "lempuyang", relax: "flowerBath", "canggu-party": "poolParty" } as const;

const homeFaqs = [
  { q: "Who will I be travelling with?", a: "A Balinese driver-guide from our local team in Ubud, with over 10 years in Bali tourism behind us. You get their WhatsApp before you land." },
  { q: "How do I pay? Do you take advance?", a: "You confirm your plan on WhatsApp and pay in Indonesian Rupiah directly to our local team or host, in cash or by bank transfer. We do not take online card payments. For busy dates or villas, a small deposit may be requested to hold your booking." },
  { q: "Why are prices shown in rupees?", a: "To make planning easy. We convert the Rupiah price at today's exchange rate and round up. The final quote is in IDR and depends on your dates, group size and hotel location." },
  { q: "Can you arrange veg, Jain or no-onion-no-garlic food?", a: "Yes. Tell us once and we pass it to every restaurant, villa and activity kitchen on your trip." },
  { q: "Do you help with visa, SIM and airport pickup?", a: "Yes. We send you the official e-VOA and tourist levy links, meet you at arrivals with a name board, help you get a local SIM and drive you to your hotel." },
  { q: "Is Bali safe for Indian families and solo women?", a: "Bali is one of the safest places in Asia for tourists. With a local driver who stays with you all day, you are never alone in an unfamiliar place." },
];

export default async function Home() {
  const rate = await getIdrPerInr();
  const featured = experiences.filter((e) => e.featured);

  return (
    <>
      <HeroIntro />

      <div className="container">
        <div className="trust">
          <div><strong>{site.host.years} years</strong>Local Balinese hosts, based in Ubud</div>
          <div><strong>100% local</strong>Your money goes to Bali families</div>
          <div><strong>Veg & Jain</strong>Food sorted on every tour</div>
          <div><strong>Prices in ₹</strong>Pay in Bali, no card needed</div>
        </div>
      </div>

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="usp-grid">
            <Link href="/dharma" className="usp" style={{ textDecoration: "none" }}>
              <span className="ph"><Photo k="kecakFire" sizes="(max-width: 860px) 100vw, 60vw" /></span>
              <div className="firelight" />
              <div className="inner">
                <p className="eyebrow" style={{ color: "#ffd68a" }}>Only with BaliBhraman</p>
                <h2 style={{ color: "#fff" }}>Dharma Yatra: live Bali&apos;s Hindu soul</h2>
                <p>Ramayana Kecak at Uluwatu, melukat at Tirta Empul, and praying beside a Balinese family at their village temple.</p>
                <span className="btn btn-primary">Explore Dharma →</span>
              </div>
            </Link>
            <Link href="/canggu-party" className="usp" style={{ textDecoration: "none" }}>
              <span className="ph"><Photo k="poolSunset" sizes="(max-width: 860px) 100vw, 40vw" /></span>
              <div className="inner">
                <p className="eyebrow" style={{ color: "#ffd68a" }}>Canggu after dark</p>
                <h2 style={{ color: "#fff" }}>Din mein dharma, raat mein party</h2>
                <p>Beach club sunsets, nightlife with a safe ride home, villa pool parties.</p>
                <span className="btn btn-ghost">See Canggu parties →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="experiences">
        <div className="container center">
          <p className="eyebrow">Choose your Bali mood</p>
          <h2>Dharma, adventure, romance or party?</h2>
          <p className="lead">Har mood ke liye kuch na kuch. Pick a theme, or mix them all into one trip.</p>
          <div className="cats">
            {categories.map((c) => (
              <Link key={c.key} href={`/${c.key}`} className="cat" style={{ background: c.accent }}>
                <span className="ph"><Photo k={catPhoto[c.key]} /></span>
                <h3>{c.name}</h3>
                <p>{c.hinglish}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <AtvRoute />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Most loved by Indian travellers</p>
            <h2>Top Bali experiences</h2>
            <p className="lead">Approximate prices in rupees at today&apos;s rate (₹1 ≈ IDR {Math.round(rate)}). Final quote in IDR on WhatsApp.</p>
          </Reveal>
          <div className="grid-cards">
            {featured.map((xp) => (
              <ExperienceCard key={xp.slug} xp={xp} rate={rate} />
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <Reveal className="center">
            <p className="eyebrow">Made for Indian travellers</p>
            <h2>Aap bas aao, baaki hum sambhal lenge</h2>
            <p className="lead">The small things that make a trip stressful, we handle before you land.</p>
          </Reveal>
          <div className="desi">
            <div>
              <div className="ic">🛂</div>
              <h3>Visa on arrival, sorted</h3>
              <p>We send you the official e-VOA and Bali tourist levy links and a document checklist. <Link href="/guides/bali-visa-for-indians">Read the visa guide →</Link></p>
            </div>
            <div>
              <div className="ic">🥗</div>
              <h3>Veg, Jain and Indian food</h3>
              <p>Tell us once. We brief every restaurant and villa kitchen, and know the best Indian restaurants in Ubud and Seminyak. <Link href="/guides/veg-and-jain-food-in-bali">Food guide →</Link></p>
            </div>
            <div>
              <div className="ic">✈️</div>
              <h3>Airport pickup & SIM</h3>
              <p>Your driver waits with a name board, helps you buy a local SIM and drives you to your hotel in a private AC car.</p>
            </div>
            <div>
              <div className="ic">🛕</div>
              <h3>Temples, explained</h3>
              <p>Bali is Hindu. We bring sarongs, explain the rituals, and help you join a real ceremony respectfully.</p>
            </div>
            <div>
              <div className="ic">💸</div>
              <h3>Honest prices in ₹</h3>
              <p>Estimates in rupees, final quote in Rupiah, paid directly to local hosts. No hidden agency margins.</p>
            </div>
            <div>
              <div className="ic">📱</div>
              <h3>One WhatsApp for everything</h3>
              <p>Plan, change and ask anything in one chat, before and during your trip. Bali is just 2.5 hours ahead of IST.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container story">
          <div className="portrait" style={{ position: "relative", overflow: "hidden", isolation: "isolate", alignItems: "end" }}>
            <span className="ph"><Photo k="offerings" sizes="(max-width: 860px) 100vw, 50vw" /></span>
            <div style={{ background: "linear-gradient(transparent, rgba(0,0,0,.6))", position: "absolute", inset: 0, zIndex: -1 }} />
            <div>
                            <p className="display" style={{ fontSize: "1.6rem", margin: ".4rem 0" }}>Meet our local team</p>
              <p style={{ opacity: 0.85 }}>Drivers, guides and friends from Ubud.</p>
            </div>
          </div>
          <Reveal>
            <p className="eyebrow">Why BaliBhraman exists</p>
            <h2>Travel that keeps money in Bali&apos;s villages</h2>
            <p>
              Lakhs of Indians visit Bali every year, but most of the money goes to big online agencies and resort chains. The
              Balinese drivers, guides, healers and spa therapists who actually make your trip special often get the smallest share.
            </p>
            <p>
              BaliBhraman is a small community project to change that. You plan directly with <strong>our local team in Ubud</strong>, with
              more than a decade in tourism, and a network of trusted local families. You pay them directly, in Bali.
            </p>
            <p className="hinglish">Aapki chhutti, unki rozi. Dono ka fayda.</p>
            <Link className="btn btn-dark" href="/about">Read our story</Link>
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2 className="center">Questions Indian travellers ask us</h2>
          <Faq items={homeFaqs} />
        </div>
      </section>

      <section className="section" id="plan">
        <div className="container">
          <div className="enquiry">
            <div>
              <p className="eyebrow" style={{ color: "var(--marigold)" }}>Free trip plan</p>
              <h2>Tell us your dates, we&apos;ll plan your Bali</h2>
              <p className="lead">Fill this in 30 seconds. WhatsApp opens with your details ready to send to our executive, who replies with a day-by-day plan and an exact quote.</p>
              <p className="hinglish" style={{ color: "#ffd68a" }}>Koi advance nahi. Koi hidden charges nahi.</p>
            </div>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
