import { createFileRoute, Link } from "@tanstack/react-router";
import { useReveal } from "@/hooks/useReveal";
import { FloatingPapers } from "@/components/three/FloatingPapers";
import { featuredVideos, trendingTopics, newsArticles } from "@/lib/content";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Sunday Sarthak — Front Page" },
      { name: "description", content: "This week's editorial: featured videos, trending topics, and commentary from the loudest weekend on the internet." },
      { property: "og:title", content: "The Sunday Sarthak — Front Page" },
    ],
  }),
  component: Home,
});

function Home() {
  const ref = useReveal<HTMLDivElement>();
  const heroTitle = useRef<HTMLHeadingElement>(null);

  // useEffect(() => {
  //   if (!heroTitle.current) return;
  //   const words = heroTitle.current.querySelectorAll("[data-w]");
  //   gsap.from(words, { y: "120%", opacity: 0, stagger: 0.08, duration: 1.2, ease: "power4.out", delay: 0.4 });
  // }, []);

  useEffect(() => {
    if (!heroTitle.current) return;

    const ctx = gsap.context(() => {
      const words = heroTitle.current?.querySelectorAll("[data-w]");

      gsap.fromTo(
        words,
        {
          yPercent: 120,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 1.2,
          ease: "power4.out",
          delay: 0.4,
          clearProps: "all",
        }
      );
    }, heroTitle);

    return () => ctx.revert();
  }, []);

  const lead = featuredVideos[0];
  const secondary = featuredVideos.slice(1, 4);
  const wire = featuredVideos.slice(4);

  return (
    <div ref={ref}>
      {/* HERO */}
      <section className="relative overflow-hidden border-b-2" style={{ borderColor: "var(--ink)" }}>
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <FloatingPapers className="h-full w-full" />
        </div>
        <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-12 md:py-20">
          <div className="col-span-12 lg:col-span-8">
            <div className="font-mono-ed mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] flex-wrap lg:flex-nowrap">
              <span className="bg-ink-red px-2 py-1 text-paper" style={{ background: "var(--ink-red)", color: "var(--paper)" }}>Lead Story</span>
              <span style={{ color: "var(--ink-soft)" }}>Sunday Edition · 12 min read</span>
            </div>
            <h2 ref={heroTitle} className="font-serif-editorial overflow-hidden text-[clamp(2.4rem,7vw,6.5rem)] font-black leading-[1.2]">
              {"This Week, The Internet".split(" ").map((w, i) => (
                <span key={i} className="mr-3 inline-block overflow-hidden align-bottom"><span data-w className="inline-block">{w}</span></span>
              ))}
              <br />
              {"Lost Its".split(" ").map((w, i) => (
                <span key={i} className="mr-3 inline-block overflow-hidden align-bottom"><span data-w className="inline-block italic">{w}</span></span>
              ))}
              <span className="mr-3 inline-block overflow-hidden align-bottom"><span data-w className="text-stroke inline-block">Mind</span></span>
              <span className="inline-block overflow-hidden align-bottom"><span data-w className="inline-block">— Again.</span></span>
            </h2>
            <p data-reveal className="font-cormorant mt-8 max-w-2xl text-xl italic md:text-2xl" style={{ color: "var(--ink-soft)" }}>
              A 12-minute editorial dispatch from Sarthak Goswami on why every Sunday now feels like a press briefing from a crumbling civilisation.
            </p>
            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              <Link to="/videos" className="font-display border-2 px-7 py-3 text-lg uppercase tracking-widest hover-ink" style={{ borderColor: "var(--ink)" }}>
                Read this week ↗
              </Link>
              <Link to="/news" className="font-display px-7 py-3 text-lg uppercase tracking-widest underline underline-offset-8">
                Browse the archive
              </Link>
            </div>
          </div>
          <aside className="col-span-12 lg:col-span-4">
            <div data-reveal className="border-2 bg-card p-6" style={{ borderColor: "var(--ink)" }}>
              <div className="rule-double" />
              <h3 className="font-display mt-4 text-2xl uppercase tracking-widest">The Index</h3>
              <ul className="font-cormorant mt-3 space-y-2 text-lg">
                <li className="flex justify-between border-b pb-1" style={{ borderColor: "color-mix(in oklab, var(--ink) 25%, transparent)" }}><span>Editorial</span><span className="font-mono-ed text-sm">P. 02</span></li>
                <li className="flex justify-between border-b pb-1" style={{ borderColor: "color-mix(in oklab, var(--ink) 25%, transparent)" }}><span>Videos</span><span className="font-mono-ed text-sm">P. 04</span></li>
                <li className="flex justify-between border-b pb-1" style={{ borderColor: "color-mix(in oklab, var(--ink) 25%, transparent)" }}><span>Op-Ed</span><span className="font-mono-ed text-sm">P. 07</span></li>
                <li className="flex justify-between border-b pb-1" style={{ borderColor: "color-mix(in oklab, var(--ink) 25%, transparent)" }}><span>Community</span><span className="font-mono-ed text-sm">P. 11</span></li>
                <li className="flex justify-between"><span>Letters</span><span className="font-mono-ed text-sm">P. 13</span></li>
              </ul>
              <div className="rule-double mt-5" />
              <p className="font-mono-ed mt-4 text-[10px] uppercase tracking-widest" style={{ color: "var(--ink-soft)" }}>
                Tonight's weather · Cloudy with a chance of discourse
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* FEATURED VIDEOS — newspaper page */}
      <section className="border-b-2" style={{ borderColor: "var(--ink)" }}>
        <div className="mx-auto max-w-[1400px] px-6 py-16">
          <div data-reveal className="flex items-end justify-between gap-6">
            <div>
              <div className="font-mono-ed text-xs uppercase tracking-[0.3em]" style={{ color: "var(--ink-soft)" }}>Section II · Featured</div>
              <h2 className="font-serif-editorial mt-2 text-5xl font-black md:text-7xl">This Week's Front Page Videos</h2>
            </div>
            <Link to="/videos" className="font-mono-ed hidden text-sm uppercase tracking-widest underline underline-offset-8 md:block">All videos →</Link>
          </div>
          <div className="rule-double mt-8" />

          <div className="mt-10 grid grid-cols-12 gap-8">
            {/* Lead */}
            <article data-reveal className="col-span-12 lg:col-span-7">
              <div className="aspect-[16/10] border-2 bg-secondary" style={{ borderColor: "var(--ink)", background: "linear-gradient(135deg, var(--paper-deep), var(--secondary))" }}>
                <div className="flex h-full items-end p-6">
                  <span className="font-mono-ed bg-ink px-3 py-1 text-xs uppercase tracking-widest text-paper" style={{ background: "var(--ink)", color: "var(--paper)" }}>{lead.duration}</span>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-3 font-mono-ed text-xs uppercase tracking-widest" style={{ color: "var(--ink-soft)" }}>
                <span>{lead.category}</span><span>·</span><span>{lead.views} views</span><span>·</span><span>{lead.date}</span>
              </div>
              <h3 className="font-serif-editorial mt-2 text-4xl font-black leading-[1.05] md:text-5xl">{lead.title}</h3>
              <p className="font-cormorant editorial-columns mt-5 text-lg leading-relaxed drop-cap">
                {lead.excerpt} Sarthak takes a magnifying glass to the loudest weekend on the internet and emerges with a report that is equal parts roast, eulogy, and stand-up set. The footnotes alone are worth your subscription. Welcome back to Sunday. We missed you. We also kind of dreaded you. Both can be true.
              </p>
            </article>
            <div className="col-span-12 lg:col-span-5">
              <ul className="divide-y" style={{ borderColor: "var(--ink)" }}>
                {secondary.map((v) => (
                  <li key={v.id} data-reveal className="group cursor-pointer py-5 hover-ink">
                    <div className="px-2">
                      <div className="font-mono-ed flex items-center gap-3 text-[11px] uppercase tracking-widest opacity-70">
                        <span>{v.category}</span><span>·</span><span>{v.duration}</span><span>·</span><span>{v.views}</span>
                      </div>
                      <h4 className="font-serif-editorial mt-1 text-2xl font-bold leading-tight">{v.title}</h4>
                      <p className="font-cormorant mt-2 text-base italic opacity-80">{v.excerpt}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Wire / classifieds row */}
          <div className="rule-double mt-14" />
          <div data-reveal className="mt-6 grid gap-6 md:grid-cols-4">
            {wire.map((v) => (
              <article key={v.id} className="border-l-2 pl-4" style={{ borderColor: "var(--ink)" }}>
                <div className="font-mono-ed text-[10px] uppercase tracking-widest" style={{ color: "var(--ink-soft)" }}>{v.category} · {v.duration}</div>
                <h4 className="font-serif-editorial mt-1 text-lg font-bold leading-snug">{v.title}</h4>
                <p className="font-cormorant mt-1 text-sm italic opacity-80">{v.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRENDING TOPICS — brutalist strip */}
      <section className="border-b-2 bg-ink text-paper" style={{ background: "var(--ink)", color: "var(--paper)", borderColor: "var(--ink)" }}>
        <div className="mx-auto max-w-[1400px] px-6 py-16">
          <div data-reveal className="font-mono-ed text-xs uppercase tracking-[0.3em] opacity-70">Most Talked About · Updated hourly</div>
          <div className="mt-4 flex flex-wrap gap-x-10 gap-y-4">
            {trendingTopics.map((t, i) => (
              <a key={t.tag} data-reveal href="#" className="group flex items-baseline gap-3">
                <span className="font-display text-[clamp(2rem,6vw,5rem)] leading-none tracking-tight transition-transform group-hover:-translate-y-1">{t.tag}</span>
                <span className="font-mono-ed text-xs opacity-60">{String(i + 1).padStart(2, "0")} · {t.count} stories</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* COMMENTARY — long-form preview */}
      <section className="border-b-2" style={{ borderColor: "var(--ink)" }}>
        <div className="mx-auto max-w-[1400px] px-6 py-20">
          <div data-reveal>
            <div className="font-mono-ed text-xs uppercase tracking-[0.3em]" style={{ color: "var(--ink-soft)" }}>The Editorial Desk</div>
            <h2 className="font-serif-editorial mt-2 max-w-4xl text-5xl font-black md:text-7xl">
              We're not a YouTube channel. We're a <span className="italic">weekly indictment</span> of your timeline.
            </h2>
          </div>
          <div className="rule-double my-10" />
          <div className="grid gap-10 md:grid-cols-2">
            {newsArticles.slice(0, 4).map((a, i) => (
              <article key={a.slug} data-reveal className={i === 0 ? "md:border-r md:pr-10" : ""} style={{ borderColor: "color-mix(in oklab, var(--ink) 25%, transparent)" }}>
                <div className="font-mono-ed text-[11px] uppercase tracking-widest" style={{ color: "var(--ink-red)" }}>{a.category}</div>
                <h3 className="font-serif-editorial mt-1 text-3xl font-black leading-tight">{a.title}</h3>
                <p className="font-cormorant mt-2 text-lg italic" style={{ color: "var(--ink-soft)" }}>{a.dek}</p>
                <div className="font-mono-ed mt-3 text-xs uppercase tracking-widest opacity-70">By {a.author} · {a.read}</div>
              </article>
            ))}
          </div>
          <div data-reveal className="mt-10 text-center">
            <Link to="/news" className="font-display border-2 px-8 py-3 text-lg uppercase tracking-widest hover-ink" style={{ borderColor: "var(--ink)" }}>
              Open the news desk →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
