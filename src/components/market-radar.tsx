"use client";

import { motion } from "framer-motion";
import { Compass, Crown, Gem, Radar, Sparkles } from "lucide-react";

const dimensions = [
  { label: "Scarcity", value: 96 },
  { label: "Provenance", value: 92 },
  { label: "Condition", value: 88 },
  { label: "Demand", value: 98 },
  { label: "Liquidity", value: 83 },
];

export function MarketRadar() {
  return (
    <section id="signals" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/80">Market pulse</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            A premium-card radar for the top of the hobby.
          </h2>
          <p className="mt-4 text-lg leading-8 text-zinc-300">
            The strongest Pokémon cards share the same pattern: structural scarcity,
            elite provenance, and cultural power. The result is a market where the best
            pieces behave like trophy assets.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              [Crown, "Headliners", "Pikachu Illustrator and trophy Pikachu remain the most recognizable top-tier names."],
              [Gem, "Blue chips", "Gold Star and Shining-era icons combine scarcity with collector conviction."],
              [Sparkles, "Heat", "Modern grails like Moonbreon bring liquidity and recurring demand."],
            ].map(([Icon, title, body]) => (
              <div key={title as string} className="rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-sm font-semibold text-white">{title as string}</p>
                <p className="mt-2 text-sm leading-7 text-zinc-300">{body as string}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          className="rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.15),rgba(2,6,23,0.96))] p-6 shadow-2xl shadow-black/40"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-emerald-200/80">
            <Radar className="h-4 w-4" />
            Grail index
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-[280px_1fr] sm:items-center">
            <div className="relative mx-auto h-64 w-64 rounded-full border border-white/10 bg-[radial-gradient(circle,rgba(255,255,255,0.1),rgba(255,255,255,0.02)_35%,transparent_36%)]">
              <motion.div
                className="absolute inset-6 rounded-full border border-cyan-300/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-14 rounded-full border border-emerald-300/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-full border border-white/10 bg-slate-950/80 px-5 py-4 text-center shadow-xl shadow-black/30">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Top tier</p>
                  <p className="mt-2 text-3xl font-semibold text-white">99.2</p>
                  <p className="mt-1 text-sm text-zinc-400">Grail pressure</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {dimensions.map((item, index) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-white">{item.label}</span>
                    <span className="font-mono text-zinc-400">{item.value}%</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${index % 2 === 0 ? "from-cyan-300 via-indigo-400 to-fuchsia-400" : "from-emerald-300 via-lime-300 to-cyan-300"}`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-4 text-sm leading-7 text-zinc-300">
            Premium cards at the top of the hobby are defined less by raw price alone and
            more by a combination of rarity, condition, provenance, and collector demand.
            This dashboard highlights that structure.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
