import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import me from "../../assets/me.png?w=400;800;1200&format=avif;webp;png&as=picture";
import mouseScroll from "../../assets/mouse_scroll.png";
import { IS_IPFS, SITE } from "../../data/site";
import { DownloadIcon, GlobeIcon } from "../common/Icons";
import "./hero.scss";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const rise = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

const chips = [
  { label: "Blockchain", className: "chip--a", delay: 0 },
  { label: "Threat Hunting", className: "chip--b", delay: 0.6 },
  { label: "TTP & IOC Analysis", className: "chip--c", delay: 1.1 },
  { label: "Threat Modeling", className: "chip--d", delay: 1.6 },
];

/**
 * Hero.tsx -> first screen: headline, call-to-actions (CV + IPFS) and my photo.
 * The photo is served as AVIF/WebP with a PNG fallback (generated at build time).
 */
const Hero = () => {
  // 3D tilt + light that follows the pointer (mouse only; touch devices keep it still)
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotY = useSpring(useTransform(px, [0, 1], [-10, 10]), { stiffness: 150, damping: 18 });
  const rotX = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 150, damping: 18 });
  const shine = useTransform([px, py], ([x, y]) => `radial-gradient(circle at ${(x as number) * 100}% ${(y as number) * 100}%, rgba(255,255,255,0.22), transparent 45%)`);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__grid" />
        <div className="hero__marquee">
          <div className="hero__marquee-track">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>Web2 &amp; Web3 Security</span>
            ))}
          </div>
        </div>
      </div>

      <div className="hero__inner">
        <motion.div className="hero__text" variants={container} initial="hidden" animate="show">
          <motion.p variants={rise} className="eyebrow">
            Hello, I'm
          </motion.p>
          <motion.h2 variants={rise} className="hero__name">
            {SITE.name}
          </motion.h2>
          <motion.h1 variants={rise} className="hero__title">
            Blockchain Developer <span className="hero__amp">&amp;</span>
            <br />
            <span className="gradient-text">Cyber Threat Intelligence</span> Analyst
          </motion.h1>

          <motion.div variants={rise} className="hero__cta">
            <a className="btn btn--primary" href={SITE.cvUrl} download={SITE.cvFileName}>
              <DownloadIcon /> Download CV
            </a>
            {!IS_IPFS && (
              <a className="btn btn--ghost btn--accent2" href={SITE.ipfsUrl} target="_blank" rel="noopener noreferrer">
                <GlobeIcon /> Censorship-resistant version
              </a>
            )}
          </motion.div>

          <motion.a variants={rise} href="#Experiences" className="hero__scroll" aria-label="Scroll down">
            <motion.img
              src={mouseScroll}
              alt=""
              width={28}
              height={28}
              animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.a>
        </motion.div>

        <motion.div
          className="hero__photo"
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          <div className="hero__ring" aria-hidden="true" />
          <motion.div className="hero__tilt" style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1000 }}>
          <picture>
            {Object.entries(me.sources).map(([format, srcset]) => (
              <source key={format} type={`image/${format}`} srcSet={srcset} sizes="(min-width: 900px) 480px, 80vw" />
            ))}
            <img
              src={me.img.src}
              width={me.img.w}
              height={me.img.h}
              alt="Alessandro Cavaliere, portrait"
              decoding="async"
            />
          </picture>
          <motion.div className="hero__shine" style={{ backgroundImage: shine }} aria-hidden="true" />
          </motion.div>
          {chips.map((c) => (
            <motion.span
              key={c.label}
              className={`chip ${c.className}`}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: c.delay }}
            >
              {c.label}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
