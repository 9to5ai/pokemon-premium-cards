import { premiumCards } from "@/lib/cards";
import { FoilCard } from "./foil-card";

export function SpotlightGrid() {
  return (
    <section id="library" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/80">Premium library</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
          A curated vault of the market’s most desirable cards.
        </h2>
        <p className="mt-4 text-lg leading-8 text-zinc-300">
          Each piece in the vault is selected because it represents a different kind of
          premium: trophy prestige, vintage icon status, modern liquidity, or pure
          collector mythology.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {premiumCards.map((card, index) => (
          <FoilCard key={card.id} className="group min-h-[320px] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20">
            <div className={`rounded-[1.4rem] border border-white/10 bg-gradient-to-br ${card.color} p-[1px] shadow-xl shadow-black/25`}>
              <div className="relative overflow-hidden rounded-[1.35rem] bg-slate-950/92 p-4">
                <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.14),transparent_25%)]" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.32em] text-zinc-400">#{index + 1} • {card.badge}</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-white">{card.name}</h3>
                    <p className="mt-1 text-sm text-zinc-400">{card.set}</p>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
                    {card.grade}
                  </div>
                </div>

                <div className="mt-16 rounded-[1.2rem] border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between text-sm text-zinc-300">
                    <span>Estimated range</span>
                    <span className="font-semibold text-cyan-200">{card.estimatedRange}</span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-zinc-300">{card.note}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.24em] text-zinc-300">
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1">{card.region}</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1">{card.rarity}</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1">#{card.scarcity}/10 scarcity</span>
                </div>
              </div>
            </div>
          </FoilCard>
        ))}
      </div>
    </section>
  );
}
