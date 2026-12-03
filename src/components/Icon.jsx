const paths = {
  arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  diagonal: <><path d="M7 17 17 7"/><path d="M8 7h9v9"/></>,
  star: <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/>,
  code: <><path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m14 5-4 14"/></>,
  rain: <><path d="M7 15.5a4 4 0 1 1 .7-7.9A5.5 5.5 0 0 1 18 9a3.3 3.3 0 0 1-.5 6.5H7Z"/><path d="m9 18-1 2m6-2-1 2m6-2-1 2"/></>,
  recycle: <><path d="m8 7 2-3 2 3"/><path d="M10 4h4a3 3 0 0 1 2.6 1.5l1 1.7"/><path d="m18 7 3 1-1 3"/><path d="m21 8-2 3"/><path d="m16 17-2 3-2-3"/><path d="M14 20h-4a3 3 0 0 1-2.6-1.5l-1-1.7"/><path d="m6 17-3-1 1-3"/><path d="m3 16 2-3"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
  github: <><path d="M9 19c-4.3 1.3-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.8a5.3 5.3 0 0 0-1.4-3.7 4.9 4.9 0 0 0-.1-3.7s-1.2-.4-3.9 1.4a13.4 13.4 0 0 0-7 0C5.1.9 3.9 1.3 3.9 1.3a4.9 4.9 0 0 0-.1 3.7A5.3 5.3 0 0 0 2.4 8.7c0 5.3 3.1 6.5 6.1 6.8a3.4 3.4 0 0 0-.9 2.6V22"/></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
  tiktok: <><path d="M14 4v10.5a4.5 4.5 0 1 1-4-4.47"/><path d="M14 4c.4 2.7 2.2 4.4 5 4.8"/></>,
  play: <path d="m8 5 11 7-11 7V5Z" fill="currentColor" stroke="none"/>,
  pause: <><path d="M8 5h3v14H8z" fill="currentColor" stroke="none"/><path d="M15 5h3v14h-3z" fill="currentColor" stroke="none"/></>,
  volume: <><path d="M4 10v4h3l5 4V6l-5 4H4Z"/><path d="M16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/></>,
  volumeOff: <><path d="M4 10v4h3l5 4V6l-5 4H4Z"/><path d="m17 9 5 6m0-6-5 6"/></>,
  skip: <><path d="M5 6v12l9-6-9-6Z" fill="currentColor" stroke="none"/><path d="M19 6v12"/></>,
  award: <><circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 4.5-2.5 4.5 2.5-1-9"/></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20M8 7h8"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  upload: <><path d="M12 16V4m0 0L7 9m5-5 5 5"/><path d="M5 14v5h14v-5"/></>,
  send: <><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></>,
  up: <><path d="M12 19V5m-7 7 7-7 7 7"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
};

export default function Icon({ name, size = 18, className = "" }) {
  return <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name] || paths.star}</svg>;
}
