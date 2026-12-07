import type { Experience } from "./experiences";

export type PricedXp = Pick<Experience, "slug" | "title" | "priceIdr" | "priceUnit">;

export type StayLevel = "none" | "comfort" | "pool" | "luxe";
export type Base = "ubud" | "canggu";
type StayInfo = { label: string; note: string; idrPerRoomNight: number };

// Partner-hotel rates are estimates worked out from our team's 2026 hotel packages; confirm with the team.
const stayByBase: Record<Base, Record<StayLevel, StayInfo>> = {
  ubud: {
    none: { label: "I'll book my own stay", note: "Transfers and experiences only", idrPerRoomNight: 0 },
    comfort: { label: "Boutique villa", note: "Villa with spa and breakfast, e.g. JJ Villa & Spa Ubud", idrPerRoomNight: 1200000 },
    pool: { label: "Private pool villa", note: "Your own pool villa with breakfast", idrPerRoomNight: 3000000 },
    luxe: { label: "Jungle resort", note: "Luxury resort and spa, e.g. Tejaprana Resort Ubud", idrPerRoomNight: 5000000 },
  },
  canggu: {
    none: { label: "I'll book my own stay", note: "Transfers and experiences only", idrPerRoomNight: 0 },
    comfort: { label: "Boutique hotel", note: "Pool hotel with breakfast, walking distance to Canggu cafes", idrPerRoomNight: 1200000 },
    pool: { label: "Private pool villa", note: "Group pool villa in Canggu with breakfast", idrPerRoomNight: 3000000 },
    luxe: { label: "Beach resort", note: "Luxury beachfront resort near Canggu's beach clubs", idrPerRoomNight: 5000000 },
  },
};

export const staysFor = (base: Base = "ubud") => stayByBase[base];
export const stays = stayByBase.ubud;

export const AIRPORT_PICKUP_IDR = 500000;
export const AIRPORT_DROP_IDR = 450000;

export const cars = (n: number) => Math.max(1, Math.ceil(n / 5));
export const rooms = (n: number) => Math.max(1, Math.ceil(n / 2));

export function experienceCost(xp: PricedXp, n: number) {
  switch (xp.priceUnit) {
    case "per person": return xp.priceIdr * n;
    case "per couple": return xp.priceIdr * Math.ceil(n / 2);
    case "per car": return xp.priceIdr * cars(n);
    default: return xp.priceIdr;
  }
}

export type TripInput<T extends PricedXp> = { xps: T[]; travellers: number; stay: StayLevel; airport: boolean; base?: Base };

export function computeTrip<T extends PricedXp>({ xps, travellers, stay, airport, base = "ubud" }: TripInput<T>) {
  const stays = staysFor(base);
  const days = xps.length + 2;
  const nights = days - 1;
  const c = cars(travellers);
  const r = rooms(travellers);
  const lines = [
    ...xps.map((x) => ({ label: x.title, idr: experienceCost(x, travellers) })),
    ...(airport ? [{ label: `Airport pickup and drop (${c} car${c > 1 ? "s" : ""})`, idr: (AIRPORT_PICKUP_IDR + AIRPORT_DROP_IDR) * c }] : []),
    ...(stay !== "none" ? [{ label: `${stays[stay].label}: ${nights} nights, ${r} room${r > 1 ? "s" : ""}`, idr: stays[stay].idrPerRoomNight * nights * r }] : []),
  ];
  const total = lines.reduce((a, l) => a + l.idr, 0);
  return { xps, days, nights, lines, total };
}
