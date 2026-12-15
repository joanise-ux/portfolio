import { useEffect, useState } from "react";
import { copy, type Lang } from "../content";

const links = [["projekty", "projects"], ["o-mnie", "about"], ["kontakt", "contact"]] as const;

export default function Nav({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const n = copy.nav;
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = matchMedia("(min-width:768px)");
    const onWide = () => wide.matches && setOpen(false);
    addEventListener("keydown", esc);
    wide.addEventListener("change", onWide);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", esc); wide.removeEventListener("change", onWide); };
  }, [open]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    document.body.style.overflow = "";
    const target = `#/#${id}`;
    if (location.hash === target) document.getElementById(id)?.scrollIntoView();
    else location.hash = target;
  };

  const langSwitch = (
    <span className="flex items-center" role="group" aria-label={n.lang[lang]}>
      {(["pl", "en"] as Lang[]).map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="text-mute px-1" aria-hidden>/</span>}
          <button onClick={() => setLang(l)} aria-pressed={lang === l} lang={l} className={`min-h-11 min-w-11 md:min-h-0 md:min-w-0 ${lang === l ? "underline underline-offset-4" : "text-mute"}`}>{l.toUpperCase()}</button>
        </span>
      ))}
    </span>
  );

  const rowCls = "mx-auto max-w-[1440px] px-5 md:px-10 h-11 md:h-16 flex items-center justify-between gap-3";
  const logo = "font-serif text-xl md:text-2xl whitespace-nowrap";

  return (
    <header className="sticky top-0 z-50 bg-bg/85 backdrop-blur-md border-b bl py-2 md:py-0">
      <nav aria-label="Main" className={rowCls}>
        <a href="#/" className={logo}>{copy.name}</a>
        <ul className="hidden md:flex items-center gap-7 label">
          {links.map(([id, k]) => (
            <li key={id}><a href={`#/#${id}`} onClick={(e) => go(e, id)} className="hover:text-accent">{n[k][lang]}</a></li>
          ))}
          <li>{langSwitch}</li>
        </ul>
        <button className="md:hidden label min-h-11 pl-4 -mr-1" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
          {lang === "pl" ? "Menu" : "Menu"}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="md:hidden fixed inset-0 z-[100] bg-bg flex flex-col pt-2 pb-8">
          <div className={rowCls}>
            <a href="#/" className={logo} onClick={() => setOpen(false)}>{copy.name}</a>
            <button className="label min-h-11 pl-4 -mr-1" onClick={() => setOpen(false)} autoFocus>{lang === "pl" ? "Zamknij" : "Close"}</button>
          </div>
          <ul className="px-5 mt-10 flex-1">
            {links.map(([id, k]) => (
              <li key={id} className="border-b bl first:border-t">
                <a href={`#/#${id}`} onClick={(e) => go(e, id)} className="block font-serif text-6xl py-4 min-h-11">{n[k][lang]}</a>
              </li>
            ))}
          </ul>
          <div className="px-5 label">{langSwitch}</div>
        </div>
      )}
    </header>
  );
}
