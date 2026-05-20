import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { featuredVideos } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title: "Videos — The Sunday Sarthak" },
      { name: "description", content: "The complete archive: editorial dispatches, roasts, investigations and weekly Sunday uploads." },
      { property: "og:title", content: "Videos — The Sunday Sarthak" },
    ],
  }),
  component: VideosPage,
});

const categories = ["All", "Commentary", "Investigation", "Editorial", "Roast", "Field Report", "Profile", "Review", "Meta"];

function VideosPage() {
  const ref = useReveal<HTMLDivElement>();
  const [cat, setCat] = useState("All");
  const list = featuredVideos.filter((v) => cat === "All" || v.category === cat);
  const trending = [...featuredVideos].sort((a, b) => parseFloat(b.views) - parseFloat(a.views)).slice(0, 3);

  return (
    <div ref={ref} className="mx-auto max-w-[1400px] px-6 py-14">
      <header data-reveal>
        <div className="font-mono-ed text-xs uppercase tracking-[0.3em]" style={{ color: "var(--ink-soft)" }}>Section IV · The Vault</div>
        <h1 className="font-serif-editorial mt-2 text-[clamp(3rem,9vw,8rem)] font-black leading-[0.85]">
          The Video <span className="italic">Archive</span>
        </h1>
        <p className="font-cormorant mt-4 max-w-2xl text-xl italic" style={{ color: "var(--ink-soft)" }}>
          Every dispatch, every roast, every quietly devastating monologue — catalogued by section.
        </p>
      </header>
      <div className="rule-double my-8" />

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          {/* Filters */}
          <div data-reveal className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className="font-mono-ed border px-3 py-1.5 text-xs uppercase tracking-widest hover-ink"
                style={{
                  borderColor: "var(--ink)",
                  background: c === cat ? "var(--ink)" : "transparent",
                  color: c === cat ? "var(--paper)" : "var(--ink)",
                }}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {list.map((v) => (
              <article key={v.id} data-reveal className="group cursor-pointer">
                <div className="relative aspect-[16/10] overflow-hidden border-2" style={{ borderColor: "var(--ink)", background: "linear-gradient(135deg, var(--paper-deep), var(--secondary))" }}>
                  <div className="absolute inset-0 flex items-end justify-between p-3 transition-transform duration-500 group-hover:scale-105">
                    <span className="font-mono-ed bg-ink px-2 py-1 text-[10px] uppercase tracking-widest text-paper" style={{ background: "var(--ink)", color: "var(--paper)" }}>{v.duration}</span>
                    <span className="font-display text-paper opacity-0 transition-opacity group-hover:opacity-100" style={{ color: "var(--paper)" }}>▶ PREVIEW</span>
                  </div>
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/40" style={{ pointerEvents: "none" }} />
                </div>
                <div className="font-mono-ed mt-3 flex items-center gap-3 text-[11px] uppercase tracking-widest opacity-70">
                  <span>{v.category}</span><span>·</span><span>{v.views} views</span><span>·</span><span>{v.date}</span>
                </div>
                <h3 className="font-serif-editorial mt-1 text-2xl font-bold leading-tight transition-colors group-hover:opacity-70">{v.title}</h3>
                <p className="font-cormorant mt-1 text-base italic" style={{ color: "var(--ink-soft)" }}>{v.excerpt}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <aside data-reveal className="space-y-8">
          <div className="border-2 p-5" style={{ borderColor: "var(--ink)" }}>
            <div className="rule-double" />
            <h3 className="font-display mt-3 text-xl uppercase tracking-widest">Most Watched</h3>
            <ul className="mt-4 space-y-4">
              {trending.map((v, i) => (
                <li key={v.id} className="flex gap-3">
                  <span className="font-serif-editorial text-3xl font-black leading-none">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h4 className="font-serif-editorial text-sm font-bold leading-tight">{v.title}</h4>
                    <span className="font-mono-ed text-[10px] uppercase tracking-widest opacity-70">{v.views} · {v.duration}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-2 bg-ink p-5 text-paper" style={{ borderColor: "var(--ink)", background: "var(--ink)", color: "var(--paper)" }}>
            <h3 className="font-display text-xl uppercase tracking-widest">Sunday Subscription</h3>
            <p className="font-cormorant mt-2 text-base italic opacity-90">A new editorial delivered to your timeline every Sunday at 8 PM IST. Punctual, like a press deadline. Loud, like a press deadline that was missed.</p>
            <button className="font-display mt-4 w-full border-2 border-paper bg-paper px-4 py-2 uppercase tracking-widest text-ink" style={{ background: "var(--paper)", color: "var(--ink)" }}>
              Subscribe →
            </button>
          </div>

          <div>
            <div className="font-mono-ed text-xs uppercase tracking-[0.3em] opacity-70">Classifieds</div>
            <p className="font-cormorant mt-2 italic">"Has anyone seen my serotonin? Last seen Sunday at 2 AM, halfway through the WhatsApp Uncle video." — Reader, 28</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
