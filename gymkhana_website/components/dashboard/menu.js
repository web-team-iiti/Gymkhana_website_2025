import {
  FaHome, FaCalendarAlt, FaFileAlt, FaRegFileArchive, FaCheckDouble, FaUsers,
  FaBoxOpen, FaBuilding, FaFileSignature, FaPlus, FaUserPlus, FaFileInvoiceDollar,
  FaTrophy, FaTasks, FaChartLine,
} from "react-icons/fa";

// Dashboard links for each role. Shared by the icon rail and the + button.
export const MENU_ITEMS = {
  club_head: [
    { name: "Overview", href: "/dashboard/club_head", icon: FaHome },
    { name: "IBCC Events", href: "/dashboard/club_head/ibcc/events", icon: FaCalendarAlt },
    { name: "Projects", href: "/dashboard/club_head/projects", icon: FaTasks },
    { name: "Add Project", href: "/dashboard/club_head/projects/create", icon: FaPlus },
    { name: "My Members", href: "/dashboard/club_head/members", icon: FaUsers },
    { name: "Add Member", href: "/dashboard/club_head/members/add", icon: FaUserPlus },
    { name: "Club Inventory", href: "/dashboard/club_head/inventory", icon: FaBoxOpen },
  ],
  gs_snt: [
    { name: "Overview", href: "/dashboard/general_secretary", icon: FaHome },
    { name: "Create Proposal", href: "/dashboard/general_secretary/create", icon: FaFileAlt },
    { name: "My Proposals", href: "/dashboard/general_secretary/my-proposals", icon: FaFileSignature },
    { name: "Verify PORs", href: "/dashboard/general_secretary/verify-members", icon: FaUsers },
    { name: "Manage Events", href: "/dashboard/general_secretary/events", icon: FaCalendarAlt },
    { name: "Manage Achievements", href: "/dashboard/general_secretary/achievements", icon: FaTrophy },
    { name: "Master Inventory", href: "/dashboard/general_secretary/inventory", icon: FaBoxOpen },
    { name: "Bill Repository", href: "/dashboard/general_secretary/bills", icon: FaFileInvoiceDollar },
    { name: "IBCC Events", href: "/dashboard/general_secretary/ibcc-events", icon: FaCalendarAlt },
    { name: "IBCC Contingents", href: "/dashboard/general_secretary/ibcc-contingents", icon: FaUsers },
  ],
  office: [
    { name: "Overview", href: "/dashboard/office", icon: FaHome },
    { name: "Received Files", href: "/dashboard/office/files", icon: FaBuilding },
    { name: "Master Inventory", href: "/dashboard/office/inventory", icon: FaBoxOpen },
    { name: "Bill Repository", href: "/dashboard/office/bills", icon: FaFileInvoiceDollar },
  ],
  adosa: [
    { name: "Overview", href: "/dashboard/adosa", icon: FaHome },
    { name: "Pending Approvals", href: "/dashboard/adosa/files", icon: FaCheckDouble },
    { name: "Master Inventory", href: "/dashboard/adosa/inventory", icon: FaBoxOpen },
    { name: "Bill Repository", href: "/dashboard/adosa/bills", icon: FaFileInvoiceDollar },
  ],
  dosa: [
    { name: "Overview", href: "/dashboard/dosa", icon: FaHome },
    { name: "Final Approvals", href: "/dashboard/dosa/files", icon: FaCheckDouble },
    { name: "Archive", href: "/dashboard/dosa/archive", icon: FaRegFileArchive },
    { name: "Master Inventory", href: "/dashboard/dosa/inventory", icon: FaBoxOpen },
    { name: "Bill Repository", href: "/dashboard/dosa/bills", icon: FaFileInvoiceDollar },
  ],
  gs_cult: [
    { name: "Overview", href: "/dashboard/gs_cult", icon: FaChartLine },
    { name: "IBCC Events", href: "/dashboard/gs_cult/ibcc-events", icon: FaCalendarAlt },
    { name: "Submit Score", href: "/dashboard/gs_cult/ibcc-scores", icon: FaTrophy },
    { name: "Manage Scores", href: "/dashboard/gs_cult/ibcc-scores/manage", icon: FaTasks },
    { name: "IBCC Contingents", href: "/dashboard/gs_cult/ibcc-contingents", icon: FaUsers },
  ],
  contingent_leader: [
    { name: "IBCC Dashboard", href: "/dashboard/contingent_leader", icon: FaTrophy },
  ],
  student: [
    { name: "My PORs", href: "/dashboard/student", icon: FaHome },
  ],
};

// Links for a role, with the same club-head rule the old sidebar had:
// only technical clubs and teams see Projects.
export function linksFor(userRole, user) {
  let roleKey = userRole;
  if (!MENU_ITEMS[roleKey] && userRole === "admin") roleKey = "dosa";
  let links = [...(MENU_ITEMS[roleKey] || [])];
  if (roleKey === "club_head") {
    const technical = user?.club_category === "Technical Clubs" || user?.club_category === "Technical Teams";
    if (!technical) links = links.filter((l) => l.name !== "Projects" && l.name !== "Add Project");
  }
  return links;
}

// Short "do something" actions for the floating + button (Figma pick 30 E).
const ACTION_WORDS = /^(Create|Add|Submit|Verify|Pending|Final|Received|Manage Scores)/;
export function quickActionsFor(userRole, user) {
  const links = linksFor(userRole, user).filter((l) => !/Overview|Dashboard|My PORs/.test(l.name));
  const actions = links.filter((l) => ACTION_WORDS.test(l.name));
  const rest = links.filter((l) => !ACTION_WORDS.test(l.name));
  return [...actions, ...rest].slice(0, 5);
}
