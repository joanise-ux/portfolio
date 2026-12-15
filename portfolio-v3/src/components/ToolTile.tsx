import type { ReactNode } from "react";
import { Brush, Hash, Scissors, Sparkles } from "lucide-react";
import { siClaude, siClaudecode, siFigma, siHtml5, siSupabase, siVercel, type SimpleIcon } from "simple-icons";

const si = (i: SimpleIcon) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="#C46A6A" aria-hidden="true"><path d={i.path} /></svg>
);
const lu = { size: 18, color: "#C46A6A", strokeWidth: 1.5, "aria-hidden": true } as const;
const letters = (s: string) => (
  <span aria-hidden="true" className="flex size-[18px] items-center justify-center border border-accent font-sans text-[8px] font-light leading-none text-accent">{s}</span>
);
const icons: Record<string, ReactNode> = {
  Figma: si(siFigma),
  "Figma Make": <Sparkles {...lu} />,
  "Claude Design": si(siClaude),
  "Claude Code": si(siClaudecode),
  Illustrator: letters("Ai"),
  Photoshop: letters("Ps"),
  CapCut: <Scissors {...lu} />,
  Slack: <Hash {...lu} />,
  Procreate: <Brush {...lu} />,
  "HTML / CSS": si(siHtml5),
  "Supabase / SQL": si(siSupabase),
  Vercel: si(siVercel),
};
export default function ToolTile({ name }: { name: string }) {
  return (
    <li className="h-[48px] md:h-[44px] bg-panel border border-ink/10 hover:border-accent transition-colors flex items-center gap-3 px-3">
      <span className="shrink-0 flex size-8 items-center justify-center rounded-md bg-wine/80 md:size-7">{icons[name]}</span>
      <span className="font-sans uppercase text-[10px] tracking-[0.05em] md:whitespace-nowrap text-ink">{name}</span>
    </li>
  );
}
