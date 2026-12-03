import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { achievements, certificates, projects, techStack } from "../data/portfolioConfig.js";
import Icon from "./Icon.jsx";

const tabs = [
  { label: "Projects", icon: "code" },
  { label: "Certificates", icon: "book" },
  { label: "Achievements", icon: "award" },
  { label: "Tech Stack", icon: "recycle" },
];

function ProjectCard({ project, onDetails, index }) {
  return <motion.article className="portfolio-card glass-panel" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} whileHover={{ y: -7 }}>
    <button className="project-preview-button" type="button" onClick={() => onDetails(project)} aria-label={`Buka detail ${project.title}`}>
      <img className="project-preview" src={project.image} alt={`Mockup visual ${project.title}`} loading="lazy" />
      <span className="preview-open"><Icon name="diagonal" size={16} /></span>
    </button>
    <div className="portfolio-card-body"><div className="portfolio-card-meta"><span>{project.category}</span><span>{project.year}</span></div><h3 className="portfolio-card-title">{project.title}</h3><p>{project.description}</p>
      <button className="details-button" type="button" onClick={() => onDetails(project)}>Details <Icon name="arrow" size={15}/></button>
    </div>
  </motion.article>;
}

function CertificatePanel() {
  return certificates.length ? <div className="portfolio-grid">{certificates.map((item, index) => <motion.article className="certificate-card glass-panel" key={item.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}><div className="certificate-stamp"><Icon name="book" size={24}/></div><span className="portfolio-card-meta">{item.year}</span><h3>{item.title}</h3><p>{item.issuer}</p></motion.article>)}</div> : <div className="empty-state glass-panel"><div className="empty-state-icon"><Icon name="book" size={24}/></div><span className="section-overline">CERTIFICATES</span><h3>Belum ada sertifikat yang dipajang.</h3><p>Nanti kartu sertifikat akan muncul di sini.</p></div>;
}

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState("Projects");
  const [selectedProject, setSelectedProject] = useState(null);

  return <section className="section-shell portfolio-section" id="portfolio">
    <div className="portfolio-heading-row"><h2 className="reference-section-title">Portfolio</h2></div>
    <div className="portfolio-tab-list" role="tablist" aria-label="Kategori portfolio">
      {tabs.map((tab) => <button key={tab.label} className={`portfolio-tab ${activeTab === tab.label ? "portfolio-tab-active" : ""}`} role="tab" type="button" aria-selected={activeTab === tab.label} onClick={() => { setActiveTab(tab.label); setSelectedProject(null); }}><Icon name={tab.icon} size={15}/>{tab.label}{tab.label === "Projects" && <span>{String(projects.length).padStart(2, "0")}</span>}</button>)}
    </div>
    <AnimatePresence mode="wait">
      {selectedProject ? <motion.div className="project-detail-view" key={`detail-${selectedProject.id}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -9 }} transition={{ duration: 0.3 }}>
        <button className="back-button" type="button" onClick={() => setSelectedProject(null)}><Icon name="arrow" size={16}/> Back to projects</button>
        <div className="detail-layout"><div className="detail-mockup glass-panel"><img src={selectedProject.image} alt={`Mockup ${selectedProject.title}`} /><span className="mockup-caption">PROJECT STUDY / {selectedProject.year}</span></div><div className="detail-copy"><span className="section-overline">{selectedProject.category} · {selectedProject.year}</span><h3>{selectedProject.title}</h3><p>{selectedProject.detail}</p><div className="detail-tech-heading">TECHNOLOGIES USED</div><div className="detail-tech-list">{selectedProject.technologies.map((tech) => <span key={tech}><Icon name="code" size={14}/>{tech}</span>)}</div><span className={`project-state detail-state ${selectedProject.status === "Selesai" ? "state-done" : "state-wip"}`}><i/>{selectedProject.status}</span></div></div>
      </motion.div> : <motion.div className="portfolio-tab-content" key={activeTab} role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.24 }}>
        {activeTab === "Projects" && <div className="portfolio-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onDetails={setSelectedProject}/>)}</div>}
        {activeTab === "Certificates" && <CertificatePanel/>}
        {activeTab === "Achievements" && <div className="achievement-grid">{achievements.map((item, index) => <motion.article className="achievement-card glass-panel" key={item.title} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} whileHover={{ y: -5 }}><div className="achievement-icon"><Icon name="award" size={23}/></div><span className="section-overline">{item.period}</span><h3>{item.title}</h3><p>{item.note}</p><span className="achievement-category">{item.category}</span><span className="achievement-glow"/></motion.article>)}</div>}
        {activeTab === "Tech Stack" && <><p className="techstack-intro">Teknologi yang sedang kupelajari dan pakai untuk bereksperimen.</p><div className="techstack-grid">{techStack.map((tech, index) => <motion.article className="techstack-card glass-panel" key={tech.name} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.04 }} whileHover={{ y: -5, borderColor: "rgba(69,194,231,.48)" }}><span className="techstack-symbol">{tech.symbol}</span><strong>{tech.name}</strong><span>{tech.group}</span></motion.article>)}</div></>}
      </motion.div>}
    </AnimatePresence>
  </section>;
}
