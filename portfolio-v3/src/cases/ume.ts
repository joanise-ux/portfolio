/* The UME case study (product design), in both languages.

   Text in {{double braces}} is a gap still to be filled: it shows on the page
   as a highlighted note, so nothing invented passes for a fact. Replace the
   braces with the real content once you have it (research, test, numbers).
   Images live in public/ume/; `img` left empty shows a placeholder slot. */

const t = (pl: string, en: string) => ({ pl, en });
export type L = { pl: string; en: string };
const pic = (f: string) => `${import.meta.env.BASE_URL}ume/${f}`;
export const UME_URL = "https://ume-app-zeta.vercel.app/";

export const ume = {
  /* 0. Header */
  oneLiner: t(
    "UME to prywatny fotodziennik dla ludzi zmęczonych social mediami. Bez obserwujących, bez lajków, bez zbierania danych.",
    "UME is a private photo journal for people tired of social media. No followers, no likes, no data collection."
  ),
  hero: { src: pic("um-hero.jpg"), alt: t("Trzy telefony z aplikacją UME: Kolekcje, Tablica i wpis ze zdjęciem kota", "Three phones with the UME app: Collections, the Board and an entry with a photo of a kitten") },
  facts: [
    { k: t("Rola", "Role"), v: t("Całość: research, UX, UI, wdrożenie", "End to end: research, UX, UI, build") },
    { k: t("Czas", "Timeline"), v: t("{{np. 6 tygodni, 2026}}", "{{e.g. 6 weeks, 2026}}") },
    { k: t("Narzędzia", "Tools"), v: t("Claude Design, Claude Code", "Claude Design, Claude Code") },
    { k: t("Status", "Status"), v: t("Klikalny prototyp online, iOS i Android", "Clickable prototype online, iOS and Android") },
  ],
  link: t("Otwórz prototyp", "Open the prototype"),

  /* 1. Problem */
  problem: {
    title: t("Zapisywanie życia zamieniło się w występ", "Recording your life turned into a performance"),
    text: [
      t(
        "Ludzie chcą zapisywać swoje życie, ale Instagram zamienił to w występ dla publiczności. Zdjęcie dnia ocenia się liczbą polubień, a nie tym, co dla nas znaczy. Wiele osób przestaje publikować, ale nie przestaje chcieć pamiętać.",
        "People want to record their lives, but Instagram turned that into a performance for an audience. A photo of the day is judged by its likes, not by what it means to us. Many people stop posting, but they don't stop wanting to remember."
      ),
      t(
        "Cove pokazało, że jest na to popyt, ale {{tu luka, którą widzisz w Cove}}. Przeanalizowałam siedem aplikacji, od Day One po BeReal, i żadna nie łączyła naraz ładnej tablicy wspomnień, szyfrowania, Androida i lokalnych języków.",
        "Cove showed there is demand for this, but {{the gap you see in Cove}}. I analysed seven apps, from Day One to BeReal, and none combined a beautiful memory board, encryption, Android and local languages at once."
      ),
    ],
    image: { src: pic("um-start.jpg"), alt: t("Logo UME w kolorze bordo na kremowym tle", "The UME logo in burgundy on a cream background") },
    /* the logo animation (public/ume/um-logo.mp4), shown in place of the still logo */
    motion: {
      src: pic("um-logo.mp4"),
      poster: pic("um-logo-poster.jpg"),
      label: t("Animacja logo UME: kwiat śliwy rysuje się jedną linią i zamienia w napis UME", "The UME logo animation: a plum blossom draws itself in a single line and turns into the word UME"),
      caption: t(
        "Animacja logo, którą zaprojektowałam do ekranu startowego. Kwiat śliwy rysuje się jedną linią, rozkwita i zamienia w napis UME.",
        "The logo animation I designed for the splash screen. A plum blossom draws itself in a single line, blooms and turns into the word UME."
      ),
    },
  },

  /* 2. Audience */
  audience: {
    title: t("Dla kogo", "Who it's for"),
    text: t(
      "{{2–3 zdania o prawdziwych ludziach, z którymi rozmawiałaś: kim są, jak dziś zapisują wspomnienia i co ich łączy. Bez persony ze stocka.}}",
      "{{2–3 sentences about the real people you talked to: who they are, how they record memories today and what they have in common. No stock persona.}}"
    ),
  },

  /* 3. Research */
  research: {
    title: t("Research", "Research"),
    tableTitle: t("Analiza konkurencji", "Competitor analysis"),
    cols: [t("Aplikacja", "App"), t("Prywatność", "Privacy"), t("Zdjęcia", "Photos"), t("Cena", "Price"), t("Model płatności", "Payment model"), t("Wygląd", "Look")],
    rows: [
      { name: "Cove", cells: [t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}")] },
      { name: "Day One", cells: [t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("Freemium + subskrypcja", "Freemium + subscription"), t("{{}}", "{{}}")] },
      { name: "Journey", cells: [t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("Freemium + subskrypcja", "Freemium + subscription"), t("{{}}", "{{}}")] },
      { name: "Apple Journal", cells: [t("{{}}", "{{}}"), t("{{}}", "{{}}"), t("Bezpłatna", "Free"), t("Wbudowana w system Apple", "Built into Apple's system"), t("{{}}", "{{}}")] },
      {
        name: "UME",
        cells: [
          t("Szyfrowanie end-to-end, zero zbierania danych", "End-to-end encryption, no data collection"),
          t("Zdjęcia i klipy do 10 s na tablicy", "Photos and clips up to 10 s on a board"),
          t("{{osobno dla każdego kraju}}", "{{set per country}}"),
          t("3 dni próby, potem tekst za darmo", "3-day trial, then text for free"),
          t("Przytulny, ciepły", "Cozy, warm"),
        ],
      },
    ],
    verdict: t("{{Jedno zdanie: gdzie UME się wyróżnia na tle tabeli.}}", "{{One sentence: where UME stands out against the table.}}"),
    interviewsTitle: t("5 rozmów po 15 minut", "5 conversations, 15 minutes each"),
    questions: [
      t("Jak dziś zapisujesz wspomnienia?", "How do you record memories today?"),
      t("Czego nie lubisz w social mediach?", "What don't you like about social media?"),
      t("Czy zapłaciłabyś / zapłaciłbyś za prywatność?", "Would you pay for privacy?"),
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
    labels: [t("Opcje", "Options"), t("Wybór", "Choice"), t("Dlaczego", "Why"), t("Koszt", "Cost")],
    items: [
      {
        title: t("Zakres v1: tylko prywatny dziennik", "v1 scope: a private journal only"),
        options: t("Dziennik i wspólne przestrzenie (para, rodzina, przyjaciele) od startu albo sam prywatny dziennik.", "A journal plus shared spaces (couples, family, friends) from day one, or the private journal alone."),
        choice: t("V1 to wyłącznie prywatny dziennik. Wspólne przestrzenie czekają na v2.", "v1 is the private journal only. Shared spaces wait for v2."),
        why: t(
          "To świadome cięcie zakresu, żeby dowieźć rdzeń. Szybki wpis i przyjemny powrót do wspomnień muszą działać, zanim dołożę zaproszenia, uprawnienia i szyfrowanie dla kilku osób naraz, które jest osobnym, trudnym problemem.",
          "A deliberate scope cut to ship the core. Quick entries and a pleasant way back to memories have to work before I add invitations, permissions and encryption shared between several people, which is a hard problem of its own."
        ),
        cost: t(
          "Brak naturalnej pętli wzrostu: nikt nie zaprasza znajomych, więc UME musi zdobywać użytkowników samo. Osoby, które chcą dziennika we dwoje, na razie odejdą.",
          "No built-in growth loop: nobody invites friends, so UME has to win every user on its own. People who want a journal for two will leave for now."
        ),
      },
      {
        title: t("Model płatności: 3 dni próby, wpisy zostają", "Payment model: a 3-day trial, and entries stay"),
        options: t(
          "Płatność od razu, freemium z limitem wpisów, próba, po której wszystko się blokuje, albo próba, po której wpisy zostają.",
          "Pay up front, freemium with an entry limit, a trial after which everything locks, or a trial after which entries stay."
        ),
        choice: t(
          "3 dni pełnej wersji zamiast płacenia od razu. Po próbie wpisy ze zdjęciami zostają widoczne, a za darmo można dalej dodawać tekst. Subskrypcja odblokowuje nowe zdjęcia i klipy.",
          "3 days of the full app instead of paying up front. After the trial, entries with photos stay visible, and text entries stay free. A subscription unlocks new photos and clips."
        ),
        why: t(
          "Nie trzymam danych użytkownika jako zakładnika. Dziennik to wspomnienia, a nie funkcja, więc płaci się za dodawanie nowych zdjęć, nigdy za dostęp do własnej przeszłości. Aplikacja, która obiecuje szacunek dla danych, nie może używać ich jako dźwigni do sprzedaży. {{Dlaczego akurat 3 dni?}}",
          "I don't hold the user's data hostage. A journal holds memories, not features, so you pay to add new photos, never to see your own past. An app that promises to respect your data can't use that data as leverage to sell. {{Why 3 days exactly?}}"
        ),
        cost: t(
          "Mniejsza presja na zakup niż przy twardym paywallu, więc prawdopodobnie niższa konwersja. Darmowi użytkownicy wciąż kosztują serwer i przechowywanie zdjęć z okresu próby.",
          "Less pressure to buy than a hard paywall, so likely lower conversion. Free users still cost server time and storage for the photos from their trial."
        ),
      },
      {
        title: t("Prywatność jako fundament", "Privacy as the foundation"),
        options: t(
          "Zwykła chmura z analityką, szyfrowanie po stronie serwera albo szyfrowanie end-to-end, w którym klucz ma tylko użytkownik.",
          "A regular cloud with analytics, server-side encryption, or end-to-end encryption where only the user holds the key."
        ),
        choice: t(
          "Szyfrowanie end-to-end, zero zbierania danych, klucz odzyskiwania w rękach użytkownika i serwer w UE. Rozważam hosting w Szwajcarii.",
          "End-to-end encryption, no data collection, a recovery key in the user's hands and a server in the EU. I'm considering hosting in Switzerland."
        ),
        why: t(
          "Prywatność to główna obietnica produktu i jedyny powód, żeby przenieść wspomnienia z Instagrama czy galerii w telefonie. Szyfrowania nie widać, więc pokazuje je interfejs: „Widzisz je tylko Ty” przy kolekcjach i strona „Gdzie są moje dane?”.",
          "Privacy is the product's main promise and the only reason to move memories out of Instagram or the phone's gallery. Encryption is invisible, so the interface shows it: “Only you can see them” on collections and a “Where is my data?” page."
        ),
        cost: t(
          "Jeśli ktoś zgubi klucz odzyskiwania, traci dostęp do wpisów i nikt, ja też, nie może mu pomóc. Dlatego onboarding {{opisz, jak onboarding pomaga nie zgubić klucza}}. Bez analityki trudniej też mierzyć produkt (więcej w sekcji 7).",
          "If someone loses the recovery key, they lose access to their entries and nobody, me included, can help. That's why onboarding {{describe how onboarding helps people keep the key}}. Without analytics the product is also harder to measure (more in section 7)."
        ),
        image: { src: pic("um-step-3.jpg"), alt: t("Ustawienia, strona Gdzie są moje dane? i eksport wszystkich wpisów", "Settings, the Where is my data? page and exporting every entry") },
      },
      {
        title: t("Rynek i ceny: Europa, 5 języków", "Market and pricing: Europe, 5 languages"),
        options: t("Globalny start po angielsku, jeden rynek (Polska) albo Europa z lokalnymi językami.", "A global launch in English, a single market (Poland), or Europe in local languages."),
        choice: t(
          "Start w Europie, w 5 językach ({{które?}}), z cenami ustalanymi osobno dla każdego kraju.",
          "Launch in Europe, in 5 languages ({{which?}}), with prices set separately for each country."
        ),
        why: t(
          "W Europie prywatność jest argumentem, który ludzie rozumieją, a największe dzienniki mówią głównie po angielsku, więc lokalny język to przewaga. Ta sama kwota w euro znaczy co innego w Polsce, a co innego w Niemczech, dlatego jedna cena dla wszystkich byłaby za wysoka albo za niska.",
          "In Europe privacy is an argument people understand, and the biggest journals speak mostly English, so a local language is an edge. The same amount in euros means something different in Poland and in Germany, so one price for everyone would be too high or too low."
        ),
        cost: t(
          "Pięć wersji każdego tekstu, zrzutów do sklepów i odpowiedzi dla wsparcia. Każdy nowy ekran trzeba przetłumaczyć, a cennik utrzymywać kraj po kraju.",
          "Five versions of every string, every store screenshot and every support answer. Each new screen needs translating, and the price list has to be kept country by country."
        ),
      },
      {
        title: t("Estetyka: świadomie cozy", "Aesthetics: deliberately cozy"),
        options: t(
          "Techniczny, terminalowy klimat jak w moim projekcie log.txt albo ciepła, przytulna estetyka w stylu Pinteresta i Cove.",
          "A technical, terminal-like mood like my log.txt project, or a warm, cozy look in the spirit of Pinterest and Cove."
        ),
        choice: t(
          "Cozy: tablica zamiast feedu, krem mleka owsianego i lnu, bordowy akcent i miękki szeryf Fraunces.",
          "Cozy: a board instead of a feed, oat milk and linen cream, a burgundy accent and the soft Fraunces serif."
        ),
        why: t(
          "UME ma być przyjazne zwykłym ludziom, a nie entuzjastom technologii. Prywatność zwykle wygląda zimno i technicznie, a tu ma się kojarzyć z czymś bezpiecznym i miłym.",
          "UME is for ordinary people, not tech enthusiasts. Privacy usually looks cold and technical; here it should feel safe and pleasant."
        ),
        cost: t(
          "Ciepły wygląd sam nie mówi „bezpieczeństwo”, więc prywatność trzeba było osobno pokazać w interfejsie.",
          "A warm look doesn't say “security” on its own, so privacy had to be shown in the interface separately."
        ),
        image: { src: pic("um-step-1.jpg"), alt: t("Tablica w trybie jasnym i ciemnym obok siebie", "The Board in light and dark mode side by side") },
      },
    ],
  },

  /* 5. Flows */
  flows: {
    title: t("Kluczowe flow i ekrany", "Key flows and screens"),
    items: [
      {
        title: t("Onboarding z kluczem odzyskiwania", "Onboarding with the recovery key"),
        text: t(
          "Najtrudniejszy moment UX: trzeba wyjaśnić coś abstrakcyjnego, zanim użytkownik zobaczy jakąkolwiek wartość. {{Opisz kroki: jak tłumaczysz klucz, jak go zapisać, jak sprawdzasz, że użytkownik go ma.}}",
          "The hardest UX moment: explaining something abstract before the user has seen any value. {{Describe the steps: how you explain the key, how it gets saved, how you check the user has it.}}"
        ),
        image: { src: "", alt: t("Onboarding z kluczem odzyskiwania", "Onboarding with the recovery key") },
      },
      {
        title: t("Dodanie wpisu", "Adding an entry"),
        text: t(
          "Główna pętla aplikacji. Arkusz wyboru, galeria, przycięcie klipu do 10 sekund i edytor z nastrojem, tagami i kolekcją. Od otwarcia aplikacji do zapisu: {{liczba}} kroków.",
          "The app's core loop. A picker sheet, the gallery, trimming a clip to 10 seconds and an editor with mood, tags and a collection. From opening the app to saving: {{number}} steps."
        ),
        image: { src: pic("um-step-2.jpg"), alt: t("Nowy wpis w trzech krokach: wybór, przycinanie klipu i edytor", "A new entry in three steps: the picker, trimming a clip and the editor") },
      },
      {
        title: t("Przeglądanie wspomnień", "Browsing memories"),
        text: t(
          "Tablica pokazuje wpisy jak moodboard, a Haru to kalendarz, w którym każdy dzień ma swoją miniaturę. Pod nim czeka „Tego dnia rok temu”, więc aplikacja z czasem zyskuje wartość, bez codziennego przymusu.",
          "The Board shows entries like a moodboard, and Haru is a calendar where every day has its own thumbnail. Below it waits “On this day last year”, so the app grows more valuable over time, with no daily obligation."
        ),
        image: { src: pic("um-detail.jpg"), alt: t("Kalendarz Haru z miniaturą każdego dnia", "The Haru calendar with a thumbnail for every day") },
      },
      {
        title: t("Paywall i stan po próbie", "Paywall and the post-trial state"),
        text: t(
          "Koniec próby nie może brzmieć jak groźba. Komunikat mówi najpierw, że wszystkie wpisy zostają, a dopiero potem, co odblokowuje subskrypcja. {{Wstaw treść komunikatu i ekran.}}",
          "The end of the trial must not sound like a threat. The message says first that every entry stays, and only then what a subscription unlocks. {{Add the message copy and the screen.}}"
        ),
        image: { src: "", alt: t("Paywall i stan po próbie", "Paywall and the post-trial state") },
      },
      {
        title: t("Stany puste i błędów", "Empty and error states"),
        text: t(
          "Zaprojektowałam już wpis tylko tekstowy, limit klipów i brak dostępu do zdjęć. {{Pokaż: pierwszy pusty dziennik, brak sieci, nieudany upload zdjęcia.}}",
          "I've already designed a text-only entry, the clip limit and no photo access. {{Show: the first empty journal, no network, a failed photo upload.}}"
        ),
        image: { src: "", alt: t("Stany puste i błędów", "Empty and error states") },
      },
    ],
  },

  /* 6. Validation */
  validation: {
    title: t("Walidacja", "Validation"),
    setup: t("Test z 5 osobami na prototypie, 3 zadania:", "A test with 5 people on the prototype, 3 tasks:"),
    tasks: [
      t("Dodaj wpis ze zdjęciem.", "Add an entry with a photo."),
      t("Znajdź wpis sprzed tygodnia.", "Find an entry from a week ago."),
      t("Wyjaśnij, czym jest klucz odzyskiwania.", "Explain what the recovery key is."),
    ],
    results: t("{{Wyniki: ile osób wykonało każde zadanie i co sprawiło trudność.}}", "{{Results: how many people completed each task and what was hard.}}"),
    changeTitle: t("Co zmieniłam po teście", "What I changed after the test"),
    change: t("{{Jedna zmiana: co nie działało, co zmieniłaś i dlaczego.}}", "{{One change: what didn't work, what you changed and why.}}"),
    before: t("Przed", "Before"),
    after: t("Po", "After"),
  },

  /* 7. What's next */
  next: {
    title: t("Co dalej i jak mierzyłabym sukces", "What's next and how I'd measure success"),
    metricsTitle: t("Metryki", "Metrics"),
    metrics: [
      t("Retencja po 7 i 30 dniach", "Retention after 7 and 30 days"),
      t("Odsetek wpisów ze zdjęciem", "Share of entries with a photo"),
      t("Konwersja z próby na subskrypcję", "Trial-to-subscription conversion"),
    ],
    metricsNote: t(
      "Skoro UME nie zbiera danych, mierzę tylko zagregowane, anonimowe liczniki i dane ze sklepów z aplikacjami, nigdy treść wpisów.",
      "Since UME collects no data, I'd measure only aggregated, anonymous counts and app store data, never the content of entries."
    ),
    v2Title: t("Plan v2", "v2 plan"),
    v2: [t("Wspólne przestrzenie", "Shared spaces"), t("Korea jako kolejny rynek", "Korea as the next market")],
    learnedTitle: t("Czego się nauczyłam", "What I learned"),
    learned: t("{{Jedno zdanie o tym, czego się nauczyłaś.}}", "{{One sentence on what you learned.}}"),
  },
};
