const items = [
  "BREAKING — Sarthak roasts entire internet, internet logs off",
  "EDITORIAL — Sunday becomes the most dangerous day of the week",
  "OPINION — Meme economy hits all-time high, accountants in shambles",
  "LIVE — Twitter discourse declared a federal disaster zone",
  "EXCLUSIVE — Comment section achieves sentience, demands rights",
];
export function BreakingTicker() {
  const loop = [...items, ...items];
  return (
    <div className="border-y-2 bg-ink text-paper" style={{ borderColor: "var(--ink)", background: "var(--ink)", color: "var(--paper)" }}>
      <div className="flex items-center">
        <span className="font-display flex-shrink-0 bg-ink-red px-4 py-1.5 text-sm tracking-widest" style={{ background: "var(--ink-red)" }}>● BREAKING</span>
        <div className="relative flex-1 overflow-hidden">
          <div className="flex w-max animate-ticker gap-12 whitespace-nowrap py-1.5 font-mono-ed text-xs uppercase tracking-wider">
            {loop.map((t, i) => (
              <span key={i} className="flex items-center gap-12">{t}<span aria-hidden>✦</span></span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}