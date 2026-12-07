import Photo from "./Photo";
import BaliMap from "./BaliMap";
import type { Tier } from "@/lib/packages";
import { getExperience, type Experience } from "@/lib/experiences";
import type { PlaceKey } from "@/lib/places";

export default function Journey({ tier, title, base = "ubud" }: { tier: Tier; title: string; base?: "ubud" | "canggu" }) {
  const xps = tier.slugs.map(getExperience).filter(Boolean) as Experience[];
  const stops: PlaceKey[] = ["airport", base, ...xps.flatMap((x) => [x.place, base] as PlaceKey[]), "airport"];
  return (
    <div className="journey">
      <div className="journey-map">
        <p className="eyebrow">{tier.name} itinerary · {xps.length + 2} days</p>
        <h3 style={{ fontSize: "1.6rem" }}>{tier.name}: {tier.tagline}</h3>
        {title && <p className="lead">{title}</p>}
        <BaliMap stops={stops} />
        <p className="meta">Route is indicative. Your driver plans the day around traffic, tides and temple ceremony times.</p>
      </div>
      <ol className="journey-days">
        <li className="jday plain"><span className="dnum">Day 1</span><div><h3>Arrive, Om Swastyastu!</h3><p>Private airport pickup with a name board, local SIM, drive to {base === "canggu" ? "Canggu" : "Ubud"} and check in. This is your base for the whole trip.</p></div></li>
        {xps.map((x, i) => (
          <li key={x.slug} className="jday">
            <span className="dnum">Day {i + 2}</span>
            <span className="ph jph"><Photo k={x.photo} sizes="(max-width: 860px) 40vw, 220px" /></span>
            <div>
              <h3><a href={`/experiences/${x.slug}`}>{x.title}</a></h3>
              <p className="hinglish">{x.hinglish}</p>
              <p className="meta">⏱ {x.duration}</p>
            </div>
          </li>
        ))}
        <li className="jday plain"><span className="dnum">Day {xps.length + 2}</span><div><h3>Shopping, then airport</h3><p>Last-minute gifts and a relaxed drop at the airport. Sampai jumpa lagi!</p></div></li>
      </ol>
    </div>
  );
}
