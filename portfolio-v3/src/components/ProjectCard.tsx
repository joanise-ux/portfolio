import { copy, type Lang, type Project } from "../content";
import GraphicSlot from "./GraphicSlot";
import LoopVideo from "./LoopVideo";

export default function ProjectCard({ p, index, order = 0, lang }: { p: Project; index: number; order?: number; lang: Lang }) {
  const href = `#/projekt/${p.slug}`;
  return (
    <article className="reveal group relative px-5 py-6 md:p-6 flex flex-col gap-5 border-b bl md:border-r" style={{ ["--d" as string]: order }}>
      <header className="flex items-baseline gap-4">
        <span className="card-num font-serif text-[28px] leading-none text-mute">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3 className="card-title font-sans uppercase text-base leading-[1.4] tracking-[0.12em] text-ink">
            <a href={href} className="after:absolute after:inset-0">{p.name}</a>
          </h3>
          <p className="mt-1 text-xs leading-[1.6] text-mute">{p.desc[lang]}</p>
        </div>
      </header>
      {/* the cover is a link of its own: it lifts on hover and would otherwise sit above the title link's overlay */}
      <a href={href} tabIndex={-1} className="card-img zoom relative block overflow-hidden border bl">
        {p.video
          ? <LoopVideo src={p.video.src} poster={p.video.poster} label={`${p.name} – ${copy.projects.cover[lang]}`} controls={false} className="block w-full h-[264px] object-cover" />
          : <GraphicSlot src={p.image} alt={`${p.name} – ${copy.projects.cover[lang]}`} label={p.name} className="w-full h-[264px] object-cover" />}
        <span aria-hidden className="card-cta label text-ink">{lang === "pl" ? "Zobacz case study" : "View case study"} <span className="text-accent">→</span></span>
      </a>
      <ul className="flex flex-wrap gap-2">
        {p.cat.map((c) => <li key={c} className="chip">{copy.projects.cats[c][lang]}</li>)}
      </ul>
    </article>
  );
}
