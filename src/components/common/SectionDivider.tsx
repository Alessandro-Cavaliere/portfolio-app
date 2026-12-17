import { useId } from "react";
import { motion } from "framer-motion";
import "./common.scss";

/**
 * Animated transition placed between sections: a glowing line that draws itself
 * with a "block" that slots into place, hinting at the chain theme.
 */
export default function SectionDivider({ flip = false }: { flip?: boolean }) {
  const gid = `dg-${useId().replace(/:/g, "")}`;
  return (
    <div className={`divider${flip ? " divider--flip" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="divider__wave">
        <defs>
          <linearGradient id={gid} x1="0" x2="1">
            <stop offset="0" stopColor="#0076b6" stopOpacity="0" />
            <stop offset="0.5" stopColor="#2aa8ff" />
            <stop offset="1" stopColor="#ff9f1c" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0 40 C 200 0, 400 80, 600 40 S 1000 0, 1200 40"
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
      </svg>
      <motion.span
        className="divider__block"
        initial={{ scale: 0, rotate: -90, opacity: 0 }}
        whileInView={{ scale: 1, rotate: 45, opacity: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ delay: 0.5, type: "spring", stiffness: 180, damping: 14 }}
      />
    </div>
  );
}
