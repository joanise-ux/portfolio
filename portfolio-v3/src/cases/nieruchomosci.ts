/* The Atelier real estate case study (website concept), in both languages.
   The structure and the {{gap}} convention are described in types.ts. Facts
   come from atelier-realestate.vercel.app and the earlier case study in
   src/cases.js; images live in public/nieruchomosci/. */

import { t, gapRow, common as c, type CaseStudy } from "./types";

const pic = (f: string) => `${import.meta.env.BASE_URL}nieruchomosci/${f}`;

export const nieruchomosci: CaseStudy = {
  slug: "nieruchomosci",
  name: "Atelier",
  url: "https://atelier-realestate.vercel.app/",

  /* 0. Header */
  oneLiner: t(
    "Atelier to koncept butikowego biura nieruchomości, które zamiast katalogu pokazuje trzy domy i mówi, dlaczego właśnie te.",
    "Atelier is a concept for a boutique real estate agency that shows three houses instead of a catalogue, and says why these three."
  ),
  hero: { src: pic("nr-hero.jpg"), alt: t("Pierwszy ekran strony Atelier na laptopie i telefonie", "The first screen of the Atelier site on a laptop and a phone") },
  facts: [
    { k: t("Rola", "Role"), v: t("Całość: koncept, treść, UX, UI, wdrożenie", "End to end: concept, copy, UX, UI, build") },
    { k: t("Czas", "Timeline"), v: t("{{np. 2 tygodnie, 2026}}", "{{e.g. 2 weeks, 2026}}") },
    { k: t("Narzędzia", "Tools"), v: t("Claude", "Claude") },
    { k: t("Status", "Status"), v: t("Projekt własny, strona działa online", "Personal project, the site is live") },
  ],
  link: t("Zobacz stronę", "See the site"),

  /* 1. Problem */
  problem: {
    title: t("Dom za miliony wygląda jak ogłoszenie", "A house worth millions looks like a classified ad"),
    text: [
      t(
        "Strony biur nieruchomości wyglądają jak portale: filtry, dziesiątki ogłoszeń i formularze, które wyskakują po trzech sekundach. Przy domu za kilkanaście milionów to nie buduje zaufania, tylko poczucie, że jest się kolejnym leadem.",
        "Real estate agency sites look like listings portals: filters, dozens of listings and forms that pop up after three seconds. For a house worth millions that doesn't build trust; it makes you feel like one more lead."
      ),
      t(
        "Chciałam sprawdzić, jak wygląda strona biura premium, kiedy wyrzuci się z niej wszystko, co znamy z portali. {{Tu luka, którą widzisz na stronach prawdziwych biur premium.}}",
        "I wanted to see what a premium agency site looks like once you take out everything we know from portals. {{The gap you see on real premium agencies' sites.}}"
      ),
    ],
    image: { src: pic("nr-start.webp"), alt: t("Pierwszy ekran strony Atelier na telefonie", "The first screen of the Atelier site on a phone") },
  },

  /* 2. Audience */
  audience: {
    title: c.audienceTitle,
    text: t(
      "{{2–3 zdania o prawdziwych ludziach: kto kupuje albo sprzedaje dom w tym segmencie, z kim rozmawiałaś i czego oczekują od biura, zanim zadzwonią.}}",
      "{{2–3 sentences about real people: who buys or sells a house in this segment, who you talked to, and what they expect from an agency before they call.}}"
    ),
  },

  /* 3. Research */
  research: {
    title: c.researchTitle,
    tableTitle: c.tableTitle,
    cols: [t("Strona", "Site"), t("Oferty", "Listings"), t("Wyszukiwarka", "Search"), t("Kontakt", "Contact"), t("Ton", "Tone"), t("Wygląd", "Look")],
    rows: [
      gapRow("portal z ogłoszeniami", 5),
      gapRow("biuro premium 1", 5),
      gapRow("biuro premium 2", 5),
      {
        name: "Atelier",
        own: true,
        cells: [
          t("Trzy wybrane domy", "Three chosen houses"),
          t("Brak, zamiast filtrów duże zdjęcia", "None, large photos instead of filters"),
          t("Trzy pola, spotkania wyłącznie po umówieniu", "Three fields, meetings by appointment only"),
          t("Spokojny, pewny siebie", "Calm, confident"),
          t("Prawie czerń, Cormorant Garamond, mosiężny akcent", "Near black, Cormorant Garamond, a brass accent"),
        ],
      },
    ],
    verdict: t("{{Jedno zdanie: gdzie Atelier się wyróżnia na tle tabeli.}}", "{{One sentence: where Atelier stands out against the table.}}"),
    interviewsTitle: c.interviewsTitle,
    questions: [
      t("Jak szukałaś albo szukałbyś domu w tym segmencie?", "How did or would you look for a house in this segment?"),
      t("Co na stronie biura budzi zaufanie, a co je psuje?", "What on an agency's site builds trust, and what breaks it?"),
      t("Kiedy zdecydowałabyś się zadzwonić?", "When would you decide to call?"),
    ],
    quotes: c.quotes,
    insights: c.insights,
  },

  /* 4. Key decisions */
  decisions: {
    title: c.decisionsTitle,
    intro: c.decisionsIntro,
    items: [
      {
        title: t("Najpierw hasło, potem reszta", "The headline first, the rest after"),
        options: t(
          "Zacząć od siatki ofert i dopasować do niej ton albo zacząć od jednego zdania o biurze i pod nie dobrać wygląd.",
          "Start from a grid of listings and fit the tone to it, or start from one sentence about the agency and fit the look to it."
        ),
        choice: t(
          "Hasło „Nieruchomości wybrane, nie znalezione”, szeryfowy Cormorant Garamond w nagłówkach, prawie czarne tło i mosiężny akcent tylko w drobnych podpisach.",
          "The headline “Properties chosen, not found”, Cormorant Garamond serif for headings, an almost black background and a brass accent kept to small labels."
        ),
        why: t(
          "Hasło mówi, czym biuro różni się od portalu, zanim ktokolwiek zobaczy ofertę. Kolor wnoszą zdjęcia domów, więc nic z nimi nie konkuruje.",
          "The headline says how the agency differs from a portal before anyone sees a listing. The colour comes from the photos of the houses, so nothing competes with them."
        ),
        cost: t(
          "Strona zależy od zdjęć: przy słabszej sesji domu ciemne, puste tło nie ma czym się bronić.",
          "The site depends on the photos: with a weaker shoot, the dark, empty background has nothing to fall back on."
        ),
        image: { src: pic("nr-step-1.webp"), alt: t("Pierwszy ekran z hasłem na zdjęciu domu nocą", "The first screen with the headline over a house at night") },
      },
      {
        title: t("Trzy oferty zamiast katalogu", "Three offers instead of a catalogue"),
        options: t("Katalog z wyszukiwarką i filtrami albo kilka wybranych ofert.", "A catalogue with search and filters, or a few chosen offers."),
        choice: t(
          "Trzy oferty. Każda karta ma lokalizację, nazwę, metraż i cenę, nic więcej.",
          "Three offers. Each card has a location, a name, the floor area and the price, nothing more."
        ),
        why: t(
          "Biuro, które pracuje z niewieloma klientami, nie potrzebuje wyszukiwarki. Wybór jest usługą: to biuro mówi, które domy są warte uwagi. Duże zdjęcia robią to, co na portalach robią filtry.",
          "An agency that works with few clients doesn't need a search engine. Choosing is the service: the agency says which houses are worth your attention. Large photos do the job filters do on portals."
        ),
        cost: t(
          "Kto szuka czegoś konkretnego, nie sprawdzi sam, czy biuro to ma. Musi zadzwonić albo napisać.",
          "Anyone looking for something specific can't check whether the agency has it. They have to call or write."
        ),
        image: { src: pic("nr-step-2.webp"), alt: t("Sekcja z trzema wyróżnionymi nieruchomościami", "The section with three featured properties") },
      },
      {
        title: t("Ruch, który nie ponagla", "Motion that doesn't rush you"),
        options: t(
          "Efektowne animacje, które przyciągają uwagę, albo ruch tak spokojny, że prawie go nie widać.",
          "Showy animation that grabs attention, or motion so calm it's barely noticed."
        ),
        choice: t(
          "Sekcje pojawiają się łagodnie przy przewijaniu, a zdjęcie na pierwszym ekranie przesuwa się wolniej niż tekst. Przy włączonym ograniczeniu ruchu strona po prostu stoi.",
          "Sections fade in gently as you scroll, and the photo on the first screen moves slower than the text. With reduced motion turned on, the page simply stays still."
        ),
        why: t(
          "Tempo strony mówi tyle samo co tekst. Spokojny ruch pasuje do biura, które nie walczy o uwagę.",
          "The pace of a site says as much as its copy. Calm motion fits an agency that isn't fighting for attention."
        ),
        cost: t("Efekt przewijania trzeba sprawdzić na słabszych telefonach, żeby nie zacinał.", "The scroll effect has to be checked on slower phones so it doesn't stutter."),
      },
      {
        title: t("Kontakt bez wyskakujących okienek", "Contact without pop-ups"),
        options: t(
          "Wyskakujący formularz i czat, które łapią kontakt jak najwcześniej, albo spokojny formularz na końcu strony.",
          "A pop-up form and chat that capture the contact as early as possible, or a calm form at the end of the page."
        ),
        choice: t(
          "Kontakt to trzy pola i dopisek „spotkania wyłącznie po umówieniu”, bez wyskakujących okienek.",
          "Contact is three fields and a note, “meetings by appointment only”, with no pop-ups."
        ),
        why: t(
          "Klient premium sam decyduje, kiedy chce rozmawiać. Dopisek o spotkaniach po umówieniu buduje poczucie ekskluzywności.",
          "A premium client decides when they want to talk. The note about appointments only adds a sense of exclusivity."
        ),
        cost: t(
          "Mniej kontaktów niż przy agresywnym łapaniu leadów. {{Czy biuro premium by to zaakceptowało?}}",
          "Fewer contacts than aggressive lead capture would bring. {{Would a real premium agency accept that?}}"
        ),
        image: { src: pic("nr-step-3.webp"), alt: t("Sekcje Jak pracujemy i Kontakt", "The How we work and Contact sections") },
      },
    ],
  },

  /* 5. Flows */
  flows: {
    title: c.flowsTitle,
    items: [
      {
        title: t("Pierwszy ekran", "The first screen"),
        text: t(
          "Hasło na zdjęciu domu nocą. Strona ma cztery części: hasło, trzy oferty, cztery kroki współpracy i kontakt.",
          "The headline over a house at night. The site has four parts: the headline, three offers, four steps of working together, and contact."
        ),
        image: { src: pic("nr-start.webp"), alt: t("Pierwszy ekran na telefonie", "The first screen on a phone") },
      },
      {
        title: t("Oglądanie oferty", "Looking at an offer"),
        text: t(
          "Po najechaniu na kartę zdjęcie powoli się przybliża i przygasa, a tekst zostaje na swoim miejscu. {{Co dzieje się po kliknięciu w ofertę?}}",
          "On hover the photo slowly zooms in and dims, while the text stays where it is. {{What happens when you click an offer?}}"
        ),
        image: { src: pic("nr-detail.webp"), alt: t("Karta oferty po najechaniu kursorem", "An offer card on hover") },
      },
      {
        title: t("Jak pracujemy i kontakt", "How we work and contact"),
        text: t(
          "Cztery kroki współpracy tłumaczą, co się stanie po wysłaniu formularza. Od otwarcia strony do wysłania wiadomości: {{liczba}} kroków.",
          "Four steps of working together explain what happens after the form is sent. From opening the site to sending a message: {{number}} steps."
        ),
        image: { src: pic("nr-phone-2.webp"), alt: t("Sekcja Jak pracujemy na telefonie", "The How we work section on a phone") },
      },
      {
        title: t("Stany puste i błędów", "Empty and error states"),
        text: t(
          "{{Pokaż: formularz z błędem, potwierdzenie wysłania, brak sieci przy wysyłce.}}",
          "{{Show: the form with an error, the sent confirmation, no network while sending.}}"
        ),
        image: { src: "", alt: t("Stany puste i błędów", "Empty and error states") },
      },
    ],
  },

  /* 6. Validation */
  validation: {
    title: c.validationTitle,
    setup: t("Test z 5 osobami na stronie, 3 zadania:", "A test with 5 people on the site, 3 tasks:"),
    tasks: [
      t("Znajdź największy z trzech domów i jego cenę.", "Find the largest of the three houses and its price."),
      t("Umów spotkanie w sprawie jednego z domów.", "Book a meeting about one of the houses."),
      t("Powiedz własnymi słowami, czym to biuro różni się od portalu.", "Say in your own words how this agency differs from a portal."),
    ],
    results: c.results,
    changeTitle: c.changeTitle,
    change: c.change,
  },

  /* 7. What's next */
  next: {
    title: c.nextTitle,
    metricsTitle: c.metricsTitle,
    metrics: [
      t("Odsetek odwiedzających, którzy wysyłają formularz", "Share of visitors who send the form"),
      t("Kliknięcia w każdą z trzech ofert", "Clicks on each of the three offers"),
      t("Ile kontaktów kończy się spotkaniem", "How many contacts turn into a meeting"),
    ],
    v2Title: c.v2Title,
    v2: [
      t("Ten sam ton na stronie prawdziwego biura", "The same tone on a real agency's site"),
      t("{{np. podstrona każdej oferty z galerią i planem}}", "{{e.g. a page for each offer with a gallery and a floor plan}}"),
    ],
    learnedTitle: c.learnedTitle,
    learned: c.learned,
  },
};
