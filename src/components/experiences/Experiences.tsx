import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import ImageCarousel from "./Carousel";
import Reveal from "../common/Reveal";
import { ExternalIcon } from "../common/Icons";
import CC1 from "../../assets/cyberchallange/CC1.jpeg";
import CC2 from "../../assets/cyberchallange/CC2.jpeg";
import CC3 from "../../assets/cyberchallange/CC3.jpeg";
import BlockchainDev from "../../assets/experiences/BlockchainDev.jpg";
import CTI from "../../assets/experiences/cti.png";
import "./experiences.scss";

/*//////////////////////////////////////////////////////////////
                         EXPERIENCES OBJECTS
//////////////////////////////////////////////////////////////*/
interface Item {
  link?: string;
  id: number;
  tag: string;
  title: string;
  img: string[];
  desc: string;
}

const items: Item[] = [
  {
    id: 1,
    tag: "Now",
    title: "Cyber Threat Intelligence Analyst",
    img: [CTI],
    desc: "Currently working as a Cyber Security Consultant in a Cyber Threat Intelligence Team. I analyze and report data breaches, monitor hacker forum activity, and provide actionable intelligence to clients. My work involves leveraging Google SecOps, researching CVE exploitation trends, tracking threat actor TTPs, and mapping findings to the MITRE ATT&CK framework, enabling preemptive security.",
  },
  {
    id: 2,
    tag: "Competition",
    title: "CyberChallengeIT Finalist",
    img: [CC1, CC2, CC3],
    desc: "CyberChallenge.IT is the first cybersecurity training program for young talents between 16 and 24 years old, organized by the Cybersecurity National Lab. It is the main Italian initiative to identify, attract, recruit and place the next generation of cybersecurity professionals.",
    link: "https://www.cyberchallenge.it/",
  },
  {
    id: 3,
    tag: "01/2023 – 01/2024",
    title: "Blockchain Developer",
    img: [BlockchainDev],
    desc: "I have led private blockchain development projects using Geth, written and studied smart contracts in Solidity, and utilized technologies such as Node.js and Laravel (PHP). I have also worked extensively with Amazon AWS, including Amazon EC2 instances. Additionally, I developed the logic for a non-custodial crypto wallet supporting 5 different blockchains and built the related web application using React.js.",
  },
];

/**
 * Single experience: image (or carousel) + text, alternating sides on desktop.
 */
const Single = ({ item, index }: { item: Item; index: number }) => {
  const flip = index % 2 === 1;
  return (
    <li className={`xp__item${flip ? " xp__item--flip" : ""}`}>
      <span className="xp__dot" aria-hidden="true" />
      <Reveal className="xp__media" x={flip ? 60 : -60} y={0}>
        {item.img.length > 1 ? (
          <ImageCarousel images={item.img} />
        ) : (
          <img src={item.img[0]} alt={item.title} loading="lazy" decoding="async" />
        )}
      </Reveal>
      <Reveal className="xp__card" x={flip ? -60 : 60} y={0} delay={0.1}>
        <span className="xp__tag">{item.tag}</span>
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
        {item.link && (
          <a className="btn btn--ghost" href={item.link} target="_blank" rel="noopener noreferrer">
            See More <ExternalIcon />
          </a>
        )}
      </Reveal>
    </li>
  );
};

/**
 * Experiences.tsx -> vertical timeline whose spine draws itself while scrolling.
 */
const Experiences = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div className="section xp" ref={ref}>
      <div className="section__inner">
        <Reveal>
          <p className="eyebrow">Timeline</p>
          <h2 className="section-title">Experiences</h2>
        </Reveal>
        <div className="xp__wrap">
          <div className="xp__spine" aria-hidden="true">
            <motion.div className="xp__spine-fill" style={{ scaleY }} />
          </div>
          <ol className="xp__list">
            {items.map((item, i) => (
              <Single item={item} index={i} key={item.id} />
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default Experiences;
