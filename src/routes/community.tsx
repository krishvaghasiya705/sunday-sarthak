import { createFileRoute } from "@tanstack/react-router";
import { communityPosts, memes } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";
import { useState } from "react";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community — The Sunday Sarthak" },
      { name: "description", content: "Letters, memes, polls and dispatches from the readership of The Sunday Sarthak." },
      { property: "og:title", content: "Community — The Sunday Sarthak" },
    ],
  }),
  component: CommunityPage,
});

const pollOptions = [
  { label: "Roast Twitter discourse", votes: 4821 },
  { label: "Profile the WhatsApp Uncle (again)", votes: 3942 },
  { label: "Read 1000 LinkedIn posts on camera", votes: 2756 },
  { label: "Just nap on stream", votes: 6113 },
];

function CommunityPage() {
  const ref = useReveal<HTMLDivElement>();
  const total = pollOptions.reduce((s, o) => s + o.votes, 0);
  const [voted, setVoted] = useState<number | null>(null);

  return (
    <div ref={ref} className="mx-auto max-w-[1400px] px-6 py-14">
      <header data-reveal>
        <div className="font-mono-ed text-xs uppercase tracking-[0.3em]" style={{ color: "var(--ink-soft)" }}>Section XI · The Bulletin</div>
        <h1 className="font-serif-editorial mt-2 text-[clamp(3rem,10vw,10rem)] font-black leading-[0.82]">
          The <span className="italic">Reader</span> Speaks.
        </h1>
        <p className="font-cormorant mt-4 max-w-2xl text-xl italic" style={{ color: "var(--ink-soft)" }}>
          Letters, memes, polls, and the occasional unsolicited compliment from the loudest most loyal readership on the internet.
        </p>
      </header>
      <div className="rule-double my-10" />

      {/* Letters / community posts */}
      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {communityPosts.map((c, i) => (
          <article key={i} data-reveal className="group relative border-2 bg-card p-5 transition-transform duration-500 hover:-rotate-1" style={{ borderColor: "var(--ink)" }}>
            <div className="font-mono-ed text-[10px] uppercase tracking-widest" style={{ color: "var(--ink-soft)" }}>Letter №{String(i + 1).padStart(3, "0")}</div>
            <p className="font-cormorant mt-2 text-lg leading-snug">"{c.text}"</p>
            <div className="mt-4 flex items-center justify-between border-t pt-3" style={{ borderColor: "color-mix(in oklab, var(--ink) 30%, transparent)" }}>
              <span className="font-mono-ed text-xs">{c.author}</span>
              <span className="font-mono-ed text-xs">♥ {c.likes.toLocaleString()}</span>
            </div>
          </article>
        ))}
      </section>

      {/* MEME WALL */}
      <section className="mt-20">
        <div data-reveal className="flex items-end justify-between">
          <div>
            <div className="font-mono-ed text-xs uppercase tracking-[0.3em]" style={{ color: "var(--ink-soft)" }}>Section XI.b</div>
            <h2 className="font-serif-editorial mt-2 text-5xl font-black md:text-7xl">The Meme Wall</h2>
          </div>
          <div className="font-mono-ed hidden text-xs uppercase tracking-widest md:block" style={{ color: "var(--ink-soft)" }}>Updated continuously · curated by interns</div>
        </div>
        <div className="rule-double my-8" />
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {memes.map((m, i) => (
            <div
              key={m}
              data-reveal
              className="flex aspect-square items-center justify-center border-2 p-4 text-center transition-transform hover:scale-[1.03]"
              style={{
                borderColor: "var(--ink)",
                background: i % 3 === 0 ? "var(--ink)" : "var(--paper-deep)",
                color: i % 3 === 0 ? "var(--paper)" : "var(--ink)",
                transform: `rotate(${(i % 5) - 2}deg)`,
              }}
            >
              <span className="font-display text-2xl uppercase leading-tight tracking-wider md:text-3xl">{m}</span>
            </div>
          ))}
        </div>
      </section>

      {/* POLL */}
      <section className="mt-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div data-reveal>
            <div className="font-mono-ed text-xs uppercase tracking-[0.3em]" style={{ color: "var(--ink-soft)" }}>This Week's Poll</div>
            <h2 className="font-serif-editorial mt-2 text-4xl font-black leading-tight">What should Sarthak do next Sunday?</h2>
            <p className="font-cormorant mt-3 text-lg italic" style={{ color: "var(--ink-soft)" }}>Pick one. Live with the consequences.</p>
          </div>
          <div data-reveal className="border-2 bg-card p-6" style={{ borderColor: "var(--ink)" }}>
            <ul className="space-y-3">
              {pollOptions.map((o, i) => {
                const pct = Math.round(((voted !== null ? o.votes + (i === voted ? 1 : 0) : o.votes) / (total + (voted !== null ? 1 : 0))) * 100);
                return (
                  <li key={o.label}>
                    <button
                      onClick={() => setVoted(i)}
                      className="relative block w-full overflow-hidden border-2 p-3 text-left"
                      style={{ borderColor: "var(--ink)" }}
                    >
                      <div className="absolute inset-y-0 left-0 transition-all duration-700" style={{ width: `${pct}%`, background: i === voted ? "var(--ink-red)" : "var(--paper-deep)", opacity: voted !== null ? 1 : 0 }} />
                      <div className="relative flex items-center justify-between gap-4">
                        <span className="font-serif-editorial text-lg font-bold">{o.label}</span>
                        <span className="font-mono-ed text-sm">{voted !== null ? `${pct}%` : "— vote"}</span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="font-mono-ed mt-4 text-[11px] uppercase tracking-widest" style={{ color: "var(--ink-soft)" }}>
              {(total + (voted !== null ? 1 : 0)).toLocaleString()} votes · closes Saturday at midnight
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
