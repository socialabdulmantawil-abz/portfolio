import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Container } from "@/components/shared/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { navigationLinks, contactLink } from "@/components/layout/navigation";
import {
  AnimatedLogo,
  MotionInteraction,
} from "@/components/shared/motion-interaction";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="flex h-16 items-center justify-between gap-4">
        <AnimatedLogo />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigationLinks.map((link) => (
            <MotionInteraction
              key={link.href}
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
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <div className="hidden lg:block">
            <MotionInteraction className="inline-flex" hoverLift pressFeedback>
              <Link
                href={contactLink.href}
                className={buttonVariants({
                  size: "sm",
                  className: "min-h-11 gap-2",
                })}
              >
                <contactLink.icon aria-hidden="true" className="size-4" />
                {contactLink.label}
              </Link>
            </MotionInteraction>
          </div>
          <MotionInteraction className="inline-flex" pressFeedback>
            <ThemeToggle />
          </MotionInteraction>
          <MobileNav className="lg:hidden" />
        </div>
      </Container>
    </header>
  );
}
