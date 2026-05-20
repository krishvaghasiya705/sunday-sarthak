import { useEffect, useRef } from "react";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse) return;
    let x = 0, y = 0, rx = 0, ry = 0;
    const onMove = (e: MouseEvent) => { x = e.clientX; y = e.clientY; if (dot.current) { dot.current.style.transform = `translate3d(${x - 4}px, ${y - 4}px, 0)`; } };
    const loop = () => {
      rx += (x - rx) * 0.15; ry += (y - ry) * 0.15;
      if (ring.current) ring.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0)`;
      requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    const id = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(id); };
  }, []);
  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-2 w-2 rounded-full bg-ink md:block" style={{ background: "var(--ink)" }} />
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[99] hidden h-9 w-9 rounded-full border md:block" style={{ borderColor: "var(--ink)", mixBlendMode: "difference" }} />
    </>
  );
}