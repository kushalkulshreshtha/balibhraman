// Live IDR -> INR rate, refreshed every 12 hours. Falls back to a sane default.
const FALLBACK_IDR_PER_INR = 190;

export async function getIdrPerInr(): Promise<number> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/INR", {
      next: { revalidate: 60 * 60 * 12 },
    });
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as { rates?: Record<string, number> };
    const rate = data.rates?.IDR;
    return rate && rate > 50 && rate < 500 ? rate : FALLBACK_IDR_PER_INR;
  } catch {
    return FALLBACK_IDR_PER_INR;
  }
}

export function toInr(idr: number, idrPerInr: number) {
  // Round up to nearest ₹100 so we never under-quote
  return Math.ceil(idr / idrPerInr / 100) * 100;
}

export function formatInr(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

export function formatIdr(n: number) {
  return `IDR ${n.toLocaleString("en-US")}`;
}
