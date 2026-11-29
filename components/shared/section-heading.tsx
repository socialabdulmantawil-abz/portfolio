import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  icon: LucideIcon;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleId?: string;
  children?: ReactNode;
}

export function SectionHeading({
  title,
  icon: Icon,
  description,
  align = "left",
  className,
  titleId,
  children,
}: SectionHeadingProps) {
  return (
    <div
      data-gsap-reveal
      className={cn(
        "space-y-3",
        align === "center" && "mx-auto max-w-2xl text-center",
        className
      )}
    >
      <h2
        id={titleId}
        className={cn(
          "flex items-center gap-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl",
          align === "center" && "justify-center"
        )}
      >
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary">
          <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </span>
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-muted-foreground">{description}</p>
      )}
      {children}
    </div>
  );
}
