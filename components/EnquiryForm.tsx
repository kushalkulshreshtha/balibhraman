"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const interests = ["Adventure", "Honeymoon", "Culture", "Relax", "Airport pickup", "Full trip plan"];

export default function EnquiryForm({ preset }: { preset?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") || ""),
      phone: String(fd.get("phone") || ""),
      city: String(fd.get("city") || ""),
      dates: String(fd.get("dates") || ""),
      travellers: String(fd.get("travellers") || ""),
      food: String(fd.get("food") || ""),
      interests: fd.getAll("interests").map(String),
      message: String(fd.get("message") || ""),
      experience: preset || "",
      page: typeof window !== "undefined" ? window.location.pathname : "",
      website: String(fd.get("website") || ""), // honeypot
    };

    const text =
      `Om Swastyastu! 🙏\n` +
      `I'm ${data.name}${data.city ? ` from ${data.city}` : ""}.\n` +
      (data.experience ? `Interested in: ${data.experience}\n` : "") +
      (data.interests.length ? `Looking for: ${data.interests.join(", ")}\n` : "") +
      `Dates: ${data.dates || "flexible"}\nTravellers: ${data.travellers || "-"}\nFood: ${data.food}\n` +
      (data.message ? `\n${data.message}` : "");

    // Open WhatsApp synchronously so mobile browsers don't block it
    const wa = window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
    setStatus("sending");
    try {
      await fetch("/api/enquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
    } catch {}
    setStatus("done");
    if (!wa) window.location.href = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  }

  if (status === "done")
    return (
      <div>
        <h3>Dhanyavaad! 🙏</h3>
        <p>WhatsApp should have opened with your trip details. Just press send. Our executive usually replies within a few hours (Bali is 2.5 hours ahead of India).</p>
      </div>
    );

  return (
    <form onSubmit={onSubmit}>
      <label>
        Your name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        WhatsApp number
        <input name="phone" type="tel" required placeholder="+91" autoComplete="tel" />
      </label>
      <label>
        Your city
        <input name="city" placeholder="Delhi, Mumbai, Pune..." />
      </label>
      <label>
        Travel dates
        <input name="dates" placeholder="e.g. 12 to 18 Feb" />
      </label>
      <label>
        Travellers
        <select name="travellers" defaultValue="2 adults">
          <option>1 adult</option>
          <option>2 adults</option>
          <option>Couple (honeymoon)</option>
          <option>Family with kids</option>
          <option>Group of friends (3-6)</option>
          <option>Group 7+</option>
        </select>
      </label>
      <label>
        Food preference
        <select name="food" defaultValue="Vegetarian">
          <option>Vegetarian</option>
          <option>Jain</option>
          <option>No onion, no garlic</option>
          <option>Eggetarian</option>
          <option>Non-veg is fine</option>
        </select>
      </label>
      <div className="full">
        <span style={{ fontSize: ".85rem", fontWeight: 600 }}>I&apos;m interested in</span>
        <div className="chips">
          {interests.map((i) => (
            <label key={i}>
              <input type="checkbox" name="interests" value={i} defaultChecked={preset ? false : i === "Full trip plan"} /> {i}
            </label>
          ))}
        </div>
      </div>
      <label className="full">
        Anything else?
        <textarea name="message" rows={3} placeholder="Hotel area, special occasion, kids' ages, budget..." />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true" />
      <div className="full">
        <button className="btn btn-wa" type="submit" disabled={status === "sending"}>
          💬 Send my plan on WhatsApp
        </button>
        <p className="note">No payment now. Our executive replies with a plan and an exact quote in IDR. You pay in Bali, directly to local hosts.</p>
      </div>
    </form>
  );
}
