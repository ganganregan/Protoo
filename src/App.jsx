import { useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import AboutSection from "./components/AboutSection.jsx";
import ContactGuestbook from "./components/ContactGuestbook.jsx";
import CosmicBackground from "./components/CosmicBackground.jsx";
import Footer from "./components/Footer.jsx";
import HeroSection from "./components/HeroSection.jsx";
import Icon from "./components/Icon.jsx";
import MusicSection from "./components/MusicSection.jsx";
import Navbar from "./components/Navbar.jsx";
import PortfolioSection from "./components/PortfolioSection.jsx";
import Preloader from "./components/Preloader.jsx";
import useAmbientAudio from "./hooks/useAmbientAudio.js";

export default function App() {
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState("");
  const reduceMotion = useReducedMotion();
  const audio = useAmbientAudio();
  const finishLoading = useCallback(() => setReady(true), []);
  const showToast = useCallback((message) => setToast(message), []);

  return <>
    <AnimatePresence>{!ready && <Preloader onFinish={finishLoading}/>}</AnimatePresence>
    <div className={`app-shell ${ready ? "app-ready" : "app-loading"}`}>
      <CosmicBackground/>
      <Navbar audioOn={audio.isPlaying} onAudioToggle={audio.toggle}/>
      <main>
        <HeroSection/>
        <AboutSection/>
        <MusicSection onToast={showToast}/>
        <PortfolioSection/>
        <ContactGuestbook onToast={showToast}/>
      </main>
      <Footer/>
    </div>
    <AnimatePresence>{toast && <motion.div className="app-toast" role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: reduceMotion ? 0 : 0.22 }}><Icon name="star" size={16}/>{toast}<button type="button" onClick={() => setToast("")} aria-label="Tutup pesan"><Icon name="close" size={14}/></button></motion.div>}</AnimatePresence>
  </>;
}
