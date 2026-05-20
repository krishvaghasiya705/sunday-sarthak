import { useEffect, useState } from "react";

export function Preloader() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p = Math.min(100, p + Math.random() * 18 + 6);
      setProgress(p);
      if (p >= 100) { clearInterval(id); setTimeout(() => setDone(true), 350); }
    }, 110);
    return () => clearInterval(id);
  }, []);
  if (done) return null;
  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center" style={{ background: "var(--paper)" }}>
      <div className="paper-grain absolute inset-0" />
      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        <span className="font-mono-ed text-[11px] uppercase tracking-[0.4em]" style={{ color: "var(--ink-soft)" }}>
          The Printing Press is Warming Up
        </span>
        <h1 className="font-serif-editorial text-[clamp(2.4rem,8vw,6rem)] font-black leading-[0.85]">
          The Sunday <span className="italic">Sarthak</span>
        </h1>
        <div className="h-[2px] w-72 max-w-[80vw] overflow-hidden" style={{ background: "color-mix(in oklab, var(--ink) 20%, transparent)" }}>
          <div className="h-full" style={{ width: `${progress}%`, background: "var(--ink)", transition: "width 120ms linear" }} />
        </div>
        <span className="font-mono-ed text-xs tracking-widest">{Math.floor(progress)}%</span>
      </div>
    </div>
  );
}