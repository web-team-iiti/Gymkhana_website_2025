// config/requireRole.js
// Server-side role check for pages and layouts.
// Usage (in a server component or layout):
//   const session = await requireRole(["dosa", "admin"]);
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { hasRole, ROLE_HOME } from "@/config/roles";

export async function requireRole(roles) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  if (!hasRole(session, roles)) {
    redirect(ROLE_HOME[session.user.role] || "/dashboard");
  }
  return session;
}
