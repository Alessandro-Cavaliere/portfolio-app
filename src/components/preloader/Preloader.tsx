import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { IS_IPFS } from "../../data/site";
import "./preloader.scss";

interface PreloaderProps {
  onComplete: () => void;
}

const DURATION = 2800;

/**
 * Preloader.tsx -> intro screen with spinning blocks and a progress bar.
 * It slides away (exit animation is handled by AnimatePresence in App).
 */
const Preloader = ({ onComplete }: PreloaderProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      setProgress(p * 100);
      if (p < 1) raf = requestAnimationFrame(tick);
      else onComplete();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="preloader__blocks" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <motion.svg
            key={i}
            viewBox="0 0 512 512"
            className="preloader__block"
            animate={{ rotate: [0, 360], scale: [1, 0.85, 1] }}
            transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity, delay: i * 0.18 }}
          >
            <polygon fill="#e0e0e0" points="34.29 384 34.3 128 256 256 256 512 34.29 384" />
            <polyline fill="#c0c0c0" points="34.29 128 256 0 477.7 128 256 256" />
            <polyline fill="#b0b0b0" points="256 256 477.71 128 477.71 384 256 512" />
          </motion.svg>
        ))}
      </div>

      <div className="preloader__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
        <span style={{ width: `${progress}%` }} />
      </div>

      <motion.p
        className="preloader__text"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        {IS_IPFS ? (
          <>
            My portfolio is hosted on <b>IPFS</b> and <b>ESN</b>, embracing decentralized hosting for a modern web
            experience!
          </>
        ) : (
          <>
            My portfolio is also hosted on <b>IPFS</b> and <b>ESN</b>, embracing decentralized hosting for a modern
            web experience!
          </>
        )}
      </motion.p>
      <span className="preloader__pct">{Math.round(progress)}%</span>
    </motion.div>
  );
};

export default Preloader;
