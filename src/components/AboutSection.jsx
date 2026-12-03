import { useState } from "react";
import { motion } from "framer-motion";
import { achievements, certificates, profile, projects } from "../data/portfolioConfig.js";
import Icon from "./Icon.jsx";

const stats = [
  { label: "Total Projects", value: projects.length, icon: "code", caption: "Ide yang jadi nyata" },
  { label: "Certificates", value: certificates.length, icon: "book", caption: "Semua dimulai dari belajar" },
  { label: "Awards", value: achievements.length, icon: "award", caption: "Satu pencapaian STEAM" },
];

function JourneyCard({ type, title, place, period, note }) {
  return <motion.article className="journey-card glass-panel" whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 250, damping: 20 }}>
    <div className={`journey-icon journey-icon-${type}`}><Icon name={type === "education" ? "book" : "code"} size={19} /></div>
    <span className="journey-period">{period}</span>
    <h3>{title}</h3><div className="journey-place">{place}</div><p>{note}</p>
  </motion.article>;
}

export default function AboutSection() {
  const [hoverPosition, setHoverPosition] = useState({ x: 0, y: 0 });
  const [isPortraitHovered, setIsPortraitHovered] = useState(false);
  const updateHoverPosition = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setHoverPosition({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
  };
  const revealMask = `radial-gradient(circle 90px at ${hoverPosition.x}px ${hoverPosition.y}px, black 40%, transparent 100%)`;

  return <section className="section-shell about-section" id="about">
    <div className="about-section-heading">
      <h2 className="reference-section-title">About Me</h2>
    </div>

    <div className="about-intro-grid">
      <div className="about-greeting">
        <h3>Hi, I’m<br /><span>{profile.name}</span></h3>
        <a className="about-contact-link" href="#contact">Hubungi Saya <Icon name="diagonal" size={15} /></a>
      </div>
      <div className="about-portrait-wrap">
        <div className="portrait-orbit orbit-a" /><div className="portrait-orbit orbit-b" />
        <div className="portrait-light" />
        <div
          className="about-photo-stack"
          onMouseEnter={(event) => { setIsPortraitHovered(true); updateHoverPosition(event); }}
          onMouseMove={updateHoverPosition}
          onMouseLeave={() => setIsPortraitHovered(false)}
        >
          <img className="about-portrait" src={profile.aboutPhoto} alt={`Foto profil ${profile.name}`} />
          <img
            className="about-hover-portrait"
            src={profile.hoverAvatar}
            alt=""
            aria-hidden="true"
            style={{
              maskImage: revealMask,
              WebkitMaskImage: revealMask,
              opacity: isPortraitHovered ? 1 : 0,
            }}
          />
        </div>
      </div>
      <div className="about-story">
        <p>{profile.aboutIntro} {profile.aboutDetails[0]}</p>
        {profile.aboutDetails.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <a className="about-project-link" href="#portfolio">Lihat Projek <Icon name="diagonal" size={15} /></a>
      </div>
    </div>

    <div className="journey-grid">
      <div className="journey-column"><h3 className="journey-column-title">Education</h3><JourneyCard type="education" {...profile.education} /></div>
      <div className="journey-column"><h3 className="journey-column-title">Experience</h3><JourneyCard type="experience" {...profile.experience} /></div>
    </div>

    <div className="stat-grid">
      {stats.map((stat, index) => <motion.article className="stat-card glass-panel" key={stat.label} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} whileHover={{ y: -6, borderColor: "rgba(91,157,255,.46)" }}>
        <div className="stat-card-top"><span className="stat-icon"><Icon name={stat.icon} size={18} /></span><span className="stat-index">0{index + 1}</span></div>
        <strong>{String(stat.value).padStart(2, "0")}</strong><span className="stat-label">{stat.label}</span><span className="stat-caption">{stat.caption}</span>
      </motion.article>)}
    </div>
  </section>;
}
