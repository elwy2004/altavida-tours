"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/pixel";

/**
 * Fires Meta Pixel `ViewContent` when a tour detail page mounts. Lets us build
 * audiences in Ads Manager like "people who viewed any tour" or "people who
 * viewed a tour in Egypt but didn't fill the booking form."
 */
export default function TourViewTracker({
  slug,
  title,
  country,
  priceUSD,
}: {
  slug: string;
  title: string;
  country: string;
  priceUSD?: number;
}) {
  useEffect(() => {
    trackEvent("ViewContent", {
      content_type: "tour",
      content_ids: [slug],
      content_name: title,
      content_category: country,
      ...(priceUSD ? { value: priceUSD, currency: "USD" } : {}),
    });
  }, [slug, title, country, priceUSD]);

  return null;
}
