/** Deterministic date helpers — identical on server and client (no locale/TZ drift). */

const MONTHS_EN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const MONTHS_BN = [
  "জানু",
  "ফেব্রু",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্ট",
  "অক্টো",
  "নভে",
  "ডিসে",
] as const;

function parts(iso: string) {
  const [y, m, d] = iso.split("-");
  return { y: y ?? "", m: Number(m ?? "1"), d: d ?? "" };
}

export function dayNum(iso: string) {
  return parts(iso).d;
}

export function monthShort(iso: string, bengali = false) {
  const { m } = parts(iso);
  const list = bengali ? MONTHS_BN : MONTHS_EN;
  return list[Math.min(Math.max(m, 1), 12) - 1] ?? "";
}

/** e.g. "12 Sep 2026" — stable across environments. */
export function formatDate(iso: string, bengali = false) {
  const { y, d } = parts(iso);
  return `${d} ${monthShort(iso, bengali)} ${y}`;
}
