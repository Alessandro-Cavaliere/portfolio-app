// App.tsx
import { useCallback, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import "./app.scss";
import Navbar from "./components/navbar/Navbar";
import Cursor from "./components/cursor/Cursor";
import Hero from "./components/hero/Hero";
import Parallax from "./components/parallax/Parallax";
import Projects from "./components/projects/Projects";
import Contact from "./components/contact/Contact";
import Experiences from "./components/experiences/Experiences";
import Preloader from "./components/preloader/Preloader";
import TeamComponent from "./components/ctf-team/TeamComponent";
import Ipfs from "./components/ipfs/Ipfs";
import ScrollProgress from "./components/common/ScrollProgress";
import SectionDivider from "./components/common/SectionDivider";

const SEEN_KEY = "portfolio:intro-seen";

/**
 * App.tsx component -> main component of the application that renders all the other components
 * @returns JSX.Element that represents the main component of the application
 */
function App() {
  // The intro is shown once per browser session
  const [loading, setLoading] = useState(() => {
    try {
      return sessionStorage.getItem(SEEN_KEY) !== "1";
    } catch {
      return true;
    }
  });

  const handleLoadingComplete = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* storage unavailable: ignore */
    }
    setLoading(false);
  }, []);

  return (
    // reducedMotion="user": transforms are disabled for people who asked for less motion
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Preloader key="preloader" onComplete={handleLoadingComplete} />}</AnimatePresence>

      {!loading && (
        <div className="app-content">
          <ScrollProgress />
          <Cursor />
          <Navbar />

          <main>
            <section id="Homepage">
              <Hero />
            </section>

            <SectionDivider />
            <section id="Experiences">
              <Parallax type="experiences" />
              <Experiences />
            </section>

            <SectionDivider flip />
            <section id="Projects">
              <Parallax type="projects" />
              <Projects />
            </section>

            <SectionDivider />
            <section id="ByteTheCookies">
              <TeamComponent />
            </section>

            <SectionDivider flip />
            <section id="IPFS">
              <Ipfs />
            </section>

            <SectionDivider />
            <section id="Contact">
              <Contact />
            </section>
          </main>

          <footer>
            <p className="copyright">Copyright © 2026 All copyrights reserved to Alessandro Cavaliere</p>
          </footer>
        </div>
      )}
    </MotionConfig>
  );
}

export default App;
