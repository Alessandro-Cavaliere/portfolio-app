import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import acPhoto from "../../assets/ac.png";
import linkedin from "../../assets/socials/linkedin.png";
import x from "../../assets/socials/x.svg";
import github from "../../assets/socials/github.svg";
import { NAV_ITEMS, SITE } from "../../data/site";
import { useActiveSection } from "../../hooks/useActiveSection";
import { DownloadIcon } from "../common/Icons";
import MobileMenu from "../mobilemenu/MobileMenu";
import "./navbar.scss";

const ids = NAV_ITEMS.map((i) => i.id);

/**
 * Navbar.tsx -> fixed, glassy header with scroll-spy. On small screens the links
 * move into a full-screen menu (MobileMenu).
 */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`navbar${scrolled ? " navbar--scrolled" : ""}`}
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="navbar__inner">
          <a href="#Homepage" className="navbar__brand" aria-label="Home">
            <img src={acPhoto} alt="" width={40} height={40} />
            <span>{SITE.name}</span>
          </a>

          <nav className="navbar__links" aria-label="Main">
            {NAV_ITEMS.filter((i) => i.id !== "Homepage").map((item) => (
              <a key={item.id} href={`#${item.id}`} className={active === item.id ? "is-active" : ""}>
                {active === item.id && <motion.span layoutId="nav-pill" className="navbar__pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="navbar__label">{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <div className="navbar__social">
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <img src={linkedin} alt="" width={22} height={22} />
              </a>
              <a href={SITE.x} target="_blank" rel="noopener noreferrer" aria-label="X">
                <img src={x} alt="" width={22} height={22} />
              </a>
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <img src={github} alt="" width={22} height={22} />
              </a>
            </div>
            <a className="btn btn--primary navbar__cv" href={SITE.cvUrl} download={SITE.cvFileName}>
              <DownloadIcon /> CV
            </a>
            <button
              type="button"
              className="navbar__burger"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <motion.path
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  animate={open ? { d: "M 5 5 L 19 19" } : { d: "M 4 7 L 20 7" }}
                />
                <motion.path
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  d="M 4 12 L 20 12"
                  animate={{ opacity: open ? 0 : 1 }}
                />
                <motion.path
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  animate={open ? { d: "M 5 19 L 19 5" } : { d: "M 4 17 L 20 17" }}
                />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu active={active} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
};

export default Navbar;
