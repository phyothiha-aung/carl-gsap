import Link from "next/link";
import { navigationCards } from "@/data/navigation";

export default function Home() {
  return (
    <main className="min-h-screen bg-ink bg-home-glow px-[clamp(24px,8vw,112px)] py-[clamp(48px,10vw,128px)] text-text-primary">
      <header className="mx-auto mb-16 max-w-[680px]">
        <p className="text-xs font-bold tracking-[0.16em] text-accent">
          CARL GSAP
        </p>
        <h1 className="mt-5 text-[clamp(40px,7vw,72px)] font-semibold leading-[1.05] tracking-[-0.06em] [text-wrap:balance]">
          Animation, one step at a time.
        </h1>
        <p className="mt-5 text-[17px] leading-[1.7] text-text-muted">
          Browse lessons and experiments from the first-level app routes.
        </p>
      </header>

      <nav
        className="mx-auto grid max-w-7xl grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5"
        aria-label="App sections"
      >
        {navigationCards.map((card) => (
          <Link
            className="flex min-h-[260px] flex-col rounded-2xl border border-border-subtle bg-card-sheen bg-surface p-7 transition-[border-color,transform,background-color] duration-200 hover:-translate-y-1 hover:border-accent/55 focus-visible:-translate-y-1 focus-visible:border-accent/55 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0"
            href={card.href}
            key={card.href}
          >
            <span className="text-xs font-bold tracking-[0.16em] text-accent">
              EXPLORE
            </span>
            <h2 className="mt-8 text-2xl font-semibold tracking-[-0.04em]">
              {card.title}
            </h2>
            <p className="mt-2 text-[15px] leading-[1.6] text-text-muted">
              {card.description}
            </p>
            <span
              className="mt-auto flex items-center justify-between pt-7 text-sm font-semibold"
              aria-hidden="true"
            >
              <span>Open section</span>
              <span className="text-xl text-accent">↗</span>
            </span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
