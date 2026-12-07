import type { Metadata } from "next";
import Link from "next/link";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story: Community Travel from India to Bali",
  description: "BaliBhraman connects Indian travellers directly with Balinese drivers, guides, healers and spa owners, so tourism money stays with local families in Bali.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <section className="section">
      <div className="container prose">
        <p className="eyebrow">Our story</p>
        <h1>Om Swasthe Astu. Welcome to a Bali that belongs to the Balinese.</h1>
        <p className="lead">
          BaliBhraman started as a friendship between an Indian traveller and a Balinese driver named Yasa. After one trip it was
          obvious: the best parts of Bali were the people, and they deserved more of the money tourists spend.
        </p>
        <h2>Who is Yasa?</h2>
        <p>
          Yasa was born and raised in Ubud and has worked in Bali tourism for over ten years as a driver, tour guide and trip
          organiser. He runs {site.host.business} and works with a close circle of local families: drivers, temple guides,
          village healers, cooks and spa therapists.
        </p>
        <h2>How it works</h2>
        <p>
          1. You browse experiences here and send your dates on WhatsApp. 2. Yasa replies with a plan and an exact quote in Indonesian
          Rupiah. 3. You pay in Bali, directly to the people who host you. No agency in the middle, no online card payments.
        </p>
        <h2>Why &quot;Bhraman&quot;?</h2>
        <p>
          Bhraman (भ्रमण) means travel or wandering in Hindi and Sanskrit, and Sanskrit is also the root of many words in Balinese
          prayers. It felt right for a bridge between India and Bali.
        </p>
        <h2>Want to join as a local host?</h2>
        <p>
          If you are a Balinese driver, guide, healer or spa owner and want to welcome Indian guests, <a href={waLink("Om Swastyastu! I'm a local in Bali and want to join BaliBhraman as a host.")} target="_blank" rel="noopener">message us on WhatsApp</a>.
        </p>
        <p><Link className="btn btn-primary" href="/#plan">Plan my Bali trip</Link></p>
      </div>
    </section>
  );
}
