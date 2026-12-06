import { NextRequest, NextResponse } from "next/server"

/**
 * Preserve the site's trailing-slash canonical URLs without redirecting API
 * clients. Stripe requires its webhook endpoint to return a direct 2xx/4xx;
 * redirecting its configured endpoint from /api/... to /api/.../ can break
 * delivery because webhook senders are not browsers.
 */
export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  if (pathname === "/api" || pathname.startsWith("/api/")) {
    if (pathname.length > 5 && pathname.endsWith("/")) {
      const rewritten = request.nextUrl.clone()
      rewritten.pathname = pathname.replace(/\/+$/, "")
      return NextResponse.rewrite(rewritten)
    }
    return NextResponse.next()
  }

  if (pathname !== "/" && !pathname.endsWith("/") && !/\.[^/]+$/.test(pathname)) {
    const canonical = new URL(request.url)
    canonical.pathname = `${pathname}/`
    return NextResponse.redirect(canonical, 308)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
}
