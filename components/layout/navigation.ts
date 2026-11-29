import {
  BriefcaseBusiness,
  CodeXml,
  FolderKanban,
  GraduationCap,
  MessageCircle,
  UserRound,
} from "lucide-react";

export const navigationLinks = [
  { label: "About", href: "#about", icon: UserRound },
  { label: "Skills", href: "#skills", icon: CodeXml },
  { label: "Projects", href: "#projects", icon: FolderKanban },
  { label: "Experience", href: "#experience", icon: BriefcaseBusiness },
  { label: "Education", href: "#education", icon: GraduationCap },
] as const;

export const contactLink = {
  label: "Contact",
  href: "#contact",
  icon: MessageCircle,
} as const;
