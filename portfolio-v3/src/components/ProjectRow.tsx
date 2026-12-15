import { copy, type Lang, type Project } from "../content";
import GraphicSlot from "./GraphicSlot";
export default function ProjectRow({ p, index, lang }: { p: Project; index: number; lang: Lang }) {
  const flip = index % 2 === 1;
  const href = `#/projekt/${p.slug}`;
  return (
    <article className="border-t bl">
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 md:grid-cols-12">
        <a href={href} aria-label={p.name} tabIndex={-1} className={`zoom overflow-hidden block md:col-span-8 ${flip ? "md:order-2 md:border-l bl" : "md:border-r bl"}`}>
          <GraphicSlot src={p.image} alt={`${p.name} – ${copy.projects.cover[lang]}`} label={p.name} className="w-full aspect-[4/3] object-cover" />
        </a>
        <div className={`md:col-span-4 p-5 md:p-10 flex flex-col justify-between gap-10 ${flip ? "md:order-1" : ""}`}>
          <div className="flex justify-between label text-mute"><span>{String(index + 1).padStart(2, "0")}</span><span>{p.year === "[do uzupełnienia]" ? copy.projects.tbd[lang] : p.year}</span></div>
          <div>
            <h3 className="text-5xl md:text-6xl leading-none"><a href={href}>{p.name}</a></h3>
            <p className="mt-4 text-mute">{p.desc[lang]}</p>
            <ul className="mt-5 flex flex-wrap gap-2 label text-accent">
              {p.cat.map((c) => <li key={c} className="border bl px-2 py-1">{copy.projects.cats[c][lang]}</li>)}
            </ul>
          </div>
          <a href={href} className="pill self-start">{copy.projects.view[lang]}</a>
        </div>
      </div>
    </article>
  );
}
