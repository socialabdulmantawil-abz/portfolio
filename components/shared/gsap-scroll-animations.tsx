"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const replayOnEnter = "restart none restart none";

function getAnimatedChildren(group: HTMLElement) {
  return Array.from(group.children).filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement && child.hasAttribute("data-gsap-item")
  );
}

function animateOrbit(orbit: HTMLElement, rotation: number, duration: number) {
  const animation = {
    duration,
    ease: "none" as const,
    repeat: -1,
  };

  gsap.to(orbit, {
    ...animation,
    rotation,
    transformOrigin: "50% 50%",
  });

  orbit
    .querySelectorAll<HTMLElement>("[data-gsap-orbit-icon]")
    .forEach((icon) => {
      gsap.to(icon, {
        ...animation,
        rotation: -rotation,
        transformOrigin: "50% 50%",
      });
    });
}

export function GsapScrollAnimations() {
  useEffect(() => {
    const requestIdleCallback = window.requestIdleCallback as
      | typeof window.requestIdleCallback
      | undefined;
    const cancelIdleCallback = window.cancelIdleCallback as
      | typeof window.cancelIdleCallback
      | undefined;
    let media: ReturnType<typeof gsap.matchMedia> | undefined;
    let idleCallbackId: number | undefined;
    let fallbackTimeoutId: number | undefined;
    let loadListener: (() => void) | undefined;

    const startAnimations = () => {
      gsap.registerPlugin(ScrollTrigger);
      media = gsap.matchMedia();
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
                scrollTrigger: {
                  trigger: heroItems[0],
                  start: "top 88%",
                  toggleActions: replayOnEnter,
                },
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
              },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.9,
                delay: 0.12,
                ease: "power2.inOut",
                scrollTrigger: {
                  trigger: heroVisual,
                  start: "top 88%",
                  toggleActions: replayOnEnter,
                },
              }
            );

            const outerOrbit = heroVisual.querySelector<HTMLElement>(
              '[data-gsap-orbit="outer"]'
            );
            if (outerOrbit) {
              animateOrbit(outerOrbit, 360, 60);
            }

            const innerOrbit = heroVisual.querySelector<HTMLElement>(
              '[data-gsap-orbit="inner"]'
            );
            if (innerOrbit) {
              animateOrbit(innerOrbit, -360, 45);
            }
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
                    toggleActions: replayOnEnter,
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
                    toggleActions: replayOnEnter,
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
                      toggleActions: replayOnEnter,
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
    };

    const startWhenIdle = () => {
      if (requestIdleCallback) {
        idleCallbackId = requestIdleCallback.call(window, startAnimations, {
          timeout: 1500,
        });
      } else {
        fallbackTimeoutId = window.setTimeout(startAnimations, 300);
      }
    };

    if (document.readyState === "complete") {
      startWhenIdle();
    } else {
      loadListener = startWhenIdle;
      window.addEventListener("load", loadListener, { once: true });
    }

    return () => {
      if (loadListener) {
        window.removeEventListener("load", loadListener);
      }
      if (idleCallbackId !== undefined) {
        cancelIdleCallback?.(idleCallbackId);
      }
      if (fallbackTimeoutId !== undefined) {
        window.clearTimeout(fallbackTimeoutId);
      }
      media?.revert();
    };
  }, []);

  return null;
}
