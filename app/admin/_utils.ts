/** Tiny formatters shared across admin pages. Keep locale-neutral: EN only. */

const RTF = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const DIVS: readonly [number, Intl.RelativeTimeFormatUnit][] = [
  [60, "second"],
  [60, "minute"],
  [24, "hour"],
  [7, "day"],
  [4.34524, "week"],
  [12, "month"],
  [Number.POSITIVE_INFINITY, "year"],
];

/** "3 minutes ago" / "in 2 hours" style — compact, no backend date library. */
export function formatRelative(iso: string | Date): string {
  const then = typeof iso === "string" ? new Date(iso) : iso;
  if (Number.isNaN(then.getTime())) return "—";
  let diff = (then.getTime() - Date.now()) / 1000;
  for (const [step, unit] of DIVS) {
    if (Math.abs(diff) < step) return RTF.format(Math.round(diff), unit);
    diff /= step;
  }
  return RTF.format(Math.round(diff), "year");
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}
