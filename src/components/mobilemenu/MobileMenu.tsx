import { useEffect } from "react";
import { motion } from "framer-motion";
import { NAV_ITEMS, SITE } from "../../data/site";
import { DownloadIcon, GlobeIcon } from "../common/Icons";
import "./mobilemenu.scss";

type Props = { active: string; onClose: () => void };

const list = {
  open: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
  closed: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};
const item = {
  open: { y: 0, opacity: 1 },
  closed: { y: 40, opacity: 0 },
};

/** Full-screen overlay menu used below the `md` breakpoint. */
export default function MobileMenu({ active, onClose }: Props) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="mobilemenu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      initial={{ clipPath: "circle(0px at calc(100% - 40px) 36px)" }}
      animate={{ clipPath: "circle(150% at calc(100% - 40px) 36px)" }}
      exit={{ clipPath: "circle(0px at calc(100% - 40px) 36px)", transition: { duration: 0.4 } }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.nav className="mobilemenu__links" variants={list} initial="closed" animate="open" exit="closed">
        {NAV_ITEMS.map((n, i) => (
          <motion.a
            key={n.id}
            href={`#${n.id}`}
            variants={item}
            onClick={onClose}
            className={active === n.id ? "is-active" : ""}
          >
            <small>{String(i + 1).padStart(2, "0")}</small>
            {n.label}
          </motion.a>
        ))}
      </motion.nav>

      <motion.div className="mobilemenu__footer" variants={list} initial="closed" animate="open" exit="closed">
        <motion.a variants={item} className="btn btn--primary" href={SITE.cvUrl} download={SITE.cvFileName}>
          <DownloadIcon /> Download CV
        </motion.a>
        <motion.a variants={item} className="btn btn--ghost" href={SITE.ipfsUrl} target="_blank" rel="noopener noreferrer">
          <GlobeIcon /> IPFS version
        </motion.a>
      </motion.div>
    </motion.div>
  );
}
