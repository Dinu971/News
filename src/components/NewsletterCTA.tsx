import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function NewsletterCTA() {
  return (
    <section className="relative overflow-hidden bg-hero-line-grid mx-5 mb-5 rounded-[32px] md:mx-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#ffffff_92%)]" />
      <div className="relative mx-auto flex min-h-[420px] max-w-3xl flex-col items-center justify-center px-6 text-center">
        <a href="/" className="mb-8 flex items-center gap-2 text-xl font-black tracking-tight">
          <span className="grid h-9 w-9 rotate-45 place-items-center rounded-lg bg-vermilion"><span className="-rotate-45 text-sm text-white">I</span></span>
          {siteConfig.name}
        </a>
        <h2 className="text-4xl font-bold leading-tight tracking-tight text-ink md:text-6xl">A better perspective in your inbox.</h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">One concise briefing. The stories worth knowing, selected every morning.</p>
        <button className="mt-8 flex items-center gap-3 rounded-full bg-vermilion px-7 py-4 text-sm font-bold text-white">
          Join Newsletter <ArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}
