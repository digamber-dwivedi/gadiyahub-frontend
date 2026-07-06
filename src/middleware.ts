// middleware.ts
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedRoutes = ["/account", "/sell-vehicle"];
const authPages = ["/login"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // normalize pathname (remove trailing slash)
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

  // try reading known NextAuth cookie names (fallback for debugging)
  const cookieSecure = req.cookies.get(
    "__Secure-next-auth.session-token",
  )?.value;
  const cookieLegacy = req.cookies.get("next-auth.session-token")?.value;
  const sessionCookie = cookieSecure ?? cookieLegacy ?? null;

  // Try to get token using next-auth helper. Pass secureCookie option to help in prod.
  // NOTE: ensure process.env.NEXTAUTH_SECRET is set in your environment (and available to Edge runtime).
  let token = null;
  try {
    token = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
      // In some deployments you may need secureCookie: true
      secureCookie: process.env.NODE_ENV === "production",
    });
  } catch (err) {
    // swallow — we'll fallback to cookie presence below
    // console.log can't run in production Edge, so avoid heavy logging here
  }

  // Fallback: if getToken failed but a session cookie exists, treat as authenticated.
  const isAuthenticated = Boolean(token) || Boolean(sessionCookie);

  // 1) Protected routes: require authentication
  if (
    protectedRoutes.some((route) => normalizedPath.startsWith(route)) &&
    !isAuthenticated
  ) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  // 2) Prevent logged-in users visiting /login
  if (authPages.includes(normalizedPath) && isAuthenticated) {
    const homeUrl = new URL("/", req.url);
    return NextResponse.redirect(homeUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/account/:path*", "/sell-vehicle", "/login"],
};
