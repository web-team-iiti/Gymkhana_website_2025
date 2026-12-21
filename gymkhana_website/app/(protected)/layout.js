import Sidebar from "@/components/Sidebar";
import QuickActionsFab from "@/components/dashboard/QuickActionsFab";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import "@/styles/dashboard-light.css";

// Login check for every dashboard page.
// Role checks happen in middleware.js and in each role folder's layout.js
// (see config/requireRole.js and config/roles.js).
// Shell: Figma pick 28 B (icon rail with hover flyout) on the light theme,
// with the floating quick-actions button from pick 30 E.
export default async function DashboardLayout({ children }) {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="dash-light flex h-screen overflow-hidden">
      <Sidebar userRole={session.user.role} />

      <main className="relative h-full w-full flex-1 overflow-y-auto p-4 pt-[72px] md:p-8">
        {children}
      </main>

      <QuickActionsFab userRole={session.user.role} />
    </div>
  );
}
