"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BadgeDollarSign, Flame, Gem, Filter, Sparkles, Stars } from "lucide-react";
import { useMemo, useState } from "react";
import { FoilCard } from "./foil-card";
import { collectorSignals, premiumCards, pulseNotes, type PremiumCard } from "@/lib/cards";

function scoreCard(card: PremiumCard, weights: Record<string, number>) {
  return (
    card.scarcity * weights.scarcity +
    card.provenance * weights.provenance +
    card.demand * weights.demand +
    card.liquidity * weights.liquidity
  );
}

export function CollectorDashboard() {
  const [selectedId, setSelectedId] = useState(premiumCards[0].id);
  const [weights, setWeights] = useState({
    scarcity: 10,
    provenance: 9,
    demand: 9,
    liquidity: 7,
  });

  const ranked = useMemo(() => {
    return [...premiumCards]
      .map((card) => ({ ...card, total: scoreCard(card, weights) }))
      .sort((a, b) => b.total - a.total);
  }, [weights]);

  const selected = ranked.find((card) => card.id === selectedId) ?? ranked[0];
  const selectedIndex = ranked.findIndex((card) => card.id === selected.id) + 1;

  const weightRows = [
    ["Scarcity", "scarcity", "Most important for trophy-era grails."],
    ["Provenance", "provenance", "Reward cards with strong story and ownership signal."],
    ["Demand", "demand", "Measures collector heat and iconic status."],
    ["Liquidity", "liquidity", "Rewards cards that can move at the top end."],
  ] as const;

  return (
    <section id="vault" className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <FoilCard className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-cyan-100">
                <Stars className="h-3.5 w-3.5" />
                Collector dashboard
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                Tracking the most premium Pokémon cards on earth.
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-300">
                A curated watchlist of trophy cards, grails, and modern blue chips.
                Re-rank the vault by what matters most to you.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200">
              <Flame className="h-4 w-4 text-orange-300" />
              Premium index live
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {weightRows.map(([label, key, hint]) => (
              <label key={label} className="rounded-2xl border border-white/10 bg-slate-950/45 p-4">
                <div className="mb-2 flex items-center justify-between text-sm text-white">
                  <span>{label}</span>
                  <span className="font-mono text-xs text-zinc-400">{weights[key]}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={weights[key]}
                  onChange={(event) =>
                    setWeights((current) => ({ ...current, [key]: Number(event.target.value) }))
                  }
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-cyan-300"
                />
                <p className="mt-2 text-xs leading-5 text-zinc-400">{hint}</p>
              </label>
            ))}
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[1.6rem] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-5">
              <div className={`rounded-[1.6rem] border border-white/10 bg-gradient-to-br ${selected.color} p-[1px] shadow-2xl ${selected.accent}`}>
                <div className="rounded-[1.55rem] bg-slate-950/90 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Spotlight</p>
                      <h3 className="mt-2 text-2xl font-semibold text-white">{selected.name}</h3>
                      <p className="mt-1 text-sm text-zinc-400">{selected.set} • {selected.era}</p>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
                      Rank #{selectedIndex}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
                    <div className="rounded-[1.3rem] border border-white/10 bg-white/[0.04] p-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-zinc-400">Grade</span>
                        <span className="font-semibold text-white">{selected.grade}</span>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-sm">
                        <span className="text-zinc-400">Estimated range</span>
                        <span className="font-semibold text-cyan-200">{selected.estimatedRange}</span>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-sm">
                        <span className="text-zinc-400">Premium score</span>
                        <span className="font-mono text-white">{Math.round(scoreCard(selected, weights) * 10)}</span>
                      </div>
                    </div>
                    <div className="rounded-[1.3rem] border border-white/10 bg-white/[0.04] p-4">
                      <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Why it matters</p>
                      <p className="mt-3 text-sm leading-7 text-zinc-200">{selected.story}</p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <Metric label="Scarcity" value={selected.scarcity} icon={Sparkles} />
                    <Metric label="Provenance" value={selected.provenance} icon={Gem} />
                    <Metric label="Demand" value={selected.demand} icon={BadgeDollarSign} />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {pulseNotes.map((item) => (
                <div key={item.title} className="rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-zinc-300">{item.body}</p>
                </div>
              ))}
              <div className="rounded-[1.4rem] border border-cyan-300/15 bg-cyan-300/5 p-4">
                <p className="text-sm font-semibold text-cyan-100">Tracking logic</p>
                <p className="mt-2 text-sm leading-7 text-zinc-300">
                  This site ranks premium cards using collector-friendly signals: scarcity, provenance,
                  demand, and liquidity. It is a polished watchlist, not a live pricing engine.
                </p>
              </div>
            </div>
          </div>
        </FoilCard>

        <div className="space-y-4">
          <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-5 shadow-xl shadow-black/20">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-cyan-200/80">
              <Filter className="h-4 w-4" />
              Live ranking engine
            </div>
            <div className="mt-4 space-y-3">
              {ranked.map((card, index) => {
                const active = card.id === selected.id;
                return (
                  <motion.button
                    key={card.id}
                    onClick={() => setSelectedId(card.id)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    className={`w-full rounded-[1.3rem] border p-4 text-left transition ${
                      active
                        ? "border-cyan-300/30 bg-cyan-300/10"
                        : "border-white/10 bg-slate-950/40 hover:border-white/20 hover:bg-white/[0.06]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">#{index + 1}</span>
                          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-[0.24em] text-zinc-300">
                            {card.badge}
                          </span>
                        </div>
                        <p className="mt-2 text-sm font-medium text-white">{card.name}</p>
                        <p className="mt-1 text-xs text-zinc-400">{card.set} • {card.grade}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-cyan-200">{Math.round(card.total * 10)}</p>
                        <p className="text-[11px] uppercase tracking-[0.24em] text-zinc-500">premium</p>
                      </div>
                    </div>
                    <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-indigo-400 to-fuchsia-400"
                        style={{ width: `${Math.min(100, card.total * 0.9)}%` }}
                      />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[1.6rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.16),rgba(2,6,23,0.95))] p-5 shadow-xl shadow-black/20">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-violet-200/80">
              <ArrowUpRight className="h-4 w-4" />
              Collector signals
            </div>
            <div className="mt-4 grid gap-3">
              {collectorSignals.map((signal) => (
                <div key={signal.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-sm font-semibold text-white">{signal.label}</p>
                  <p className="mt-1 text-sm leading-7 text-zinc-300">{signal.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({
  label,
  value,
  icon: Icon,
}: Readonly<{
  label: string;
  value: number;
  icon: React.ComponentType<{ className?: string }>;
}>) {
  return (
    <div className="rounded-[1.2rem] border border-white/10 bg-white/[0.04] p-4">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-zinc-400">
        <Icon className="h-3.5 w-3.5 text-cyan-200" />
        {label}
      </div>
      <p className="mt-3 text-2xl font-semibold text-white">{value}/10</p>
    </div>
  );
}
