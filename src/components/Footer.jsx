import Icon from "./Icon.jsx";
import { profile } from "../data/portfolioConfig.js";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-main"><div className="footer-brand-column"><a className="footer-brand-name" href="#home">{profile.name}<span>.Dev</span></a><p>Eksperimen kecil, rasa ingin tahu yang besar.<br/>Building things among the stars.</p></div><div className="footer-nav-column"><span>NAVIGASI</span><nav>{footerLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</nav></div><div className="footer-social-column"><span>TERHUBUNG</span><div>{profile.socials.map((social) => social.url ? <a key={social.label} href={social.url} target="_blank" rel="noreferrer" aria-label={social.label}><Icon name={social.icon} size={18}/></a> : <span className="footer-social-empty" key={social.label} title={`${social.label} belum diatur`}><Icon name={social.icon} size={18}/></span>)}</div></div></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name.toUpperCase()}{profile.nickname ? ` (${profile.nickname.toUpperCase()})` : ""}</span><span>Made with curiosity <i>✳</i></span><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Kembali ke atas <Icon name="up" size={15}/></button></div>
  </footer>;
}
