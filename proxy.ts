import { auth0 } from "./lib/auth0";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const authResponse = await auth0.middleware(request);
  const { pathname } = request.nextUrl;

  if (
    pathname === "/auth" || pathname.startsWith("/auth/") ||
    pathname === "/api" || pathname.startsWith("/api/")
  ) {
    return authResponse;
  }

  const session = await auth0.getSession();
  if (!session) {
    const headers = new Headers(authResponse.headers);
    headers.delete("x-middleware-next");
    headers.set("Cache-Control", "private, no-store");
    return NextResponse.redirect(new URL("/auth/login", request.url), { headers });
  }

  return authResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
