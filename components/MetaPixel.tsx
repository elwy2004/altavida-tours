import ConsentPixel from "./ConsentPixel";
import PixelRouteTracker from "./PixelRouteTracker";

/**
 * Meta Pixel — gated by NEXT_PUBLIC_META_PIXEL_ID and by cookie consent.
 *
 * Nothing Meta-related is in the server HTML any more: ConsentPixel injects the
 * base snippet in the browser only after "Accept" (UK/EU/EEA/CH visitors) or
 * immediately for everyone else. Events fired earlier are buffered in
 * lib/pixel.ts and flushed once the Pixel loads, so first-render events like
 * ViewContent still count when consent arrives.
 *
 * PixelRouteTracker fires PageView on every Next.js soft navigation (loadPixel
 * fires the first one).
 */
export default function MetaPixel() {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  if (!pixelId) return null;
  return (
    <>
      <ConsentPixel pixelId={pixelId} />
      <PixelRouteTracker />
    </>
  );
}
