// config/roles.js
// Single source of truth for user roles and which dashboard each role may open.
// The role strings must match the `role` column in the `users` table.

export const ROLES = {
  GS_SNT: "gs_snt", // General Secretary, Science & Technology (main GS portal)
  GS_CULT: "gs_cult", // General Secretary, Cultural (IBCC scoring)
  CLUB_HEAD: "club_head",
  CONTINGENT_LEADER: "contingent_leader",
  OFFICE: "office",
  ADOSA: "adosa",
  DOSA: "dosa",
  ADMIN: "admin", // treated like DOSA (see Sidebar)
  STUDENT: "student",
};

// Dashboard folder -> roles allowed to open it.
// Order matters only for readability; matching is done by path prefix.
export const DASHBOARD_ACCESS = {
  "/dashboard/general_secretary": [ROLES.GS_SNT],
  "/dashboard/gs_cult": [ROLES.GS_CULT],
  "/dashboard/club_head": [ROLES.CLUB_HEAD],
  "/dashboard/contingent_leader": [ROLES.CONTINGENT_LEADER],
  "/dashboard/office": [ROLES.OFFICE],
  "/dashboard/adosa": [ROLES.ADOSA],
  "/dashboard/dosa": [ROLES.DOSA, ROLES.ADMIN],
  "/dashboard/student": [ROLES.STUDENT],
};

// Home page of each role's dashboard.
export const ROLE_HOME = {
  [ROLES.GS_SNT]: "/dashboard/general_secretary",
  [ROLES.GS_CULT]: "/dashboard/gs_cult",
  [ROLES.CLUB_HEAD]: "/dashboard/club_head",
  [ROLES.CONTINGENT_LEADER]: "/dashboard/contingent_leader",
  [ROLES.OFFICE]: "/dashboard/office",
  [ROLES.ADOSA]: "/dashboard/adosa",
  [ROLES.DOSA]: "/dashboard/dosa",
  [ROLES.ADMIN]: "/dashboard/dosa",
  [ROLES.STUDENT]: "/dashboard/student",
};

/**
 * Returns the list of roles allowed for a dashboard path,
 * or null if the path is not role-restricted (e.g. "/dashboard" itself).
 */
export function allowedRolesForPath(pathname) {
  for (const [prefix, roles] of Object.entries(DASHBOARD_ACCESS)) {
    if (pathname === prefix || pathname.startsWith(prefix + "/")) {
      return roles;
    }
  }
  return null;
}

export function hasRole(session, roles) {
  const role = session?.user?.role;
  return !!role && (Array.isArray(roles) ? roles.includes(role) : role === roles);
}
