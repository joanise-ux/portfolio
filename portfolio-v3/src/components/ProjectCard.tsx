import { copy, type Lang, type Project } from "../content";
import GraphicSlot from "./GraphicSlot";

export default function ProjectCard({ p, index, lang }: { p: Project; index: number; lang: Lang }) {
  const href = `#/projekt/${p.slug}`;
  return (
    <article className="group relative p-5 md:p-6 flex flex-col gap-5 border-b bl md:border-r">
      <header className="flex items-baseline gap-4">
        <span className="font-serif text-2xl text-mute">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3 className="font-sans uppercase text-base tracking-[0.12em] text-ink">
            <a href={href} className="after:absolute after:inset-0">{p.name}</a>
          </h3>
          <p className="mt-1 text-xs text-mute min-h-[2lh]">{p.desc[lang]}</p>
        </div>
      </header>
      <div className="zoom overflow-hidden border bl">
        <GraphicSlot src={p.image} alt={`${p.name} – ${copy.projects.cover[lang]}`} label={p.name} className="w-full aspect-[4/3] object-cover" />
      </div>
      <ul className="mt-auto flex flex-wrap gap-2">
        {p.cat.map((c) => <li key={c} className="chip">{copy.projects.cats[c][lang]}</li>)}
      </ul>
    </article>
  );
}
