import { useCallback, useMemo, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import type { Engine } from "tsparticles-engine";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import "./parallax.scss";

const TITLES: Record<string, { eyebrow: string; title: string }> = {
  experiences: { eyebrow: "Career", title: "My Experiences" },
  projects: { eyebrow: "Portfolio", title: "My Projects" },
};

/**
 * Parallax.tsx -> banner that opens a section: an interactive particle network
 * with a title that drifts at a different speed than the background.
 */
const Parallax = ({ type }: { type: "experiences" | "projects" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const canHover = useMediaQuery("(hover: hover)");

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: "transparent" } },
      fpsLimit: 60,
      interactivity: {
        events: { onHover: { enable: canHover, mode: "repulse" }, resize: true },
        modes: { repulse: { distance: 160, duration: 0.4 } },
      },
      particles: {
        color: { value: "#7cc4f0" },
        links: { color: "#7cc4f0", distance: 140, enable: true, opacity: 0.35, width: 1 },
        move: { enable: true, speed: 1.2, outModes: { default: "bounce" as const } },
        number: { density: { enable: true, area: 900 }, value: isDesktop ? 55 : 24 },
        opacity: { value: 0.5 },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 3 } },
      },
      detectRetina: true,
    }),
    [canHover, isDesktop]
  );

  const t = TITLES[type];

  return (
    <div className="parallax" ref={ref}>
      <motion.div className="parallax__bg" style={{ y: yBg }}>
        <Particles id={`tsparticles-${type}`} init={particlesInit} options={options} />
      </motion.div>
      <motion.div className="parallax__title" style={{ y: yText, opacity }}>
        <span className="eyebrow">{t.eyebrow}</span>
        <h2 className="gradient-text">{t.title}</h2>
      </motion.div>
    </div>
  );
};

export default Parallax;
