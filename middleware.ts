import { jwtVerify } from "jose";
import { NextResponse, type NextRequest } from "next/server";

const isStaging = () => process.env.STAGING === "1";

function stagingAuthorized(request: NextRequest): boolean {
  const user = process.env.STAGING_USER;
  const pass = process.env.STAGING_PASSWORD;
  // Fail closed: a staging app without credentials configured stays locked.
  if (!user || !pass) return false;

  const header = request.headers.get("authorization");
  if (!header?.startsWith("Basic ")) return false;

  try {
    const decoded = atob(header.slice(6));
    const sep = decoded.indexOf(":");
    return sep !== -1 && decoded.slice(0, sep) === user && decoded.slice(sep + 1) === pass;
  } catch {
    return false;
  }
}

function noindex(response: NextResponse): NextResponse {
  if (isStaging()) response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

async function adminGate(request: NextRequest): Promise<NextResponse> {
  const token = request.cookies.get("admin_session")?.value;
  const secret = process.env.AUTH_SECRET;

  if (!token || !secret) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(login);
  }

  try {
    await jwtVerify(token, new TextEncoder().encode(secret));
    return NextResponse.next();
  } catch {
    const login = new URL("/login", request.url);
    return NextResponse.redirect(login);
  }
}

export async function middleware(request: NextRequest) {
  if (isStaging() && !stagingAuthorized(request)) {
    return new NextResponse("Authentication required", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="13th Pencil staging", charset="UTF-8"',
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  const { pathname } = request.nextUrl;
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return noindex(await adminGate(request));
  }

  return noindex(NextResponse.next());
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
