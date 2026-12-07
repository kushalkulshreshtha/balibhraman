import Link from "next/link";
import { site, waLink } from "@/lib/site";
import { categories } from "@/lib/categories";
import { guides } from "@/lib/guides";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="cols">
          <div>
            <h4>BaliBhraman</h4>
            <p>
              A community project connecting Indian travellers with Balinese drivers, guides, healers and spa owners. Your money goes
              to local families. Hosted by a local team in {site.host.base}.
            </p>
            <p>
              <a href={waLink("Om Swastyastu!")} target="_blank" rel="noopener">WhatsApp {site.contact.whatsappDisplay}</a>
              <br />
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </p>
          </div>
          <div>
            <h4>Experiences</h4>
            <ul>
              {categories.map((c) => (
                <li key={c.key}><Link href={`/${c.key}`}>{c.name} in Bali</Link></li>
              ))}
              <li><Link href="/bali-private-driver">Private cab and driver</Link></li>
            </ul>
          </div>
          <div>
            <h4>Guides for Indians</h4>
            <ul>
              {guides.map((g) => (
                <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.title.split(":")[0]}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Follow us</h4>
            <ul>
              <li><a href={site.contact.instagram} target="_blank" rel="noopener">Instagram</a></li>
              <li><a href={site.contact.youtube} target="_blank" rel="noopener">YouTube</a></li>
              <li><a href={site.contact.tiktok} target="_blank" rel="noopener">TikTok</a></li>
              <li><Link href="/about">Our story</Link></li>
            </ul>
          </div>
        </div>
        <p className="fine">
          Prices in ₹ are estimates converted from Indonesian Rupiah at today&apos;s rate. You pay in IDR directly to your local host
          after confirming on WhatsApp. No online card payments. © {new Date().getFullYear()} BaliBhraman · Om Shanti Shanti Shanti Om.
        </p>
      </div>
    </footer>
  );
}
