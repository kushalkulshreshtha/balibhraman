"use client";

import { useState } from "react";
import { AIRPORT, BIG_VAN_DAY_IDR, destinations, EXTRA_HOUR_IDR } from "@/lib/transfers";
import { site } from "@/lib/site";

type Mode = "oneway" | "return" | "airport";
const fmtInr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const fmtIdr = (n: number) => `IDR ${n.toLocaleString("en-US")}`;
const areas = [...new Set(destinations.map((d) => d.area))];
const MULTI = "__multi";

function suggestHours(idr: number) {
  if (idr <= 250000) return 4;
  if (idr <= 550000) return 8;
  return 10;
}

export default function FareCalculator({ rate }: { rate: number }) {
  const [mode, setMode] = useState<Mode>("return");
  const [dest, setDest] = useState(destinations.find((d) => d.name.startsWith("Uluwatu"))!.name);
  const [pax, setPax] = useState(2);
  const [hours, setHours] = useState(8);
  const [airportDir, setAirportDir] = useState<"pickup" | "late" | "drop">("pickup");
  const [date, setDate] = useState("");

  const d = destinations.find((x) => x.name === dest);
  const bigVan = pax > 6;
  const toInr = (idr: number) => Math.ceil(idr / rate / 100) * 100;

  let idr = 0;
  let summary = "";
  let note = "";
  if (mode === "oneway") {
    idr = (d?.idr ?? 0) * (bigVan ? 2 : 1);
    summary = `One-way drop from Ubud to ${dest}`;
    note = bigVan ? "Two 6-seater cars for your group, or ask for a 14-seater van." : "Private 6-seater AC car with driver, fuel and parking included.";
  } else if (mode === "return") {
    const bracket = hours <= 4 ? 450000 : hours <= 8 ? 700000 : 800000;
    const extra = Math.max(0, hours - 10) * EXTRA_HOUR_IDR;
    idr = (bigVan ? BIG_VAN_DAY_IDR : bracket) + extra;
    summary = dest === MULTI ? `Driver for ${hours} hours, my own itinerary` : `Round trip to ${dest}, driver waits, ${hours} hours`;
    note = bigVan ? "14-seater van with driver (rate for up to 10 hours)." : "Your driver waits while you explore, then brings you back. Extra hours IDR 100k each.";
  } else {
    idr = (airportDir === "drop" ? AIRPORT.drop : airportDir === "late" ? AIRPORT.lateNightPickup : AIRPORT.pickup) * (bigVan ? 2 : 1);
    summary = airportDir === "drop" ? "Drop to Bali airport (DPS) from Ubud" : `Bali airport (DPS) pickup to Ubud${airportDir === "late" ? ", after 9 pm" : ""}`;
    note = "Name board at arrivals, help with bags, cold water in the car. We track your flight.";
  }
  const inr = toInr(idr);

  function book() {
    const text =
      `Om Swastyastu! 🙏 I'd like to book a private car.\n` +
      `${summary}\nTravellers: ${pax}\nDate: ${date || "to confirm"}\n` +
      `Website estimate: ${fmtIdr(idr)} (approx ${fmtInr(inr)})\nPickup point: `;
    window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <div className="fare">
      <div className="fare-tabs" role="tablist">
        {([
          ["oneway", "One-way drop", "Drop me and go"],
          ["return", "Come back along", "Driver waits and brings you back"],
          ["airport", "Airport transfer", "Pickup or drop at DPS"],
        ] as const).map(([k, l, s]) => (
          <button key={k} role="tab" aria-selected={mode === k} className={mode === k ? "on" : ""} onClick={() => setMode(k)} type="button">
            <b>{l}</b>
            <small>{s}</small>
          </button>
        ))}
      </div>

      <div className="fare-body">
        <div className="fare-inputs">
          {mode === "airport" ? (
            <label>
              Transfer
              <select value={airportDir} onChange={(e) => setAirportDir(e.target.value as typeof airportDir)}>
                <option value="pickup">Airport pickup to Ubud</option>
                <option value="late">Airport pickup after 9 pm</option>
                <option value="drop">Ubud to airport drop</option>
              </select>
            </label>
          ) : (
            <label>
              {mode === "oneway" ? "Drop me at" : "Where do you want to go?"}
              <select
                value={dest}
                onChange={(e) => {
                  setDest(e.target.value);
                  const nd = destinations.find((x) => x.name === e.target.value);
                  setHours(nd ? suggestHours(nd.idr) : 10);
                }}
              >
                {mode === "return" && <option value={MULTI}>My own itinerary, many stops</option>}
                {areas.map((a) => (
                  <optgroup key={a} label={a}>
                    {destinations.filter((x) => x.area === a).map((x) => <option key={x.name}>{x.name}</option>)}
                  </optgroup>
                ))}
              </select>
            </label>
          )}

          {mode === "return" && (
            <label>
              How long do you need the car?
              <select value={hours} onChange={(e) => setHours(Number(e.target.value))}>
                <option value={4}>4 hours (half day)</option>
                <option value={8}>8 hours (one day)</option>
                <option value={10}>10 hours (full day)</option>
                <option value={11}>11 hours</option>
                <option value={12}>12 hours</option>
                <option value={13}>13 hours</option>
              </select>
            </label>
          )}

          <label>
            Travellers
            <select value={pax} onChange={(e) => setPax(Number(e.target.value))}>
              {Array.from({ length: 14 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} {n === 1 ? "person" : "people"}{n > 6 ? " (bigger vehicle)" : ""}</option>)}
            </select>
          </label>

          <label>
            Date
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
        </div>

        <div className="fare-result" aria-live="polite">
          <p className="eyebrow">Your fare</p>
          <p className="fare-sum">{summary}</p>
          <strong>{fmtInr(inr)}</strong>
          <span className="fare-idr">{fmtIdr(idr)}, paid to your driver in Bali</span>
          <p className="fare-note">{note}</p>
          <button type="button" className="btn btn-wa" onClick={book}>💬 Book this car on WhatsApp</button>
          <p className="fare-fine">Fares are from the Ubud area. Starting elsewhere? Ask us, we quote in minutes. No advance payment.</p>
        </div>
      </div>
    </div>
  );
}
