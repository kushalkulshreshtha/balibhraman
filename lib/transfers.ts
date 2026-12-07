// Private car rates from the Ubud area, 6-seater AC car with driver, in IDR.
// Source: our local team's 2026 price list. Other pickup areas are quoted on WhatsApp.

export type Destination = { name: string; area: string; idr: number };

export const destinations: Destination[] = [
  // Ubud and around
  { name: "Ubud Centre", area: "Ubud & around", idr: 150000 },
  { name: "Tegallalang Rice Terrace", area: "Ubud & around", idr: 150000 },
  { name: "Alas Harum / Cretya", area: "Ubud & around", idr: 150000 },
  { name: "Tirta Empul Temple", area: "Ubud & around", idr: 200000 },
  { name: "Mason Elephant Park", area: "Ubud & around", idr: 200000 },
  { name: "Tegenungan Waterfall", area: "Ubud & around", idr: 250000 },
  { name: "Keramas / Saba Beach", area: "Ubud & around", idr: 250000 },
  { name: "Bali Zoo / Bird Park", area: "Ubud & around", idr: 250000 },
  { name: "Bali Safari Park", area: "Ubud & around", idr: 300000 },
  { name: "Kintamani (Mt Batur view)", area: "Mountains & north", idr: 400000 },
  { name: "Bedugul (Ulun Danu Temple)", area: "Mountains & north", idr: 550000 },
  { name: "Munduk", area: "Mountains & north", idr: 650000 },
  { name: "Lovina", area: "Mountains & north", idr: 750000 },
  { name: "Pemuteran", area: "Mountains & north", idr: 1050000 },
  { name: "Menjangan", area: "Mountains & north", idr: 1150000 },
  { name: "Gilimanuk (ferry to Java)", area: "Mountains & north", idr: 1350000 },
  // South
  { name: "Sanur (boats to Nusa Penida)", area: "South beaches", idr: 350000 },
  { name: "Kuta", area: "South beaches", idr: 400000 },
  { name: "Seminyak", area: "South beaches", idr: 400000 },
  { name: "Canggu", area: "South beaches", idr: 400000 },
  { name: "Jimbaran", area: "South beaches", idr: 450000 },
  { name: "Nusa Dua", area: "South beaches", idr: 500000 },
  { name: "Tanah Lot Temple", area: "South beaches", idr: 500000 },
  { name: "Uluwatu / Pecatu / Padang Padang", area: "South beaches", idr: 550000 },
  { name: "Melasti / Pandawa Beach", area: "South beaches", idr: 550000 },
  // East
  { name: "Padangbai (boats to Lombok, Gili)", area: "East coast", idr: 400000 },
  { name: "Candidasa", area: "East coast", idr: 450000 },
  { name: "Sidemen", area: "East coast", idr: 450000 },
  { name: "Amed", area: "East coast", idr: 700000 },
  { name: "Tulamben", area: "East coast", idr: 700000 },
  // West
  { name: "Medewi / Balian Beach", area: "West coast", idr: 750000 },
];

export const AIRPORT = { pickup: 500000, lateNightPickup: 550000, drop: 450000 };

export const charters = [
  { key: "half", label: "Half day, 4 hours", idr: 450000, hours: 4 },
  { key: "day", label: "One day, 8 hours", idr: 700000, hours: 8 },
  { key: "full", label: "Full day, 10 hours", idr: 800000, hours: 10 },
] as const;

export const EXTRA_HOUR_IDR = 100000;
export const BIG_VAN_DAY_IDR = 1500000; // 14-seater, 8 to 10 hours
