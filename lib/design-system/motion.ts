import type { Transition, Variants } from "framer-motion";

export const motionEase = [0.22, 1, 0.36, 1] as const;

export const motionDurations = {
  fast: 0.15,
  normal: 0.3,
  slow: 0.45,
} as const;

export const defaultTransition: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 26,
  mass: 0.8
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: defaultTransition },
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: defaultTransition },
};

export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: defaultTransition },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: motionDurations.normal, ease: motionEase },
  },
};

export const slideInRightVariants: Variants = {
  hidden: { opacity: 0, x: 24 },
  show: { opacity: 1, x: 0, transition: defaultTransition },
  exit: { opacity: 0, x: 24, transition: { duration: motionDurations.fast } },
};
