import { motion } from "framer-motion";
import Icon from "./Icon.jsx";
import { profile } from "../data/portfolioConfig.js";

function spotifyEmbedUrl(url) {
  if (!url) return "";
  const match = url.match(/open\.spotify\.com\/(?:embed\/)?(playlist|album|track|artist|show|episode)\/([A-Za-z0-9]+)/);
  return match ? `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0` : "";
}

export default function MusicSection({ onToast }) {
  const embedUrl = spotifyEmbedUrl(profile.spotifyUrl);

  return <section className="section-shell music-section" id="music">
    <div className="music-copy">
      <span className="section-overline">A SMALL SOUNDTRACK</span>
      <h2 className="section-heading-title">A little music.<br /><span>A lot of ideas.</span></h2>
      <p>{profile.musicDescription}</p>
      {profile.spotifyUrl ? <a className="spotify-link" href={profile.spotifyUrl} target="_blank" rel="noreferrer">Daily Rotation di Spotify <Icon name="diagonal" size={16} /></a> : <button className="spotify-link" type="button" onClick={() => onToast("Tautan playlist Spotify belum ditambahkan di portfolioConfig.js.")}>Daily Rotation di Spotify <Icon name="diagonal" size={16} /></button>}
    </div>

    <motion.div className="spotify-embed-wrap" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>
      {embedUrl ? <iframe title={`Spotify playlist ${profile.name}`} src={embedUrl} width="100%" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" /> : <div className="spotify-embed-empty"><span className="spotify-empty-icon"><Icon name="play" size={19}/></span><strong>Playlist Spotify</strong><p>Tambahkan link playlist pribadi di <code>portfolioConfig.js</code> untuk menampilkan pemutar di sini.</p></div>}
    </motion.div>
  </section>;
}
