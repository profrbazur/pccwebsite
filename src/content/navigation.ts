export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Overview", href: "/about" },
      { label: "History", href: "/about/history" },
      { label: "Vision & Mission", href: "/about/vision-mission" },
      { label: "Governance", href: "/about/governance" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Identity & Seal", href: "/about/identity" },
    ],
  },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Student Services", href: "/student-services" },
  { label: "Research & Extension", href: "/research-extension" },
  {
    label: "News & Events",
    href: "/news",
    children: [
      { label: "News", href: "/news" },
      { label: "Events", href: "/events" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  explore: [
    { label: "About", href: "/about" },
    { label: "Academics", href: "/academics" },
    { label: "Admissions", href: "/admissions" },
    { label: "Student Services", href: "/student-services" },
    { label: "Research & Extension", href: "/research-extension" },
  ] as NavItem[],
  resources: [
    { label: "News", href: "/news" },
    { label: "Events", href: "/events" },
    { label: "Privacy", href: "/privacy" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  digitalServices: [{ label: "PCC Portal", href: "/login" }] as NavItem[],
};
