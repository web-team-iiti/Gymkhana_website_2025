// middleware.js
// Runs before every dashboard page and API request.
//  - Sends logged-out visitors on /dashboard to /login.
//  - Sends users who open another role's dashboard back to their own.
//  - Lets NextAuth refresh the session cookie (role re-checked every 5 min, see auth.js).
// Each page and API route still checks the role itself; this is the first line of defence.

import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { allowedRolesForPath, ROLE_HOME } from "@/config/roles";

export default auth((req) => {
  const { pathname } = req.nextUrl;

  if (!pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }

  const session = req.auth;
  if (!session?.user) {
    const loginUrl = new URL("/login", req.nextUrl.origin);
    return NextResponse.redirect(loginUrl);
  }

  const allowed = allowedRolesForPath(pathname);
  if (allowed && !allowed.includes(session.user.role)) {
    const home = ROLE_HOME[session.user.role] || "/dashboard";
    return NextResponse.redirect(new URL(home, req.nextUrl.origin));
  }

  return NextResponse.next();
});

export const config = {
  // Node.js runtime so the auth callbacks can query Postgres.
  runtime: "nodejs",
  // Dashboard pages, plus API routes (except NextAuth's own) so their session cookie is refreshed.
  matcher: ["/dashboard/:path*", "/api/((?!auth/).*)"],
};
