import { Download, UserRound } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Section } from "@/components/shared/section";
import { buttonVariants } from "@/components/ui/button";
import { MotionInteraction } from "@/components/shared/motion-interaction";

export function About() {
  return (
    <Section id="about" aria-labelledby="about-title">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <SectionHeading
            icon={UserRound}
            title="About me"
            titleId="about-title"
          />
          <div
            data-gsap-stagger
            className="space-y-4 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"
          >
            <p data-gsap-item>
              I&apos;m a computer science graduate and programmer with a strong
              foundation in software development, problem-solving, and computer
              systems.
            </p>
            <p data-gsap-item>
              I&apos;m eager to apply my skills to build reliable, user-focused
              solutions and continue growing as a developer.
            </p>
            <div data-gsap-item>
              <MotionInteraction
                className="inline-flex"
                hoverLift
                pressFeedback
              >
                <a
                  href="/resume-abdul-mantawil.pdf"
                  download
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className: "mt-2 min-h-11 gap-2",
                  })}
                >
                  Download Resume
                  <Download aria-hidden="true" />
                </a>
              </MotionInteraction>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
