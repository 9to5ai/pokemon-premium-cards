export type PremiumCard = {
  id: string;
  name: string;
  era: string;
  set: string;
  region: string;
  grade: string;
  estimatedRange: string;
  rarity: string;
  scarcity: number;
  provenance: number;
  demand: number;
  liquidity: number;
  story: string;
  note: string;
  color: string;
  accent: string;
  badge: string;
};

export const premiumCards: PremiumCard[] = [
  {
    id: "PIKA-ILLUSTRATOR",
    name: "Pikachu Illustrator",
    era: "1998 promo",
    set: "CoroCoro Comic Illustration Contest",
    region: "Japan",
    grade: "PSA 10",
    estimatedRange: "$4M+",
    rarity: "Iconic trophy grail",
    scarcity: 10,
    provenance: 10,
    demand: 10,
    liquidity: 8,
    story: "The benchmark card for elite Pokémon collecting: a contest-only prize with almost mythic status.",
    note: "The market treats this as the headline grail of the hobby.",
    color: "from-fuchsia-500 via-purple-500 to-cyan-400",
    accent: "ring-fuchsia-400/30",
    badge: "Grailed",
  },
  {
    id: "TROPHY-PIKA-1",
    name: "Trophy Pikachu No. 1",
    era: "1997 trophy",
    set: "Lizardon Mega Battle / Japanese trophy",
    region: "Japan",
    grade: "PSA 10",
    estimatedRange: "$1M+",
    rarity: "Tournament trophy",
    scarcity: 10,
    provenance: 10,
    demand: 9,
    liquidity: 7,
    story: "Awarded to top finishers; one of the purest trophy-card archetypes in the hobby.",
    note: "Fewer surviving examples than almost any modern chase card.",
    color: "from-amber-400 via-orange-500 to-rose-500",
    accent: "ring-amber-300/30",
    badge: "Trophy",
  },
  {
    id: "TROPHY-PIKA-2",
    name: "Trophy Pikachu No. 2",
    era: "1997 trophy",
    set: "Lizardon Mega Battle / Japanese trophy",
    region: "Japan",
    grade: "PSA 10",
    estimatedRange: "$700K+",
    rarity: "Tournament trophy",
    scarcity: 10,
    provenance: 9,
    demand: 9,
    liquidity: 7,
    story: "A sibling grail to No. 1 — still wildly scarce, still a museum-tier prize card.",
    note: "Collector demand is fuelled by the complete trophy set narrative.",
    color: "from-sky-400 via-cyan-500 to-indigo-500",
    accent: "ring-sky-300/30",
    badge: "Trophy",
  },
  {
    id: "ISHIHARA-GX",
    name: "Ishihara GX",
    era: "2017 commemorative",
    set: "Exclusive birthday card",
    region: "Japan",
    grade: "PSA 10",
    estimatedRange: "$250K+",
    rarity: "Executive-only release",
    scarcity: 10,
    provenance: 10,
    demand: 8,
    liquidity: 6,
    story: "A hyper-limited novelty card that became an instant high-end collectible.",
    note: "Its prestige is tied to rarity, story, and the personality behind it.",
    color: "from-lime-400 via-emerald-500 to-teal-500",
    accent: "ring-emerald-300/30",
    badge: "Novelty",
  },
  {
    id: "GOLD-STAR-RAY",
    name: "Gold Star Rayquaza ex",
    era: "EX Deoxys era",
    set: "Gold Star",
    region: "International",
    grade: "PSA 10",
    estimatedRange: "$150K+",
    rarity: "Modern grail",
    scarcity: 9,
    provenance: 8,
    demand: 10,
    liquidity: 9,
    story: "One of the most coveted Gold Star cards, driven by artwork, era, and status.",
    note: "A cornerstone grail for high-end modern collectors.",
    color: "from-emerald-400 via-cyan-500 to-sky-500",
    accent: "ring-cyan-300/30",
    badge: "Modern grail",
  },
  {
    id: "SHINING-CHAR",
    name: "Shining Charizard",
    era: "Neo Destiny",
    set: "Shining",
    region: "International",
    grade: "PSA 10",
    estimatedRange: "$120K+",
    rarity: "Vintage icon",
    scarcity: 8,
    provenance: 8,
    demand: 10,
    liquidity: 9,
    story: "A vintage fire-type icon with deep nostalgia and enduring blue-chip demand.",
    note: "The kind of card that anchors a premium vintage collection.",
    color: "from-orange-500 via-rose-500 to-fuchsia-500",
    accent: "ring-orange-300/30",
    badge: "Vintage",
  },
  {
    id: "BLAZIKEN-GOLDSTAR",
    name: "Gold Star Blaziken ex",
    era: "EX Team Rocket Returns",
    set: "Gold Star",
    region: "International",
    grade: "PSA 10",
    estimatedRange: "$75K+",
    rarity: "Collector favorite",
    scarcity: 8,
    provenance: 7,
    demand: 8,
    liquidity: 8,
    story: "A beloved gold star with powerful artwork and a loyal collector base.",
    note: "Often discussed alongside the elite ex-era grails.",
    color: "from-red-500 via-orange-500 to-amber-400",
    accent: "ring-red-300/30",
    badge: "Gold Star",
  },
  {
    id: "MOONBREON",
    name: "Umbreon VMAX Alt Art",
    era: "Sword & Shield",
    set: "Evolving Skies",
    region: "International",
    grade: "PSA 10",
    estimatedRange: "$10K+",
    rarity: "Alt-art chase",
    scarcity: 7,
    provenance: 6,
    demand: 10,
    liquidity: 10,
    story: "The modern liquidity king: widely chased, highly recognizable, and still premium.",
    note: "A useful foil for the older trophy pieces — cultural heat with easier liquidity.",
    color: "from-violet-500 via-indigo-600 to-slate-900",
    accent: "ring-violet-300/30",
    badge: "Modern blue chip",
  },
];

export const collectorSignals = [
  {
    label: "Scarcity",
    detail: "How few examples exist and how hard they are to source.",
  },
  {
    label: "Provenance",
    detail: "Trophy history, awards, story, and ownership clarity.",
  },
  {
    label: "Condition",
    detail: "Grade quality, centering, surface, and eye appeal.",
  },
  {
    label: "Demand",
    detail: "Collector attention, nostalgia, and tournament lore.",
  },
  {
    label: "Liquidity",
    detail: "How quickly a card can move at the very top end.",
  },
];

export const pulseNotes = [
  {
    title: "Blue-chip trophy gravity",
    body: "Trophy and contest prize cards retain the strongest prestige premium because the supply is structurally locked.",
  },
  {
    title: "Modern liquidity engine",
    body: "Alt-art and modern grails can trade more frequently, making them easier to track and rebalance.",
  },
  {
    title: "Condition is a moat",
    body: "At the top end, a single grade point or eye-appeal detail can radically change the outcome.",
  },
];
