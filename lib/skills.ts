export interface SkillGroup {
  category: string;
  skills: readonly string[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "Java", "JavaScript"],
  },
  {
    category: "Frameworks & Runtime",
    skills: ["React", "Node.js"],
  },
  {
    category: "Databases",
    skills: ["MySQL", "MongoDB"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "Visual Studio Code"],
  },
];
