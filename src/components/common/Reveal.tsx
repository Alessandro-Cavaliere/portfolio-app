import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useMediaQuery } from "../../hooks/useMediaQuery";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
};

/** Fades + slides its children in the first time they enter the viewport. */
export default function Reveal({ children, delay = 0, y = 36, x = 0, className }: Props) {
  // sideways offsets only on wide screens: on phones they made the page wider than the viewport
  const wide = useMediaQuery("(min-width: 900px)");
  if (!wide && x !== 0) {
    y = y || 36;
    x = 0;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
