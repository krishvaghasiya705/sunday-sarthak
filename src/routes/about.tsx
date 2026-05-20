import { createFileRoute } from "@tanstack/react-router";
import { timeline } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";
import { InkParticles } from "@/components/three/InkParticles";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Sunday Sarthak" },
      { name: "description", content: "Sarthak Goswami — comedian, commentator, editor-in-chief of the most chaotic newspaper on the internet." },
      { property: "og:title", content: "About Sarthak Goswami" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref}>
      {/* Cinematic intro */}
      <section className="relative overflow-hidden border-b-2" style={{ borderColor: "var(--ink)" }}>
        <div className="pointer-events-none absolute inset-0 opacity-50">
          <InkParticles className="h-full w-full" />
        </div>
        <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-20 md:py-32">
          <div className="col-span-12 lg:col-span-7">
            <div className="font-mono-ed text-xs uppercase tracking-[0.4em]" style={{ color: "var(--ink-soft)" }}>
              An exclusive editorial profile
            </div>
            <h1 className="font-serif-editorial overflow-hidden text-[clamp(3rem,7vw,11rem)] font-black leading-[1.2]">
              Sarthak <br />
              <span className="italic">Goswami.</span>
            </h1>
            <p className="font-cormorant mt-6 max-w-xl text-2xl italic" style={{ color: "var(--ink-soft)" }}>
              Comedian, commentator, and the editor-in-chief of a newspaper that does not technically exist.
            </p>
          </div>
          <aside className="col-span-12 lg:col-span-5">
            <div data-reveal className="border-2 p-6" style={{ borderColor: "var(--ink)" }}>
              <div className="aspect-[4/5] border-2" style={{ borderColor: "var(--ink)", background: "repeating-linear-gradient(45deg, var(--paper-deep), var(--paper-deep) 6px, var(--secondary) 6px, var(--secondary) 12px)" }}>
                <div className="flex h-full items-end justify-center p-4">
                  <span className="font-mono-ed text-[10px] uppercase tracking-widest" style={{ color: "var(--ink-soft)" }}>Portrait · staff photographer</span>
                </div>
              </div>
              <figcaption className="font-cormorant mt-3 text-center text-sm italic">
                "I just talk on Sundays." — S. Goswami, when asked anything
              </figcaption>
            </div>
          </aside>
        </div>
      </section>

      {/* Editorial intro */}
      <section className="border-b" style={{ borderColor: "color-mix(in oklab, var(--ink) 40%, transparent)" }}>
        <div className="mx-auto max-w-4xl px-6 py-20">
          <p data-reveal className="font-cormorant drop-cap text-2xl leading-[1.7] md:text-3xl">
            He is, to be unambiguous, a chronic poster. Sarthak Goswami began as one of you — refreshing timelines, attending discourse like it was a sport, taking notes. Then, in 2018, he made the dangerous mistake of writing one of those notes down, filming himself reading it, and uploading the result. The internet has not been the same since. Neither has he.
          </p>
          <p data-reveal className="font-cormorant mt-6 text-xl leading-[1.7] italic" style={{ color: "var(--ink-soft)" }}>
            What follows is the official, slightly dramatised, occasionally true history of the only YouTuber who insists on calling himself an editor-in-chief.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-b-2" style={{ borderColor: "var(--ink)" }}>
        <div className="mx-auto max-w-[1400px] px-6 py-20">
          <div data-reveal>
            <div className="font-mono-ed text-xs uppercase tracking-[0.3em]" style={{ color: "var(--ink-soft)" }}>A creator timeline</div>
            <h2 className="font-serif-editorial mt-2 text-5xl font-black md:text-7xl">From bedroom to <span className="italic">newsroom</span>.</h2>
          </div>
          <div className="rule-double my-10" />
          <ol className="grid gap-12 md:grid-cols-5">
            {timeline.map((t, i) => (
              <li key={t.year} data-reveal className="relative">
                <span className="font-display block text-6xl font-black leading-none md:text-7xl" style={{ color: i === timeline.length - 1 ? "var(--ink-red)" : "var(--ink)" }}>{t.year}</span>
                <h3 className="font-serif-editorial mt-3 text-xl font-bold leading-tight">{t.title}</h3>
                <p className="font-cormorant mt-2 text-base italic" style={{ color: "var(--ink-soft)" }}>{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pull quote */}
      <section>
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <p data-reveal className="font-serif-editorial text-3xl font-black leading-tight md:text-6xl">
            “The internet was always a newspaper. <span className="italic">We just refused to admit it</span> because the headlines were so bad.”
          </p>
          <div data-reveal className="font-mono-ed mt-6 text-xs uppercase tracking-widest" style={{ color: "var(--ink-soft)" }}>— Sarthak Goswami, in a podcast he insists never aired</div>
        </div>
      </section>
    </div>
  );
}
