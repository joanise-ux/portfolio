import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Globe, Mail, MapPin } from "lucide-react";
import { copy, projects, slots, type Lang } from "./content";
import Nav from "./components/Nav";
import GraphicSlot from "./components/GraphicSlot";
import ToolTile from "./components/ToolTile";
import ProjectCard from "./components/ProjectCard";
import ProjectPage from "./components/ProjectPage";
import { Flower } from "./components/Flower";

function Rich({ s }: { s: string }) {
  return <>{s.split("**").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <span key={i}>{part}</span>))}</>;
}
/* the framed column every section after the hero sits in */
const frame = "mx-auto max-w-[1046px] px-4 md:px-10";
const Star = () => <span aria-hidden className="text-accent">✦</span>;
const head = "label text-ink flex items-center gap-3";

function Hero({ lang }: { lang: Lang }) {
  const g = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(min-width:1024px)").matches) return;
    const on = () => { if (g.current) g.current.style.transform = `translateY(${Math.min(scrollY, 800) * 0.08}px)`; };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const h = copy.hero;
  const tagline = <p className="font-sans uppercase font-light text-lg md:text-[26px] leading-[1.35] tracking-[0.06em] md:max-w-[19ch]">{h.tagline[lang]}</p>;
  const cta = <a href="#/#projekty" className="pill gap-3 self-start">{h.cta[lang]} <Star /></a>;
  const sign = <p className="font-script text-accent text-4xl md:text-5xl leading-none pl-2" aria-hidden>{copy.name}</p>;
  const bio = <p className="text-sm text-mute leading-relaxed max-w-[30ch]">{h.bio[lang]}</p>;
  const loc = (
    <div className="flex items-center gap-4">
      <p className="label text-mute text-right leading-loose">{h.loc[lang]}</p>
      <span className="size-12 rounded-full border border-ink/40 flex items-center justify-center"><Globe size={22} strokeWidth={1.2} aria-hidden /></span>
    </div>
  );
  return (
    <section className="relative overflow-clip md:h-[clamp(600px,58vw,760px)]">
      <div className="glow absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 aspect-square w-[140vw] md:w-auto md:h-[120%] z-0" aria-hidden />
      <div className={`${frame} relative h-full pt-5 md:pt-6 flex flex-col`}>
        <div className="flex justify-between label text-mute relative z-[1]">
          <span>{h.role[lang]}</span><span>{h.corner[lang]}</span>
        </div>
        <h1 className="fade-up w-full relative z-[1] mt-3">
          <span className="word"><span>{h.word[lang]}</span></span>
        </h1>

        {/* portrait, in front of the word: under it on phones, anchored to the bottom on wider screens */}
        <div className="relative z-[2] mx-auto -mt-[42vw] w-[78vw] aspect-[1790/2240] md:absolute md:left-1/2 md:bottom-0 md:mt-0 md:w-auto md:h-[104%] md:-translate-x-1/2">
          <div ref={g} className="h-full w-full fade-up-2 [mask-image:linear-gradient(to_bottom,#000_82%,transparent)] md:[mask-image:linear-gradient(to_bottom,#000_88%,transparent)]">
            <GraphicSlot src={slots.hero.src} alt={slots.hero.alt[lang]} label="grafika 1" className="block h-full w-full object-contain object-bottom" />
          </div>
          {/* phone: the bio lies over the left of the portrait, the flower beside it */}
          <p className="md:hidden absolute z-[3] -left-[3vw] bottom-[9%] w-[44vw] text-sm text-ink/80 leading-relaxed [text-shadow:0_1px_8px_#0e0b0b]">{h.bio[lang]}</p>
          <Flower size={240} rotate={-20} tiltY={-18} className="md:hidden absolute z-[3] -right-[36vw] top-[43%]" />
        </div>

        {/* phone: signature over the bottom of the portrait, then the tagline */}
        <div className="md:hidden relative z-[3] -mt-8 pb-10 flex flex-col gap-5">
          {sign}{tagline}
        </div>

        {/* desktop: text either side of the portrait */}
        <div className="max-md:hidden absolute inset-x-10 bottom-12 top-[64%] z-[3] flex justify-between pointer-events-none">
          <div className="flex flex-col gap-6 pointer-events-auto">{tagline}{cta}</div>
          <div className="flex flex-col justify-between items-end gap-6 pt-10 pointer-events-auto">{bio}{loc}</div>
        </div>
      </div>
      <Flower size={330} rotate={24} tiltY={-28} className="absolute -right-36 top-[56%] z-[2] max-md:hidden" />
    </section>
  );
}

function Projects({ lang }: { lang: Lang }) {
  const c = copy.projects;
  const [all, setAll] = useState(false);
  const [f, setF] = useState("featured");
  const list = !all ? projects.slice(0, 3) : f === "featured" ? projects : projects.filter((p) => p.cat.includes(f as never));
  return (
    <section id="projekty" className="panel">
      <div className="px-5 md:px-6 py-5 flex flex-wrap items-center justify-between gap-4 border-b bl">
        <h2 className={head}>{all ? c.title[lang] : c.selected[lang]} <Star /></h2>
        <button onClick={() => { setAll(!all); setF("featured"); }} className="label text-mute hover:text-ink flex items-center gap-3">
          {all ? c.less[lang] : c.all[lang]} <ArrowRight size={18} strokeWidth={1.2} aria-hidden />
        </button>
      </div>
      {all && (
        <div role="group" aria-label={c.title[lang]} className="px-5 md:px-6 py-4 flex flex-wrap gap-2 border-b bl">
          {c.filters.map((x) => (
            <button key={x.id} onClick={() => setF(x.id)} aria-pressed={f === x.id} className={`chip ${f === x.id ? "chip-on" : "hover:text-ink"}`}>
              {x.id === "featured" ? (lang === "pl" ? "Wszystkie" : "All") : x.l[lang]}
            </button>
          ))}
        </div>
      )}
      <div className="grid md:grid-cols-3 -mb-px md:-mr-px">
        {list.map((p) => <ProjectCard key={p.slug} p={p} index={projects.indexOf(p)} lang={lang} />)}
      </div>
    </section>
  );
}

function ProcessTools({ lang }: { lang: Lang }) {
  const t = copy.tools;
  return (
    <section className="panel relative grid md:grid-cols-12" aria-label={`${t.process[lang]}, ${t.title[lang]}`}>
      <div className="md:col-span-7 relative p-5 md:p-6 md:border-r bl overflow-hidden">
        <h2 className={head}>{t.process[lang]} <Star /></h2>
        <div className="mt-6 grid sm:grid-cols-[1fr_auto] gap-8 items-start">
          <ol className="flex flex-col gap-5">
            {t.steps.map((s) => (
              <li key={s.n} className="flex gap-5">
                <span className="font-serif text-3xl leading-none text-mute w-9 shrink-0">{s.n}</span>
                <div>
                  <h3 className="font-sans uppercase text-sm text-ink tracking-[0.08em]">{s.h[lang]}</h3>
                  <p className="mt-1 text-xs text-mute max-w-[28ch]">{s.d[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="relative flex flex-col items-end self-end max-sm:-mx-5 max-sm:pr-5 max-sm:pt-4" aria-hidden>
            {/* phone: a thin curve runs behind the flower */}
            <svg className="sm:hidden absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 72 C 28 62, 30 12, 100 4" fill="none" stroke="rgba(227,199,177,.2)" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="absolute right-6 top-0 size-56 rounded-full glow-soft" />
            <Flower size={190} rotate={-12} tiltX={18} className="relative self-center sm:self-start sm:-ml-4" />
            <p className="relative -mt-8 font-serif italic text-2xl md:text-[26px] leading-[1.15] text-ink/90 text-right [text-shadow:0_2px_12px_#0e0b0b]">{t.note[lang].split(" ").map((w, i) => <span key={i} className="block">{w}</span>)}</p>
          </div>
        </div>
      </div>
      <div className="md:col-span-5 p-5 md:p-6 border-t md:border-t-0 bl flex flex-col">
        <h2 className={head}>{t.title[lang]} <Star /></h2>
        <ul className="mt-6 grid grid-cols-2 gap-2">{t.items.map((x) => <ToolTile key={x} name={x} />)}</ul>
        <p className="label text-mute mt-5">{t.more[lang]}</p>
      </div>
    </section>
  );
}

function About({ lang }: { lang: Lang }) {
  const a = copy.about;
  return (
    <section id="o-mnie" className="panel">
      <div className="px-5 md:px-6 py-5 border-b bl"><h2 className={head}>{a.title[lang]} <Star /></h2></div>
      <div className="grid md:grid-cols-12">
        <p className="md:col-span-5 p-5 md:p-6 md:border-r bl font-serif text-4xl md:text-[38px] leading-[1.05]"><Rich s={a.headline[lang]} /></p>
        <div className="md:col-span-4 p-5 md:p-6 md:border-r bl space-y-4 text-sm md:text-xs text-mute border-t md:border-t-0">
          {a.text.map((p, i) => <p key={i} className={i === 0 ? "text-ink text-base md:text-sm" : ""}>{p[lang]}</p>)}
        </div>
        <dl className="md:col-span-3 border-t md:border-t-0 bl">
          {a.facts.map((f, i) => (
            <div key={i} className={`px-5 md:px-6 py-4 flex items-baseline gap-4 ${i ? "border-t bl" : ""}`}>
              <dt className="font-serif text-4xl md:text-[34px] leading-none w-20 md:w-16 shrink-0">{f.n}</dt>
              <dd className="label text-mute md:text-[10px]">{f.c[lang]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Contact({ lang }: { lang: Lang }) {
  const c = copy.contact;
  const row = "flex items-center gap-3 text-xs md:text-[10px] uppercase tracking-[0.1em] text-mute hover:text-ink";
  const ic = { size: 18, strokeWidth: 1.2, "aria-hidden": true } as const;
  return (
    <section id="kontakt" className="panel grid md:grid-cols-12" aria-labelledby="kont">
      <div className="md:col-span-4 p-5 md:p-6 md:border-r bl flex flex-col justify-center">
        <h2 id="kont" className="font-sans uppercase font-light text-2xl md:text-[22px] leading-tight tracking-[0.06em]">
          {c.lead[lang]}
          <span className="block font-script normal-case tracking-normal text-accent text-6xl md:text-[58px] mt-2 font-normal">{c.script[lang]}</span>
        </h2>
      </div>
      <div className="md:col-span-3 p-5 md:p-6 md:border-r bl border-t md:border-t-0 flex flex-col justify-center gap-4">
        <p className="font-sans uppercase text-sm md:text-xs tracking-[0.08em]">{c.open[lang]}</p>
        <p className="text-xs text-mute leading-relaxed">{c.text[lang]}</p>
        <a href={`mailto:${c.email}`} className="pill gap-3 self-start mt-2 whitespace-nowrap md:text-xs md:px-4 md:py-2">{c.send[lang]} <Star /></a>
      </div>
      <ul className="md:col-span-3 p-5 md:p-6 border-t md:border-t-0 bl flex flex-col justify-center gap-5">
        <li><a className="flex items-center gap-3 text-sm md:text-[11px] text-mute hover:text-ink break-all" href={`mailto:${c.email}`}><Mail {...ic} />{c.email}</a></li>
        <li><a className={row} href={c.linkedin} target="_blank" rel="noreferrer"><span aria-hidden className="size-[18px] border border-current flex items-center justify-center text-[9px] font-semibold normal-case">in</span>{c.ln}</a></li>
        <li className={row}><MapPin {...ic} />{copy.hero.loc[lang]}</li>
      </ul>
      <div className="relative md:col-span-2 border-t md:border-t-0 md:border-l bl overflow-hidden max-md:h-80">
        <Flower size={300} rotate={160} flip tiltX={-20} className="absolute -right-24 -top-6 md:-right-28 md:top-auto md:-bottom-10" style={{ opacity: 0.35 }} />
        <img src={slots.hero.src} alt="" className="relative h-full w-full object-contain object-bottom md:object-cover md:object-top grayscale contrast-110" />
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
    <main id="main">
      <Hero lang={lang} />
      <div className={`${frame} relative isolate`}>
        {/* dim flowers seen through the panels */}
        <Flower size={420} rotate={-70} flip tiltY={20} className="absolute left-0 top-16 -z-10 blur-[1px] max-md:hidden" style={{ opacity: 0.22 }} />
        <Flower size={460} rotate={140} tiltX={20} className="absolute left-[30%] top-[52%] -z-10 blur-[1px] max-md:hidden" style={{ opacity: 0.18 }} />
        <Projects lang={lang} />
        <ProcessTools lang={lang} />
        <About lang={lang} />
      </div>
    </main>
  );
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[70] focus:bg-bg focus:p-3">Skip to content</a>
      <div className="grain" aria-hidden />
      <Nav lang={lang} setLang={setLang} />
      {body}
      <footer className={`${frame} relative`}>
        <Contact lang={lang} />
        <p className="bg-wine label text-ink text-center py-4 flex items-center justify-center gap-3">{copy.contact.thanks[lang]} <Star /></p>
      </footer>
    </>
  );
}
