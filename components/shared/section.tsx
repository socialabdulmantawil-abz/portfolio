import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Section({
  className,
  ...props
}: ComponentProps<"section">) {
  return (
    <section
      className={cn("scroll-mt-24 py-10 sm:py-14", className)}
      {...props}
    />
  );
}
