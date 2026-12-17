import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { IS_IPFS, SITE } from "../../data/site";
import Reveal from "../common/Reveal";
import { CubeIcon, ExternalIcon, GlobeIcon, ShieldIcon } from "../common/Icons";
import "./ipfs.scss";

/*//////////////////////////////////////////////////////////////
                  ILLUSTRATIVE DATA GENERATORS
  (purely visual: these are NOT real hashes or real CIDs)
//////////////////////////////////////////////////////////////*/
const HEX = "0123456789abcdef";
const B32 = "abcdefghijklmnopqrstuvwxyz234567";
const rnd = (alphabet: string, n: number) =>
  Array.from({ length: n }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");

interface Block {
  height: number;
  cid: string;
  prev: string;
  nonce: number;
}

const makeBlock = (height: number, prev: string): Block => ({
  height,
  cid: `bafy${rnd(B32, 10)}`,
  prev,
  nonce: Math.floor(Math.random() * 99999),
});

const VISIBLE = 4;

const initialChain = (): Block[] => {
  const out: Block[] = [];
  let prev = rnd(HEX, 8);
  for (let i = 0; i < VISIBLE; i++) {
    const b = makeBlock(1024 + i, prev);
    out.push(b);
    prev = b.cid.slice(4, 12);
  }
  return out;
};

/*//////////////////////////////////////////////////////////////
                        CHAIN VISUAL
//////////////////////////////////////////////////////////////*/
const Chain = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [chain, setChain] = useState<Block[]>(initialChain);
  const [mining, setMining] = useState(false);

  useEffect(() => {
    if (!inView || reduce) return;
    let t2: ReturnType<typeof setTimeout>;
    const t1 = setInterval(() => {
      setMining(true);
      t2 = setTimeout(() => {
        setChain((c) => {
          const last = c[c.length - 1];
          return [...c.slice(-(VISIBLE - 1)), makeBlock(last.height + 1, last.cid.slice(4, 12))];
        });
        setMining(false);
      }, 1100);
    }, 3600);
    return () => {
      clearInterval(t1);
      clearTimeout(t2);
    };
  }, [inView, reduce]);

  return (
    <div className="chain" ref={ref} aria-label="Illustration of a chain of content-addressed blocks">
      <div className="chain__track">
        <AnimatePresence initial={false} mode="popLayout">
          {chain.map((b) => (
            <motion.div
              key={b.height}
              layout
              className="chain__item"
              initial={{ opacity: 0, scale: 0.6, x: 80 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.6, x: -80 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
            >
              <div className="block">
                <div className="block__head">
                  <CubeIcon />
                  <span>Block #{b.height}</span>
                </div>
                <dl>
                  <div>
                    <dt>CID</dt>
                    <dd>{b.cid}…</dd>
                  </div>
                  <div>
                    <dt>prev</dt>
                    <dd>0x{b.prev}</dd>
                  </div>
                  <div>
                    <dt>nonce</dt>
                    <dd>{b.nonce}</dd>
                  </div>
                </dl>
              </div>
              <span className="chain__link" aria-hidden="true">
                <i />
              </span>
            </motion.div>
          ))}
          <motion.div
            key="pending"
            layout
            className={`chain__item chain__item--pending${mining ? " is-mining" : ""}`}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
          >
            <div className="block block--pending">
              <div className="block__head">
                <CubeIcon />
                <span>{mining ? "Pinning…" : "Next block"}</span>
              </div>
              <div className="block__loader" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="chain__note">Illustrative simulation: hashes are random and for visual purposes only.</p>
    </div>
  );
};

/*//////////////////////////////////////////////////////////////
                       PEER-TO-PEER NETWORK
//////////////////////////////////////////////////////////////*/
const Network = () => {
  const reduce = useReducedMotion();
  const peers = useMemo(() => {
    const count = 9;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? 150 : 118;
      return { x: 200 + Math.cos(angle) * r * 1.15, y: 160 + Math.sin(angle) * r * 0.88, d: i * 0.45 };
    });
  }, []);

  return (
    <svg className="net" viewBox="0 0 400 320" role="img" aria-label="Peer-to-peer network of IPFS nodes">
      <defs>
        <radialGradient id="ipfs-core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#2aa8ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#2aa8ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* mesh between neighbours */}
      {peers.map((p, i) => {
        const n = peers[(i + 1) % peers.length];
        return <line key={`m${i}`} x1={p.x} y1={p.y} x2={n.x} y2={n.y} className="net__mesh" />;
      })}

      {/* spokes + data packets */}
      {peers.map((p, i) => (
        <g key={i}>
          <line x1={200} y1={160} x2={p.x} y2={p.y} className="net__spoke" />
          {!reduce && (
            <motion.circle
              r={3}
              className="net__packet"
              animate={{ cx: [p.x, 200], cy: [p.y, 160], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: p.d, ease: "easeInOut", repeatDelay: 1.2 }}
            />
          )}
          <motion.circle
            cx={p.x}
            cy={p.y}
            r={7}
            className="net__peer"
            animate={reduce ? undefined : { r: [6, 8, 6] }}
            transition={{ duration: 3, repeat: Infinity, delay: p.d }}
          />
        </g>
      ))}

      {/* central node */}
      <circle cx={200} cy={160} r={64} fill="url(#ipfs-core)" />
      <motion.circle
        cx={200}
        cy={160}
        r={30}
        className="net__ring"
        animate={reduce ? undefined : { r: [30, 44], opacity: [0.8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
      />
      <circle cx={200} cy={160} r={26} className="net__core" />
      <text x={200} y={164} textAnchor="middle" className="net__label">
        .eth
      </text>
    </svg>
  );
};

/*//////////////////////////////////////////////////////////////
                           SECTION
//////////////////////////////////////////////////////////////*/
const features = [
  {
    Icon: CubeIcon,
    title: "Content-addressed",
    text: "Every file is identified by a CID derived from its content: change a byte and the address changes. Blocks link to each other like a chain.",
  },
  {
    Icon: GlobeIcon,
    title: "Distributed",
    text: "The site lives on a peer-to-peer network of IPFS nodes instead of a single server, so there is no single point of failure.",
  },
  {
    Icon: ShieldIcon,
    title: "Censorship-resistant",
    text: `The ENS name ${SITE.ensName} points to the content hash, and the eth.limo gateway lets any browser open it.`,
  },
];

/**
 * Ipfs.tsx -> explains (and shows) the decentralised, censorship-resistant version
 * of this portfolio, with a link to it.
 */
const Ipfs = () => {
  return (
    <div className="section ipfs">
      <div className="ipfs__bg" aria-hidden="true" />
      <div className="section__inner">
        <Reveal className="ipfs__head">
          <p className="eyebrow">Web3</p>
          <h2 className="section-title">
            {IS_IPFS ? (
              <>
                You are browsing the <span className="gradient-text">IPFS</span> <br />
                censorship-resistant version
              </>
            ) : (
              <>
                Also on <span className="gradient-text">IPFS</span>, <br />
                censorship-resistant
              </>
            )}
          </h2>
          <p className="ipfs__lead">
            {IS_IPFS
              ? "This copy of the portfolio is served by the decentralised web. No server to take down, no account to suspend: just content, addressed by what it is."
              : "This portfolio has a twin that lives on the decentralised web. No servers to take down, no accounts to suspend: just content, addressed by what it is."}
          </p>
          <div className="ipfs__cta">
            {!IS_IPFS && (
              <a className="btn btn--primary" href={SITE.ipfsUrl} target="_blank" rel="noopener noreferrer">
                Open the IPFS version <ExternalIcon />
              </a>
            )}
            <code className="ipfs__ens">
              <span className="ipfs__dot" /> {SITE.ensName}
            </code>
          </div>
        </Reveal>

        <div className="ipfs__visual">
          <Reveal className="ipfs__net" x={-40} y={0}>
            <Network />
          </Reveal>
          <Reveal className="ipfs__chain" x={40} y={0} delay={0.1}>
            <Chain />
          </Reveal>
        </div>

        <ul className="ipfs__features">
          {features.map(({ Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.1} className="feature">
                <span className="feature__icon">
                  <Icon />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Ipfs;
