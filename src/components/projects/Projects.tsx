import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import Reveal from "../common/Reveal";
import { ExternalIcon } from "../common/Icons";
import zkpoex from "../../assets/projects/zkp.jpeg";
import pentest from "../../assets/projects/pentest.png";
import acmlogo from "../../assets/projects/acm.png";
import "./projects.scss";

/*//////////////////////////////////////////////////////////////
                         ITEM INTERFACE
//////////////////////////////////////////////////////////////*/
interface Item {
  paper?: string;
  link?: string;
  id: number;
  title: string;
  img: string;
  desc: string;
}

/*//////////////////////////////////////////////////////////////
                         PROJECT OBJECTS
//////////////////////////////////////////////////////////////*/
const items: Item[] = [
  {
    id: 1,
    title: "Zero-Knowledge of Exploit",
    img: zkpoex,
    desc: "My MSc thesis project: a Rust-based toolkit using Zero-Knowledge Proofs to prove Ethereum smart contract exploits without revealing details. Whitehat hackers submit cryptographic proofs for on-chain verification and automatic bounty payouts. It can be integrated into BugBounty platforms for seamless verification-to-payout workflows. I also wrote a scientific paper on this, peer-reviewed and accepted for the ACM SAC 2026 conference (March 23-27, 2026).",
    link: "https://github.com/ziemen4/zkpoex/",
    paper: "https://doi.org/10.1145/3748522.3779811"
  },
  {
    id: 2,
    title: "Modbus2Chain",
    img: "https://raw.githubusercontent.com/Alessandro-Cavaliere/Modbus2Chain/MC_BE_BC/app/assets/LogoProgetto.png",
    desc: "Combined project of the courses: IoT Security & Data Security, in the first year of the master's degree course in CyberSecurity. Modbus2Chain is an IoT project that uses the Modbus TCP protocol to acquire environmental data (hypothetical critical data) from sensors and send it securely to the blockchain via a TCP connection. This project was developed for both the Ethereum blockchain and HyperledgerFabric.",
    link: "https://github.com/Alessandro-Cavaliere/Modbus2ChainETH"
  },
  {
    id: 3,
    title: "bytethecookies-nfts",
    img: "https://raw.githubusercontent.com/Alessandro-Cavaliere/bytethecookies-nfts/main/assets/readmeImages/copertina.png",
    desc: "NFT collection for my CTF ByteTheCookies team. This project is an NFT project for the CTF group I am a part of. The goal is to create and (why not) trade non-fungible tokens (NFTs) within the group. Made for the meme ◕⩊◕",
    link: "https://github.com/Alessandro-Cavaliere/bytethecookies-nfts"
  },
  {
    id: 4,
    title: "FVAB_EmotionGait",
    img: "https://raw.githubusercontent.com/Alessandro-Cavaliere/FVAB_EmotionGait/main/readmePhotos/EmotionGait.png",
    desc: "Project for the exam of Fundamentals of Computer Vision and Biometrics in the first year of the master's degree in CyberSecurity. This project is an exploration of the use of Long Short-Term Memory (LSTM) networks for emotion recognition. The goal is to classify emotions based on video data, particularly focusing on poses and the way people in the videos move. The emotions we are trying to classify include happiness, sadness, anger, and neutral.",
    link: "https://github.com/Alessandro-Cavaliere/FVAB_EmotionGait"
  },
  {
    id: 5,
    title: "PT-Vulnerable-VM",
    img: pentest,
    desc: "Project for the exam of Penetration Testing & Ethical Hacking in the second year of the master's degree in CyberSecurity. The project consists of a Virtual Machine (VM), intentionally vulnerable (vulnerable by design), aimed at testing and improving users' cybersecurity skills. Given that penetration testing is a discipline requiring practical abilities, this VM offers a safe, practical platform to learn, test, and enhance cybersecurity skills while preparing users for real-world attack and defense scenarios.",
    link: "https://github.com/Alessandro-Cavaliere/PT-Vulnerable-VM"
  },
  {
    id: 6,
    title: "Decentralized Exchange - DEFI - Thesis Work",
    img: "https://repository-images.githubusercontent.com/597495554/f386a040-fe82-4a29-a5e9-b49da3c54c93",
    desc: "Decentralized Exchange (DEX) developed and structured on the Ethereum test network for the degree thesis project (Use of React for the creation of DeFi applications and interaction with smart-contracts in Solidity).",
    link: "https://github.com/Alessandro-Cavaliere/exchange-prototype-thesis-work"
  },
  {
    id: 7,
    title: "UnisaEAT",
    img: "https://raw.githubusercontent.com/UnisaEAT/UnisaEAT_ProjectFE/produzione/src/views/assets/logoUnisaEAT.png",
    desc: "The system created has the aim of simplifying and speeding up the functions of the UNISA canteen service, making them easier both for those who work there and for those who use them. Our goal was to create a system that allows for maximum automation as regards the entire management of the canteen card and meals. We want to speed up communication between the customer and ADISU staff, optimize the method of purchasing meals, facilitate the tasks of the canteen operator in the distribution of meals and facilitate the management functions of the entire service.",
    link: "https://github.com/UnisaEAT"
  }
];



/**
 * Single project card. On devices with a mouse it tilts in 3D following the pointer.
 */
const ProjectCard = ({ item, index }: { item: Item; index: number }) => {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 8);
    rx.set(-py * 8);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Reveal className="proj__cell" delay={(index % 3) * 0.08}>
      <motion.div
        className="proj__card"
        style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
        onPointerMove={onMove}
        onPointerLeave={reset}
      >
        <div className="proj__img">
          <img src={item.img} alt="" loading="lazy" decoding="async" />
          <span className="proj__num">{String(item.id).padStart(2, "0")}</span>
        </div>
        <div className="proj__body">
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
          <div className="proj__actions">
            {item.link && (
              <a className="btn btn--ghost" href={item.link} target="_blank" rel="noopener noreferrer">
                Open Project <ExternalIcon />
              </a>
            )}
            {item.paper && (
              <>
                <a className="btn btn--ghost btn--accent2" href={item.paper} target="_blank" rel="noopener noreferrer">
                  Paper <ExternalIcon />
                </a>
                <img src={acmlogo} alt="ACM SAC 2026" className="proj__acm" loading="lazy" />
              </>
            )}
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
};

/**
 * Projects.tsx -> responsive grid of featured works (1 / 2 / 3 columns).
 */
const Projects = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 70%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);

  return (
    <div className="section proj" ref={ref}>
      <motion.div className="proj__glow" style={{ y: glowY }} aria-hidden="true" />
      <div className="section__inner">
        <Reveal>
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">Featured Works</h2>
          <motion.div className="proj__bar" style={{ scaleX }} />
        </Reveal>
        <div className="proj__grid">
          {items.map((item, i) => (
            <ProjectCard item={item} index={i} key={item.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
