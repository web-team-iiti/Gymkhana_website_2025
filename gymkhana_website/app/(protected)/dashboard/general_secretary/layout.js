import { requireRole } from "@/config/requireRole";
import { DASHBOARD_ACCESS } from "@/config/roles";

// Only the roles listed for this folder in config/roles.js can open these pages.
export default async function RoleLayout({ children }) {
  await requireRole(DASHBOARD_ACCESS["/dashboard/general_secretary"]);
  return children;
}
