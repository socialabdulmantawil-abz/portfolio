import Image from "next/image";
import { CodeXml, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";

const technologyAssets: Record<
  string,
  { src: string; invertInDarkMode?: boolean }
> = {
  Python: { src: "/images/python.svg" },
  Java: { src: "/images/java.svg" },
  JavaScript: { src: "/images/javascript.svg" },
  TypeScript: { src: "/images/typescript.svg" },
  React: { src: "/images/reactjs.svg" },
  "React Native": { src: "/images/reactjs.svg" },
  "Node.js": { src: "/images/nodejs.svg" },
  MySQL: { src: "/images/mysql.svg" },
  MongoDB: { src: "/images/mongodb.svg" },
  PostgreSQL: { src: "/images/postgresql.svg" },
  "Visual Studio Code": { src: "/images/vscode.svg" },
  GitHub: { src: "/images/github-dark.svg", invertInDarkMode: true },
  "GitHub Actions": { src: "/images/github-dark.svg", invertInDarkMode: true },
};

const sizeClasses = {
  12: "size-3",
  14: "size-3.5",
  16: "size-4",
} as const;

interface TechnologyIconProps {
  technology: string;
  size?: keyof typeof sizeClasses;
  className?: string;
}

export function TechnologyIcon({
  technology,
  size = 14,
  className,
}: TechnologyIconProps) {
  const asset = technologyAssets[technology];
  const iconClassName = cn(sizeClasses[size], "shrink-0", className);

  if (asset) {
    return (
      <Image
        src={asset.src}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        unoptimized
        className={cn(
          iconClassName,
          "object-contain",
          asset.invertInDarkMode && "dark:invert"
        )}
      />
    );
  }

  const Icon = technology === "Git" ? GitBranch : CodeXml;
  return <Icon aria-hidden="true" className={iconClassName} />;
}
