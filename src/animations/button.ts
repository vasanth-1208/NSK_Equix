import { Variants } from "framer-motion";

export const buttonMotion: Variants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.05,
    boxShadow: "0px 0px 15px rgba(99, 102, 241, 0.5)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10,
    },
  },
  tap: {
    scale: 0.95,
  },
};
