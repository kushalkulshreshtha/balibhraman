export const site = {
  name: "BaliBhraman",
  tagline: "Bali, the desi way. Run by real Balinese families.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.balibhraman.com").replace(/\/$/, ""),
  greeting: "Om Swastyastu",
  greetingDisplay: "Om Swasthe Astu",
  host: {
    name: "Yasa",
    business: "Yasa Bali Experience",
    base: "Ubud, Gianyar, Bali",
    years: "10+",
  },
  contact: {
    whatsapp: "6281999121413",
    whatsappDisplay: "+62 819 9912 1413",
    email: "yasabaliexperience@gmail.com",
    instagram: "https://www.instagram.com/yasa.bali.experience",
    youtube: "https://youtube.com/@yasabaliexperience",
    tiktok: "https://www.tiktok.com/@yasa.bali.experience",
    // TODO: paste Yasa's Google Maps "write a review" link here
    googleReviews: "",
  },
  geo: { lat: -8.5069, lng: 115.2625 },
};

export function waLink(text: string) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
