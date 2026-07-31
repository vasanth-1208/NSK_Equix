import { Variants } from "framer-motion";

export const hoverElevate = (scale = 1.025, y = -6): Variants => {
  return {
    hover: {
      scale: scale,
      y: y,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 16,
      },
    },
    tap: {
      scale: 0.98,
      y: 0,
    },
  };
};

export const hoverScale: Variants = {
  hover: {
    scale: 1.05,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 12,
    },
  },
  tap: {
    scale: 0.96,
  },
};
