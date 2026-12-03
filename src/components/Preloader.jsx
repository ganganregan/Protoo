import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const current = progressRef.current;
      const next = Math.min(current + Math.max(1, Math.ceil((100 - current) * 0.12)), 100);
      progressRef.current = next;
      setProgress(next);
      if (next >= 100) window.clearInterval(timer);
    }, 24);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress < 100) return undefined;
    const timer = window.setTimeout(onFinish, 280);
    return () => window.clearTimeout(timer);
  }, [onFinish, progress]);

  return <AnimatePresence>
    {progress < 100 && <motion.div className="preloader" exit={{ opacity: 0, filter: "blur(12px)" }} transition={{ duration: 0.65, ease: [0.77, 0, 0.18, 1] }}>
      <motion.div className="preloader-count" key={progress} initial={{ y: 10, opacity: 0.3 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.15 }}>{progress}<small>%</small></motion.div>
      <p>Memuat assets...</p>
    </motion.div>}
  </AnimatePresence>;
}
