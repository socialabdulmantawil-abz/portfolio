"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FocusEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface MotionInteractionProps {
  children: ReactNode;
  className?: string;
  hoverLift?: boolean;
  pressFeedback?: boolean;
}

interface MotionFocusProps {
  children: ReactNode;
  className?: string;
}

export function MotionInteraction({
  children,
  className,
  hoverLift = false,
  pressFeedback = false,
}: MotionInteractionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      whileHover={
        !shouldReduceMotion && hoverLift ? { y: -3 } : undefined
      }
      whileTap={
        !shouldReduceMotion && pressFeedback ? { scale: 0.98 } : undefined
      }
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
    >
      {children}
    </motion.div>
  );
}

export function MotionFocus({ children, className }: MotionFocusProps) {
  const [focused, setFocused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    const nextFocusedElement = event.relatedTarget;
    if (
      !(nextFocusedElement instanceof Node) ||
      !event.currentTarget.contains(nextFocusedElement)
    ) {
      setFocused(false);
    }
  }

  return (
    <motion.div
      className={className}
      initial={false}
      animate={{ y: focused && !shouldReduceMotion ? -1 : 0 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={handleBlur}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedLogo() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="shrink-0"
      data-motion-logo
      initial={
        shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }
      }
      animate={{ opacity: 1, scale: 1 }}
      whileHover={!shouldReduceMotion ? { scale: 1.04 } : undefined}
      whileTap={!shouldReduceMotion ? { scale: 0.97 } : undefined}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
    >
      <Link
        href="#home"
        aria-current="page"
        aria-label="ABZ logo: Automate, Build, Optimize — home"
        className="block rounded-full focus-visible:outline-2 focus-visible:outline-ring"
      >
        <Image
          src="/images/Logo.png"
          alt=""
          width={48}
          height={48}
          sizes="48px"
          className="size-12 rounded-full object-cover"
        />
      </Link>
    </motion.div>
  );
}
