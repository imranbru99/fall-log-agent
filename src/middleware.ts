import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME, verifySession } from "@/lib/session";

function isPrefetch(request: NextRequest) {
  const purpose = request.headers.get("purpose") ?? request.headers.get("sec-purpose") ?? "";
  return request.headers.get("next-router-prefetch") === "1" || purpose.includes("prefetch");
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(COOKIE_NAME)?.value;
  const session = token ? await verifySession(token) : null;
  const login = request.nextUrl.clone();
  login.pathname = "/login";
  login.search = "";
  login.searchParams.set("next", pathname);

  if (!session) {
    if (isPrefetch(request)) {
      return new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
    }
    const response = NextResponse.redirect(login);
    if (token) response.cookies.set(COOKIE_NAME, "", { httpOnly: true, path: "/", maxAge: 0 });
    return response;
  }

  if (pathname.startsWith("/admin") && session.role === "USER") {
    const home = request.nextUrl.clone();
    home.pathname = "/desk";
    home.search = "";
    return NextResponse.redirect(home);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/desk", "/desk/:path*", "/admin", "/admin/:path*"],
};
