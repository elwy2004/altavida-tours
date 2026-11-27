"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/pixel";

/**
 * Fires `InitiateCheckout` when the /pay page mounts — i.e. someone clicked
 * "Pay deposit" on a tour or landed here with a planner-sent payment link.
 */
export default function PayInitTracker({
  amount,
  ref,
}: {
  amount?: string;
  ref?: string;
}) {
  useEffect(() => {
    const value = amount ? Number(amount) : undefined;
    trackEvent("InitiateCheckout", {
      content_name: ref || "deposit",
      ...(value && !Number.isNaN(value) ? { value, currency: "USD" } : {}),
    });
  }, [amount, ref]);
  return null;
}
