import { useEffect, useRef } from "react";

export default function CosmicBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !context) return undefined;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stars = Array.from({ length: 80 }, () => ({ x: Math.random(), y: Math.random(), size: .5 + Math.random() * 1.5, speed: .002 + Math.random() * .009, drift: (Math.random() - .5) * .004, phase: Math.random() * Math.PI * 2, tint: Math.random() > .72 ? "180,220,255" : "255,255,255" }));
    const meteors = [];
    let width = 0, height = 0, dpr = 1, frame = 0, previous = 0, timer;
    const resize = () => { dpr = Math.min(window.devicePixelRatio || 1, 1.5); width = window.innerWidth; height = window.innerHeight; canvas.width = width * dpr; canvas.height = height * dpr; canvas.style.width = `${width}px`; canvas.style.height = `${height}px`; context.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const scheduleMeteor = () => { timer = window.setTimeout(() => { meteors.push({ x: Math.random() * width * .8, y: Math.random() * height * .42, vx: 480 + Math.random() * 380, vy: 260 + Math.random() * 230, age: 0, life: 650 + Math.random() * 300, length: 90 + Math.random() * 120 }); scheduleMeteor(); }, 3000 + Math.random() * 2000); };
    const draw = (now) => {
      if (!reduceMotion && now - previous < 32) { frame = requestAnimationFrame(draw); return; }
      const dt = Math.min((now - (previous || now)) / 1000, .04); previous = now;
      context.fillStyle = "#03050a"; context.fillRect(0, 0, width, height);
      for (const star of stars) { if (!reduceMotion) { star.y -= star.speed * dt; star.x += star.drift * dt; if (star.y < 0) { star.y = 1; star.x = Math.random(); } if (star.x < 0) star.x = 1; if (star.x > 1) star.x = 0; } const alpha = reduceMotion ? .52 : .22 + (Math.sin(now * .0012 + star.phase) + 1) * .3; context.fillStyle = `rgba(${star.tint},${alpha})`; context.beginPath(); context.arc(star.x * width, star.y * height, star.size, 0, Math.PI * 2); context.fill(); }
      for (let i = meteors.length - 1; i >= 0; i--) { const m = meteors[i]; m.age += dt * 1000; m.x += m.vx * dt; m.y += m.vy * dt; const fade = Math.max(0, 1 - m.age / m.life); const tail = Math.hypot(m.vx, m.vy); const g = context.createLinearGradient(m.x, m.y, m.x - m.vx / tail * m.length, m.y - m.vy / tail * m.length); g.addColorStop(0, `rgba(220,242,255,${fade})`); g.addColorStop(.18, `rgba(96,165,250,${fade * .65})`); g.addColorStop(1, "rgba(37,99,235,0)"); context.strokeStyle = g; context.lineWidth = 1.2; context.beginPath(); context.moveTo(m.x, m.y); context.lineTo(m.x - m.vx / tail * m.length, m.y - m.vy / tail * m.length); context.stroke(); if (fade <= 0) meteors.splice(i, 1); }
      if (!reduceMotion) frame = requestAnimationFrame(draw);
    };
    resize(); draw(0); window.addEventListener("resize", resize); if (!reduceMotion) { frame = requestAnimationFrame(draw); scheduleMeteor(); }
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); window.removeEventListener("resize", resize); };
  }, []);

  return <div className="cosmic-background" aria-hidden="true"><canvas ref={canvasRef}/><i className="cosmic-nebula cosmic-nebula-a"/><i className="cosmic-nebula cosmic-nebula-b"/></div>;
}
