"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import {
  BookOpen,
  Braces,
  ChartNoAxesColumnIncreasing,
  CloudSun,
  CodeXml,
  Database,
  FileSpreadsheet,
  GitBranch,
  RadioTower,
  Terminal,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const technologyAssets: Record<
  string,
  { src: string; invertInDarkMode?: boolean }
> = {
  Python: { src: "/images/python.svg" },
  Java: { src: "/images/java.svg" },
  JavaScript: { src: "/images/javascript.svg" },
  HTML: { src: "/images/html5.svg" },
  CSS: { src: "/images/css.svg" },
  JSON: { src: "/images/json.svg" },
  TypeScript: { src: "/images/typescript.svg" },
  FastAPI: { src: "/images/fast-api.svg" },
  Flask: { src: "/images/flask-dark.svg", invertInDarkMode: true },
  "Next.js": { src: "/images/nextjs.svg", invertInDarkMode: true },
  React: { src: "/images/reactjs.svg" },
  "React Native": { src: "/images/reactjs.svg" },
  "Node.js": { src: "/images/nodejs.svg" },
  Express: { src: "/images/expressjs-dark.svg", invertInDarkMode: true },
  MySQL: { src: "/images/mysql.svg" },
  MongoDB: { src: "/images/mongodb.svg" },
  PostgreSQL: { src: "/images/postgresql.svg" },
  Firebase: { src: "/images/firebase.svg" },
  Docker: { src: "/images/docker.svg" },
  "Visual Studio Code": { src: "/images/vscode.svg" },
  GitHub: { src: "/images/github-dark.svg", invertInDarkMode: true },
  "GitHub Actions": { src: "/images/github-dark.svg", invertInDarkMode: true },
};

const technologyIcons: Record<string, LucideIcon> = {
  Git: GitBranch,
  LangChain: Workflow,
  "Chart.js": ChartNoAxesColumnIncreasing,
  WebSockets: RadioTower,
  CSV: FileSpreadsheet,
  "Command-line interface": Terminal,
  "Lists and dictionaries": Braces,
  "Weather API": CloudSun,
  "Google Books API": BookOpen,
  SQLite: Database,
};

const technologyDescriptions: Record<string, string> = {
  Python: "Versatile language for scripting, APIs, data, and backend development.",
  Java: "Object-oriented language used for robust applications and services.",
  JavaScript: "Core web language for interactive browser and server applications.",
  TypeScript: "Typed JavaScript for safer, scalable applications.",
  FastAPI: "Fast Python framework for building modern APIs.",
  Flask: "Lightweight Python framework for building web apps and APIs.",
  "Next.js": "React framework for production-ready web applications.",
  React: "Component-based library for building interactive interfaces.",
  "React Native": "Framework for creating native mobile apps with React.",
  "Node.js": "JavaScript runtime for backend services and tooling.",
  Express: "Minimal Node.js framework for APIs and web servers.",
  MySQL: "Relational database for structured application data.",
  MongoDB: "Document database for flexible, JSON-like data.",
  PostgreSQL: "Advanced relational database with strong data integrity.",
  Firebase: "Platform for authentication, databases, storage, and hosting.",
  Docker: "Container platform for consistent development and deployment.",
  "Visual Studio Code": "Code editor with rich debugging and extension support.",
  Git: "Version control system for tracking and managing code changes.",
  GitHub: "Platform for hosting repositories and collaborating on code.",
  "GitHub Actions": "Automation platform for build, test, and deployment workflows.",
  HTML: "Markup language for structuring web pages.",
  CSS: "Stylesheet language for presenting web pages.",
  JSON: "Lightweight text format for storing and exchanging structured data.",
  CSV: "Text format for storing tabular data separated by commas.",
  "Command-line interface": "Text-based interface for running commands and interacting with software.",
  "Lists and dictionaries": "Python data structures for ordered values and key-value data.",
  "Weather API": "Service interface for retrieving weather data.",
  "Google Books API": "Service for searching and accessing Google Books data.",
  SQLite: "Lightweight relational database stored in a local file.",
  LangChain: "Framework for building applications powered by language models.",
  "Chart.js": "JavaScript library for flexible data visualizations.",
  WebSockets: "Protocol for real-time communication between clients and servers.",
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
  invertOnHover?: boolean;
}

export function TechnologyIcon({
  technology,
  size = 14,
  className,
  invertOnHover = true,
}: TechnologyIconProps) {
  const asset = technologyAssets[technology];
  const iconClassName = cn(
    sizeClasses[size],
    "shrink-0 transition-transform duration-200 group-hover:scale-[1.35]",
    className
  );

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
          asset.invertInDarkMode && "dark:invert",
          invertOnHover && "group-hover:[filter:invert(1)_brightness(1.5)]",
          "dark:group-hover:[filter:invert(0)_brightness(1.2)]"
        )}
      />
    );
  }

  const Icon = technologyIcons[technology] ?? CodeXml;
  return <Icon aria-hidden="true" className={iconClassName} />;
}

interface TechnologyTooltipProps {
  technology: string;
  children: ReactNode;
  className?: string;
  renderAs?: "button" | "span";
  side?: "top" | "right" | "bottom" | "left";
  keepUpright?: boolean;
}

export function TechnologyTooltip({
  technology,
  children,
  className,
  renderAs = "button",
  side = "top",
  keepUpright = false,
}: TechnologyTooltipProps) {
  const description =
    technologyDescriptions[technology] ??
    "Technology used in software projects and development workflows.";

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          renderAs === "button" ? (
            <button
              type="button"
              aria-label={`About ${technology}`}
              data-gsap-orbit-icon={keepUpright ? "" : undefined}
              className={className}
            />
          ) : (
            <span tabIndex={0} aria-label={`About ${technology}`} className={className} />
          )
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent side={side} className="max-w-64 px-3 py-2">
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold">{technology}</span>
          <span className="text-[11px] leading-4 opacity-85">{description}</span>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}
