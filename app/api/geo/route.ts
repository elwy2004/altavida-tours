/**
 * Tells the consent banner whether this visitor must opt in before the Meta
 * Pixel loads: UK, EU/EEA and Switzerland. Vercel sets x-vercel-ip-country at
 * the edge; when it's missing (local dev, unknown IP) we ask, to be safe.
 */
export const runtime = "edge";

const OPT_IN_COUNTRIES = new Set([
  // EU
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV",
  "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  // EEA, UK, Switzerland
  "IS", "LI", "NO", "GB", "CH",
]);

export function GET(req: Request) {
  const country = req.headers.get("x-vercel-ip-country")?.toUpperCase() ?? null;
  const required = !country || OPT_IN_COUNTRIES.has(country);
  return Response.json({ required }, { headers: { "Cache-Control": "private, no-store" } });
}
