import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="paper-grain mt-24 border-t-2" style={{ borderColor: "var(--ink)" }}>
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="font-serif-editorial text-4xl font-black">The Sunday Sarthak</h3>
            <p className="font-cormorant mt-3 max-w-md text-lg italic" style={{ color: "var(--ink-soft)" }}>
              Printed weekly. Read forever. Forgotten by Monday morning.
            </p>
            <p className="font-mono-ed mt-6 text-xs uppercase tracking-widest" style={{ color: "var(--ink-soft)" }}>
              Editor-in-chief · Sarthak Goswami
            </p>
          </div>
          <div>
            <h4 className="font-display text-xl uppercase tracking-widest">Sections</h4>
            <ul className="mt-4 space-y-1 font-mono-ed text-sm">
              <li><Link to="/videos" className="hover:underline">Videos</Link></li>
              <li><Link to="/news" className="hover:underline">News & Topics</Link></li>
              <li><Link to="/community" className="hover:underline">Community</Link></li>
              <li><Link to="/about" className="hover:underline">About</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-xl uppercase tracking-widest">Telegraph</h4>
            <ul className="mt-4 space-y-1 font-mono-ed text-sm">
              <li><a href="https://www.youtube.com/@SundaySarthak" className="hover:underline">YouTube</a></li>
              <li><a href="https://www.instagram.com/sundaysarthak/" className="hover:underline">Instagram</a></li>
              <li><a href="https://x.com/sundaysarthak" className="hover:underline">X / Twitter</a></li>
              <li><a href="https://www.facebook.com/sundaysarthak/" className="hover:underline">Facebook</a></li>
              <li><Link to="/contact" className="hover:underline">Letters to Editor</Link></li>
            </ul>
          </div>
        </div>
        <div className="rule-double mt-12" />
        <div className="mt-6 flex flex-col items-start justify-between gap-3 font-mono-ed text-[11px] uppercase tracking-widest md:flex-row" style={{ color: "var(--ink-soft)" }}>
          <span>© MMXXVI The Sunday Sarthak — All ink reserved</span>
          <span>Printed on recycled pixels · Distributed via fiber optic carriage</span>
        </div>
      </div>
    </footer>
  );
}