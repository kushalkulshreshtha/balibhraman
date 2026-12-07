import type { CategoryKey } from "./experiences";
import type { StayLevel } from "./pricing";

export const themeBase: Record<CategoryKey, "ubud" | "canggu"> = { dharma: "ubud", adventure: "ubud", honeymoon: "ubud", culture: "ubud", relax: "ubud", "canggu-party": "canggu" };

export type Tier = { name: "Classic" | "Signature" | "Luxe"; tagline: string; slugs: string[]; stay: StayLevel; perks: string[] };

export const packages: Record<CategoryKey, Tier[]> = {
  dharma: [
    { name: "Classic", tagline: "Three sacred days", stay: "comfort", slugs: ["tirta-empul-melukat-purification", "uluwatu-kecak-ramayana-fire-dance", "join-balinese-temple-ceremony"], perks: ["Temple clothes and offerings", "Veg meals arranged"] },
    { name: "Signature", tagline: "The full Dharma Yatra", stay: "pool", slugs: ["join-balinese-temple-ceremony", "sacred-water-temples-day", "east-bali-temples-gates-of-heaven", "balinese-healer-ceremony", "uluwatu-kecak-ramayana-fire-dance"], perks: ["Timed to a real village odalan", "Printed Ramayana story guide", "Healer blessing"] },
    { name: "Luxe", tagline: "Yatra with deep rest", stay: "luxe", slugs: ["join-balinese-temple-ceremony", "sacred-water-temples-day", "east-bali-temples-gates-of-heaven", "balinese-healer-ceremony", "sound-healing-and-yoga-ubud", "balinese-vegetarian-cooking-class", "uluwatu-kecak-ramayana-fire-dance"], perks: ["Luxury villa", "Sunrise yoga and sound healing", "Cook a temple feast with a family"] },
  ],
  honeymoon: [
    { name: "Classic", tagline: "Short and sweet", stay: "comfort", slugs: ["ubud-jungle-swing-couple-photoshoot", "kintamani-sunrise-jeep-for-couples", "uluwatu-sunset-kecak-dinner"], perks: ["Honeymoon room decoration", "Couple photos on every tour"] },
    { name: "Signature", tagline: "Our most-loved honeymoon", stay: "pool", slugs: ["kintamani-sunrise-jeep-for-couples", "ubud-jungle-swing-couple-photoshoot", "floating-breakfast-flower-bath-villa", "tirta-empul-melukat-purification", "couples-jungle-spa-ubud", "uluwatu-sunset-kecak-dinner"], perks: ["Private pool villa", "Flower bath and floating breakfast", "Candlelight dinner"] },
    { name: "Luxe", tagline: "Once in a lifetime", stay: "luxe", slugs: ["kintamani-sunrise-jeep-for-couples", "ubud-jungle-swing-couple-photoshoot", "floating-breakfast-flower-bath-villa", "couples-jungle-spa-ubud", "nusa-penida-day-trip", "tirta-empul-melukat-purification", "uluwatu-sunset-kecak-dinner"], perks: ["Luxury villa with butler", "Nusa Penida cliffs", "Surprise cake and photographer"] },
  ],
  adventure: [
    { name: "Classic", tagline: "Mud, volcano, river", stay: "comfort", slugs: ["ubud-atv-ride-waterfall-tunnel", "mount-batur-sunrise-trek", "ayung-river-rafting-ubud"], perks: ["All safety gear", "Veg lunches"] },
    { name: "Signature", tagline: "Land and sea", stay: "comfort", slugs: ["ubud-atv-ride-waterfall-tunnel", "mount-batur-sunrise-trek", "ayung-river-rafting-ubud", "amed-snorkeling-day-trip", "nusa-penida-day-trip"], perks: ["Snorkel guide for non-swimmers", "Fast boat to Nusa Penida"] },
    { name: "Luxe", tagline: "Adventure by day, pool villa by night", stay: "pool", slugs: ["ubud-atv-ride-waterfall-tunnel", "mount-batur-sunrise-trek", "ayung-river-rafting-ubud", "amed-snorkeling-day-trip", "nusa-penida-day-trip", "balinese-massage-flower-bath"], perks: ["Private pool villa", "Recovery massage"] },
  ],
  culture: [
    { name: "Classic", tagline: "Temples, crafts, food", stay: "comfort", slugs: ["east-bali-temples-gates-of-heaven", "ubud-shopping-and-veg-food-trail", "balinese-vegetarian-cooking-class"], perks: ["Local guide at every temple", "Fair local prices at markets"] },
    { name: "Signature", tagline: "Bali beyond the postcard", stay: "comfort", slugs: ["east-bali-temples-gates-of-heaven", "tirta-empul-melukat-purification", "balinese-healer-ceremony", "ubud-shopping-and-veg-food-trail", "balinese-vegetarian-cooking-class"], perks: ["Healer blessing", "Family-home cooking class"] },
    { name: "Luxe", tagline: "Slow and deep", stay: "pool", slugs: ["east-bali-temples-gates-of-heaven", "tirta-empul-melukat-purification", "balinese-healer-ceremony", "join-balinese-temple-ceremony", "ubud-shopping-and-veg-food-trail", "balinese-vegetarian-cooking-class"], perks: ["Join a real ceremony", "Private pool villa"] },
  ],
  relax: [
    { name: "Classic", tagline: "Reset in Ubud", stay: "comfort", slugs: ["balinese-massage-flower-bath", "sound-healing-and-yoga-ubud", "balinese-vegetarian-cooking-class"], perks: ["Female or male therapist, your choice"] },
    { name: "Signature", tagline: "Wellness week", stay: "pool", slugs: ["sound-healing-and-yoga-ubud", "balinese-massage-flower-bath", "tirta-empul-melukat-purification", "couples-jungle-spa-ubud", "balinese-healer-ceremony"], perks: ["Private pool villa", "Holy-water cleansing"] },
    { name: "Luxe", tagline: "Do absolutely nothing, beautifully", stay: "luxe", slugs: ["sound-healing-and-yoga-ubud", "balinese-massage-flower-bath", "couples-jungle-spa-ubud", "floating-breakfast-flower-bath-villa", "balinese-healer-ceremony"], perks: ["Luxury villa", "Floating breakfast"] },
  ],
  "canggu-party": [
    { name: "Classic", tagline: "Weekend in Canggu", stay: "comfort", slugs: ["canggu-beach-club-sunset-party", "canggu-nightlife-safe-ride"], perks: ["Driver on standby", "Club picks for your crowd"] },
    { name: "Signature", tagline: "Bachelor or birthday trip", stay: "pool", slugs: ["canggu-beach-club-sunset-party", "canggu-nightlife-safe-ride", "private-villa-pool-party", "nusa-penida-day-trip"], perks: ["Villa party with DJ and veg catering", "Group transport"] },
    { name: "Luxe", tagline: "Party, then recover in style", stay: "luxe", slugs: ["canggu-beach-club-sunset-party", "canggu-nightlife-safe-ride", "private-villa-pool-party", "nusa-penida-day-trip", "balinese-massage-flower-bath"], perks: ["Beachfront resort", "Recovery spa day"] },
  ],
};
