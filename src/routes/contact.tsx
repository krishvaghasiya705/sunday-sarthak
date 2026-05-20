import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { motion } from "framer-motion";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Submit a Letter — The Sunday Sarthak" },
      { name: "description", content: "Send a letter to the editor. Pitch a story. Confess something to the printing press." },
      { property: "og:title", content: "Submit a Letter — The Sunday Sarthak" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const ref = useReveal<HTMLDivElement>();
  const [submitted, setSubmitted] = useState(false);

  return (
    <div ref={ref} className="mx-auto max-w-[1400px] px-6 py-14">
      <header data-reveal>
        <div className="font-mono-ed text-xs uppercase tracking-[0.3em]" style={{ color: "var(--ink-soft)" }}>Section XIII · Letters Desk</div>
        <h1 className="font-serif-editorial mt-2 text-[clamp(2.6rem,9vw,8rem)] font-black leading-[0.82]">
          Submit a <span className="italic">Letter.</span>
        </h1>
        <p className="font-cormorant mt-4 max-w-2xl text-xl italic" style={{ color: "var(--ink-soft)" }}>
          Pitch a story. Send a tip. Confess to the printing press. We read everything — eventually.
        </p>
      </header>
      <div className="rule-double my-10" />

      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        {/* Animated paper fold form */}
        <motion.div
          data-reveal
          initial={{ rotateX: -45, opacity: 0, transformPerspective: 1200 }}
          whileInView={{ rotateX: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.7, 0.1, 0.3, 1] }}
          style={{ transformOrigin: "top center" }}
          className="border-2 bg-card p-8 shadow-2xl"
        >
          <div className="rule-double" />
          <div className="font-mono-ed mt-3 text-[11px] uppercase tracking-[0.3em]" style={{ color: "var(--ink-soft)" }}>Form №1 · Letter to the Editor</div>
          {submitted ? (
            <div className="py-16 text-center">
              <h2 className="font-serif-editorial text-4xl font-black">Letter received.</h2>
              <p className="font-cormorant mt-3 text-lg italic" style={{ color: "var(--ink-soft)" }}>
                The intern has carried it upstairs. Sarthak may or may not read it on Sunday.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              className="mt-6 grid gap-5"
            >
              <Field label="Your name (or alias)" id="name" />
              <Field label="Return address (email)" id="email" type="email" />
              <Field label="Subject" id="subject" />
              <div>
                <label htmlFor="msg" className="font-mono-ed block text-[10px] uppercase tracking-[0.3em]">Your letter</label>
                <textarea id="msg" rows={7} required className="font-cormorant mt-2 w-full border-2 bg-transparent p-3 text-lg italic outline-none focus:bg-paper-deep" style={{ borderColor: "var(--ink)" }} />
              </div>
              <div className="flex items-center justify-between border-t pt-5" style={{ borderColor: "color-mix(in oklab, var(--ink) 30%, transparent)" }}>
                <span className="font-mono-ed text-[10px] uppercase tracking-widest" style={{ color: "var(--ink-soft)" }}>We print the best ones</span>
                <button type="submit" className="font-display border-2 px-6 py-2 text-base uppercase tracking-widest hover-ink" style={{ borderColor: "var(--ink)" }}>
                  Send to press →
                </button>
              </div>
            </form>
          )}
          <div className="rule-double mt-8" />
        </motion.div>

        {/* Side info */}
        <aside data-reveal className="space-y-8">
          <div className="bg-ink p-6 text-paper" style={{ background: "var(--ink)", color: "var(--paper)" }}>
            <h3 className="font-display text-2xl uppercase tracking-widest">Telegraph</h3>
            <ul className="font-cormorant mt-3 space-y-2 text-lg italic opacity-90">
              <li>YouTube · <span className="underline">@SundaySarthak</span></li>
              <li>Instagram · <span className="underline">@sundaysarthak</span></li>
              <li>X / Twitter · <span className="underline">@sundaysarthak</span></li>
              <li>Facebook · <span className="underline">@sundaysarthak</span></li>
              <li>Email · <span className="underline">connect@sarthakgoswami.com</span></li>
            </ul>
          </div>
          <div className="border-2 p-6" style={{ borderColor: "var(--ink)" }}>
            <h3 className="font-display text-xl uppercase tracking-widest">House Rules</h3>
            <ol className="font-cormorant mt-3 space-y-2 text-lg italic">
              <li>1. Be unhinged but kind.</li>
              <li>2. Bring receipts.</li>
              <li>3. No PR pitches. Ever. Truly.</li>
              <li>4. Sundays are sacred. Mondays are tolerated.</li>
            </ol>
          </div>
          <p className="font-cormorant text-base italic" style={{ color: "var(--ink-soft)" }}>
            Mail received by 8 PM Friday is considered. Mail received after is read with judgement.
          </p>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, id, type = "text" }: { label: string; id: string; type?: string }) {
  return (
    <div>
      <label htmlFor={id} className="font-mono-ed block text-[10px] uppercase tracking-[0.3em]">{label}</label>
      <input id={id} type={type} required className="font-serif-editorial mt-2 w-full border-b-2 bg-transparent py-2 text-xl outline-none focus:border-b-4" style={{ borderColor: "var(--ink)" }} />
    </div>
  );
}
