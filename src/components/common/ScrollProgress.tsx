import { motion, useScroll, useSpring } from "framer-motion";
import "./common.scss";

/** Thin gradient bar at the top showing how far down the page you are. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.2 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}
