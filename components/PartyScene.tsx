/** Animated Canggu beach-club sunset: sweeping lights, DJ booth equalizer, pool, palms, waves and confetti. */
export default function PartyScene({ className = "" }: { className?: string }) {
  const bars = Array.from({ length: 18 });
  const confetti = Array.from({ length: 22 });
  const colors = ["#f2a516", "#ff5fa2", "#4dd6ff", "#9bff6a", "#fff"];
  return (
    <svg className={className} viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1660" />
          <stop offset=".5" stopColor="#c2348a" />
          <stop offset=".8" stopColor="#ff8a4c" />
          <stop offset="1" stopColor="#ffd36b" />
        </linearGradient>
        <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1440" height="800" fill="url(#pSky)" />

      {/* Light beams from the DJ booth */}
      {[-30, -12, 12, 30].map((r, i) => (
        <path key={i} className="beam" d="M720 560 L690 0 L750 0Z" fill="url(#beam)" style={{ transformOrigin: "720px 560px", ["--r" as string]: `${r}deg`, animationDelay: `${i * 0.4}s` }} />
      ))}

      <circle cx="720" cy="440" r="90" fill="#ffe08a" />
      {/* Ocean + waves (surf at Batu Bolong) */}
      <rect y="440" width="1440" height="120" fill="#5b3a8c" />
      <path className="wave" d="M-100 500 q60 -18 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="#ffd1e8" strokeWidth="3" fill="none" opacity=".6" />
      <path className="wave" style={{ animationDelay: "1s" }} d="M-100 530 q60 -14 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="#ffd1e8" strokeWidth="2" fill="none" opacity=".4" />

      {/* Deck + infinity pool */}
      <rect y="560" width="1440" height="240" fill="#2b1838" />
      <rect x="160" y="600" width="1120" height="80" rx="6" fill="#36c3d9" />
      <path className="wave" d="M160 620 q40 -8 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="#bff6ff" strokeWidth="3" fill="none" />
      {/* Flamingo float */}
      <g className="float">
        <ellipse cx="420" cy="640" rx="40" ry="12" fill="#ff7fb0" />
        <path d="M450 636 q14 -30 -4 -44 q-10 -6 -6 6" stroke="#ff7fb0" strokeWidth="8" fill="none" strokeLinecap="round" />
      </g>

      {/* DJ booth with equalizer */}
      <rect x="610" y="520" width="220" height="50" rx="6" fill="#140b1f" />
      <g>
        {bars.map((_, i) => (
          <rect key={i} className="eq" x={620 + i * 11.5} y="526" width="8" height="38" rx="2" fill={colors[i % colors.length]} style={{ animationDelay: `${(i * 0.13) % 0.9}s`, transformOrigin: `${624 + i * 11.5}px 564px` }} />
        ))}
      </g>
      <circle cx="720" cy="500" r="12" fill="#140b1f" />
      <rect x="708" y="508" width="24" height="16" fill="#140b1f" />
      <path className="dj-arm" d="M730 512 L752 494" stroke="#140b1f" strokeWidth="6" strokeLinecap="round" style={{ transformOrigin: "730px 512px" }} />

      {/* Dancing crowd silhouettes */}
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i} transform={`translate(${120 + i * 80} ${740 - (i % 3) * 8})`}>
          <g className="dancer" style={{ animationDelay: `${(i * 0.17) % 0.8}s` }}>
          <circle cx="0" cy="-58" r="11" fill="#0d0716" />
          <path d="M-12 -46 h24 l4 46 h-32z" fill="#0d0716" />
          <path d={i % 2 ? "M-10 -42 L-26 -74 M10 -42 L26 -74" : "M-10 -42 L-28 -30 M10 -42 L22 -78"} stroke="#0d0716" strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
      ))}

      {/* Palms */}
      <g fill="#0d0716">
        <path d="M80 800 C90 680 100 560 90 440" stroke="#0d0716" strokeWidth="12" fill="none" />
        <path d="M90 440 C40 425 0 440 -20 470 C20 450 50 446 90 444Z M90 440 C140 420 180 435 200 465 C165 445 130 444 90 444Z M90 440 C70 400 35 388 10 392 C40 405 65 420 90 440Z M90 440 C115 400 150 390 175 396 C145 406 118 422 90 440Z" />
        <path d="M1360 800 C1350 680 1345 580 1355 470" stroke="#0d0716" strokeWidth="12" fill="none" />
        <path d="M1355 470 C1305 455 1265 470 1245 500 C1285 480 1315 476 1355 474Z M1355 470 C1405 450 1445 465 1465 495 C1430 475 1395 474 1355 474Z M1355 470 C1335 430 1300 418 1275 422 C1305 435 1330 450 1355 470Z M1355 470 C1380 430 1415 420 1440 426 C1410 436 1383 452 1355 470Z" />
      </g>

      {/* Confetti */}
      {confetti.map((_, i) => (
        <rect key={i} className="confetti" x={(i * 67) % 1440} y="-20" width="10" height="16" fill={colors[i % colors.length]} style={{ animationDelay: `${(i * 0.6) % 8}s`, animationDuration: `${6 + (i % 4)}s` }} />
      ))}
    </svg>
  );
}
