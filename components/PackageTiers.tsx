import type { Tier } from "@/lib/packages";
import { staysFor, computeTrip, type Base } from "@/lib/pricing";
import { getExperience, type Experience } from "@/lib/experiences";
import { formatInr, toInr } from "@/lib/currency";
import { waLink } from "@/lib/site";
import CustomiseButton from "./CustomiseButton";
import HotelToggle from "./HotelToggle";
import PlanLink from "./PlanLink";

export default function PackageTiers({ tiers, theme, rate, base }: { tiers: Tier[]; theme: string; rate: number; base: Base }) {
  const stays = staysFor(base);
  const baseName = base === "canggu" ? "Canggu" : "Ubud";
  return (
    <HotelToggle>
    <div className="tiers">
      {tiers.map((t) => {
        const tot = computeTrip({ xps: t.slugs.map(getExperience).filter(Boolean) as Experience[], travellers: 2, stay: t.stay, airport: true, base });
        const inr = toInr(tot.total, rate);
        const bare = computeTrip({ xps: tot.xps, travellers: 2, stay: "none", airport: true });
        const inrBare = toInr(bare.total, rate);
        return (
          <article key={t.name} className={`tier ${t.name === "Signature" ? "featured" : ""}`}>
            {t.name === "Signature" && <span className="ribbon">Most booked</span>}
            <p className="eyebrow">{t.name}</p>
            <h3>{t.tagline}</h3>
            <p className="tier-days">{tot.days} days · {tot.nights} nights · Base: {baseName}</p>
            <div className="tier-price with-hotel"><span className="inr">{formatInr(inr)}</span><span className="unit">approx, for 2 · {formatInr(Math.ceil(inr / 2 / 100) * 100)} per person</span><span className="unit">Includes {tot.nights} nights, {stays[t.stay].label.toLowerCase()} with breakfast</span></div>
            <div className="tier-price no-hotel"><span className="inr">{formatInr(inrBare)}</span><span className="unit">approx, for 2 · {formatInr(Math.ceil(inrBare / 2 / 100) * 100)} per person</span><span className="unit">Experiences and transfers only, you book your stay</span></div>
            <ul className="ticks">
              {tot.xps.map((x) => <li key={x.slug}>{x.title}</li>)}
              <li className="with-hotel">{tot.nights} nights: {stays[t.stay].note}</li>
              <li>Airport pickup and drop</li>
              {t.perks.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <PlanLink tier={t.name} />
            <div className="tier-ctas">
              <a className="btn btn-wa" target="_blank" rel="noopener" href={waLink(`Om Swastyastu! I'd like the ${theme} ${t.name} package (${tot.days} days, approx ${formatInr(inr)} for 2 with hotel, or ${formatInr(inrBare)} without). My dates are: `)}>Book on WhatsApp</a>
              <CustomiseButton slugs={t.slugs} stay={t.stay} tier={t.name} />
            </div>
          </article>
        );
      })}
    </div>
    <p className="tiers-note">Hotel prices are estimates for {baseName}; our team confirms the exact hotel and rate. Hotels need an advance to hold your room; experiences are paid in Bali.</p>
    </HotelToggle>
  );
}
