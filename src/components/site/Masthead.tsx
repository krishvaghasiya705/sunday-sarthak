import { Link } from "@tanstack/react-router";

const nav = [
  { to: "/", label: "Front Page" },
  { to: "/videos", label: "Videos" },
  { to: "/news", label: "News & Topics" },
  { to: "/about", label: "About" },
  { to: "/community", label: "Community" },
  { to: "/contact", label: "Submit" },
];

export function Masthead() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  return (
    <header className="relative z-40 border-b" style={{ borderColor: "var(--ink)" }}>
      <div className="mx-auto flex max-w-[1400px] items-center justify-center lg:justify-between px-6 py-2 font-mono-ed text-[11px] uppercase tracking-[0.2em] flex-wrap lg:flex-nowrap">
        <span>Vol. MMXXVI · No. 047</span>
        <span className="hidden sm:block">{today}</span>
        <span>Price · Free / Always</span>
      </div>
      <div className="rule-double mx-6" />
      <div className="mx-auto max-w-[1400px] px-6 pt-6 text-center">
        <Link to="/" className="block">
          <h1 className="font-serif-editorial text-[clamp(2.5rem,9vw,8rem)] font-black leading-[1.2] tracking-tight">
            The Sunday <span className="italic">Sarthak</span>
          </h1>
          <p className="font-cormorant mt-2 text-base italic md:text-lg" style={{ color: "var(--ink-soft)" }}>
            “A rebellious newspaper for internet culture, comedy &amp; chaos”
          </p>
        </Link>
      </div>
      <div className="rule-double mx-6 mt-6" />
      <div className="mx-auto max-w-[1400px] overflow-x-auto px-6">
        <nav className="w-full overflow-y-hidden flex justify-start items-start">
          <ul className="flex items-center justify-center gap-1 py-2 md:gap-2">
            {nav.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  className="font-display block px-4 py-2 text-base uppercase tracking-[0.18em] hover-ink whitespace-nowrap"
                  activeProps={{ style: { background: "var(--ink)", color: "var(--paper)" } }}
                  activeOptions={{ exact: n.to === "/" }}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="ink-divider mx-0" />
    </header>
  );
}