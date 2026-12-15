import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { copy, projects, slots, type Lang } from "./content";
import Nav from "./components/Nav";
import GraphicSlot from "./components/GraphicSlot";
import ToolTile from "./components/ToolTile";
import ProjectCard from "./components/ProjectCard";
import ProjectPage from "./components/ProjectPage";
import { Flower } from "./components/Flower";
import { useMotion } from "./motion";

function Rich({ s }: { s: string }) {
  return <>{s.split("**").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <span key={i}>{part}</span>))}</>;
}
/* The Figma file (Desktop – 1440, Mobile – 390): a 1200 px column of framed panels, 16 px from the edges on phones */
const frame = "mx-auto max-w-[1280px] px-4 md:px-10";
const Star = () => <span aria-hidden className="text-accent">✦</span>;
const head = "label text-ink flex items-center gap-3";
const fig = (f: string) => `${import.meta.env.BASE_URL}figma/${f}`;
const Icon = ({ f, size = 18, className = "" }: { f: string; size?: number; className?: string }) => (
  <img src={fig(`icons/${f}.svg`)} alt="" aria-hidden width={size} height={size} className={`shrink-0 ${className}`} />
);
/* The process curves (public/figma/process-curve*.svg), inline so the line can draw itself (.draw in index.css) */
const CurveDesktop = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden width={473} height={384} viewBox="0 0 473 384" fill="none" className={`draw ${className}`}>
    <path pathLength={1} d="M473 0.5C452.0 2.6 379.0 8.4 347 13C315.0 17.6 302.8 18.0 281 28C259.2 38.0 233.8 56.5 216 73C198.2 89.5 184.0 109.0 174 127C164.0 145.0 161.5 163.0 156 181C150.5 199.0 149.0 217.0 141 235C133.0 253.0 122.5 271.0 108 289C93.5 307.0 71.9 327.2 54 343C36.1 358.8 9.4 376.8 0.5 383.5" stroke="#352C29" strokeLinejoin="round" />
  </svg>
);
const CurveMobile = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden width={355} height={174} viewBox="0 0 355.234 173.958" preserveAspectRatio="none" overflow="visible" fill="none" className={`draw ${className}`}>
    <path pathLength={1} d="M355.197 0.498623L218.639 10.654C199.053 12.1106 180.131 18.3876 163.558 28.9263L155.772 33.8779C136.532 46.112 122.367 64.8918 115.89 86.7519C107.915 113.668 88.3811 135.643 62.5846 146.717L0.197236 173.499" stroke="#352C29" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
  </svg>
);

/* Hero tagline: the words rise in one after another (.word in index.css), after the big word and the portrait */
function Words({ text, start = 0.75 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="word" style={{ animationDelay: `${(start + i * 0.08).toFixed(2)}s` }}>{w}</span>
        </span>
      ))}
    </>
  );
}

/* mobile hero is drawn at 390 px wide and scales with the screen */
const m = (px: number) => `${(px / 3.9).toFixed(3)}vw`;

function Hero({ lang }: { lang: Lang }) {
  const h = copy.hero;
  const portrait = <GraphicSlot src={slots.hero.src} alt={slots.hero.alt[lang]} label="grafika 1" className="block h-full w-full object-fill grayscale" />;
  const loc = (
    <div className="flex items-center gap-4">
      <p className="label text-mute">{h.loc[lang]}</p>
      <span className="size-12 rounded-full border border-ink flex items-center justify-center"><Icon f="globe" size={22} /></span>
    </div>
  );
  return (
    <section className="relative overflow-clip">
      {/* ---------- desktop (Figma: Hero, 1440 × 836) ---------- */}
      <div className="max-md:hidden relative h-[clamp(640px,58vw,836px)]">
        <div className="glow absolute left-1/2 top-[-40px] -translate-x-1/2 size-[1000px]" aria-hidden />
        <div className={`${frame} relative h-full`}>
          <div className="relative h-full">
            <div className="flex justify-between label text-mute pt-6 relative z-[1]">
              <span>{h.role[lang]}</span><span>{h.corner[lang]}</span>
            </div>
            <h1 className="absolute left-[4.75%] right-[4.75%] top-[56px] z-[1]">
              <img src={fig("portfolio-word.svg")} alt={h.word[lang]} width={1086} height={449} className="fade-up block w-full h-auto" />
            </h1>
            {/* portrait in front of the word, anchored to the bottom (588 × 755) */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-0 h-[90.3%] aspect-[588/755] z-[2] fade-up-2">{portrait}</div>
            <div className="absolute inset-x-[-40px] bottom-0 h-[130px] bg-gradient-to-b from-transparent to-bg z-[3]" aria-hidden />
            <div className="absolute left-[5.6%] top-[64.1%] w-[330px] flex flex-col gap-6 z-[4]">
              <p key={lang} className="font-sans uppercase text-[26px] leading-[1.35] tracking-[0.06em]"><Words text={h.tagline[lang]} /></p>
              <a href="#/#projekty" className="pill gap-3 self-start">{h.cta[lang]} <Star /></a>
            </div>
            <p className="absolute left-[76.7%] top-[71.65%] w-[260px] text-sm leading-[1.6] text-mute z-[4]">{h.bio[lang]}</p>
            <div className="absolute left-[76.7%] bottom-[53px] z-[4]">{loc}</div>
            <p className="absolute left-[5.25%] top-[91.3%] font-script text-accent text-[48px] leading-none whitespace-nowrap z-[4]" aria-hidden>{copy.name}</p>
          </div>
        </div>
      </div>

      {/* ---------- phone (Figma: Hero, 390 × 626) ---------- */}
      <div className="md:hidden relative" style={{ height: m(626) }}>
        <div className="glow absolute rounded-full" style={{ left: m(-85), top: m(120), width: m(560), height: m(560) }} aria-hidden />
        <div className="absolute flex justify-between label text-mute" style={{ left: m(16), right: m(16), top: m(20) }}>
          <span>{h.role[lang]}</span><span>{h.corner[lang]}</span>
        </div>
        <h1 className="absolute" style={{ left: m(21), top: m(50), width: m(348) }}>
          <img src={fig("portfolio-word-mobile.svg")} alt={h.word[lang]} width={348} height={193} className="fade-up block w-full h-auto" />
        </h1>
        <div className="absolute fade-up-2" style={{ left: m(42), top: m(127), width: m(282), height: m(363) }}>{portrait}</div>
        <div className="absolute inset-x-0 bg-gradient-to-b from-transparent to-bg" style={{ top: m(400), height: m(90) }} aria-hidden />
        <p className="absolute text-sm leading-[1.6] text-mute" style={{ left: m(25), top: m(318), width: m(158) }}>{h.bio[lang]}</p>
        <Flower size={274} rotate={24} parallax={0.06} className="absolute" style={{ left: m(239), top: m(211), width: m(274), height: m(274), opacity: 0.67 }} />
        <p className="absolute font-script text-accent leading-none whitespace-nowrap" style={{ left: m(15), top: m(462), fontSize: m(38) }} aria-hidden>{copy.name}</p>
        <p className="absolute font-sans uppercase leading-[1.35] tracking-[0.06em]" style={{ left: m(16), right: m(16), top: m(517), fontSize: m(20) }} key={lang}><Words text={h.tagline[lang]} /></p>
      </div>
    </section>
  );
}

function Projects({ lang }: { lang: Lang }) {
  const c = copy.projects;
  const [all, setAll] = useState(false);
  const [f, setF] = useState("featured");
  const list = !all ? projects.slice(0, 3) : f === "featured" ? projects : projects.filter((p) => p.cat.includes(f as never));
  return (
    <section id="projekty" className="reveal panel relative">
      <div className="p-5 md:px-6 flex flex-col items-start md:flex-row md:items-center md:justify-between gap-3 border-b bl">
        <h2 className={head}>{all ? c.title[lang] : c.selected[lang]} <Star /></h2>
        <button onClick={() => { setAll(!all); setF("featured"); }} className="label text-mute hover:text-ink flex items-center gap-3">
          {all ? c.less[lang] : c.all[lang]} <Icon f="arrow" />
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
        {list.map((p, i) => <ProjectCard key={p.slug} p={p} index={projects.indexOf(p)} order={i % 3} lang={lang} />)}
      </div>
    </section>
  );
}

function Steps({ lang }: { lang: Lang }) {
  return (
    <ol className="flex flex-col gap-5">
      {copy.tools.steps.map((s, i) => (
        <li key={s.n} className="fact reveal reveal-sm flex gap-5" style={{ ["--d" as string]: i + 1 }}>
          <span className="fact-num font-serif text-[30px] leading-none text-mute w-9 shrink-0">{s.n}</span>
          <div>
            <h3 className="font-sans uppercase text-sm leading-[1.4] tracking-[0.08em] text-ink">{s.h[lang]}</h3>
            <p className="mt-1 text-xs leading-[1.6] text-mute md:w-[230px]">{s.d[lang]}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
const Note = ({ lang, className = "", style }: { lang: Lang; className?: string; style?: CSSProperties }) => (
  <p className={`font-serif italic text-2xl leading-[1.15] text-ink text-right w-[126px] ${className}`} style={style}>{copy.tools.note[lang]}</p>
);

function Tools({ lang }: { lang: Lang }) {
  const t = copy.tools;
  return (
    <>
      <ul className="grid grid-cols-2 gap-2">{t.items.map((x, i) => <ToolTile key={x} name={x} order={i + 1} />)}</ul>
      <p className="label text-mute">{t.more[lang]}</p>
    </>
  );
}

function ProcessTools({ lang }: { lang: Lang }) {
  const t = copy.tools;
  return (
    <>
      {/* desktop: one panel, process (698) | tools (500) */}
      <section className="max-md:hidden reveal panel relative flex" aria-label={`${t.process[lang]}, ${t.title[lang]}`}>
        <div className="relative w-[58.2%] min-h-[482px] border-r bl p-6">
          <h2 className={head}>{t.process[lang]} <Star /></h2>
          <div className="mt-6"><Steps lang={lang} /></div>
          <CurveDesktop className="absolute left-[224px] top-[98px] pointer-events-none" />
          <Flower size={179} rotate={-70} spin="spin-rev" className="absolute left-[58.9%] top-[161px]" style={{ opacity: 0.79 }} />
          <Note lang={lang} className="absolute right-5 top-[338px]" />
        </div>
        <div className="flex-1 p-6 flex flex-col gap-6">
          <h2 className={head}>{t.title[lang]} <Star /></h2>
          <Tools lang={lang} />
        </div>
      </section>

      {/* phone: two panels */}
      <section className="md:hidden reveal panel relative overflow-clip" aria-labelledby="proc-m">
        <div className="p-5 border-b bl"><h2 id="proc-m" className={head}>{t.process[lang]} <Star /></h2></div>
        <div className="px-5 pt-2 pb-6"><Steps lang={lang} /></div>
        <div className="relative h-[280px]" aria-hidden>
          <CurveMobile className="absolute left-0 top-0 w-full h-auto" />
          <Flower size={179} rotate={-70} spin="spin-rev" className="absolute left-[36%] top-px" style={{ opacity: 0.79 }} />
          <Note lang={lang} className="absolute right-6 top-[150px]" />
        </div>
      </section>
      <section className="md:hidden reveal panel" aria-labelledby="tools-m">
        <div className="p-5 border-b bl"><h2 id="tools-m" className={head}>{t.title[lang]} <Star /></h2></div>
        <div className="px-5 pt-2 pb-5 flex flex-col gap-4"><Tools lang={lang} /></div>
      </section>
    </>
  );
}

function About({ lang }: { lang: Lang }) {
  const a = copy.about;
  return (
    <section id="o-mnie" className="reveal panel">
      <div className="p-5 md:px-6 border-b bl"><h2 className={head}>{a.title[lang]} <Star /></h2></div>
      <div className="flex flex-col md:flex-row">
        <p className="md:w-[41.7%] p-5 md:p-6 max-md:border-b md:border-r bl font-serif text-[38px] md:text-5xl leading-[1.05]"><Rich s={a.headline[lang]} /></p>
        <div className="md:flex-1 p-5 md:p-6 max-md:border-b md:border-r bl flex flex-col gap-3.5 md:gap-4">
          {a.text.map((p, i) => <p key={i} className={i === 0 ? "text-ink text-base leading-[1.5]" : "text-sm leading-[1.6] text-mute"}>{p[lang]}</p>)}
        </div>
        <dl className="md:w-[25%]">
          {a.facts.map((f, i) => (
            <div key={i} className={`fact px-5 md:px-6 py-4 flex items-center gap-4 ${i ? "border-t bl" : ""}`}>
              <dt className="fact-num font-serif text-[40px] leading-none w-20 shrink-0">{f.n}</dt>
              <dd className="label text-mute md:w-[150px]">{f.c[lang]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Contact({ lang }: { lang: Lang }) {
  const c = copy.contact;
  const row = "flex items-center gap-4 text-xs leading-[1.3] uppercase tracking-[0.1em] text-mute hover:text-ink";
  return (
    <section id="kontakt" className="reveal panel flex flex-col md:flex-row" aria-labelledby="kont">
      <div className="md:w-[33.3%] px-5 py-7 md:p-8 max-md:border-b md:border-r bl flex flex-col justify-center gap-1">
        <h2 id="kont" className="font-sans uppercase text-[22px] md:text-[26px] leading-[1.35] tracking-[0.06em]">
          {c.lead[lang]}
          <span className="block font-script normal-case tracking-normal text-accent text-[58px] md:text-7xl leading-none mt-1">{c.script[lang]}</span>
        </h2>
      </div>
      <div className="md:flex-1 px-5 py-6 md:p-8 max-md:border-b md:border-r bl flex flex-col justify-center items-start gap-3.5 md:gap-4">
        <p className="font-sans uppercase text-sm leading-[1.4] tracking-[0.08em]">{c.open[lang]}</p>
        <p className="text-xs leading-[1.6] text-mute md:w-[230px]">{c.text[lang]}</p>
        <a href={`mailto:${c.email}`} className="pill gap-3">{c.send[lang]} <Star /></a>
      </div>
      <ul className="md:flex-1 px-5 py-6 md:p-8 max-md:border-b bl flex flex-col justify-center gap-[18px] md:gap-5">
        <li><a className="flex items-center gap-4 text-sm leading-[1.6] text-mute hover:text-ink" href={`mailto:${c.email}`}><Icon f="mail" />{c.email}</a></li>
        <li><a className={row} href={c.linkedin} target="_blank" rel="noreferrer"><span aria-hidden className="size-[18px] border border-current flex items-center justify-center text-[9px] font-medium normal-case">in</span>{c.ln}</a></li>
        <li className={row}><Icon f="pin" />{copy.hero.loc[lang]}</li>
      </ul>
      <div className="relative md:w-[200px] h-[288px] md:h-auto md:min-h-[210px] md:border-l bl overflow-hidden">
        <img src={slots.hero.src} alt="" className="absolute inset-0 h-full w-full object-contain object-bottom grayscale md:z-[6]" />
        {/* Figma: Kwiat – kontakt, kept behind the photo */}
        <div aria-hidden className="max-md:hidden absolute inset-0 overflow-hidden opacity-[0.25]">
          <img src={`${import.meta.env.BASE_URL}flower.webp`} alt="" className="absolute max-w-none" style={{ left: "54.37%", top: "-80.89%", width: "359.81%", height: "278.92%" }} />
        </div>
        <Flower size={300} rotate={22} parallax={0.05} className="md:hidden absolute right-[-110px] top-[20px]" style={{ opacity: 0.25 }} />
      </div>
    </section>
  );
}

function parse(h: string) {
  const m = h.match(/^#\/projekt\/(.+)$/);
  return { slug: m?.[1] ?? null, anchor: h.match(/^#\/#(.+)$/)?.[1] ?? null };
}

/* Faint flowers laid over the page, at the positions of the Figma frame "Desktop – 1440"
   (x from the frame's left edge, y from the bottom of the 64 px navigation). Desktop only. */
const flowerSrc = `${import.meta.env.BASE_URL}flower.webp`;
type DecoProps = { x: number; y: number; w: number; h: number; rotate: number; iw: number; ih: number; opacity: number };
function Deco({ x, y, w, h, rotate, iw, ih, opacity, k = 0.08, rev = false }: DecoProps & { k?: number; rev?: boolean }) {
  return (
    <div data-parallax={k} className="absolute flex items-center justify-center" style={{ left: x, top: y - 64, width: w, height: h }}>
      <div className="relative" style={{ transform: `rotate(${rotate}deg)`, width: iw, height: ih }}>
        <img src={flowerSrc} alt="" className={`${rev ? "spin-rev" : "spin"} absolute inset-0 size-full max-w-none object-cover`} style={{ opacity }} />
      </div>
    </div>
  );
}
function Decor() {
  return (
    <div aria-hidden className="max-md:hidden pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      <div className="absolute top-0 bottom-0 left-1/2 w-[1440px] ml-[-720px]">
        <Deco x={882} y={75 + 64} w={642.597} h={643.943} rotate={140} iw={451.138} ih={462.058} opacity={0.13} />
        <Deco k={0.12} rev x={46} y={1593} w={642.597} h={643.943} rotate={140} iw={451.138} ih={462.058} opacity={0.13} />
        <Deco k={0.05} x={665.69} y={1919.1} w={615.224} h={619.741} rotate={27.99} iw={451.138} ih={462.058} opacity={0.09} />
      </div>
    </div>
  );
}

export default function App() {
  useMotion();
  const [lang, setLang] = useState<Lang>("pl");
  /* A section anchor left in the address (#/#projekty after a menu click) must not make a fresh visit
     skip the hero: drop it on first load and start at the top. Clicks inside the page still scroll. */
  const [hash, setHash] = useState(() => {
    if (!/^#\/#/.test(location.hash)) return location.hash;
    history.replaceState(null, "", location.pathname + location.search);
    return "";
  });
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
      <div className={`${frame} relative`}>
        <div className="relative">
          <Projects lang={lang} />
          <ProcessTools lang={lang} />
          <About lang={lang} />
        </div>
      </div>
    </main>
  );
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[70] focus:bg-bg focus:p-3">Skip to content</a>
      <div className="grain" aria-hidden />
      <Nav lang={lang} setLang={setLang} />
      <div className="relative">
      {body}
      <footer className={`${frame} relative pb-8 md:pb-10`}>
        <Contact lang={lang} />
        <p className="bg-wine label text-ink text-center py-4 flex items-center justify-center gap-3">{copy.contact.thanks[lang]} <Star /></p>
      </footer>
      {!slug && <Decor />}
      </div>
    </>
  );
}
