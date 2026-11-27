import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-aware navigation wrappers — use these instead of next/link & next/navigation
// so the active locale is preserved across internal links and programmatic pushes.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
