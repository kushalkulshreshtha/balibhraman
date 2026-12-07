# BaliBhraman

Community lead-gen site that sends Indian travellers to local Balinese hosts (starting with Yasa in Ubud). Next.js App Router, deploy on Vercel.

## Run locally
```bash
npm install
npm run dev
```

## Edit content
- `lib/experiences.ts` – tours, approximate IDR prices, itineraries (ask Yasa to confirm prices)
- `lib/categories.ts` – Adventure / Honeymoon / Culture / Relax page copy and FAQs
- `lib/guides.ts` – India → Bali guides (visa, food, planning)
- `lib/site.ts` – WhatsApp, email, socials, Google review link

INR prices are converted live from IDR every 12 hours (`lib/currency.ts`).

## Leads
The enquiry form opens WhatsApp with a pre-filled message to Yasa and also POSTs to `/api/enquiry`.
Set `ENQUIRY_WEBHOOK_URL` (e.g. Google Sheets via Apps Script, Zapier) and/or `RESEND_API_KEY` + `ENQUIRY_EMAIL_TO` in Vercel to keep a copy of every lead. See `.env.example`.

## Deploy
Import the repo in Vercel, set `NEXT_PUBLIC_SITE_URL`, then add the domain.
