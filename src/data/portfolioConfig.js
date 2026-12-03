const publicAsset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const profile = {
  name: "Regan",
  nickname: "Gan",
  roles: ["Creative Developer", "Pelajar"],
  lanyardBandText: "Pelajar  •  SMAN Negeri 1 Purwakarta  •  ",
  intro: "Aku suka membuat ide jadi sesuatu yang bisa dilihat, dicoba, dan terus dikembangkan—dari eksperimen STEAM sampai ruang digital interaktif.",
  aboutIntro: "Masih pelajar, selalu penasaran, dan suka bereksperimen dengan teknologi.",
  aboutDetails: [
    "Aku suka belajar lewat proyek. Dari Smart Waste Bin sampai simulasi hujan, aku senang mengamati bagaimana teknologi bisa membantu menjawab masalah sehari-hari.",
    "Di sela eksperimen STEAM, sekarang aku juga lagi menjelajah React dan dunia 3D di web.",
  ],
  musicDescription: "Beberapa nada pelan buat nemenin proses mikir, ngulik, dan mulai lagi.",
  email: "",
  aboutPhoto: publicAsset("about-foto.png"),
  hoverAvatar: publicAsset("spiderman.png"),
  lanyardPhoto: publicAsset("lanyard.jpg"),
  spotifyUrl: "https://open.spotify.com/embed/playlist/1TItKssOzvtuO7PTXbVig4?utm_source=generator&theme=0",
  socials: [
    { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/shikujikatoo?gwpx=MTR0cjhhNnJzengwYw==" },
    { label: "TikTok", icon: "tiktok", url: "" },
    { label: "GitHub", icon: "github", url: "" },
  ],
  education: {
    title: "Pelajar",
    place: "Pendidikan saat ini",
    period: "Sekarang",
    note: "Belajar, mencoba, lalu mengembangkan ide melalui proyek-proyek STEAM.",
  },
  experience: {
    title: "Proyek STEAM & eksplorasi web",
    place: "Eksperimen mandiri",
    period: "Berjalan",
    note: "Menyelesaikan Smart Waste Bin dan mengembangkan Hydrological Smart Rain Simulator.",
  },
};

const projects = [
  {
    id: "smart-waste-bin",
    title: "Smart Waste Bin",
    category: "STEAM · Sistem Pintar",
    year: "2026",
    status: "Selesai",
    image: publicAsset("previews/smart-waste.svg"),
    description: "Mengeksplorasi pengelolaan sampah dengan bantuan teknologi.",
    detail: "Smart Waste Bin adalah proyek STEAM yang sudah selesai dibuat. Proyek ini berangkat dari ide sederhana: bagaimana teknologi bisa membantu membuat kebiasaan mengelola sampah lebih baik?",
    technologies: ["STEAM", "Lingkungan", "Sistem Pintar"],
    accent: "#64e8c4",
    icon: "recycle",
  },
  {
    id: "hydrological-smart-rain-simulator",
    title: "Hydrological Smart Rain Simulator",
    category: "STEAM · Simulasi",
    year: "2026",
    status: "Dalam pengembangan",
    image: publicAsset("previews/rain-simulator.svg"),
    description: "Mencoba memodelkan pengaruh hujan dan tanah terhadap aliran air.",
    detail: "Simulasi ini masih dikembangkan untuk melihat bagaimana skenario hujan dan kondisi tanah memengaruhi aliran air. Fokusnya adalah mengubah konsep hidrologi menjadi sesuatu yang bisa diamati dan dieksplorasi.",
    technologies: ["Hidrologi", "Simulasi", "STEAM"],
    accent: "#76aaff",
    icon: "rain",
  },
];

const certificates = [];

const achievements = [
  {
    title: "Juara 1 Kompetisi STEAM",
    category: "Science · Technology · Engineering · Arts · Mathematics",
    period: "Pencapaian",
    note: "Meraih juara satu di kompetisi STEAM.",
  },
];

const techStack = [
  { name: "React", symbol: "⚛", group: "Frontend" },
  { name: "JavaScript", symbol: "JS", group: "Language" },
  { name: "Three.js", symbol: "◉", group: "3D" },
  { name: "HTML5", symbol: "5", group: "Web" },
  { name: "CSS3", symbol: "3", group: "Web" },
  { name: "Tailwind", symbol: "≈", group: "Styling" },
  { name: "Python", symbol: "Py", group: "Language" },
  { name: "PHP", symbol: "php", group: "Backend" },
  { name: "MySQL", symbol: "▤", group: "Database" },
];

const tracks = [
  { title: "Low Orbit", mood: "Soft ambient · 01", frequencies: [55, 82.41, 110] },
  { title: "Blue Hour", mood: "Soft ambient · 02", frequencies: [49, 73.42, 98] },
  { title: "Quiet Signals", mood: "Soft ambient · 03", frequencies: [65.41, 98, 130.81] },
  { title: "After the Stars", mood: "Soft ambient · 04", frequencies: [58.27, 87.31, 116.54] },
];

export const portfolioConfig = { profile, projects, certificates, achievements, techStack, tracks };
export { profile, projects, certificates, achievements, techStack, tracks };
