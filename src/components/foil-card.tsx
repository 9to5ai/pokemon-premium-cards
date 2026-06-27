import { cn } from "@/lib/utils";

export function FoilCard({
  children,
  className,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
}>) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/40 backdrop-blur-xl",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.12),transparent_35%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.04)_45%,transparent_60%)]" />
      <div className="relative">{children}</div>
    </div>
  );
}
