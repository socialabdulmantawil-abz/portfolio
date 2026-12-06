import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SocialLinks } from "@/components/shared/social-links";
import {
  TechnologyIcon,
  TechnologyTooltip,
} from "@/components/shared/technology-icon";
import { MotionInteraction } from "@/components/shared/motion-interaction";
import { profile } from "@/lib/profile";

const outerOrbitSkills = [
  { name: "Python", position: "left-1/2 top-0" },
  { name: "JavaScript", position: "left-[97.55%] top-[34.55%]" },
  { name: "React", position: "left-[79.4%] top-[90.45%]" },
  { name: "Node.js", position: "left-[20.6%] top-[90.45%]" },
  { name: "MongoDB", position: "left-[2.45%] top-[34.55%]" },
] as const;

const innerOrbitSkills = [
  { name: "Java", position: "left-1/2 top-0" },
  { name: "MySQL", position: "left-[97.55%] top-[34.55%]" },
  { name: "Visual Studio Code", position: "left-[79.4%] top-[90.45%]" },
  { name: "Git", position: "left-[20.6%] top-[90.45%]" },
  { name: "GitHub", position: "left-[2.45%] top-[34.55%]" },
] as const;

export function Hero() {
  return (
    <Section
      id="home"
      className="hero-section flex items-center py-10 sm:py-12 lg:py-16"
    >
      <Container className="hero-content relative z-10">
        <ContainerScroll
          className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] lg:gap-12"
          titleComponent={
            <div className="space-y-7">
              <div className="space-y-5">
                <p
                  data-gsap="hero-item"
                  className="font-mono text-sm font-medium uppercase tracking-[0.16em] text-black dark:text-white"
                >
                  {profile.role}
                </p>
                <h1
                  data-gsap="hero-item"
                  className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
                >
                  <span className="block text-black dark:text-white">
                    Hello, I&apos;m{" "}
                    <span
                      aria-hidden="true"
                      className="wave-hand inline-block origin-[70%_70%]"
                    >
                      👋
                    </span>
                  </span>
                  <span className="mt-2 block uppercase text-black dark:text-white">
                    {profile.name}
                  </span>
                </h1>
                <p
                  data-gsap="hero-item"
                  className="max-w-2xl text-base leading-7 text-black dark:text-white sm:text-lg sm:leading-8"
                >
                  {profile.headline}
                </p>
              </div>

              <div data-gsap="hero-item" className="flex flex-wrap gap-3">
                <MotionInteraction
                  className="inline-flex"
                  hoverLift
                  pressFeedback
                >
                  <Link
                    href="#projects"
                    className={buttonVariants({
                      size: "lg",
                      className: "min-h-11 gap-2",
                    })}
                  >
                    View Projects
                    <ArrowUpRight
                      aria-hidden="true"
                      className="transition-transform group-hover/button:translate-x-0.5 group-focus-visible/button:translate-x-0.5"
                    />
                  </Link>
                </MotionInteraction>
                <MotionInteraction
                  className="inline-flex"
                  hoverLift
                  pressFeedback
                >
                  <Link
                    href="#contact"
                    className={buttonVariants({
                      variant: "outline",
                      size: "lg",
                      className:
                        "min-h-11 gap-2 border-black/40 bg-black/5 text-black hover:bg-black/10 hover:text-black dark:border-white/55 dark:bg-white/10 dark:text-white dark:hover:bg-white/20 dark:hover:text-white",
                    })}
                  >
                    Contact Me
                    <ArrowRight
                      aria-hidden="true"
                      className="transition-transform group-hover/button:translate-x-0.5 group-focus-visible/button:translate-x-0.5"
                    />
                  </Link>
                </MotionInteraction>
              </div>

              <SocialLinks />
            </div>
          }
        >
          <div
            data-gsap="hero-visual"
            className="relative mx-auto flex aspect-square w-full max-w-xs items-center justify-center sm:max-w-sm lg:max-w-md"
          >
            <div className="absolute inset-4 rounded-full border border-dashed border-border" />
            <div className="absolute inset-10 rounded-full border border-border bg-surface" />
            <div className="relative z-10 flex size-40 items-center justify-center rounded-full border border-border bg-card shadow-sm sm:size-48">
              <span className="font-mono text-6xl font-semibold tracking-[-0.08em] text-primary sm:text-7xl">
                AM
              </span>
            </div>
            <div
              data-gsap-orbit="outer"
              className="absolute inset-4 z-20 rounded-full"
            >
              {outerOrbitSkills.map((skill) => (
                <TechnologyTooltip
                  key={skill.name}
                  technology={skill.name}
                  keepUpright
                  className={`group absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-help items-center justify-center rounded-full border border-border bg-card shadow-sm transition-all duration-200 hover:scale-105 hover:border-foreground hover:bg-foreground hover:text-background dark:hover:border-primary dark:hover:bg-primary dark:hover:text-primary-foreground ${skill.position}`}
                >
                  <TechnologyIcon technology={skill.name} size={16} />
                </TechnologyTooltip>
              ))}
            </div>
            <div
              data-gsap-orbit="inner"
              className="absolute inset-10 z-20 rounded-full"
            >
              {innerOrbitSkills.map((skill) => (
                <TechnologyTooltip
                  key={skill.name}
                  technology={skill.name}
                  keepUpright
                  className={`group absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-help items-center justify-center rounded-full border border-border bg-card shadow-sm transition-all duration-200 hover:scale-105 hover:border-foreground hover:bg-foreground hover:text-background dark:hover:border-primary dark:hover:bg-primary dark:hover:text-primary-foreground ${skill.position}`}
                >
                  <TechnologyIcon technology={skill.name} size={16} />
                </TechnologyTooltip>
              ))}
            </div>
          </div>
        </ContainerScroll>
      </Container>
    </Section>
  );
}
