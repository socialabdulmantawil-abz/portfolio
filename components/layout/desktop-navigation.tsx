"use client";

import { useState, type FocusEvent } from "react";
import Link from "next/link";
import { navigationLinks } from "@/components/layout/navigation";
import { MotionInteraction } from "@/components/shared/motion-interaction";

function isOutsideNavigation(event: FocusEvent<HTMLElement>) {
  const nextFocusedElement = event.relatedTarget;
  return (
    !(nextFocusedElement instanceof Node) ||
    !event.currentTarget.contains(nextFocusedElement)
  );
}

export function DesktopNavigation() {
  const [hoveredPreview, setHoveredPreview] = useState<string | null>(null);
  const [focusedPreview, setFocusedPreview] = useState<string | null>(null);
  const activePreview = hoveredPreview ?? focusedPreview;

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden items-center gap-1 lg:flex"
      onPointerLeave={() => setHoveredPreview(null)}
      onBlurCapture={(event) => {
        if (isOutsideNavigation(event)) {
          setFocusedPreview(null);
        }
      }}
    >
      {navigationLinks.map((link) => {
        const isPreviewActive = activePreview === link.href;

        return (
          <div
            key={link.href}
            className="relative"
            onPointerEnter={() => setHoveredPreview(link.href)}
            onFocusCapture={() => setFocusedPreview(link.href)}
          >
            <MotionInteraction
              className="inline-flex"
              hoverLift
              pressFeedback
            >
              <Link
                href={link.href}
                className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              >
                <link.icon aria-hidden="true" className="size-4 shrink-0" />
                {link.label}
              </Link>
            </MotionInteraction>
            {isPreviewActive && (
              <div className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-2">
                <Link
                  href={link.href}
                  aria-label={`Go to ${link.label} section`}
                  className="relative block rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg outline-none transition-colors hover:border-primary/40 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[9px] border-b-[9px] border-x-transparent border-b-border"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -top-[7px] left-1/2 h-0 w-0 -translate-x-1/2 border-x-[8px] border-b-[8px] border-x-transparent border-b-popover"
                  />
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary">
                      <link.icon
                        aria-hidden="true"
                        className="size-4"
                        strokeWidth={1.75}
                      />
                    </span>
                    <p className="font-heading text-base font-semibold">
                      {link.label}
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-muted-foreground">
                    {link.preview.description}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-t border-border pt-3">
                    {link.preview.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2 text-xs text-foreground"
                      >
                        <span
                          aria-hidden="true"
                          className="size-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span className="truncate">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </Link>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
