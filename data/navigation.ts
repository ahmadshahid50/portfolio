export type NavItem = {
  id: "home" | "profile" | "experience" | "stack" | "contact";
  label: string;
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "profile", label: "Profile" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];
