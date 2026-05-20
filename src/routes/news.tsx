import { createFileRoute } from "@tanstack/react-router";
import { newsArticles } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Topics — The Sunday Sarthak" },
      { name: "description", content: "Editorial dispatches, op-eds and field reports from the front lines of internet culture." },
      { property: "og:title", content: "News & Topics — The Sunday Sarthak" },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  const ref = useReveal<HTMLDivElement>();
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lead, second, ...rest] = newsArticles;

  return (
    <div ref={ref}>
      {/* progress bar */}
      <div className="sticky top-0 z-30 h-1" style={{ background: "color-mix(in oklab, var(--ink) 12%, transparent)" }}>
        <div className="h-full" style={{ width: `${progress * 100}%`, background: "var(--ink-red)" }} />
      </div>

      <div className="mx-auto max-w-[1400px] px-6 py-12">
        <header data-reveal>
          <div className="font-mono-ed text-xs uppercase tracking-[0.3em]" style={{ color: "var(--ink-soft)" }}>Section VII · News Desk</div>
          <h1 className="font-serif-editorial mt-2 text-[clamp(2.6rem,8vw,7rem)] font-black leading-[0.85]">
            News, <span className="italic">Topics</span> & Other Lies
          </h1>
        </header>
        <div className="rule-triple my-8" />

        <div className="grid gap-10 lg:grid-cols-[220px_1fr_240px]">
          {/* sticky side nav */}
          <aside data-reveal className="hidden lg:block">
            <div className="sticky top-8">
              <div className="font-mono-ed text-[10px] uppercase tracking-[0.3em]" style={{ color: "var(--ink-soft)" }}>In this issue</div>
              <ul className="mt-3 space-y-2 font-cormorant text-lg">
                {newsArticles.map((a, i) => (
                  <li key={a.slug}>
                    <a href={`#a${i}`} className="block border-l-2 border-transparent pl-3 hover:border-current">{a.title.slice(0, 28)}…</a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* articles */}
          <div className="space-y-20">
            {/* LEAD ARTICLE */}
            <article id="a0" data-reveal>
              <div className="font-mono-ed text-[11px] uppercase tracking-widest" style={{ color: "var(--ink-red)" }}>{lead.category} · Lead</div>
              <h2 className="font-serif-editorial mt-2 text-5xl font-black leading-[0.95] md:text-6xl">{lead.title}</h2>
              <p className="font-cormorant mt-3 text-2xl italic" style={{ color: "var(--ink-soft)" }}>{lead.dek}</p>
              <div className="font-mono-ed mt-4 flex gap-4 text-[11px] uppercase tracking-widest opacity-70">
                <span>By {lead.author}</span><span>·</span><span>{lead.read}</span>
              </div>
              <div className="rule-double my-6" />
              <div className="editorial-columns drop-cap font-cormorant text-lg leading-relaxed">
                In a press conference held this Sunday at an undisclosed timeline, FEMA officials confirmed what most observers had long suspected: the discourse is unsalvageable. Tweets are now classified as small-arms fire. Quote-tweets are airstrikes. The block button is recognised as a humanitarian intervention.
                Sources within the Bureau of Posting confirmed that any user who has used the phrase "do better" in the last 90 days is to be considered an unlawful combatant. Reading the comments is no longer recommended. Reading the room is, frankly, beyond us.
                Sarthak, reached for comment via three Instagram stories and a single ominous tweet, responded only with: "Sunday. 8 PM. Bring snacks." We have been advised by counsel not to interpret this further.
                The advisory remains in effect through 2027, or until somebody finally posts something good. Officials concede that the latter is unlikely.
              </div>
            </article>

            {/* SECOND ARTICLE — different template */}
            <article id="a1" data-reveal className="border-y-2 py-10" style={{ borderColor: "var(--ink)" }}>
              <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
                <div>
                  <div className="font-mono-ed text-[11px] uppercase tracking-widest" style={{ color: "var(--ink-red)" }}>{second.category}</div>
                  <h2 className="font-serif-editorial mt-2 text-4xl font-black leading-tight">{second.title}</h2>
                  <p className="font-cormorant mt-3 text-lg italic" style={{ color: "var(--ink-soft)" }}>{second.dek}</p>
                  <div className="font-mono-ed mt-4 text-[11px] uppercase tracking-widest opacity-70">By {second.author} · {second.read}</div>
                </div>
                <p className="font-cormorant text-lg leading-relaxed">
                  Three weeks deep into the LinkedIn Cinematic Universe, our reporter began experiencing symptoms: involuntary hashtag use, the urge to congratulate strangers, an unshakeable belief that breakfast was a "win." Doctors say recovery is possible, but only with the strict avoidance of motivational carousels and a complete digital detox in a region without WiFi. We recommend Antarctica. The penguins do not post.
                </p>
              </div>
            </article>

            {/* REMAINING — meme commentary list */}
            {rest.map((a, i) => (
              <article key={a.slug} id={`a${i + 2}`} data-reveal>
                <div className="grid items-start gap-6 md:grid-cols-12">
                  <span className="font-display col-span-2 text-6xl font-black md:text-7xl">{String(i + 3).padStart(2, "0")}</span>
                  <div className="col-span-10">
                    <div className="font-mono-ed text-[11px] uppercase tracking-widest" style={{ color: "var(--ink-red)" }}>{a.category}</div>
                    <h3 className="font-serif-editorial mt-1 text-3xl font-black leading-tight md:text-4xl">{a.title}</h3>
                    <p className="font-cormorant mt-2 max-w-3xl text-lg italic" style={{ color: "var(--ink-soft)" }}>{a.dek}</p>
                    <div className="font-mono-ed mt-3 text-[11px] uppercase tracking-widest opacity-70">By {a.author} · {a.read}</div>
                  </div>
                </div>
                <div className="rule-double mt-8" />
              </article>
            ))}
          </div>

          {/* right rail — meme commentary */}
          <aside data-reveal className="space-y-6">
            <div className="border-2 p-4" style={{ borderColor: "var(--ink)" }}>
              <div className="font-mono-ed text-[10px] uppercase tracking-[0.3em]" style={{ color: "var(--ink-soft)" }}>Meme of the Hour</div>
              <p className="font-serif-editorial mt-2 text-2xl font-black leading-tight">"It is Sunday. He is online. Run."</p>
              <p className="font-cormorant mt-2 text-sm italic">— ancient internet proverb, 2026</p>
            </div>
            <div className="bg-ink p-4 text-paper" style={{ background: "var(--ink)", color: "var(--paper)" }}>
              <div className="font-mono-ed text-[10px] uppercase tracking-[0.3em] opacity-70">Op-Ed Box</div>
              <p className="font-serif-editorial mt-2 text-xl font-black leading-tight">"Touch grass" has lost all meaning. Grass has touched back.</p>
            </div>
            <div className="font-cormorant italic" style={{ color: "var(--ink-soft)" }}>
              <p>Letters to the editor close every Friday. Be brief. Be unhinged. Be both.</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
