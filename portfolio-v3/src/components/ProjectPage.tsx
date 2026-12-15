import { copy, projects, type Lang } from "../content";
import GraphicSlot from "./GraphicSlot";
import CaseStudy from "./CaseStudy";
import { cases } from "../cases";
export default function ProjectPage({ slug, lang }: { slug: string; lang: Lang }) {
  if (cases[slug]) return <CaseStudy data={cases[slug]} lang={lang} />;
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];
  if (!p) return <div className="p-10"><a href="#/" className="pill">{copy.projects.back[lang]}</a></div>;
  const next = projects[(i + 1) % projects.length];
  const c = copy.projects;
  const ident = p.cat.includes("ident");
  const tbd = c.tbd[lang];
  const caption = tbd;
  const blocks: [string, string][] = ident
    ? [["logo", c.blocks.logo[lang]], ["colors", c.blocks.colors[lang]], ["type", c.blocks.type[lang]], ["use", c.blocks.use[lang]], ...(p.slug === "suoh" ? [["site", c.blocks.site[lang]] as [string, string]] : [])]
    : [];
  return (
    <main id="main">
      <section className="border-b bl">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-12 md:py-20">
          <a href="#/projekty" onClick={(e) => { e.preventDefault(); location.hash = "#/#projekty"; }} className="label text-mute hover:text-ink">{c.back[lang]}</a>
          <h1 className="mt-8 text-6xl md:text-9xl leading-[.95]">{p.name}</h1>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 label">
            <span>{p.year === "[do uzupełnienia]" ? tbd : p.year}</span>
            {p.cat.map((k) => <span key={k} className="text-accent">{c.cats[k][lang]}</span>)}
          </div>
        </div>
      </section>
      <GraphicSlot src={p.image} alt={`${p.name} – ${c.cover[lang]}`} label={p.name} className="w-full aspect-[16/9] object-cover" />
      {ident ? (
        <>
          <Section title={c.brief[lang]}><p className="text-mute max-w-prose">{tbd}</p></Section>
          {blocks.map(([k, label]) => (
            <Section key={k} title={label}>
              <GraphicSlot src={p.covers?.[k]} alt={`${p.name} – ${label}`} label={`${p.name} · ${c.grafika[lang]}`} className="w-full aspect-[16/9] object-cover" />
              <p className="mt-4 text-mute">{caption}</p>
            </Section>
          ))}
        </>
      ) : (
        [c.problem, c.solution, c.result].map((s) => (
          <Section key={s.pl} title={s[lang]}><p className="text-mute max-w-prose">{tbd}</p></Section>
        ))
      )}
      <a href={`#/projekt/${next.slug}`} className="block border-t bl hover:bg-panel">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-14 md:py-20">
          <span className="label text-mute">{c.next[lang]}</span>
          <span className="block font-serif text-5xl md:text-8xl mt-3">{next.name} →</span>
        </div>
      </a>
    </main>
  );
}
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t bl">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-12 grid md:grid-cols-12 gap-6">
        <h2 className="md:col-span-3 text-3xl md:text-4xl">{title}</h2>
        <div className="md:col-span-9">{children}</div>
      </div>
    </section>
  );
}
