import { useEffect, useRef, useState, type ReactNode } from "react";
import { copy, projects, slots, type Lang } from "./content";
import Nav from "./components/Nav";
import GraphicSlot from "./components/GraphicSlot";
import ToolTile from "./components/ToolTile";
import CategoryFilter from "./components/CategoryFilter";
import ProjectRow from "./components/ProjectRow";
import ProjectPage from "./components/ProjectPage";

function Rich({ s }: { s: string }) {
  return <>{s.split("**").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <span key={i}>{part}</span>))}</>;
}
const wrap = "mx-auto max-w-[1440px]";

function Hero({ lang }: { lang: Lang }) {
  const g = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(min-width:1024px)").matches) return;
    const on = () => { if (g.current) g.current.style.transform = `translateY(${Math.min(scrollY, 800) * 0.08}px)`; };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const h = copy.hero;
  return (
    <section className="relative h-[calc(106.25vw+16px)] md:h-[calc(100svh-64px)] md:min-h-[560px] overflow-clip">
      <div className="glow absolute left-1/2 bottom-0 z-0 aspect-square md:h-[110%] md:top-[55%] md:bottom-auto md:-translate-y-1/2 max-md:h-auto max-md:w-[130vw] -translate-x-1/2 max-md:translate-y-[5%]" style={{ background: "radial-gradient(closest-side, rgba(96,21,21,.85), rgba(96,21,21,.35) 60%, transparent)" }} aria-hidden />
      <div className={`${wrap} relative h-full px-5 md:px-10 pt-6 flex flex-col`}>
        <h1 className="fade-up w-full relative z-[1]">
          <span className="word" style={{ fontSize: "min(20.5vw, 290px)" }} aria-label={h.word[lang]}>{h.word[lang]}</span>
        </h1>
        <div className="absolute left-1/2 bottom-0 z-[2] -translate-x-1/2 aspect-[1790/2240] w-[85vw] md:w-auto md:h-[102.5%] max-md:[mask-image:linear-gradient(to_bottom,#000_80%,transparent)] max-md:[-webkit-mask-image:linear-gradient(to_bottom,#000_80%,transparent)] fade-up-2">
          <div ref={g} className="h-full w-full">
            <GraphicSlot src={slots.hero.src} alt={slots.hero.alt[lang]} label="grafika 1" className="block h-full w-full" />
          </div>
        </div>
        <div className="mt-auto pb-5 md:pb-8 flex flex-wrap items-end justify-between gap-6 relative z-[4]">
          <div className="flex flex-col items-start gap-4">
            <p className="label">{h.role[lang]}</p>
            <a href="#/#projekty" className="pill">{h.cta[lang]}</a>
          </div>
          <p className="label text-mute">{h.loc[lang]}</p>
        </div>
      </div>
      <div className="max-md:hidden absolute inset-x-0 bottom-0 z-[3] h-[15%] pointer-events-none" style={{ background: "linear-gradient(to bottom, rgba(14,11,11,0), #0E0B0B)" }} aria-hidden />
    </section>
  );
}

function About({ lang }: { lang: Lang }) {
  const a = copy.about;
  return (
    <section id="o-mnie" className="border-t bl">
      <h2 className="sr-only">{a.title[lang]}</h2>
      <div className={`${wrap} grid md:grid-cols-12`}>
        <div className="md:col-span-3 p-5 md:p-10 md:border-r bl"><GraphicSlot src={slots.about.src} alt={slots.about.alt[lang]} label="grafika 2" className="w-full aspect-[4/5] object-cover" /></div>
        <p className="md:col-span-5 p-5 md:p-10 md:border-r bl font-serif text-4xl md:text-6xl leading-[1.05] border-t md:border-t-0 bl"><Rich s={a.headline[lang]} /></p>
        <div className="md:col-span-4 p-5 md:p-10 space-y-5 text-mute border-t md:border-t-0 bl">
          {a.text.map((p, i) => <p key={i} className={i === 0 ? "text-ink text-lg" : ""}>{p[lang]}</p>)}
        </div>
      </div>
      <dl className="border-t bl">
        <div className={`${wrap} grid md:grid-cols-3`}>
          {a.facts.map((f, i) => (
            <div key={i} className={`p-5 md:p-10 ${i ? "border-t md:border-t-0 md:border-l bl" : ""}`}>
              <dt className="font-serif text-7xl md:text-8xl leading-none">{f.n}</dt>
              <dd className="label text-mute mt-4">{f.c[lang]}</dd>
            </div>
          ))}
        </div>
      </dl>
    </section>
  );
}

function Tools({ lang }: { lang: Lang }) {
  const t = copy.tools;
  const h = "font-sans uppercase text-base tracking-[0.18em] text-ink";
  return (
    <section className="border-t bl" aria-label={t.title[lang]}>
      <div className={`${wrap} grid md:grid-cols-2 border-y-0`}>
        <div className="p-5 sm:p-12 md:border-r bl flex flex-col">
          <h2 className={h}>{t.process[lang]}</h2>
          <ol className="mt-8 flex flex-1 flex-col justify-between gap-7">
            {t.steps.map((s) => (
              <li key={s.n} className="flex gap-6">
                <span className="font-serif text-[32px] leading-none text-mute w-10 shrink-0">{s.n}</span>
                <div>
                  <h3 className="font-sans uppercase text-sm text-ink tracking-[0.08em]">{s.h[lang]}</h3>
                  <p className="mt-1 text-sm text-mute">{s.d[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="p-5 sm:p-12 border-t md:border-t-0 bl">
          <h2 className={h}>{t.title[lang]}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3">{t.items.map((x) => <ToolTile key={x} name={x} />)}</ul>
        </div>
      </div>
    </section>
  );
}

function Projects({ lang }: { lang: Lang }) {
  const [f, setF] = useState("featured");
  const list = f === "featured" ? projects.slice(0, 3) : projects.filter((p) => p.cat.includes(f as never));
  return (
    <section id="projekty" className="border-t bl">
      <div className={`${wrap} px-5 md:px-10 py-14 md:py-20`}>
        <h2 className="text-6xl md:text-8xl mb-10">{copy.projects.title[lang]}</h2>
        <CategoryFilter lang={lang} value={f} onChange={setF} />
      </div>
      <div className="border-b bl">{list.map((p, i) => <ProjectRow key={p.slug + f} p={p} index={i} lang={lang} />)}</div>
    </section>
  );
}

function Contact({ lang }: { lang: Lang }) {
  const c = copy.contact;
  return (
    <section id="kontakt" className="bg-wine text-ink" aria-labelledby="kont">
      <div className={`${wrap} px-5 md:px-10 py-16 md:py-28`}>
        <h2 id="kont" className="text-6xl md:text-[10rem] leading-none">{c.title[lang]}</h2>
        <ul className="mt-12 border-t border-ink/30">
          <li className="border-b border-ink/30 py-5 flex flex-wrap justify-between gap-2"><span className="label">Email</span><a className="font-serif text-3xl md:text-5xl underline underline-offset-4 break-all" href={`mailto:${c.email}`}>{c.email}</a></li>
          <li className="border-b border-ink/30 py-5 flex flex-wrap justify-between gap-2"><span className="label">{c.ln}</span><a className="font-serif text-3xl md:text-5xl underline underline-offset-4" href={c.linkedin} target="_blank" rel="noreferrer">{c.ln}</a></li>
        </ul>
      </div>
    </section>
  );
}

function parse(h: string) {
  const m = h.match(/^#\/projekt\/(.+)$/);
  return { slug: m?.[1] ?? null, anchor: h.match(/^#\/#(.+)$/)?.[1] ?? null };
}

export default function App() {
  const [lang, setLang] = useState<Lang>("pl");
  const [hash, setHash] = useState(location.hash);
  useEffect(() => { const on = () => setHash(location.hash); addEventListener("hashchange", on); return () => removeEventListener("hashchange", on); }, []);
  useEffect(() => { document.documentElement.lang = lang; document.title = `${copy.name} – ${copy.hero.role[lang]}`; }, [lang]);
  const { slug, anchor } = parse(hash);
  useEffect(() => {
    if (slug) scrollTo(0, 0);
    else if (anchor) requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView());
    else scrollTo(0, 0);
  }, [slug, anchor]);
  const body: ReactNode = slug ? <ProjectPage slug={slug} lang={lang} /> : (
    <main id="main"><Hero lang={lang} /><About lang={lang} /><Tools lang={lang} /><Projects lang={lang} /></main>
  );
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[70] focus:bg-bg focus:p-3">Skip to content</a>
      <div className="grain" aria-hidden />
      <Nav lang={lang} setLang={setLang} />
      {body}
      <Contact lang={lang} />
    </>
  );
}
