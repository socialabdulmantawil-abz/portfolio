export const profile = {
  name: "Abdul E. Mantawil",
  role: "Full-Stack Developer",
  summary:
    "I have a foundation in software development and computer systems, with hands-on experience from personal projects. I enjoy turning ideas into practical applications, writing clear and maintainable code, and learning new tools as I work. I'm continuing to develop my skills in full-stack development and looking forward to contributing to projects where I can grow through real-world experience.",
  githubUrl: "https://github.com/socialabdulmantawil-abz",
} as const;

export const socialProfiles = [
  {
    label: "GitHub",
    href: profile.githubUrl,
    technology: "GitHub",
  },
] as const;
