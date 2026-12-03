import { Component, Suspense, lazy, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/portfolioConfig.js";
import Icon from "./Icon.jsx";
import LanyardFallback from "./LanyardFallback.jsx";

const Lanyard = lazy(() => import("./Lanyard.jsx"));

class LanyardErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error) { console.error("Lanyard gagal dirender:", error); }
  render() {
    if (this.state.error) return <div className="lanyard-error-state" role="alert"><LanyardFallback/><p>3D tidak tersedia · {this.state.error.message || "Kartu ditampilkan dalam mode ringan."}</p></div>;
    return this.props.children;
  }
}

function SocialRow() {
  return <div className="hero-socials" aria-label="Social media">
    <span className="hero-socials-label">FIND ME</span>
    {profile.socials.map((social) => social.url ? <a key={social.label} href={social.url} target="_blank" rel="noreferrer" aria-label={social.label}><Icon name={social.icon} size={17}/></a> : <span key={social.label} className="hero-social-empty" aria-label={`${social.label} belum diatur`} title={`${social.label} belum diatur`}><Icon name={social.icon} size={17}/></span>)}
  </div>;
}

export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");

  useEffect(() => {
    if (reduceMotion) { setTypedRole(profile.roles[roleIndex]); return undefined; }
    const phrase = profile.roles[roleIndex];
    let position = 0;
    let deleting = false;
    let timer;
    const tick = () => {
      if (!deleting) {
        position += 1;
        setTypedRole(phrase.slice(0, position));
        if (position >= phrase.length) { deleting = true; timer = window.setTimeout(tick, 1450); return; }
        timer = window.setTimeout(tick, 62);
        return;
      }
      position -= 1;
      setTypedRole(phrase.slice(0, position));
      if (position <= 0) { setRoleIndex((current) => (current + 1) % profile.roles.length); return; }
      timer = window.setTimeout(tick, 30);
    };
    timer = window.setTimeout(tick, 300);
    return () => window.clearTimeout(timer);
  }, [reduceMotion, roleIndex]);

  return <section className="hero-section section-shell" id="home">
    <div className="hero-copy">
      <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>Welcome to<br/><span className="hero-title-gradient">My Portfolio</span></motion.h1>
      <motion.div className="hero-typing-line" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}><span className="typing-sign" aria-hidden="true"/><span className="typing-role">{typedRole}</span><i className="typing-caret"/></motion.div>
      <motion.p className="hero-description" initial={reduceMotion ? false : { opacity: 0, y: 13 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.32 }}>{profile.intro}</motion.p>
      <motion.div className="hero-cta-row" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.46 }}><a className="button-primary" href="#portfolio">Lihat Projek <Icon name="diagonal" size={16}/></a><a className="button-secondary" href="#contact">Hubungi Saya</a></motion.div>
      <motion.div initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}><SocialRow/></motion.div>
    </div>
    <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: 0.94, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
      <LanyardErrorBoundary><Suspense fallback={<LanyardFallback/>}><Lanyard/></Suspense></LanyardErrorBoundary>
    </motion.div>
  </section>;
}
