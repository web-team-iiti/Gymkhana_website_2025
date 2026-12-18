import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ROLE_HOME } from "@/config/roles";

// /dashboard just forwards each user to their own role's dashboard.
export default async function DashboardTrafficController() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  const home = ROLE_HOME[session.user.role];
  if (home) {
    redirect(home);
  }

  // Fallback for users without a specific dashboard or unknown roles
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h1 className="text-3xl font-bold text-yellow-500 mb-4">Welcome to your Dashboard!</h1>
      <p className="text-gray-300">You are logged in as <span className="font-semibold text-white">{session.user.name}</span>.</p>
      <p className="text-gray-400 mt-2">Your role ({session.user.role}) does not have a specific portal assigned yet.</p>
    </div>
  );
}
