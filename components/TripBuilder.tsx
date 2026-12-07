"use client";

import { useEffect, useMemo, useState } from "react";
import { computeTrip, staysFor, type Base, type StayLevel, type PricedXp } from "@/lib/pricing";
import { site } from "@/lib/site";

export type BuilderXp = PricedXp & { duration: string; category: string };

const fmtInr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const toInr = (idr: number, rate: number) => Math.ceil(idr / rate / 100) * 100;

export default function TripBuilder({
  all,
  themeKey,
  themeName,
  initial,
  initialStay,
  rate,
  base = "ubud",
}: {
  all: BuilderXp[];
  themeKey: string;
  themeName: string;
  initial: string[];
  initialStay: StayLevel;
  rate: number;
  base?: Base;
}) {
  const stays = staysFor(base);
  const [picked, setPicked] = useState<string[]>(initial);
  const [travellers, setTravellers] = useState(2);
  const [stay, setStay] = useState<StayLevel>(initialStay);
  const [airport, setAirport] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  useEffect(() => {
    const onLoad = (e: Event) => {
      const d = (e as CustomEvent<{ slugs: string[]; stay: StayLevel }>).detail;
      setPicked(d.slugs);
      setStay(d.stay);
    };
    window.addEventListener("load-trip", onLoad);
    return () => window.removeEventListener("load-trip", onLoad);
  }, []);

  const bySlug = useMemo(() => new Map(all.map((x) => [x.slug, x])), [all]);
  const xps = picked.map((s) => bySlug.get(s)).filter(Boolean) as BuilderXp[];
  const trip = computeTrip({ xps, travellers, stay, airport, base });
  const inr = toInr(trip.total, rate);

  const theme = all.filter((x) => x.category === themeKey);
  const others = all.filter((x) => x.category !== themeKey);
  const list = showAll ? [...theme, ...others] : theme;

  const toggle = (slug: string) => setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug]));
  const move = (i: number, d: -1 | 1) =>
    setPicked((p) => {
      const j = i + d;
      if (j < 0 || j >= p.length) return p;
      const n = [...p];
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });

  const planText = [
    `Day 1: Arrive, airport pickup`,
    ...xps.map((x, i) => `Day ${i + 2}: ${x.title}`),
    `Day ${xps.length + 2}: Shopping and airport drop`,
  ].join("\n");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "");
    const phone = String(fd.get("phone") || "");
    const dates = String(fd.get("dates") || "");
    const food = String(fd.get("food") || "");
    const text =
      `Om Swastyastu! 🙏 I'm ${name}.\n` +
      `I built a ${trip.days}-day ${themeName} trip on BaliBhraman:\n\n${planText}\n\n` +
      `Travellers: ${travellers}\nStay: ${stays[stay].label}\nAirport transfers: ${airport ? "yes" : "no"}\n` +
      `Food: ${food}\nDates: ${dates || "flexible"}\nWebsite estimate: approx ${fmtInr(inr)}\n\nPlease confirm the exact price.`;
    const url = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
    const wa = window.open(url, "_blank");
    setStatus("sending");
    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          dates,
          food,
          travellers: String(travellers),
          interests: [themeName, "Trip builder"],
          experience: `${themeName} trip, ${trip.days} days, ${stays[stay].label}, approx ${fmtInr(inr)}`,
          message: planText,
          page: window.location.pathname,
          website: String(fd.get("website") || ""),
        }),
      });
    } catch {}
    setStatus("done");
    if (!wa) window.location.href = url;
  }

  return (
    <div className="builder">
      <div className="builder-pick">
        <h3>1. Pick your experiences</h3>
        <div className="pick-list">
          {list.map((x) => {
            const on = picked.includes(x.slug);
            return (
              <button type="button" key={x.slug} className={`pick ${on ? "on" : ""}`} aria-pressed={on} onClick={() => toggle(x.slug)}>
                <span className="tick">{on ? "✓" : "+"}</span>
                <span>
                  <b>{x.title}</b>
                  <small>{x.duration} · from {fmtInr(toInr(x.priceIdr, rate))} {x.priceUnit}</small>
                </span>
              </button>
            );
          })}
        </div>
        <button type="button" className="linkish" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show only this theme" : `+ Mix in experiences from other themes (${others.length})`}
        </button>

        <h3>2. Who&apos;s coming and where you stay</h3>
        <div className="builder-opts">
          <div className="stepper" aria-label="Travellers">
            <span>Travellers</span>
            <button type="button" onClick={() => setTravellers(Math.max(1, travellers - 1))} aria-label="Fewer travellers">−</button>
            <b>{travellers}</b>
            <button type="button" onClick={() => setTravellers(Math.min(20, travellers + 1))} aria-label="More travellers">+</button>
          </div>
          <label className="toggle">
            <input type="checkbox" checked={airport} onChange={(e) => setAirport(e.target.checked)} /> Airport pickup and drop
          </label>
        </div>
        <div className="stay-opts" role="radiogroup" aria-label="Stay">
          {(Object.keys(stays) as StayLevel[]).map((k) => (
            <button type="button" role="radio" aria-checked={stay === k} key={k} className={`stay ${stay === k ? "on" : ""}`} onClick={() => setStay(k)}>
              <b>{stays[k].label}</b>
              <small>{stays[k].note}</small>
            </button>
          ))}
        </div>
      </div>

      <aside className="builder-plan" aria-live="polite">
        <p className="eyebrow">Your plan · {trip.days} days, {trip.nights} nights</p>
        <ol className="plan-days">
          <li><span className="dnum">Day 1</span> Arrive, private pickup, check in</li>
          {xps.map((x, i) => (
            <li key={x.slug}>
              <span className="dnum">Day {i + 2}</span> {x.title}
              <span className="reorder">
                <button type="button" aria-label="Move earlier" onClick={() => move(i, -1)} disabled={i === 0}>↑</button>
                <button type="button" aria-label="Move later" onClick={() => move(i, 1)} disabled={i === xps.length - 1}>↓</button>
                <button type="button" aria-label="Remove" onClick={() => toggle(x.slug)}>×</button>
              </span>
            </li>
          ))}
          <li><span className="dnum">Day {xps.length + 2}</span> Shopping, then airport</li>
        </ol>
        <div className="plan-total">
          <span>Estimated total for {travellers}</span>
          <strong>{fmtInr(inr)}</strong>
          <small>{fmtInr(Math.ceil(inr / travellers / 100) * 100)} per person · approx, paid in IDR in Bali</small>
        </div>
        <details className="plan-lines">
          <summary>See the breakdown</summary>
          <ul>
            {trip.lines.map((l) => (
              <li key={l.label}><span>{l.label}</span><span>{fmtInr(toInr(l.idr, rate))}</span></li>
            ))}
          </ul>
          <p className="note">Flights and visa on arrival are not included. Our executive confirms exact prices before you pay anything.</p>
        </details>

        {status === "done" ? (
          <div className="builder-done">
            <h3>Dhanyavaad! 🙏</h3>
            <p>WhatsApp should have opened with your plan. Just press send and our executive will confirm the exact quote.</p>
          </div>
        ) : (
          <form className="builder-form" onSubmit={onSubmit}>
            <input name="name" required placeholder="Your name" autoComplete="name" aria-label="Your name" />
            <input name="phone" type="tel" required placeholder="WhatsApp number (+91)" autoComplete="tel" aria-label="WhatsApp number" />
            <input name="dates" placeholder="Dates, e.g. 12 to 18 Feb" aria-label="Travel dates" />
            <select name="food" defaultValue="Vegetarian" aria-label="Food preference">
              <option>Vegetarian</option>
              <option>Jain</option>
              <option>No onion, no garlic</option>
              <option>Eggetarian</option>
              <option>Non-veg is fine</option>
            </select>
            <input name="website" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true" />
            <button className="btn btn-wa" type="submit" disabled={status === "sending" || xps.length === 0}>
              💬 Send this plan on WhatsApp
            </button>
            <p className="note">No payment now. No card needed, ever.</p>
          </form>
        )}
      </aside>
    </div>
  );
}
