/* The DANIKA case study (brand and website), in both languages. The structure
   and the {{gap}} convention are described in types.ts. Facts come from the
   live site, danika.store; screenshots of it and its product photos live in
   public/danika/. Everything the site can't tell (research, tests, numbers,
   timeline) is left as a {{gap}}. */

import { t, type CaseStudy } from "./types";

const pic = (f: string) => `${import.meta.env.BASE_URL}danika/${f}`;

export const danika: CaseStudy = {
  slug: "danika",
  name: "DANIKA",
  url: "https://danika.store/",

  /* 0. Header */
  oneLiner: t(
    "DANIKA to polska marka, która przenosi hafty ludowe do ubrań na co dzień. Jeden haftowany detal na prostym kroju, bez przebrania.",
    "DANIKA is a Polish brand that brings folk embroidery into everyday clothes. One embroidered detail on a simple cut, never a costume."
  ),
  hero: {
    src: pic("dk-hero.jpg"),
    alt: t(
      "Pierwszy ekran danika.store: wielkie logo DANIKA na zdjęciu pary w haftowanych ubraniach i hasło Polskie wzory ludowe w ubraniach na co dzień",
      "The first screen of danika.store: a large DANIKA logo over a couple in embroidered clothes, and the line Polish folk patterns in everyday clothes"
    ),
  },
  facts: [
    { k: t("Rola", "Role"), v: t("Całość: marka, research, UX, UI, wdrożenie", "End to end: brand, research, UX, UI, build") },
    { k: t("Czas", "Timeline"), v: t("{{np. 4 tygodnie, 2025}}", "{{e.g. 4 weeks, 2025}}") },
    { k: t("Narzędzia", "Tools"), v: t("HTML, CSS, JavaScript, Netlify, {{inne}}", "HTML, CSS, JavaScript, Netlify, {{others}}") },
    { k: t("Status", "Status"), v: t("Strona działa, zbiera listę oczekujących przed startem sprzedaży", "The site is live and collecting a waitlist before sales open") },
  ],
  link: t("Zobacz stronę", "See the site"),

  /* 1. Problem */
  problem: {
    title: t("Tradycja, której nikt nie nosi na co dzień", "A tradition nobody wears day to day"),
    text: [
      t(
        "Ubrania z sieciówek są do siebie podobne. Polskie stroje ludowe są piękne, ale prawie nikt nie zakłada ich w zwykły wtorek. Mamy hafty z Łowicza, Kurpiów, Kaszub i Krakowa, korale, kroje żupana i delii, a prawie nic z tego nie trafia do szafy.",
        "High-street clothes all look alike. Polish folk costumes are beautiful, but almost nobody wears them on an ordinary Tuesday. We have embroidery from Łowicz, Kurpie, Kashubia and Kraków, coral beads, the cuts of the żupan and the delia, and almost none of it reaches the wardrobe."
      ),
      t(
        "Korea, Japonia i Chiny pokazują, że da się inaczej: hanbok w streetwearze, bluzy z tradycyjnym zapięciem, kolekcje dużych marek zbudowane na lokalnych wzorach. W Polsce takich ubrań brakowało. {{Tu luka, którą widzisz u polskich marek, które już sięgają po folklor: np. pełne wzory jak w stroju, pamiątkowy charakter, brak historii wzoru.}}",
        "Korea, Japan and China show it can be done differently: hanbok in streetwear, hoodies with traditional fastenings, whole collections by big brands built on local patterns. Poland was missing clothes like that. {{The gap you see in Polish brands already using folklore: e.g. all-over patterns like a costume, a souvenir feel, no story behind the pattern.}}"
      ),
    ],
    image: { src: pic("dk-podszewka.jpg"), alt: t("Haftowany tulipan na bordowej podszewce czarnego płaszcza", "An embroidered tulip on the burgundy lining of a black coat") },
  },

  /* 2. Audience */
  audience: {
    title: t("Dla kogo", "Who it's for"),
    text: t(
      "Kolekcja ma linię damską i męską oraz rzeczy do noszenia w parze. {{2–3 zdania o prawdziwych ludziach, z którymi rozmawiałaś: kim są, czy dziś noszą coś z motywem ludowym, co ich przyciąga, a co odstrasza. Bez persony ze stocka.}}",
      "The collection has a women's line, a men's line and pieces meant to be worn as a couple. {{2–3 sentences about the real people you talked to: who they are, whether they wear anything with a folk motif today, what draws them in and what puts them off. No stock persona.}}"
    ),
  },

  /* 3. Research */
  research: {
    title: t("Research", "Research"),
    tableTitle: t("Analiza konkurencji", "Competitor analysis"),
    cols: [t("Marka", "Brand"), t("Wzór", "Pattern"), t("Krój", "Cut"), t("Cena", "Price"), t("Produkcja", "Production"), t("Wygląd", "Look")],
    rows: [
      { name: "{{marka 1}}", cells: [t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}")] },
      { name: "{{marka 2}}", cells: [t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}")] },
      { name: "{{marka 3}}", cells: [t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}")] },
      { name: "{{sieciówka}}", cells: [t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}")] },
      {
        name: "DANIKA",
        own: true,
        cells: [
          t("Jeden haft z nazwą regionu i historią na karcie", "One embroidery, named after its region, with its story on a card"),
          t("Proste, szerokie kroje do miasta", "Simple, wide cuts for the city"),
          t("59–2 190 zł", "59–2,190 PLN"),
          t("Szyte w Polsce, małe serie, na zamówienie", "Made in Poland, small runs, made to order"),
          t("Bordo, czerń i krem, spokojny edytorial", "Burgundy, black and cream, a calm editorial"),
        ],
      },
    ],
    verdict: t("{{Jedno zdanie: gdzie DANIKA się wyróżnia na tle tabeli.}}", "{{One sentence: where DANIKA stands out against the table.}}"),
    interviewsTitle: t("5 rozmów po 15 minut", "5 conversations, 15 minutes each"),
    questions: [
      t("Czy nosisz coś z motywem ludowym? Dlaczego tak albo nie?", "Do you wear anything with a folk motif? Why or why not?"),
      t("Gdzie kończy się ozdoba, a zaczyna przebranie?", "Where does decoration end and costume begin?"),
      t("Ile zapłaciłabyś za płaszcz szyty w Polsce na zamówienie?", "What would you pay for a coat made to order in Poland?"),
    ],
    quotes: [t("{{cytat 1}}", "{{quote 1}}"), t("{{cytat 2}}", "{{quote 2}}"), t("{{cytat 3}}", "{{quote 3}}")],
    insights: [t("{{wniosek 1}}", "{{insight 1}}"), t("{{wniosek 2}}", "{{insight 2}}"), t("{{wniosek 3}}", "{{insight 3}}")],
  },

  /* 4. Key decisions: options → choice → why → cost */
  decisions: {
    title: t("Kluczowe decyzje", "Key decisions"),
    intro: t(
      "Każda decyzja według tego samego schematu: jakie były opcje, co wybrałam, dlaczego i ile to kosztowało.",
      "Every decision follows the same pattern: what the options were, what I chose, why, and what it cost."
    ),
    items: [
      {
        title: t("Jeden detal zamiast wzoru od stóp do głów", "One detail instead of a pattern head to toe"),
        options: t(
          "Ubrania całe we wzorze, jak strój ludowy, nadruk motywu albo jeden haftowany akcent na prostym kroju.",
          "Clothes covered in pattern like a folk costume, a printed motif, or one embroidered accent on a simple cut."
        ),
        choice: t(
          "Na każdej rzeczy jest jeden haft. Każdy motyw ma nazwę regionu na metce, a karta dołączona do ubrania opowiada, skąd pochodzi i co znaczy.",
          "Every piece carries one embroidery. Each motif has its region on the label, and a card that comes with the garment tells where it's from and what it means."
        ),
        why: t(
          "Detal ma zdobić, a nie przebierać. Jeden haft da się nosić do pracy, a historia wzoru sprawia, że to nie jest ozdobnik, tylko pamiątka konkretnego miejsca. Ten sam łowicki tulipan raz jest na zewnątrz płaszcza damskiego, a raz ukryty w podszewce męskiego.",
          "A detail should adorn you, not dress you up. One embroidery can be worn to work, and the pattern's story makes it a keepsake of a real place rather than an ornament. The same Łowicz tulip is on the outside of the women's coat and hidden in the lining of the men's."
        ),
        cost: t(
          "Z daleka marka jest mniej rozpoznawalna niż ubranie całe w kwiatach, a haft ton w ton na bluzie widać dopiero w świetle. Ciężar komunikacji przechodzi na zdjęcia i opisy.",
          "From a distance the brand is less recognisable than clothes covered in flowers, and the tone-on-tone embroidery on the hoodie only shows in the light. The photos and descriptions have to carry the message."
        ),
        image: { src: pic("dk-tulipan.jpg"), alt: t("Karta płaszcza męskiego z haftem na podszewce i podpis Ten sam tulipan, raz na zewnątrz, raz w środku", "The men's coat card with the embroidered lining and the line The same tulip, once outside, once inside") },
      },
      {
        title: t("Trzy poziomy haftu: Szept, Akcent, Święto", "Three levels of embroidery: Whisper, Accent, Celebration"),
        options: t(
          "Podział tylko na linię damską i męską albo dodatkowa skala, która mówi, ile tradycji widać na ubraniu.",
          "Splitting the collection only into women's and men's lines, or adding a scale that says how much tradition shows on a garment."
        ),
        choice: t(
          "Każda rzecz ma poziom: Szept to haft ukryty albo ton w ton, Akcent to jeden widoczny motyw, a Święto to najbogatsza rzecz na wieczory, na które się czeka. Są też rzeczy bez haftu, jak spodnie do koszuli.",
          "Every piece has a level: Whisper is embroidery that's hidden or tone on tone, Accent is one visible motif, and Celebration is the richest piece, for the evenings you wait for. Some pieces have no embroidery at all, like the trousers that go with the shirt."
        ),
        why: t(
          "Wieś zawsze miała strój codzienny i odświętny. Skala pozwala każdemu wybrać, ile tradycji chce pokazać, od podszewki, którą widzi tylko noszący, po sukienkę na Wigilię.",
          "The village always had everyday and festive dress. The scale lets everyone choose how much tradition to show, from a lining only the wearer sees to a dress for Christmas Eve."
        ),
        cost: t(
          "To dodatkowa warstwa, którą trzeba wyjaśnić. {{Czy klientki rozumieją poziomy bez objaśnienia? Gdzie je tłumaczysz?}}",
          "It's one more layer that needs explaining. {{Do customers understand the levels without an explanation? Where do you explain them?}}"
        ),
        image: { src: pic("dk-sukienka.jpg"), alt: t("Karta sukienki odświętnej z gorsetem, Linia damska · Święto", "The festive corset dress card, Women's line · Celebration") },
      },
      {
        title: t("Lista oczekujących zamiast sklepu od pierwszego dnia", "A waitlist instead of a shop from day one"),
        options: t(
          "Pełny sklep z koszykiem i płatnościami, przedsprzedaż albo strona z kolekcją i listą oczekujących.",
          "A full shop with a cart and payments, pre-orders, or a site with the collection and a waitlist."
        ),
        choice: t(
          "Strona pokazuje całą kolekcję z cenami, ale zamiast „Do koszyka” każda rzecz ma „Daj znać, gdy ruszą zamówienia”. Zapis to jedno pole: adres e-mail.",
          "The site shows the whole collection with prices, but instead of “Add to cart” each piece says “Let me know when orders open”. Signing up is one field: an email address."
        ),
        why: t(
          "Większość rzeczy jest szyta na zamówienie, w krótkich seriach. Lista sprawdza popyt, zanim powstanie pierwsza seria, a osoby z listy pomagają wybrać, które modele uszyjemy na start. Nawet kolor jeansów na start wybierze ankieta.",
          "Most pieces are made to order, in short runs. The list tests demand before the first run is sewn, and the people on it help choose which models are made first. Even the launch colour of the jeans will be picked by a survey."
        ),
        cost: t(
          "Na razie zero sprzedaży, a ktoś gotowy kupić dziś musi czekać i może nie wrócić. Pełny proces zakupu wciąż jest do zaprojektowania.",
          "No sales for now, and someone ready to buy today has to wait and may not come back. The full purchase flow is still to be designed."
        ),
        image: { src: pic("dk-lista.jpg"), alt: t("Sekcja Pierwsza kolekcja jest w drodze z polem na adres e-mail", "The First collection is on its way section with an email field") },
      },
      {
        title: t("Szyte w Polsce, a cena powiedziana wprost", "Made in Poland, with the price explained openly"),
        options: t(
          "Tańsza produkcja masowa za granicą albo polskie tkaniny, polscy rzemieślnicy i małe serie.",
          "Cheaper mass production abroad, or Polish fabrics, Polish craftspeople and small runs."
        ),
        choice: t(
          "Polska produkcja w krótkich seriach, kilka dopracowanych modeli zamiast pełnych wieszaków. Strona mówi otwarcie, że ceny są wyższe niż w sieciówkach i dlaczego.",
          "Polish production in short runs, a few refined models instead of full rails. The site says openly that prices are higher than on the high street, and why."
        ),
        why: t(
          "Marka, która opowiada o lokalnym rzemiośle, nie może szyć masowo gdzie indziej. Zamiast ukrywać cenę, tłumaczę ją: płacisz za staranne wykonanie i rzecz, która posłuży latami.",
          "A brand that tells the story of local craft can't mass-produce somewhere else. Rather than hide the price, I explain it: you pay for careful work and a piece that will last for years."
        ),
        cost: t(
          "Płaszcz kosztuje 2 190 zł, więc grupa odbiorców jest węższa, a szycie na zamówienie wydłuża czekanie na paczkę. {{Ile trwa realizacja zamówienia?}}",
          "A coat costs 2,190 PLN, so the audience is narrower, and making to order means a longer wait for the parcel. {{How long does an order take?}}"
        ),
        image: { src: pic("dk-jak-powstaja.jpg"), alt: t("Sekcja Jak powstają nasze ubrania z czterema zasadami", "The How our clothes are made section with four principles") },
      },
      {
        title: t("Estetyka: edytorial modowy, nie cepelia", "Aesthetics: a fashion editorial, not a souvenir shop"),
        options: t(
          "Kolorowy, ludowy klimat z pasiakami i wycinankami na całej stronie albo spokojny edytorial modowy, w którym folklor jest tylko w ubraniach.",
          "A colourful folk look with striped fabric and paper cut-outs all over the site, or a calm fashion editorial where folklore lives only in the clothes."
        ),
        choice: t(
          "Bordo, karmin, czerń i krem. Instrument Serif w nagłówkach, Schibsted Grotesk w tekście i logo na całą szerokość pierwszego ekranu. Z Seulu wzięłam szerokie proporcje, spokojne kolory i couple outfits.",
          "Burgundy, carmine, black and cream. Instrument Serif for headings, Schibsted Grotesk for text, and a logo spanning the whole first screen. From Seoul I took wide proportions, calm colours and couple outfits."
        ),
        why: t(
          "Strona ma wyglądać jak marka modowa, którą nosi się w Warszawie, Berlinie i Seulu, a nie jak sklep z pamiątkami. Kolor i ornament zostawiam haftom, więc nic z nimi nie konkuruje.",
          "The site should look like a fashion brand worn in Warsaw, Berlin and Seoul, not a souvenir shop. Colour and ornament are left to the embroidery, so nothing competes with it."
        ),
        cost: t(
          "Na pierwszy rzut oka strona jest mniej „ludowa”, więc folklor musi wybrzmieć w zdjęciach i w tekście. Bordo i krem łatwo pomylić z innymi markami premium.",
          "At first glance the site looks less “folk”, so the folklore has to come through in the photos and the copy. Burgundy and cream can be mistaken for other premium brands."
        ),
        image: { src: pic("dk-inspiracje.jpg"), alt: t("Sekcja Co nas inspiruje: hafty regionalne, słowiańskie korzenie, dawne kroje, korale i Seul", "The What inspires us section: regional embroidery, Slavic roots, old cuts, coral beads and Seoul") },
      },
    ],
  },

  /* 5. Flows */
  flows: {
    title: t("Kluczowe flow i ekrany", "Key flows and screens"),
    items: [
      {
        title: t("Pierwszy ekran", "The first screen"),
        text: t(
          "W jednym ekranie trzeba powiedzieć, czym jest DANIKA, i dać jeden ruch: zapis na listę. Hasło „Polskie wzory ludowe w ubraniach na co dzień” mówi, co to jest, a zdjęcie pary pokazuje, jak to wygląda. Na telefonie zdjęcie wypełnia ekran, a hasło i przycisk zostają w zasięgu kciuka.",
          "One screen has to say what DANIKA is and offer one move: joining the list. The line “Polish folk patterns in everyday clothes” says what it is, and the photo of a couple shows what it looks like. On a phone the photo fills the screen, and the line and the button stay within thumb's reach."
        ),
        image: { src: pic("dk-m-hero.jpg"), alt: t("Pierwszy ekran danika.store na telefonie", "The first screen of danika.store on a phone") },
      },
      {
        title: t("Karta produktu bez koszyka", "A product card without a cart"),
        text: t(
          "Główna pętla strony. Każda rzecz ma numer, linię, poziom haftu, historię wzoru, rozwijane „Detale i kolor”, cenę i jeden przycisk. Od otwarcia strony do zapisu na listę: {{liczba}} kroków.",
          "The site's core loop. Every piece has a number, a line, an embroidery level, the pattern's story, a collapsible “Details and colour”, a price and one button. From opening the site to joining the list: {{number}} steps."
        ),
        image: { src: pic("dk-kolekcja.jpg"), alt: t("Początek kolekcji jesień–zima i karta płaszcza damskiego ze złotym haftem", "The start of the autumn–winter collection and the women's coat with gold embroidery") },
      },
      {
        title: t("Zapis na listę oczekujących", "Joining the waitlist"),
        text: t(
          "Jedno pole, jeden przycisk i obietnica, co dostajesz: dowiesz się pierwsza, kiedy ruszą zamówienia, i pomożesz wybrać modele na start. {{Wstaw treść potwierdzenia po zapisie i podłącz narzędzie do newslettera.}}",
          "One field, one button and a promise of what you get: you'll be the first to know when orders open, and you'll help choose the launch models. {{Add the confirmation copy and connect the newsletter tool.}}"
        ),
        image: { src: pic("dk-lista.jpg"), alt: t("Formularz zapisu na listę oczekujących", "The waitlist sign-up form") },
      },
      {
        title: t("Dwa języki", "Two languages"),
        text: t(
          "Strona działa po polsku i angielsku, bo marka celuje też w Berlin, Nowy Jork i Seul. Przełącznik PL / EN pamięta wybór, a link z dopiskiem ?lang=en od razu otwiera wersję angielską, na przykład z Instagrama.",
          "The site works in Polish and English, because the brand is also aiming at Berlin, New York and Seoul. The PL / EN switch remembers the choice, and a link ending in ?lang=en opens the English version straight away, for example from Instagram."
        ),
        image: { src: pic("dk-para.jpg"), alt: t("Para w sukience odświętnej i bordowej koszuli z haftem", "A couple in the festive dress and the embroidered burgundy shirt") },
      },
      {
        title: t("Stany puste i błędów", "Empty and error states"),
        text: t(
          "Formularz nie przepuszcza pustego ani błędnego adresu i mówi, co poprawić. {{Pokaż: potwierdzenie zapisu, adres już na liście, brak sieci.}}",
          "The form won't accept an empty or invalid address and says what to fix. {{Show: the sign-up confirmation, an address already on the list, no network.}}"
        ),
        image: { src: "", alt: t("Stany puste i błędów", "Empty and error states") },
      },
    ],
  },

  /* 6. Validation */
  validation: {
    title: t("Walidacja", "Validation"),
    setup: t("Test z 5 osobami na stronie, 3 zadania:", "A test with 5 people on the site, 3 tasks:"),
    tasks: [
      t("Zapisz się na listę oczekujących.", "Join the waitlist."),
      t("Znajdź, z jakiego regionu pochodzi haft na płaszczu męskim.", "Find which region the embroidery on the men's coat comes from."),
      t("Powiedz własnymi słowami, czym DANIKA różni się od stroju ludowego.", "Say in your own words how DANIKA differs from a folk costume."),
    ],
    results: t("{{Wyniki: ile osób wykonało każde zadanie i co sprawiło trudność.}}", "{{Results: how many people completed each task and what was hard.}}"),
    changeTitle: t("Co zmieniłam po teście", "What I changed after the test"),
    change: t("{{Jedna zmiana: co nie działało, co zmieniłaś i dlaczego.}}", "{{One change: what didn't work, what you changed and why.}}"),
  },

  /* 7. What's next */
  next: {
    title: t("Co dalej i jak mierzyłabym sukces", "What's next and how I'd measure success"),
    metricsTitle: t("Metryki", "Metrics"),
    metrics: [
      t("Odsetek odwiedzających, którzy zapisują się na listę", "Share of visitors who join the waitlist"),
      t("Które modele i kolory wybiera ankieta", "Which models and colours the survey picks"),
      t("Konwersja z listy na pierwsze zamówienie", "Conversion from the list to a first order"),
    ],
    v2Title: t("Plan v2", "v2 plan"),
    v2: [
      t("Sklep z zamówieniami i płatnościami", "A shop with orders and payments"),
      t("Ankieta wyboru modeli dla osób z listy", "A survey for people on the list to choose the models"),
      t("Wzory innych kultur, zawsze razem z ich twórcami", "Patterns from other cultures, always together with their makers"),
    ],
    learnedTitle: t("Czego się nauczyłam", "What I learned"),
    learned: t("{{Jedno zdanie o tym, czego się nauczyłaś.}}", "{{One sentence on what you learned.}}"),
  },
};
