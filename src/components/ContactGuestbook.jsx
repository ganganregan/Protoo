import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data/portfolioConfig.js";
import Icon from "./Icon.jsx";

const STORAGE_KEY = "gan-space-guestbook-v1";

async function shrinkImage(file) {
  if (!file || !file.type.startsWith("image/")) throw new Error("Pilih file gambar.");
  if (file.size > 5 * 1024 * 1024) throw new Error("Ukuran gambar maksimal 5 MB.");
  const source = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = source;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 160;
    canvas.height = 160;
    const context = canvas.getContext("2d");
    const side = Math.min(image.naturalWidth, image.naturalHeight);
    const x = (image.naturalWidth - side) / 2;
    const y = (image.naturalHeight - side) / 2;
    context.drawImage(image, x, y, side, side, 0, 0, 160, 160);
    return canvas.toDataURL("image/jpeg", 0.7);
  } finally {
    URL.revokeObjectURL(source);
  }
}

function SocialCards() {
  return <div className="social-card-list">
    {profile.socials.map((social) => social.url ? <a className="social-card" key={social.label} href={social.url} target="_blank" rel="noreferrer"><span className="social-icon"><Icon name={social.icon} size={18}/></span><span><strong>{social.label}</strong><small>Open profile</small></span><Icon className="social-external" name="diagonal" size={15}/></a> : <div className="social-card social-card-disabled" key={social.label} aria-label={`${social.label}, tautan belum diatur`}><span className="social-icon"><Icon name={social.icon} size={18}/></span><span><strong>{social.label}</strong><small>Link belum ditambahkan</small></span><span className="social-empty-dot"/></div>)}
  </div>;
}

export default function ContactGuestbook({ onToast }) {
  const [entries, setEntries] = useState([]);
  const [guestName, setGuestName] = useState("");
  const [comment, setComment] = useState("");
  const [photo, setPhoto] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) setEntries(saved.slice(0, 24));
    } catch { setEntries([]); }
  }, []);

  const handleContact = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    if (!profile.email) { onToast("Alamat email kontak belum ditambahkan."); return; }
    const subject = encodeURIComponent(`Pesan portfolio dari ${name}`);
    const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handlePhoto = async (event) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    try { setPhoto(await shrinkImage(file)); }
    catch (error) { onToast(error.message || "Foto belum bisa dibaca."); input.value = ""; }
  };

  const addEntry = (event) => {
    event.preventDefault();
    const name = guestName.trim().slice(0, 44);
    const text = comment.trim().slice(0, 360);
    if (!name || !text) return;
    const next = [{ id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`, name, text, photo, time: new Date().toISOString() }, ...entries].slice(0, 24);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setEntries(next);
      setGuestName(""); setComment(""); setPhoto("");
      event.currentTarget.reset();
      onToast("Pesanmu sudah ditambahkan ke guestbook di browser ini.");
    } catch {
      onToast("Penyimpanan browser penuh. Coba hapus beberapa data atau kecilkan foto.");
    }
  };

  return <section className="section-shell contact-section" id="contact">
    <div className="contact-section-heading"><h2 className="reference-section-title">Hubungi saya</h2></div>
    <div className="contact-layout">
      <div className="contact-left">
        <form className="contact-form glass-panel" onSubmit={handleContact}>
          <div className="contact-form-heading"><span className="form-orbit-icon"><Icon name="send" size={18}/></span><div><span className="section-overline">LET’S CONNECT</span><h3>Hubungi saya</h3></div></div>
          <label>Nama<input name="name" type="text" autoComplete="name" placeholder="Nama kamu" required maxLength="70"/></label>
          <label>Email<input name="email" type="email" autoComplete="email" placeholder="nama@email.com" required maxLength="120"/></label>
          <label>Pesan<textarea name="message" rows="4" placeholder="Ceritakan sedikit..." required maxLength="1500"/></label>
          <button className="button-primary contact-submit" type="submit">Kirim pesan <Icon name="arrow" size={16}/></button>
          <span className="contact-form-note">Pesan dibuka di aplikasi email. Email tujuan perlu ditambahkan dulu.</span>
        </form>
        <div className="find-me-panel"><div className="find-me-heading"><span className="section-overline">THE REST OF THE INTERNET</span><h3>Find me <span>around.</span></h3></div><SocialCards/></div>
      </div>

      <motion.div className="guestbook-panel glass-panel" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <div className="guestbook-heading"><div><span className="section-overline">A LITTLE NOTEBOARD</span><h3>Guestbook <span>✳</span></h3></div><span className="guestbook-count">{String(entries.length).padStart(2, "0")} NOTES</span></div>
        <p className="guestbook-description">Tinggalkan pesan kecil. Pesan hanya tersimpan di browser yang sedang kamu pakai.</p>
        <form className="guestbook-form" onSubmit={addEntry}>
          <label>Nama kamu<input value={guestName} onChange={(event) => setGuestName(event.target.value)} placeholder="Siapa namamu?" required maxLength="44"/></label>
          <label>Pesan<textarea value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Tulis sesuatu yang baik..." rows="3" required maxLength="360"/></label>
          <div className="guestbook-form-bottom"><label className="photo-upload"><input type="file" accept="image/png,image/jpeg,image/webp" onChange={handlePhoto}/>{photo ? <img src={photo} alt="Preview foto profil"/> : <Icon name="upload" size={15}/>}<span>{photo ? "Foto siap" : "Foto profil opsional"}</span></label><button className="guestbook-submit" type="submit">Tinggalkan pesan <Icon name="arrow" size={15}/></button></div>
        </form>
        <div className="guestbook-list" aria-live="polite">
          {entries.length ? entries.map((entry) => <article className="guestbook-entry" key={entry.id}><div className="guestbook-avatar">{entry.photo ? <img src={entry.photo} alt=""/> : entry.name.slice(0, 1).toUpperCase()}</div><div className="guestbook-entry-copy"><div className="guestbook-entry-meta"><strong>{entry.name}</strong><time dateTime={entry.time}>{new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" }).format(new Date(entry.time))}</time></div><p>{entry.text}</p></div></article>) : <div className="guestbook-empty"><span className="empty-spark">✳</span><span>Belum ada catatan. Jadilah yang pertama.</span></div>}
        </div>
      </motion.div>
    </div>
  </section>;
}
