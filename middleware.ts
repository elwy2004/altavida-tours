import { NextResponse, type NextRequest } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Two routers under one middleware:
 *   /admin/*  → bypass next-intl entirely; the admin UI is single-language.
 *   /api/*    → the matcher below excludes this already.
 *   everything else → next-intl routing (locale prefix handling).
 *
 * Auth gating for /admin lives in each page (server-side redirect to
 * /admin/login when there's no Supabase session), not here — it keeps the
 * middleware free of auth logic and lets /admin/login render for signed-out
 * visitors.
 */

const intlMiddleware = createIntlMiddleware(routing);

export default function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith("/admin")) {
    return NextResponse.next();
  }
  return intlMiddleware(req);
}

export const config = {
  // Run on all paths except API, Next internals, and static files
  // (icon.jpg, sitemap.xml, robots.txt, manifest.webmanifest, images, etc.).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
