import { motion } from "framer-motion";
import ctfteamvideo from "../../assets/ctfteam/ctfteam.mp4";
import cookie from "../../assets/ctfteam/cookie.png?w=240;480&format=avif;webp;png&as=picture";
import Reveal from "../common/Reveal";
import { ExternalIcon } from "../common/Icons";
import "./TeamComponent.scss";

/**
 * TeamComponent.tsx -> presents the ByteTheCookies CTF team (logo + looping video).
 */
const TeamComponent = () => {
  return (
    <div className="section team">
      <div className="section__inner team__inner">
        <Reveal className="team__text">
          <p className="eyebrow">CTF</p>
          <h2 className="section-title">Meet my Team</h2>
          <p className="team__p">
            <strong>ByteTheCookies (BTC)</strong> is a passionate CTF team formed by students from the University of
            Salerno after participating in the <strong>CyberChallengeIT 2024</strong>. Our mission is to push the
            boundaries of our skills and knowledge in the ever-evolving field of IT security. We thrive on solving
            complex challenges, learning from each other, and staying ahead of the curve in cybersecurity. Whether
            it’s cryptography, reverse engineering, web exploitation, or any other domain, we are committed to
            continuous growth and excellence.
          </p>
          <a className="btn btn--primary" href="https://bytethecookies.github.io/" target="_blank" rel="noopener noreferrer">
            View ByteTheCookies Website <ExternalIcon />
          </a>
        </Reveal>

        <Reveal className="team__media" delay={0.15} x={60} y={0}>
          <motion.div
            className="team__logo"
            animate={{ rotate: [-4, 4, -4] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <picture>
              {Object.entries(cookie.sources).map(([format, srcset]) => (
                <source key={format} type={`image/${format}`} srcSet={srcset} sizes="120px" />
              ))}
              <img src={cookie.img.src} width={cookie.img.w} height={cookie.img.h} alt="ByteTheCookies logo" loading="lazy" decoding="async" />
            </picture>
          </motion.div>
          <video className="team__video" src={ctfteamvideo} autoPlay loop muted playsInline preload="metadata" />
        </Reveal>
      </div>
    </div>
  );
};

export default TeamComponent;
