import { copy, type Lang } from "../content";
export default function CategoryFilter({ lang, value, onChange }: { lang: Lang; value: string; onChange: (v: string) => void }) {
  return (
    <div role="group" aria-label={copy.projects.title[lang]} className="flex flex-wrap gap-x-8 gap-y-2">
      {copy.projects.filters.map((f) => (
        <button key={f.id} onClick={() => onChange(f.id)} aria-pressed={value === f.id}
          className={`font-serif text-3xl md:text-5xl ${value === f.id ? "italic underline underline-offset-8 decoration-1" : "text-mute hover:text-ink"}`}>
          {f.l[lang]}
        </button>
      ))}
    </div>
  );
}
