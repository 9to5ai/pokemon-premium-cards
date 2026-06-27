import { ArrowRight, Gem, Sparkles, Stars, Trophy } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { CollectorDashboard } from "@/components/collector-dashboard";
import { SpotlightGrid } from "@/components/spotlight-grid";
import { MarketRadar } from "@/components/market-radar";
import { SiteFooter } from "@/components/site-footer";
import { FoilCard } from "@/components/foil-card";

const methodPoints = [
  "Scarcity: how few examples exist and how hard they are to source.",
  "Provenance: trophy history, awards, and ownership clarity.",
  "Condition: grade quality, centering, surface, and eye appeal.",
  "Demand: collector attention, nostalgia, and tournament lore.",
  "Liquidity: how quickly a card can move at the very top end.",
];

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <SiteHeader />

      <section id="top" className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-12">
        <FoilCard className="overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.18),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.16),transparent_26%)]" />
          <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="space-y-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyan-100">
                <Stars className="h-4 w-4" />
                Collector-grade market tracker
              </p>

              <div className="space-y-5">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl lg:text-7xl lg:leading-[0.95]">
                  The premium Pokémon vault for earth’s rarest cards.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
                  A beautiful, interactive watchlist for trophy cards, grails, and blue-chip
                  Pokémon collectibles — designed like a luxury portfolio terminal.
                </p>
                <p className="max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
                  Track the cards collectors obsess over: Pikachu Illustrator, trophy Pikachu,
                  Gold Star legends, vintage icons, and the modern heat leaders.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#vault"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-950 transition hover:bg-zinc-200"
                >
                  Open the Vault
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#signals"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/10"
                >
                  See Market Signals
                </a>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  [Trophy, "Trophy-tier", "Contest prizes and awards with mythic collector gravity."],
                  [Gem, "Blue-chip grails", "Vintage icons and ex-era cards that anchor high-end vaults."],
                  [Sparkles, "Modern heat", "Liquidity-rich chase cards with strong recurring demand."],
                ].map(([Icon, title, body]) => (
                  <div key={title as string} className="rounded-[1.4rem] border border-white/10 bg-slate-950/45 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-white">{title as string}</p>
                    <p className="mt-2 text-sm leading-7 text-zinc-300">{body as string}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-cyan-400/10 blur-3xl" />
              <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/40 backdrop-blur-xl">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/60 p-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/80">Live vault depth</p>
                    <p className="mt-3 text-4xl font-semibold text-white">8</p>
                    <p className="mt-2 text-sm text-zinc-400">Cards in the core premium watchlist</p>
                  </div>
                  <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/60 p-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-emerald-200/80">Grail pressure</p>
                    <p className="mt-3 text-4xl font-semibold text-white">99.2</p>
                    <p className="mt-2 text-sm text-zinc-400">Collector intensity at the top of the hobby</p>
                  </div>
                </div>
                <div className="mt-4 rounded-[1.4rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.18),rgba(2,6,23,0.95))] p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-zinc-400">Featured thesis</p>
                  <p className="mt-3 text-2xl font-semibold text-white">Rarity + provenance + condition = premium gravity.</p>
                  <p className="mt-3 text-sm leading-7 text-zinc-300">
                    The cards that matter most are not simply expensive. They carry trophy story,
                    cultural heat, and enduring collector conviction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FoilCard>
      </section>

      <CollectorDashboard />
      <SpotlightGrid />
      <MarketRadar />

      <section id="method" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/80">Method</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              What makes a card premium?
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-300">
              The best cards combine rarity, condition, provenance, and demand. This dashboard lets
              collectors rebalance those priorities and see which grails rise to the top.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {methodPoints.map((point) => (
              <div key={point} className="rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-4">
                <p className="text-sm leading-7 text-zinc-200">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
