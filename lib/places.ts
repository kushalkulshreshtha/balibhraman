export type PlaceKey =
  | "airport" | "ubud" | "batur" | "amed" | "penida" | "uluwatu" | "jimbaran" | "tampaksiring"
  | "besakih" | "lempuyang" | "bedugul" | "canggu" | "sukawati" | "tegallalang" | "ayung" | "seminyak" | "nusadua" | "sanur" | "lovina" | "tanahlot";

export const places: Record<PlaceKey, { name: string; lat: number; lng: number }> = {
  airport: { name: "Airport (DPS)", lat: -8.748, lng: 115.167 },
  ubud: { name: "Ubud", lat: -8.507, lng: 115.263 },
  batur: { name: "Mt Batur", lat: -8.242, lng: 115.375 },
  amed: { name: "Amed", lat: -8.347, lng: 115.646 },
  penida: { name: "Nusa Penida", lat: -8.75, lng: 115.474 },
  uluwatu: { name: "Uluwatu", lat: -8.829, lng: 115.085 },
  jimbaran: { name: "Jimbaran", lat: -8.79, lng: 115.16 },
  tampaksiring: { name: "Tirta Empul", lat: -8.416, lng: 115.315 },
  besakih: { name: "Besakih", lat: -8.374, lng: 115.452 },
  lempuyang: { name: "Lempuyang", lat: -8.391, lng: 115.631 },
  bedugul: { name: "Bedugul", lat: -8.275, lng: 115.167 },
  canggu: { name: "Canggu", lat: -8.648, lng: 115.138 },
  sukawati: { name: "Sukawati", lat: -8.594, lng: 115.281 },
  tegallalang: { name: "Tegallalang", lat: -8.434, lng: 115.279 },
  ayung: { name: "Ayung River", lat: -8.47, lng: 115.24 },
  seminyak: { name: "Seminyak", lat: -8.69, lng: 115.165 },
  nusadua: { name: "Nusa Dua", lat: -8.8, lng: 115.23 },
  sanur: { name: "Sanur", lat: -8.69, lng: 115.262 },
  lovina: { name: "Lovina", lat: -8.158, lng: 115.025 },
  tanahlot: { name: "Tanah Lot", lat: -8.621, lng: 115.087 },
};

// Rough Bali coastline (lng, lat), clockwise from Gilimanuk.
export const baliOutline: [number, number][] = [
  [114.44, -8.16], [114.52, -8.13], [114.62, -8.12], [114.8, -8.17], [114.95, -8.18], [115.02, -8.15], [115.09, -8.11],
  [115.2, -8.1], [115.33, -8.13], [115.45, -8.18], [115.55, -8.24], [115.6, -8.29], [115.66, -8.34], [115.71, -8.4],
  [115.66, -8.47], [115.57, -8.51], [115.51, -8.53], [115.43, -8.58], [115.35, -8.6], [115.29, -8.65], [115.26, -8.69],
  [115.24, -8.73], [115.22, -8.75], [115.235, -8.8], [115.2, -8.85], [115.13, -8.85], [115.085, -8.83], [115.1, -8.78],
  [115.165, -8.77], [115.165, -8.72], [115.14, -8.66], [115.09, -8.62], [115.0, -8.55], [114.88, -8.46], [114.75, -8.39],
  [114.62, -8.37], [114.55, -8.31], [114.45, -8.25],
];
export const penidaOutline: [number, number][] = [
  [115.47, -8.68], [115.55, -8.67], [115.62, -8.72], [115.6, -8.8], [115.52, -8.82], [115.46, -8.78], [115.44, -8.72],
];

export function project(lng: number, lat: number, w = 600, h = 360) {
  const minLng = 114.4, maxLng = 115.75, minLat = -8.9, maxLat = -8.05;
  return { x: ((lng - minLng) / (maxLng - minLng)) * w, y: ((maxLat - lat) / (maxLat - minLat)) * h };
}
