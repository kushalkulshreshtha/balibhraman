"use client";

import Link from "next/link";
import { useState } from "react";
import { waLink } from "@/lib/site";

const links = [
  { href: "/dharma", label: "Dharma" },
  { href: "/adventure", label: "Adventure" },
  { href: "/honeymoon", label: "Honeymoon" },
  { href: "/culture", label: "Culture" },
  { href: "/relax", label: "Relax" },
  { href: "/canggu-party", label: "Parties" },
  { href: "/bali-private-driver", label: "Private Cab" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "Our Story" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container bar">
        <Link href="/" className="logo" aria-label="BaliBhraman home">
          <svg width="30" height="30" viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="19" fill="#f2a516" />
            <path d="M8 30 V18 h3 v-4 h3 v-4 h4 v20Z M32 30 V18 h-3 v-4 h-3 v-4 h-4 v20Z" fill="#1f4d36" />
          </svg>
          <b style={{ fontWeight: 700 }}>Bali<span>Bhraman</span></b>
        </Link>
        <button className="menu-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          ☰
        </button>
        <nav className={`nav ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
          <a className="btn btn-wa" href={waLink("Om Swastyastu! I want to plan a Bali trip.")} target="_blank" rel="noopener">
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
