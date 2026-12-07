import Link from "next/link";
import { site, waLink } from "@/lib/site";

const petals = Array.from({ length: 14 }, (_, i) => ({
  x: (i * 97) % 1440,
  delay: (i * 1.3) % 9,
  dur: 9 + (i % 5) * 2,
  dx: (i % 2 ? 1 : -1) * (40 + (i % 4) * 30),
  s: 0.7 + (i % 3) * 0.25,
}));

export default function HeroIntro() {
  const words = site.greetingDisplay.split(" ");
  let n = 0;
  return (
    <section className="hero" aria-label="Om Swasthe Astu, welcome to Bali">
      <svg className="hero-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a2d6b" />
            <stop offset=".45" stopColor="#d9617a" />
            <stop offset=".75" stopColor="#f6a45b" />
            <stop offset="1" stopColor="#ffd68a" />
          </linearGradient>
          <linearGradient id="night" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0b0f2a" />
            <stop offset="1" stopColor="#24264f" />
          </linearGradient>
          <radialGradient id="sunGlow">
            <stop offset="0" stopColor="#fff4c2" />
            <stop offset=".5" stopColor="#ffd06b" />
            <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f4a36b" stopOpacity=".55" />
            <stop offset="1" stopColor="#3a2d6b" stopOpacity=".9" />
          </linearGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#dawn)" />
        <rect className="sky-night" width="1440" height="900" fill="url(#night)" />

        {/* Sun with slow rays */}
        <g className="sun">
          <g className="rays">
            {Array.from({ length: 16 }, (_, i) => (
              <rect key={i} x="716" y="230" width="8" height="150" fill="#ffe3a0" opacity=".35" transform={`rotate(${i * 22.5} 720 520)`} />
            ))}
          </g>
          <circle cx="720" cy="520" r="210" fill="url(#sunGlow)" />
          <circle cx="720" cy="520" r="86" fill="#fff1b8" />
        </g>

        {/* Mount Agung & Batur silhouettes */}
        <path d="M0 640 L300 520 L560 600 L820 330 L870 350 L1120 560 L1440 500 V900 H0Z" fill="#5b3a6e" opacity=".85" />
        <path d="M0 700 L240 620 L470 680 L640 610 L900 690 L1180 600 L1440 660 V900 H0Z" fill="#3a2550" />

        {/* Mist */}
        <g className="mist" opacity=".35">
          <ellipse cx="400" cy="690" rx="380" ry="26" fill="#fff" />
          <ellipse cx="1100" cy="670" rx="320" ry="20" fill="#fff" />
        </g>

        {/* Lake reflection */}
        <rect y="720" width="1440" height="180" fill="url(#lake)" />
        <rect x="690" y="730" width="60" height="6" rx="3" fill="#fff1b8" opacity=".6" />
        <rect x="660" y="752" width="120" height="5" rx="3" fill="#fff1b8" opacity=".4" />

        {/* Candi bentar split gate + palms framing */}
        <g fill="#1a0f22">
          <path d="M540 900 V820 H556 V795 H570 V770 H584 V748 H598 V730 H640 V900Z" />
          <path d="M900 900 V820 H884 V795 H870 V770 H856 V748 H842 V730 H800 V900Z" />
          <path d="M140 900 C150 800 160 700 150 600" stroke="#1a0f22" strokeWidth="10" fill="none" />
          <path d="M150 600 C100 585 60 600 40 630 C80 610 110 606 150 604Z M150 600 C200 580 240 595 260 625 C225 605 190 604 150 604Z M150 600 C130 560 95 548 70 552 C100 565 125 580 150 600Z M150 600 C175 560 210 550 235 556 C205 566 178 582 150 600Z" />
          <path d="M1300 900 C1290 800 1285 720 1295 640" stroke="#1a0f22" strokeWidth="10" fill="none" />
          <path d="M1295 640 C1245 625 1205 640 1185 670 C1225 650 1255 646 1295 644Z M1295 640 C1345 620 1385 635 1405 665 C1370 645 1335 644 1295 644Z M1295 640 C1275 600 1240 588 1215 592 C1245 605 1270 620 1295 640Z M1295 640 C1320 600 1355 590 1380 596 C1350 606 1323 622 1295 640Z" />
        </g>

        {/* Incense smoke from offering (canang) */}
        <g className="incense">
          <path d="M720 880 C700 840 740 820 720 780 C705 750 735 730 720 700" stroke="#fff" strokeWidth="2" fill="none" />
        </g>
        <g transform="translate(720 885)">
          <rect x="-34" y="-10" width="68" height="14" rx="3" fill="#7a9a3a" />
          <circle cx="-16" cy="-12" r="7" fill="#f2a516" />
          <circle cx="0" cy="-14" r="7" fill="#fff" />
          <circle cx="16" cy="-12" r="7" fill="#d94f7a" />
        </g>

        {/* Falling frangipani petals */}
        {petals.map((p, i) => (
          <g
            key={i}
            className="petal"
            style={{ animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, ["--dx" as string]: `${p.dx}px` }}
          >
            <g transform={`translate(${p.x} 0) scale(${p.s})`}>
              {[0, 72, 144, 216, 288].map((r) => (
                <ellipse key={r} cx="0" cy="-7" rx="5" ry="9" fill="#fffaf0" transform={`rotate(${r})`} />
              ))}
              <circle r="3.5" fill="#f2c14e" />
            </g>
          </g>
        ))}
      </svg>

      <div className="hero-inner">
        <p className="om" lang="ban">
          {words.map((w, wi) => (
            <span key={wi} className="word">
              {w.split("").map((c) => (
                <span key={n} className="ch" style={{ animationDelay: `${0.35 + n++ * 0.08}s` }}>
                  {c}
                </span>
              ))}
              {wi < words.length - 1 && <span className="sp"> </span>}
            </span>
          ))}
        </p>
        <p className="meaning">🙏 &nbsp;May peace and goodness come from God&nbsp; · &nbsp;Bali&apos;s way of saying Namaste</p>
        <h1 className="hero-h">Bali tours for Indian travellers, run by real Balinese families</h1>
        <p className="hero-sub">
          Private drivers, veg-friendly food, honest prices in ₹. Every booking goes straight to local people like Yasa in Ubud,
          not to a big agency.
        </p>
        <div className="ctas">
          <a className="btn btn-wa" href={waLink("Om Swastyastu Yasa! I'm planning a Bali trip from India. Can you help?")} target="_blank" rel="noopener">
            💬 Plan on WhatsApp
          </a>
          <Link className="btn btn-ghost" href="#experiences">
            Explore experiences ↓
          </Link>
        </div>
      </div>
    </section>
  );
}
