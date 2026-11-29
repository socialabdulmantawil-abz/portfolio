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
              I have a foundation in software development and computer systems,
              with hands-on experience from personal projects. I enjoy turning
              ideas into practical applications, writing clear and maintainable
              code, and learning new tools as I work. I&apos;m continuing to
              develop my skills in full-stack development and looking forward to
              contributing to projects where I can grow through real-world
              experience.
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
