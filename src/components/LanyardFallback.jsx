import { motion } from "framer-motion";
import { profile } from "../data/portfolioConfig.js";

function avatarFallback(name) {
  const initials = name.trim().split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "ID";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#3b82f6"/><stop offset="1" stop-color="#0f172a"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><circle cx="100" cy="76" r="42" fill="#9dbdff" opacity=".55"/><path d="M24 200c7-48 32-72 76-72s69 24 76 72" fill="#829dca" opacity=".65"/><text x="100" y="184" fill="white" text-anchor="middle" font-family="Arial" font-size="24" font-weight="700">${initials}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export default function LanyardFallback() {
  const label = profile.lanyardBandText || "DEVELOPER  •  PORTFOLIO  •  ";
  return <div className="lanyard-fallback-scene" role="img" aria-label="Kartu ID portofolio">
    <div className="fallback-hanger">
      <div className="fallback-strap" style={{ width: 46, display: "grid", placeItems: "center", overflow: "hidden", borderColor: "rgba(255,255,255,.22)", background: "#090d16" }}><span style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", color: "#f8fafc", fontSize: 8, fontWeight: 700, letterSpacing: ".08em", whiteSpace: "nowrap" }}>{label.repeat(2)}</span></div>
      <div className="fallback-clip" />
      <motion.div className="fallback-id-card" drag dragConstraints={{ left: -64, right: 64, top: -56, bottom: 48 }} dragElastic={0.14} dragTransition={{ bounceStiffness: 170, bounceDamping: 13 }} whileTap={{ scale: 1.03, cursor: "grabbing" }}>
        <span className="fallback-card-kicker">DEVELOPER</span>
        <img className="fallback-card-photo" src={profile.lanyardPhoto} alt="" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = avatarFallback(profile.name); }} />
        <strong style={{ marginTop: 0, fontSize: "1.55rem", letterSpacing: "-.05em" }}>{profile.name}</strong>
        <span className="fallback-card-role">PORTFOLIO</span>
      </motion.div>
    </div>
  </div>;
}
