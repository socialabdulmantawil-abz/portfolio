import { ThemeToggle } from "@/components/theme-toggle";
import { Container } from "@/components/shared/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { DesktopNavigation } from "@/components/layout/desktop-navigation";
import {
  AnimatedLogo,
  MotionInteraction,
} from "@/components/shared/motion-interaction";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="flex h-16 items-center justify-between gap-4">
        <AnimatedLogo />

        <DesktopNavigation />

        <div className="flex items-center gap-1">
          <MotionInteraction className="inline-flex" pressFeedback>
            <ThemeToggle />
          </MotionInteraction>
          <MobileNav className="lg:hidden" />
        </div>
      </Container>
    </header>
  );
}
