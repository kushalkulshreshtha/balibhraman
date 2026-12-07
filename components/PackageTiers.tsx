import type { Tier } from "@/lib/packages";
import { stays, computeTrip } from "@/lib/pricing";
import { getExperience, type Experience } from "@/lib/experiences";
import { formatInr, toInr } from "@/lib/currency";
import { waLink } from "@/lib/site";
import CustomiseButton from "./CustomiseButton";

export default function PackageTiers({ tiers, theme, rate }: { tiers: Tier[]; theme: string; rate: number }) {
  return (
    <div className="tiers">
      {tiers.map((t) => {
        const tot = computeTrip({ xps: t.slugs.map(getExperience).filter(Boolean) as Experience[], travellers: 2, stay: t.stay, airport: true });
        const inr = toInr(tot.total, rate);
        return (
          <article key={t.name} className={`tier ${t.name === "Signature" ? "featured" : ""}`}>
            {t.name === "Signature" && <span className="ribbon">Most booked</span>}
            <p className="eyebrow">{t.name}</p>
            <h3>{t.tagline}</h3>
            <p className="tier-days">{tot.days} days · {tot.nights} nights · {stays[t.stay].label}</p>
            <div className="tier-price"><span className="inr">{formatInr(inr)}</span><span className="unit">approx, for 2 · {formatInr(Math.ceil(inr / 2 / 100) * 100)} per person</span></div>
            <ul className="ticks">
              {tot.xps.map((x) => <li key={x.slug}>{x.title}</li>)}
              <li>Airport pickup and drop</li>
              {t.perks.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="tier-ctas">
              <a className="btn btn-wa" target="_blank" rel="noopener" href={waLink(`Om Swastyastu! I'd like the ${theme} ${t.name} package (${tot.days} days, approx ${formatInr(inr)} for 2). My dates are: `)}>Book on WhatsApp</a>
              <CustomiseButton slugs={t.slugs} stay={t.stay} />
            </div>
          </article>
        );
      })}
    </div>
  );
}
