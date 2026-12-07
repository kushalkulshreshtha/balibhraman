import { NextResponse } from "next/server";

type Enquiry = {
  name?: string;
  phone?: string;
  city?: string;
  dates?: string;
  travellers?: string;
  food?: string;
  interests?: string[];
  message?: string;
  experience?: string;
  page?: string;
  website?: string;
};

const clip = (v: unknown, n = 500) => (typeof v === "string" ? v.slice(0, n) : "");

export async function POST(req: Request) {
  let body: Enquiry;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true }); // bot honeypot

  const lead = {
    name: clip(body.name, 100),
    phone: clip(body.phone, 30),
    city: clip(body.city, 60),
    dates: clip(body.dates, 60),
    travellers: clip(body.travellers, 40),
    food: clip(body.food, 40),
    interests: Array.isArray(body.interests) ? body.interests.slice(0, 8).map((i) => clip(i, 40)) : [],
    message: clip(body.message, 1000),
    experience: clip(body.experience, 120),
    page: clip(body.page, 200),
    at: new Date().toISOString(),
  };
  if (!lead.name || !lead.phone) return NextResponse.json({ ok: false }, { status: 400 });

  console.log("[lead]", JSON.stringify(lead));

  const tasks: Promise<unknown>[] = [];

  if (process.env.ENQUIRY_WEBHOOK_URL) {
    tasks.push(
      fetch(process.env.ENQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...lead, secret: process.env.ENQUIRY_WEBHOOK_SECRET || "" }),
        redirect: "follow",
      })
    );
  }

  if (process.env.RESEND_API_KEY && process.env.ENQUIRY_EMAIL_TO) {
    const lines = Object.entries(lead).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`);
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
        body: JSON.stringify({
          from: process.env.ENQUIRY_EMAIL_FROM || "BaliBhraman <onboarding@resend.dev>",
          to: [process.env.ENQUIRY_EMAIL_TO],
          subject: `New Bali enquiry: ${lead.name} (${lead.city || "India"})`,
          text: lines.join("\n"),
        }),
      })
    );
  }

  await Promise.allSettled(tasks);
  return NextResponse.json({ ok: true });
}
