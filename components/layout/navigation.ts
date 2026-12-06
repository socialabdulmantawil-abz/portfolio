import {
  BriefcaseBusiness,
  CodeXml,
  FolderKanban,
  GraduationCap,
  UserRound,
} from "lucide-react";

export const navigationLinks = [
  {
    label: "About",
    href: "#about",
    icon: UserRound,
    preview: {
      description:
        "A computer science graduate exploring full-stack development and building practical projects.",
      highlights: ["Full-Stack Developer", "Practical project work"],
    },
  },
  {
    label: "Skills",
    href: "#skills",
    icon: CodeXml,
    preview: {
      description: "Technologies and tools I work with.",
      highlights: [
        "Python · Java · JavaScript",
        "React · Node.js",
        "MySQL · MongoDB",
      ],
    },
  },
  {
    label: "Projects",
    href: "#projects",
    icon: FolderKanban,
    preview: {
      description: "A collection of practical apps across Python and JavaScript.",
      highlights: ["Personal Task Tracker", "Expense Tracker", "Weather Dashboard"],
    },
  },
  {
    label: "Experience",
    href: "#experience",
    icon: BriefcaseBusiness,
    preview: {
      description: "Professional experience across service and operations.",
      highlights: [
        "Barista · Sep 2025 – Present",
        "McCafe · May 2023 – Mar 2025",
      ],
    },
  },
  {
    label: "Education",
    href: "#education",
    icon: GraduationCap,
    preview: {
      description: "Computer science education and academic background.",
      highlights: ["B.S. Computer Science · 2012", "Secondary Education · 2008"],
    },
  },
] as const;
