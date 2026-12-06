"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

interface ContainerScrollProps {
  titleComponent: ReactNode;
  children: ReactNode;
  className?: string;
}

interface HeaderProps {
  translate: MotionValue<number>;
  titleComponent: ReactNode;
}

interface CardProps {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  children: ReactNode;
}

export function ContainerScroll({
  titleComponent,
  children,
  className,
}: ContainerScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const [isMobile, setIsMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [20, 0]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : isMobile ? [0.7, 0.9] : [1.05, 1]
  );
  const translate = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -100]
  );

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ perspective: "1000px" }}
    >
      <Header translate={translate} titleComponent={titleComponent} />
      <Card rotate={rotate} scale={scale}>
        {children}
      </Card>
    </div>
  );
}

function Header({ translate, titleComponent }: HeaderProps) {
  return (
    <motion.div style={{ translateY: translate }}>{titleComponent}</motion.div>
  );
}

function Card({ rotate, scale, children }: CardProps) {
  return (
    <motion.div style={{ rotateX: rotate, scale }}>{children}</motion.div>
  );
}
