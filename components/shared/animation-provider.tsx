"use client";

import {
  useEffect,
  useLayoutEffect,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "motion/react";

interface AnimationProviderProps {
  children: ReactNode;
}

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function getAnimatedChildren(group: HTMLElement) {
  return Array.from(group.children).filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement && child.hasAttribute("data-gsap-item")
  );
}

export function AnimationProvider({ children }: AnimationProviderProps) {
  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const heroItems = gsap.utils.toArray<HTMLElement>(
          '[data-gsap="hero-item"]'
        );
        if (heroItems.length > 0) {
          gsap.fromTo(
            heroItems,
            { autoAlpha: 0, y: 16 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.12,
              ease: "power2.out",
              delay: 0.08,
            }
          );
        }

        const heroVisual = document.querySelector<HTMLElement>(
          '[data-gsap="hero-visual"]'
        );
        if (heroVisual) {
          gsap.fromTo(
            heroVisual,
            {
              autoAlpha: 0,
              y: 12,
              clipPath: "inset(0 0 100% 0 round 1.25rem)",
            },
            {
              autoAlpha: 1,
              y: 0,
              clipPath: "inset(0 0 0 0 round 1.25rem)",
              duration: 0.9,
              delay: 0.12,
              ease: "power2.inOut",
            }
          );
        }

        gsap.utils
          .toArray<HTMLElement>("[data-gsap-reveal]")
          .forEach((element) => {
            gsap.fromTo(
              element,
              { autoAlpha: 0, y: 16 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.55,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: element,
                  start: "top 88%",
                  once: true,
                },
              }
            );
          });

        gsap.utils
          .toArray<HTMLElement>("[data-gsap-stagger]")
          .forEach((group) => {
            const items = getAnimatedChildren(group);
            if (items.length === 0) {
              return;
            }

            gsap.fromTo(
              items,
              { autoAlpha: 0, y: 16 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: group,
                  start: "top 86%",
                  once: true,
                },
              }
            );
          });

        gsap.utils
          .toArray<HTMLElement>("[data-gsap-timeline]")
          .forEach((timeline) => {
            const entries = timeline.querySelectorAll<HTMLElement>(
              "[data-gsap-item]"
            );
            if (entries.length > 0) {
              gsap.fromTo(
                entries,
                { autoAlpha: 0, y: 14 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.5,
                  stagger: 0.14,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: timeline,
                    start: "top 82%",
                    once: true,
                  },
                }
              );
            }

            const line =
              timeline.querySelector<HTMLElement>("[data-gsap-line]");
            if (line) {
              gsap.fromTo(
                line,
                { scaleY: 0 },
                {
                  scaleY: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: timeline,
                    start: "top 82%",
                    end: "bottom 78%",
                    scrub: 0.5,
                  },
                }
              );
            }
          });
      });

      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
