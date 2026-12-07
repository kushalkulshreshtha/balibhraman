import Link from "next/link";
import Photo from "./Photo";
import { site, waLink } from "@/lib/site";
import type { PhotoKey } from "@/lib/photos";

const slides: { k: PhotoKey; place: string }[] = [
  { k: "ulunDanu", place: "Pura Ulun Danu Beratan · Bedugul" },
  { k: "baturSunrise", place: "Sunrise from Mount Batur · Kintamani" },
  { k: "kecakTorches", place: "Ramayana Kecak · Uluwatu" },
  { k: "riceTerrace", place: "Tegallalang rice terraces · Ubud" },
  { k: "tirtaEmpul", place: "Melukat at Tirta Empul · Tampaksiring" },
];

export default function HeroIntro() {
  const words = site.greetingDisplay.split(" ");
  let n = 0;
  return (
    <section className="hero cine" aria-label="Om Swasthe Astu, welcome to Bali">
      <div className="slides" aria-hidden="true" style={{ ["--count" as string]: slides.length }}>
        {slides.map((s, i) => (
          <div key={s.k} className="slide" style={{ animationDelay: `${i * 6}s` }}>
            <div className="kb" style={{ animationDelay: `${i * 6}s` }}>
              <Photo k={s.k} priority={i === 0} sizes="100vw" />
            </div>
            <span className="place" style={{ animationDelay: `${i * 6}s` }}>{s.place}</span>
          </div>
        ))}
      </div>
      <div className="shade" aria-hidden="true" />
      <div className="glow" aria-hidden="true" />
      <div className="mist-layer" aria-hidden="true" />
      <div className="motes" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 53) % 100}%`, animationDelay: `${(i * 1.7) % 12}s`, animationDuration: `${12 + (i % 5) * 3}s`, ["--s" as string]: `${2 + (i % 3)}px` }} />
        ))}
      </div>
      <div className="grain" aria-hidden="true" />

      <div className="hero-inner">
        <p className="om-mark" aria-hidden="true">ॐ</p>
        <p className="om" lang="ban">
          {words.map((w, wi) => (
            <span key={wi} className="word">
              {w.split("").map((c) => (
                <span key={n} className="ch" style={{ animationDelay: `${0.5 + n++ * 0.07}s` }}>{c}</span>
              ))}
              {wi < words.length - 1 && <span className="sp"> </span>}
            </span>
          ))}
        </p>
        <p className="meaning">May peace and goodness come to you &nbsp;·&nbsp; Bali&apos;s way of saying Namaste</p>
        <h1 className="hero-h">Bali tours for Indian travellers, run by real Balinese families</h1>
        <p className="hero-sub">Private drivers, veg-friendly food, honest prices in ₹. Every booking goes straight to local families in Ubud, not to a big agency.</p>
        <div className="ctas">
          <a className="btn btn-wa" href={waLink("Om Swastyastu! I'm planning a Bali trip from India. Can you help?")} target="_blank" rel="noopener">Plan on WhatsApp</a>
          <Link className="btn btn-glass" href="#experiences">Explore experiences</Link>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true"><span /></div>
    </section>
  );
}
