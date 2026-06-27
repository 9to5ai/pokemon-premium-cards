import Link from "next/link";
import { Crown, Sparkles } from "lucide-react";

const nav = [
  ["Vault", "#vault"],
  ["Library", "#library"],
  ["Signals", "#signals"],
  ["Method", "#method"],
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
        <Link href="#top" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-cyan-200 shadow-lg shadow-black/20">
            <Crown className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Premium Pokémon Vault</p>
            <p className="text-xs text-zinc-400">Grails • trophies • blue chips</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
          {nav.map(([label, href]) => (
            <Link key={label} href={href} className="transition hover:text-white">
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="#vault"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-zinc-200"
        >
          Open the Vault
          <Sparkles className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
}
