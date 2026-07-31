import { Variants } from "framer-motion";

export const slideIn = (direction: "up" | "down" | "left" | "right", type: "tween" | "spring" | "inertia" = "tween", delay = 0, duration = 0.5): Variants => {
  return {
    hidden: {
      x: direction === "left" ? "-100%" : direction === "right" ? "100%" : 0,
      y: direction === "up" ? "100%" : direction === "down" ? "-100%" : 0,
    },
    show: {
      x: 0,
      y: 0,
      transition: {
        type: type,
        delay: delay,
        duration: duration,
        ease: [0.25, 0.25, 0.25, 0.75],
      },
    },
  };
};

export const slideDrawer: Variants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: {
      type: "spring",
      damping: 24,
      stiffness: 180,
    },
  },
  exit: {
    x: "100%",
    transition: {
      type: "tween",
      duration: 0.25,
      ease: "easeInOut",
    },
  },
};
