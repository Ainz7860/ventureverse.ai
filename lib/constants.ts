export const APP_NAME = "VentureVerse AI";

export const NAV_ITEMS = [
  { href: "/", label: "Home", icon: "LayoutDashboard" as const },
  { href: "/decisions", label: "Decisions", icon: "ListChecks" as const },
  { href: "/documents", label: "Documents", icon: "Files" as const },
  { href: "/research", label: "Research", icon: "Globe" as const },
  { href: "/reports", label: "Reports", icon: "FileText" as const },
  { href: "/progress", label: "Progress", icon: "TrendingUp" as const },
  { href: "/settings", label: "Settings", icon: "Settings" as const },
] as const;

export const DECISION_FLOW_STEPS = [
  "frame",
  "review",
  "tree",
  "simulation",
  "strategies",
  "confirm",
] as const;

export type DecisionFlowStep = (typeof DECISION_FLOW_STEPS)[number];

export const SETTINGS_NAV = [
  { href: "/settings/profile", label: "Business Profile" },
  { href: "/settings/preferences", label: "Preferences" },
  { href: "/settings/account", label: "Account & Security" },
  { href: "/settings/help", label: "Help & Trust" },
] as const;
