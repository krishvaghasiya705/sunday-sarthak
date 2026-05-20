import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { LenisProvider } from "@/components/site/LenisProvider";
import { GrainOverlay } from "@/components/site/GrainOverlay";
import { Cursor } from "@/components/site/Cursor";
import { Masthead } from "@/components/site/Masthead";
import { Footer } from "@/components/site/Footer";
import { BreakingTicker } from "@/components/site/BreakingTicker";
import { Preloader } from "@/components/site/Preloader";

function NotFoundComponent() {
  return (
    <div className="paper-grain relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6">
      <div className="absolute inset-0 -z-10 opacity-30">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute h-40 w-32 border bg-card shadow-2xl"
            style={{
              borderColor: "var(--ink)",
              left: `${(i * 73) % 90}%`,
              top: `${(i * 41) % 80}%`,
              transform: `rotate(${(i * 37) % 60 - 30}deg)`,
            }}
          />
        ))}
      </div>
      <div className="relative z-10 max-w-2xl text-center">
        <div className="font-mono-ed mb-4 text-xs uppercase tracking-[0.4em]" style={{ color: "var(--ink-soft)" }}>
          Issue not found / Page misprinted / Ink ran out
        </div>
        <h1 className="font-serif-editorial glitch glitch-anim text-[clamp(5rem,18vw,14rem)] font-black leading-[0.8]" data-text="404">
          404
        </h1>
        <p className="font-cormorant mx-auto mt-4 max-w-md text-xl italic" style={{ color: "var(--ink-soft)" }}>
          You appear to be lost between the folds of the newspaper. A typesetter is searching for you as we speak.
        </p>
        <Link
          to="/"
          className="font-display mt-8 inline-block border-2 px-8 py-3 text-lg uppercase tracking-widest hover-ink"
          style={{ borderColor: "var(--ink)" }}
        >
          ← Return to Front Page
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6">
      <div className="max-w-md text-center">
        <h1 className="font-serif-editorial text-5xl font-black">Press Stopped.</h1>
        <p className="font-cormorant mt-3 text-lg italic" style={{ color: "var(--ink-soft)" }}>
          Something jammed the rotary printer. The editor has been notified.
        </p>
        <button onClick={reset} className="font-display mt-6 border-2 px-6 py-2 uppercase tracking-widest hover-ink" style={{ borderColor: "var(--ink)" }}>
          Re-roll the press
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "The Sunday Sarthak — A Newspaper for Internet Culture" },
      { name: "description", content: "Weekly editorial newspaper by Sarthak Goswami. Commentary, comedy, and chaos from the internet's front page." },
      { property: "og:title", content: "The Sunday Sarthak" },
      { property: "og:description", content: "A rebellious newspaper for internet culture, comedy and chaos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <LenisProvider>
        <Preloader />
        <Cursor />
        <GrainOverlay />
        <div className="relative min-h-screen">
          <Masthead />
          <BreakingTicker />
          <main className="paper-grain relative">
            <div className="relative z-10">
              <Outlet />
            </div>
          </main>
          <Footer />
        </div>
      </LenisProvider>
    </QueryClientProvider>
  );
}
