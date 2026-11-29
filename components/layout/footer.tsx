import Link from "next/link";
import { Container } from "@/components/shared/container";
import { MotionInteraction } from "@/components/shared/motion-interaction";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <Container className="flex flex-col gap-3 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>Portfolio</p>
        <MotionInteraction className="inline-flex" hoverLift pressFeedback>
          <Link
            href="#home"
            className="inline-flex min-h-11 w-fit items-center rounded-md text-foreground underline-offset-4 transition-colors duration-150 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            Back to top
          </Link>
        </MotionInteraction>
      </Container>
    </footer>
  );
}
