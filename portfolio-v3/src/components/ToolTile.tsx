/* Tool tile (Figma: Kafelek narzędzia): the icon in a wine square, then the name */
const icon: Record<string, string> = {
  Figma: "figma", "Figma Make": "figma-make", Procreate: "procreate", CapCut: "capcut",
  "Claude Design": "claude-design", "Claude Code": "claude-code", "HTML / CSS": "html-css",
  "Supabase / SQL": "supabase-sql", Vercel: "vercel", Slack: "slack",
};
const letters: Record<string, string> = { Illustrator: "Ai", Photoshop: "Ps" };

export default function ToolTile({ name, order = 0 }: { name: string; order?: number }) {
  return (
    <li style={{ ["--d" as string]: order }} className="reveal reveal-sm h-[52px] bg-panel border bl hover:border-accent transition-colors flex items-center gap-2 px-2 md:gap-3 md:px-3">
      <span className="shrink-0 flex size-8 items-center justify-center rounded-md bg-wine" aria-hidden>
        {letters[name] ? (
          <span className="flex size-[18px] items-center justify-center border border-accent text-[8px] leading-none text-accent">{letters[name]}</span>
        ) : (
          <img src={`${import.meta.env.BASE_URL}figma/icons/${icon[name]}.svg`} alt="" width={18} height={18} />
        )}
      </span>
      <span className="font-sans uppercase text-[10.5px] tracking-[0.03em] md:text-xs md:tracking-[0.05em] leading-[1.4] text-ink whitespace-nowrap">{name}</span>
    </li>
  );
}
