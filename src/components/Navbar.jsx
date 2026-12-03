import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Icon from "./Icon.jsx";

const items = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ audioOn, onAudioToggle }) {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = items.map((item) => document.querySelector(item.href)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.15, 0.35, 0.6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return <motion.header className="floating-nav" initial={{ x: "-50%", y: -32, opacity: 0 }} animate={{ x: "-50%", y: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}>
    <nav className="nav-links" aria-label="Navigasi utama">
      {items.map((item) => <a key={item.href} href={item.href} className={activeSection === item.href.slice(1) ? "nav-link-active" : ""} aria-current={activeSection === item.href.slice(1) ? "location" : undefined}>{item.label}</a>)}
    </nav>
    <span className="nav-divider" aria-hidden="true" />
    <button className={`nav-audio-button ${audioOn ? "is-on" : ""}`} type="button" onClick={onAudioToggle} aria-label={audioOn ? "Jeda musik" : "Putar musik"} aria-pressed={audioOn}>
      <Icon name={audioOn ? "volume" : "volumeOff"} size={17} />
    </button>
  </motion.header>;
}
