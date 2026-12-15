export type Lang = "pl" | "en";
export type Cat = "ident" | "social" | "www" | "app";

/* Replace these paths (files in /public) to swap graphics. Empty = placeholder. */
export const slots = {
  hero: { src: "/joanna.webp", alt: { pl: "Portret Joanny Żuczkowskiej", en: "Portrait of Joanna Żuczkowska" } },
  about: { src: "", alt: { pl: "Portret / grafika", en: "Portrait / graphic" } },
};

export type Project = {
  slug: string; cat: Cat[]; year: string; image?: string; covers?: Record<string, string>;
  name: string; desc: { pl: string; en: string };
};
const TBD = "[do uzupełnienia]";
export const projects: Project[] = [
  { slug: "suoh", name: "SUOH", year: "2026", cat: ["ident", "www"], desc: { pl: "Marka i sklep z ręcznie robionymi torebkami.", en: "Brand and shop for handmade bags." } },
  { slug: "muro-coffee", name: "Muro Coffee", year: TBD, cat: ["ident", "social"], desc: { pl: "Identyfikacja i social media dla kawiarni. Projekt koncepcyjny.", en: "Identity and social media for a café. Concept project." } },
  { slug: "ume", name: "UME", year: "2026", cat: ["app"], desc: { pl: "Prywatny fotodziennik.", en: "A private photo diary." } },
  { slug: "danika", name: "Danika", year: "2025", cat: ["www"], desc: { pl: "Sklep internetowy z ubraniami.", en: "Online clothing shop." } },
  { slug: "kancelaria", name: "Kancelaria prawna", year: "2024", cat: ["ident"], desc: { pl: "Logo i papeteria dla prawnika.", en: "Logo and stationery for a lawyer." } },
  { slug: "nieruchomosci", name: "Nieruchomości", year: "2026", cat: ["www"], desc: { pl: "Koncept strony luksusowego biura nieruchomości.", en: "Website concept for a luxury real estate agency." } },
  { slug: "red-panda", name: "Red Panda Pomodoro", year: "2026", cat: ["app"], desc: { pl: "Timer do skupienia.", en: "A focus timer." } },
];

const t = (pl: string, en: string) => ({ pl, en });
export const copy = {
  nav: { about: t("O mnie", "About"), projects: t("Projekty", "Projects"), contact: t("Kontakt", "Contact"), lang: t("Zmień język", "Change language") },
  name: "Joanna Żuczkowska",
  hero: { word: t("PORTFOLIO", "PORTFOLIO"), role: t("UI & brand designer", "UI & brand designer"), cta: t("Zobacz projekty", "View projects"), loc: t("Wrocław / zdalnie", "Wrocław / remote") },
  about: {
    title: t("O mnie", "About me"),
    headline: t("Od **pomysłu** przez markę do **działającej strony.**", "From **idea** through brand to a **working website.**"),
    text: [
      t("Dobry design to dla mnie coś więcej niż estetyka. Zamieniam pomysły w obrazy, które mają cel.", "Good design is more than aesthetics to me. I turn ideas into images with a purpose."),
      t("Od 2022 roku projektuję marki, strony i aplikacje, w których pomysł nabiera życia.", "Since 2022 I have been designing brands, websites and apps where an idea comes to life."),
      t("Ciągle odkrywam, uczę się i tworzę.", "I keep discovering, learning and creating."),
    ],
    facts: [
      { n: "2022", c: t("od tego roku pracuję jako freelancerka", "freelancing since this year") },
      { n: "7", c: t("projektów w tym portfolio", "projects in this portfolio") },
      { n: "3", c: t("obszary: marka, strony, aplikacje", "areas: brand, websites, apps") },
    ],
  },
  tools: {
    process: t("Jak pracuję", "How I work"),
    title: t("Narzędzia", "Tools"),
    steps: [
      { n: "01", h: t("Rozmowa", "Conversation"), d: t("Ustalam, co projekt ma załatwić i dla kogo.", "I define what the project should achieve and for whom.") },
      { n: "02", h: t("Kierunek", "Direction"), d: t("Wybieram styl, kolory i typografię.", "I choose the style, colors and typography.") },
      { n: "03", h: t("Projekt", "Design"), d: t("Składam ekrany i materiały marki.", "I assemble screens and brand materials.") },
      { n: "04", h: t("Wdrożenie", "Launch"), d: t("Buduję stronę i sprawdzam ją na telefonie.", "I build the website and test it on a phone.") },
    ],
    items: ["Figma", "Figma Make", "Illustrator", "Photoshop", "Procreate", "CapCut", "Claude Design", "Claude Code", "HTML / CSS", "Supabase / SQL", "Vercel", "Slack"],
  },
  projects: {
    title: t("Projekty", "Projects"), view: t("Zobacz projekt →", "View project →"), next: t("Następny projekt", "Next project"),
    back: t("← Wszystkie projekty", "← All projects"), cover: t("Okładka projektu", "Project cover"), grafika: t("grafika", "graphic"),
    filters: [
      { id: "featured", l: t("Wybrane", "Featured") }, { id: "ident", l: t("Identyfikacja wizualna", "Visual identity") },
      { id: "social", l: t("Social media", "Social media") }, { id: "www", l: t("Strony www", "Websites") }, { id: "app", l: t("Aplikacje", "Apps") },
    ],
    cats: { ident: t("Identyfikacja wizualna", "Visual identity"), social: t("Social media", "Social media"), www: t("Strony www", "Websites"), app: t("Aplikacje", "Apps") },
    tbd: t(TBD, "[to be added]"),
    brief: t("Brief", "Brief"), problem: t("Problem", "Problem"), solution: t("Rozwiązanie", "Solution"), result: t("Efekt", "Result"),
    blocks: { logo: t("Logo", "Logo"), colors: t("Kolory", "Colors"), type: t("Typografia", "Typography"), use: t("Zastosowania", "Applications"), site: t("Strona", "Website") },
  },
  contact: { title: t("Napisz do mnie", "Write to me"), email: "zuczkowskaj@gmail.com", linkedin: "https://www.linkedin.com/in/joannazuczkowska", ln: "LinkedIn" },
};
