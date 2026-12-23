"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Triggers reveals slightly BEFORE the section enters the viewport, once only.
 * Caps movement <= 12px, duration <= 0.4s, stagger <= 0.05s.
 */
const REVEAL_VIEWPORT = {
  once: true,
  amount: "some" as const,
  margin: "80px 0px 80px 0px",
};

/**
 * Returns true only after client hydration when reduced motion is off.
 * This ensures SSR HTML (and no-JS environments) always start at opacity: 1.
 */
function useCanAnimate(): boolean {
  const shouldReduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted && !shouldReduceMotion;
}

export function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={shouldReduceMotion ? { scaleX: 0 } : { scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#168BFF] via-[#00D9FF] to-[#8EDBFF]"
    />
  );
}

/**
 * Transform-only hero micro-entrance (opacity stays 1 on first paint, <=280ms).
 * Keeps identical DOM structure across SSR and client hydration.
 */
export function HeroSlideIn({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { y: 10 }}
      animate={{ y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.28, delay: Math.min(delay, 0.1), ease: EDITORIAL_EASE }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TextRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function TextReveal({
  children,
  delay = 0,
  className,
}: TextRevealProps) {
  const canAnimate = useCanAnimate();

  return (
    <motion.div
      initial={false}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={REVEAL_VIEWPORT}
      animate={canAnimate ? undefined : { y: 0, opacity: 1 }}
      transition={
        canAnimate
          ? { duration: 0.36, delay: Math.min(delay, 0.1), ease: EDITORIAL_EASE }
          : { duration: 0 }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ImageReveal({
  children,
  delay = 0.04,
  className,
}: ImageRevealProps) {
  const canAnimate = useCanAnimate();

  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={
        canAnimate
          ? { duration: 0.38, delay: Math.min(delay, 0.08), ease: EDITORIAL_EASE }
          : { duration: 0 }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  y?: number;
  once?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  y = 12,
  once = true,
  className,
  ...rest
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const clampedY = Math.min(Math.max(y, 0), 12);

  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: "some", margin: "80px 0px 80px 0px" }}
      style={shouldReduceMotion ? undefined : { willChange: "transform" }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : {
              duration: 0.38,
              delay: Math.min(delay, 0.08),
              ease: EDITORIAL_EASE,
            }
      }
      data-reveal-y={clampedY}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.04,
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const clampedStagger = Math.min(staggerDelay, 0.05);

  return (
    <motion.div
      initial={false}
      whileInView="visible"
      viewport={REVEAL_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : clampedStagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: { opacity: 1, y: shouldReduceMotion ? 0 : 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.36, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
