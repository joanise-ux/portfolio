/* The shape every case study follows (the structure first written for UME):
   0 header, 1 problem, 2 audience, 3 research, 4 decisions, 5 flows,
   6 validation, 7 next.

   Text in {{double braces}} is a gap still to be filled: it shows on the page
   as a highlighted note, so nothing invented passes for a fact. An image with
   an empty `src` shows a placeholder slot. To add a case study, copy a file in
   this folder, fill it in and list it in cases/index.ts. */

export type L = { pl: string; en: string };
export const t = (pl: string, en: string): L => ({ pl, en });
export type Img = { src: string; alt: L };

export type CaseStudy = {
  slug: string; // the project's slug in content.ts
  name: string;
  url?: string; // live site or prototype

  /* 0. Header: one sentence, a mockup of 2–3 screens, a row of facts */
  oneLiner: L;
  hero: Img;
  facts: { k: L; v: L }[];
  link?: L;

  /* 1. Problem */
  /* `motion` (a looping clip, e.g. a logo animation) takes the image's place */
  problem: { title: L; text: L[]; image?: Img; motion?: { src: string; poster: string; label: L; caption: L } };

  /* 2. Who it's for: real people, no stock persona */
  audience: { title: L; text: L };

  /* 3. Research: a comparison table, then short conversations */
  research: {
    title: L;
    tableTitle: L;
    cols: L[]; // the first is the name column
    rows: { name: string; own?: boolean; cells: L[] }[];
    verdict: L;
    interviewsTitle: L;
    questions: L[];
    quotes: L[];
    insights: L[];
  };

  /* 4. Key decisions, each as options → choice → why → cost */
  decisions: {
    title: L;
    intro: L;
    items: { title: L; options: L; choice: L; why: L; cost: L; image?: Img }[];
  };

  /* 5. Key flows and screens */
  flows: { title: L; items: { title: L; text: L; image: Img }[] };

  /* 6. Validation: a test on the prototype, one change before and after */
  validation: {
    title: L;
    setup: L;
    tasks: L[];
    results: L;
    changeTitle: L;
    change: L;
    before?: Img;
    after?: Img;
  };

  /* 7. What's next and how success is measured */
  next: {
    title: L;
    metricsTitle: L;
    metrics: L[];
    metricsNote?: L;
    v2Title: L;
    v2: L[];
    learnedTitle: L;
    learned: L;
  };
};

/* Labels shared by every case study. */
export const labels = {
  decision: [t("Opcje", "Options"), t("Wybór", "Choice"), t("Dlaczego", "Why"), t("Koszt", "Cost")],
  sections: [
    t("01 · Problem", "01 · Problem"),
    t("02 · Użytkownicy", "02 · Users"),
    t("03 · Research", "03 · Research"),
    t("04 · Decyzje", "04 · Decisions"),
    t("05 · Flow", "05 · Flows"),
    t("06 · Walidacja", "06 · Validation"),
    t("07 · Co dalej", "07 · Next"),
  ],
  quotes: t("Cytaty", "Quotes"),
  insights: t("Wnioski", "Insights"),
  task: t("Zadanie", "Task"),
  before: t("Przed", "Before"),
  after: t("Po", "After"),
};

/* A competitor row still to be filled in: `cols` cells after the name. */
export const gapRow = (name: string, cols: number) => ({ name: `{{${name}}}`, cells: Array.from({ length: cols }, () => t("{{}}", "{{}}")) });

/* Parts that read the same in every case study. */
export const common = {
  decisionsTitle: t("Kluczowe decyzje", "Key decisions"),
  decisionsIntro: t(
    "Każda decyzja według tego samego schematu: jakie były opcje, co wybrałam, dlaczego i ile to kosztowało.",
    "Every decision follows the same pattern: what the options were, what I chose, why, and what it cost."
  ),
  interviewsTitle: t("5 rozmów po 15 minut", "5 conversations, 15 minutes each"),
  quotes: [t("{{cytat 1}}", "{{quote 1}}"), t("{{cytat 2}}", "{{quote 2}}"), t("{{cytat 3}}", "{{quote 3}}")],
  insights: [t("{{wniosek 1}}", "{{insight 1}}"), t("{{wniosek 2}}", "{{insight 2}}"), t("{{wniosek 3}}", "{{insight 3}}")],
  results: t("{{Wyniki: ile osób wykonało każde zadanie i co sprawiło trudność.}}", "{{Results: how many people completed each task and what was hard.}}"),
  changeTitle: t("Co zmieniłam po teście", "What I changed after the test"),
  change: t("{{Jedna zmiana: co nie działało, co zmieniłaś i dlaczego.}}", "{{One change: what didn't work, what you changed and why.}}"),
  nextTitle: t("Co dalej i jak mierzyłabym sukces", "What's next and how I'd measure success"),
  metricsTitle: t("Metryki", "Metrics"),
  v2Title: t("Plan v2", "v2 plan"),
  learnedTitle: t("Czego się nauczyłam", "What I learned"),
  learned: t("{{Jedno zdanie o tym, czego się nauczyłaś.}}", "{{One sentence on what you learned.}}"),
  audienceTitle: t("Dla kogo", "Who it's for"),
  researchTitle: t("Research", "Research"),
  tableTitle: t("Analiza konkurencji", "Competitor analysis"),
  flowsTitle: t("Kluczowe flow i ekrany", "Key flows and screens"),
  validationTitle: t("Walidacja", "Validation"),
};
