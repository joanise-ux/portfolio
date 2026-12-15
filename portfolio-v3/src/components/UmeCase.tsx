import { useEffect, useRef, useState, type ReactNode } from "react";
import { copy, projects, type Lang } from "../content";
import { ume, UME_URL, type L } from "../cases/ume";
import GraphicSlot from "./GraphicSlot";

/* The UME case study, laid out after the product-design structure in cases/ume.ts:
   0 header, 1 problem, 2 audience, 3 research, 4 decisions, 5 flows, 6 validation, 7 next. */

/* Renders {{gaps}} as highlighted notes, so unfilled places are easy to spot. */
function Txt({ s }: { s: string }) {
  return (
    <>
      {s.split(/(\{\{.*?\}\})/).map((part, i) => {
        const m = part.match(/^\{\{(.*)\}\}$/);
        if (!m) return <span key={i}>{part}</span>;
        return <mark key={i} className="todo">{m[1] || "…"}</mark>;
      })}
    </>
  );
}

const wrap = "mx-auto max-w-[1280px] px-4 md:px-10";

function Section({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="border-t bl">
      <div className={`${wrap} py-14 md:py-20 grid md:grid-cols-12 gap-6 md:gap-10`}>
        <header className="md:col-span-3">
          <span className="label text-accent">{n}</span>
          <h2 className="mt-3 text-3xl md:text-4xl leading-[1.05]">{title}</h2>
        </header>
        <div className="md:col-span-9 min-w-0">{children}</div>
      </div>
    </section>
  );
}

const Shot = ({ img, lang, className = "" }: { img: { src: string; alt: L }; lang: Lang; className?: string }) => (
  <figure className={`reveal border bl overflow-hidden ${className}`}>
    <GraphicSlot src={img.src || undefined} alt={img.alt[lang]} label={img.alt[lang]} className="block w-full h-auto min-h-[220px] object-cover" />
  </figure>
);

/* The logo animation loops while on screen; with reduced motion it stays on the finished logo and waits for a click. */
function LogoMotion({ lang }: { lang: Lang }) {
  const m = ume.problem.motion;
  const ref = useRef<HTMLVideoElement>(null);
  const [still] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const v = ref.current;
    if (!v || still) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, [still]);
  return (
    <video ref={ref} src={m.src} poster={m.poster} aria-label={m.label[lang]} muted loop playsInline preload="metadata" controls={still}
      className="block w-full h-auto aspect-square" />
  );
}

export default function UmeCase({ lang }: { lang: Lang }) {
  const c = copy.projects;
  const i = projects.findIndex((p) => p.slug === "ume");
  const next = projects[(i + 1) % projects.length];
  const r = ume.research;
  const d = ume.decisions;
  const v = ume.validation;
  const x = ume.next;
  return (
    <main id="main" className="ume">
      {/* 0. Header */}
      <section>
        <div className={`${wrap} pt-12 md:pt-20 pb-10`}>
          <a href="#/#projekty" className="label text-mute hover:text-ink">{c.back[lang]}</a>
          <h1 className="mt-8 text-7xl md:text-[160px] leading-[.9]">UME</h1>
          <p className="mt-6 max-w-[34ch] font-serif text-2xl md:text-4xl leading-[1.2]"><Txt s={ume.oneLiner[lang]} /></p>
        </div>
        <div className={wrap}>
          <figure className="border bl overflow-hidden">
            <img src={ume.hero.src} alt={ume.hero.alt[lang]} className="block w-full h-auto" />
          </figure>
          <div className="border border-t-0 bl bg-panel grid grid-cols-2 md:grid-cols-5">
            {ume.facts.map((f) => (
              <dl key={f.k.pl} className="p-5 border-b md:border-b-0 md:border-r bl">
                <dt className="label text-mute">{f.k[lang]}</dt>
                <dd className="mt-2 text-sm leading-[1.5]"><Txt s={f.v[lang]} /></dd>
              </dl>
            ))}
            <a href={UME_URL} target="_blank" rel="noopener" className="col-span-2 md:col-span-1 p-5 flex items-center justify-between gap-3 hover:bg-wine transition-colors">
              <span className="label">{ume.link[lang]}</span><span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </section>

      <div className="h-14 md:h-20" />

      {/* 1. Problem */}
      <Section n="01 · Problem" title={ume.problem.title[lang]}>
        <div className="grid md:grid-cols-9 gap-8 items-start">
          <div className="md:col-span-5 space-y-5 text-mute leading-[1.7]">
            {ume.problem.text.map((p) => <p key={p.pl}><Txt s={p[lang]} /></p>)}
          </div>
          <figure className="reveal md:col-span-4">
            <div className="border bl overflow-hidden bg-[#f0e3d2] flex justify-center">
              <LogoMotion lang={lang} />
            </div>
            <figcaption className="mt-3 text-sm text-mute leading-[1.6]">{ume.problem.motion.caption[lang]}</figcaption>
          </figure>
        </div>
      </Section>

      {/* 2. Audience */}
      <Section n={lang === "pl" ? "02 · Użytkownicy" : "02 · Users"} title={ume.audience.title[lang]}>
        <p className="max-w-prose text-mute leading-[1.7]"><Txt s={ume.audience.text[lang]} /></p>
      </Section>

      {/* 3. Research */}
      <Section n="03 · Research" title={r.title[lang]}>
        <h3 className="text-2xl">{r.tableTitle[lang]}</h3>
        <div className="mt-5 overflow-x-auto border bl">
          <table className="w-full min-w-[720px] text-sm text-left">
            <thead className="bg-panel">
              <tr>{r.cols.map((col) => <th key={col.pl} scope="col" className="label text-mute font-normal p-4 border-b bl">{col[lang]}</th>)}</tr>
            </thead>
            <tbody>
              {r.rows.map((row) => (
                <tr key={row.name} className={row.name === "UME" ? "bg-wine/40" : ""}>
                  <th scope="row" className="p-4 border-b bl font-serif text-lg font-normal whitespace-nowrap">{row.name}</th>
                  {row.cells.map((cell, j) => <td key={j} className="p-4 border-b bl text-mute leading-[1.5]"><Txt s={cell[lang]} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 font-serif text-2xl leading-[1.3]"><Txt s={r.verdict[lang]} /></p>

        <h3 className="mt-14 text-2xl">{r.interviewsTitle[lang]}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {r.questions.map((q) => <li key={q.pl} className="chip normal-case tracking-normal text-xs">{q[lang]}</li>)}
        </ul>
        <div className="mt-8 grid md:grid-cols-2 gap-8">
          <div>
            <span className="label text-mute">{lang === "pl" ? "Cytaty" : "Quotes"}</span>
            <ul className="mt-4 space-y-4">
              {r.quotes.map((q) => <li key={q.pl} className="font-serif text-xl leading-[1.35] border-l-2 border-accent pl-4">„<Txt s={q[lang]} />”</li>)}
            </ul>
          </div>
          <div>
            <span className="label text-mute">{lang === "pl" ? "Wnioski" : "Insights"}</span>
            <ol className="mt-4 space-y-4">
              {r.insights.map((q, j) => (
                <li key={q.pl} className="flex gap-4 leading-[1.6]"><span className="font-serif text-accent text-xl leading-none">{j + 1}</span><span className="text-mute"><Txt s={q[lang]} /></span></li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* 4. Decisions */}
      <Section n={lang === "pl" ? "04 · Decyzje" : "04 · Decisions"} title={d.title[lang]}>
        <p className="max-w-prose text-mute leading-[1.7]">{d.intro[lang]}</p>
        <ol className="mt-10 space-y-8">
          {d.items.map((item, j) => (
            <li key={item.title.pl} className="reveal border bl bg-panel">
              <header className="p-5 md:p-7 border-b bl flex items-baseline gap-4">
                <span className="font-serif text-3xl text-accent leading-none">{String(j + 1).padStart(2, "0")}</span>
                <h3 className="text-2xl md:text-3xl leading-[1.1]">{item.title[lang]}</h3>
              </header>
              <dl className="grid md:grid-cols-2">
                {[item.options, item.choice, item.why, item.cost].map((val, k) => (
                  <div key={k} className={`p-5 md:p-7 border-b bl ${k % 2 === 0 ? "md:border-r" : ""} ${k === 3 ? "bg-wine/25" : ""}`}>
                    <dt className={`label ${k === 3 ? "text-accent" : "text-mute"}`}>{d.labels[k][lang]}</dt>
                    <dd className="mt-3 leading-[1.65] text-[15px]"><Txt s={val[lang]} /></dd>
                  </div>
                ))}
              </dl>
              {"image" in item && item.image ? <div className="p-5 md:p-7"><Shot img={item.image} lang={lang} /></div> : null}
            </li>
          ))}
        </ol>
      </Section>

      {/* 5. Flows */}
      <Section n={lang === "pl" ? "05 · Flow" : "05 · Flows"} title={ume.flows.title[lang]}>
        <ol className="space-y-14">
          {ume.flows.items.map((f, j) => (
            <li key={f.title.pl} className="grid md:grid-cols-9 gap-6 items-start">
              <div className="md:col-span-3">
                <span className="label text-mute">{String(j + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-2xl leading-[1.1]">{f.title[lang]}</h3>
                <p className="mt-3 text-mute leading-[1.65] text-[15px]"><Txt s={f.text[lang]} /></p>
              </div>
              <Shot img={f.image} lang={lang} className="md:col-span-6" />
            </li>
          ))}
        </ol>
      </Section>

      {/* 6. Validation */}
      <Section n={lang === "pl" ? "06 · Walidacja" : "06 · Validation"} title={v.title[lang]}>
        <p className="text-mute">{v.setup[lang]}</p>
        <ol className="mt-4 grid md:grid-cols-3 gap-3">
          {v.tasks.map((task, j) => (
            <li key={task.pl} className="border bl p-5 bg-panel"><span className="label text-accent">{lang === "pl" ? "Zadanie" : "Task"} {j + 1}</span><p className="mt-2 font-serif text-xl leading-[1.25]">{task[lang]}</p></li>
          ))}
        </ol>
        <p className="mt-6 max-w-prose text-mute leading-[1.7]"><Txt s={v.results[lang]} /></p>
        <h3 className="mt-12 text-2xl">{v.changeTitle[lang]}</h3>
        <p className="mt-3 max-w-prose text-mute leading-[1.7]"><Txt s={v.change[lang]} /></p>
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          {[v.before, v.after].map((lbl) => (
            <figure key={lbl.pl}>
              <figcaption className="label text-mute mb-2">{lbl[lang]}</figcaption>
              <GraphicSlot alt={lbl[lang]} label={lbl[lang]} className="w-full aspect-[4/3] border bl" />
            </figure>
          ))}
        </div>
      </Section>

      {/* 7. Next */}
      <Section n={lang === "pl" ? "07 · Co dalej" : "07 · Next"} title={x.title[lang]}>
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <span className="label text-mute">{x.metricsTitle[lang]}</span>
            <ul className="mt-4 border-t bl">
              {x.metrics.map((m) => <li key={m.pl} className="py-4 border-b bl font-serif text-xl">{m[lang]}</li>)}
            </ul>
            <p className="mt-4 text-sm text-mute leading-[1.6]">{x.metricsNote[lang]}</p>
          </div>
          <div>
            <span className="label text-mute">{x.v2Title[lang]}</span>
            <ul className="mt-4 border-t bl">
              {x.v2.map((m) => <li key={m.pl} className="py-4 border-b bl font-serif text-xl">{m[lang]}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-12 border bl bg-panel p-6 md:p-8">
          <span className="label text-accent">{x.learnedTitle[lang]}</span>
          <p className="mt-3 font-serif text-2xl md:text-3xl leading-[1.25]"><Txt s={x.learned[lang]} /></p>
        </div>
      </Section>

      <a href={`#/projekt/${next.slug}`} className="block border-t bl hover:bg-panel">
        <div className={`${wrap} py-14 md:py-20`}>
          <span className="label text-mute">{c.next[lang]}</span>
          <span className="block font-serif text-5xl md:text-8xl mt-3">{next.name} →</span>
        </div>
      </a>
    </main>
  );
}
