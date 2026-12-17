import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import "../common/common.scss";

/**
 * Cursor.tsx -> soft ring following the mouse. Uses motion values (no React
 * re-render per mouse move) and grows over interactive elements.
 * It is only displayed on devices with a fine pointer (CSS), never on touch.
 */
const Cursor = () => {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setActive(!!t?.closest("a, button, input, textarea, [data-cursor]"));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return <motion.div className={`cursor-ring${active ? " is-active" : ""}`} style={{ x: sx, y: sy }} aria-hidden="true" />;
};

export default Cursor;
