"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

interface AnimationProviderProps {
  children: ReactNode;
}

export function AnimationProvider({ children }: AnimationProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
