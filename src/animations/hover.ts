import { Variants } from "framer-motion";

export const hoverElevate = (scale = 1.03, y = -8): Variants => {
  return {
    hover: {
      scale: scale,
      y: y,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 15,
      },
    },
    tap: {
      scale: 0.98,
      y: 0,
    },
  };
};

export const hoverGlow: Variants = {
  hover: {
    boxShadow: "0 0 25px rgba(99, 102, 241, 0.4)",
    borderColor: "rgba(99, 102, 241, 0.8)",
    transition: {
      duration: 0.3,
    },
  },
};
