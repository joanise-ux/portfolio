/* The Red Panda Pomodoro case study (desktop app), in both languages. The
   structure and the {{gap}} convention are described in types.ts. Facts come
   from the earlier case study in src/cases.js (the app's repo is private, so
   there is no link); images live in public/red-panda/. */

import { t, gapRow, common as c, type CaseStudy } from "./types";

const pic = (f: string) => `${import.meta.env.BASE_URL}red-panda/${f}`;

export const redPanda: CaseStudy = {
  slug: "red-panda",
  name: "Red Panda Pomodoro",

  /* 0. Header */
  oneLiner: t(
    "Red Panda Pomodoro to minutnik na macOS i Windows, który pilnuje rytmu pracy, ale nie stresuje. Bez konta, bez śledzenia, z pandą rudą na tarczy.",
    "Red Panda Pomodoro is a timer for macOS and Windows that keeps your work rhythm without stressing you out. No account, no tracking, and a red panda on the dial."
  ),
  hero: { src: pic("rp-hero.jpg"), alt: t("Dłoń trzymająca telefon z minutnikiem Red Panda Pomodoro w trakcie skupienia", "A hand holding a phone with the Red Panda Pomodoro timer during a focus session") },
  facts: [
    { k: t("Rola", "Role"), v: t("Całość: ilustracja, UX, UI, wdrożenie", "End to end: illustration, UX, UI, build") },
    { k: t("Czas", "Timeline"), v: t("{{np. 3 tygodnie, 2026}}", "{{e.g. 3 weeks, 2026}}") },
    { k: t("Narzędzia", "Tools"), v: t("Claude, Electron, React, TypeScript", "Claude, Electron, React, TypeScript") },
    { k: t("Status", "Status"), v: t("Działająca aplikacja 0.1.0, prywatna, do pobrania wkrótce", "Working app, version 0.1.0, private, download coming later") },
  ],

  /* 1. Problem */
  problem: {
    title: t("Narzędzia do skupienia, które rozpraszają", "Focus tools that distract"),
    text: [
      t(
        "Technika pomodoro jest prosta, ale narzędzia do niej często nie są. Minutniki w przeglądarce gubią się wśród kart, a przeglądarka spowalnia karty w tle, więc pokazują zły czas. Proste minutniki systemowe nie znają rytmu pomodoro i nie wiedzą, kiedy wypada długa przerwa.",
        "The Pomodoro technique is simple. The tools for it often aren't. Browser timers get lost among tabs, and browsers slow down background tabs, so the countdown drifts. Basic system timers don't know the Pomodoro rhythm or when a long break is due."
      ),
      t(
        "Aplikacje do produktywności dokładają konta, rankingi i subskrypcje, aż same zaczynają rozpraszać. Chciałam czegoś cichego i ciepłego, co stoi z boku ekranu i nie domaga się uwagi. {{Tu konkretna luka, którą widzisz w aplikacjach, które sprawdziłaś.}}",
        "Productivity apps add accounts, leaderboards and subscriptions until they become a distraction themselves. I wanted something quiet and warm that sits at the side of the screen and doesn't ask for attention. {{The specific gap you see in the apps you checked.}}"
      ),
    ],
    image: { src: pic("rp-start.jpg"), alt: t("Ikona aplikacji: panda ruda na kremowym tle", "The app icon: a red panda on a cream background") },
  },

  /* 2. Audience */
  audience: {
    title: c.audienceTitle,
    text: t(
      "Na razie korzystam z aplikacji sama. {{2–3 zdania o prawdziwych ludziach, z którymi rozmawiałaś: jak dziś pilnują czasu pracy i co ich w tym męczy.}}",
      "For now I'm the app's only user. {{2–3 sentences about the real people you talked to: how they keep track of work time today and what wears them out about it.}}"
    ),
  },

  /* 3. Research */
  research: {
    title: c.researchTitle,
    tableTitle: c.tableTitle,
    cols: [t("Narzędzie", "Tool"), t("Rytm pomodoro", "Pomodoro rhythm"), t("Konto i dane", "Account and data"), t("Czas w tle", "Time in the background"), t("Cena", "Price"), t("Wygląd", "Look")],
    rows: [
      gapRow("minutnik w przeglądarce", 5),
      gapRow("aplikacja do produktywności", 5),
      gapRow("minutnik systemowy", 5),
      {
        name: "Red Panda",
        own: true,
        cells: [
          t("Pełny cykl z długą przerwą", "The full cycle with a long break"),
          t("Bez konta, dane nie opuszczają komputera", "No account, data never leaves the computer"),
          t("Dokładny także po uśpieniu komputera", "Accurate even after the computer sleeps"),
          t("{{}}", "{{}}"),
          t("Ciepły, z pandą rudą", "Warm, with a red panda"),
        ],
      },
    ],
    verdict: t("{{Jedno zdanie: gdzie Red Panda się wyróżnia na tle tabeli.}}", "{{One sentence: where Red Panda stands out against the table.}}"),
    interviewsTitle: c.interviewsTitle,
    questions: [
      t("Jak dziś pilnujesz czasu pracy i przerw?", "How do you keep track of work time and breaks today?"),
      t("Co cię rozprasza w aplikacjach do produktywności?", "What distracts you in productivity apps?"),
      t("Czy zainstalowałabyś aplikację tylko do minutnika?", "Would you install an app just for a timer?"),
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
        title: t("Aplikacja na komputer zamiast strony", "A desktop app instead of a website"),
        options: t("Minutnik w przeglądarce, aplikacja na telefon albo aplikacja na komputer.", "A browser timer, a phone app, or a desktop app."),
        choice: t(
          "Aplikacja na macOS i Windows, która mieszka też w pasku menu i zasobniku systemowym i działa przy zamkniętym oknie.",
          "An app for macOS and Windows that also lives in the menu bar and the system tray, and keeps running with its window closed."
        ),
        why: t(
          "Przeglądarka spowalnia karty w tle, więc minutnik na stronie pokazuje zły czas. Aplikacja jest tam, gdzie się pracuje, i nie ginie wśród kart.",
          "Browsers slow down background tabs, so a web timer drifts. An app sits where the work happens and doesn't get lost among tabs."
        ),
        cost: t(
          "Instalator zamiast linku. Niepodpisana aplikacja wywołuje ostrzeżenia systemu, więc przed udostępnieniem trzeba ją podpisać.",
          "An installer instead of a link. An unsigned app triggers system warnings, so it needs signing before it's shared."
        ),
        image: { src: pic("rp-step-1.jpg"), alt: t("Aplikacja na pulpicie: okno z minutnikiem, panda w docku i pozostały czas w pasku menu", "The app on a desktop: the timer window, the panda in the dock and the time left in the menu bar") },
      },
      {
        title: t("Panda jako twarz aplikacji", "The panda as the face of the app"),
        options: t("Neutralny, systemowy minutnik albo postać, która nadaje aplikacji charakter.", "A neutral, system-style timer, or a character that gives the app personality."),
        choice: t(
          "Ta sama panda jest ikoną w docku, siedzi na tarczy minutnika, a jej uproszczona głowa w pasku menu pokazuje, ile zostało czasu. Z niej wzięła się paleta: rdzawy, kremowy i ciepły brąz.",
          "The same panda is the icon in the dock, sits on the timer's dial, and a simplified head in the menu bar shows the time left. The palette came from it: rust, cream and warm brown."
        ),
        why: t(
          "Minutnik ma być czymś, co miło otworzyć, a nie kolejnym narzędziem, które pogania. Grafiki są przypisane do trybów, więc panda może dostawać nowe pozy bez zmian w reszcie interfejsu.",
          "A timer should be nice to open, not one more tool that rushes you. The artwork is mapped to the modes, so the panda can get new poses without changes to the rest of the interface."
        ),
        cost: t(
          "Ilustracja to dodatkowa praca przy każdym nowym stanie, a postać nie każdemu pasuje do poważnej pracy.",
          "The illustration means extra work for every new state, and a character doesn't suit everyone's idea of serious work."
        ),
      },
      {
        title: t("Kolor mówi, co teraz robisz", "Colour tells you what you're doing"),
        options: t("Jeden kolor i napis z nazwą trybu albo osobny kolor dla każdej fazy.", "One colour and a label with the mode's name, or a colour for each phase."),
        choice: t(
          "Skupienie jest rdzawe, krótka przerwa zielona, a długa niebieska. Kolor obejmuje odznakę trybu, pierścień, główny przycisk i delikatnie tło. Przejście trwa 600 ms.",
          "Focus is rust, a short break green, and a long break blue. The colour covers the mode badge, the ring, the main button and a light tint of the background. The change takes 600 ms."
        ),
        why: t(
          "Fazę rozpoznajesz kątem oka, bez czytania. Kropki pod tarczą liczą pomodoro do długiej przerwy, a na dole widać, ile udało się dziś zrobić.",
          "You can tell the phase at a glance, without reading. The dots under the dial count pomodoros until the long break, and the bottom line shows what you've done today."
        ),
        cost: t(
          "Trzy kolory razy dwa motywy to sześć wartości do sprawdzenia pod kątem kontrastu. Kolor nie może być jedynym sygnałem, więc odznaka trybu ma też nazwę.",
          "Three colours times two themes is six values to check for contrast. Colour can't be the only signal, so the mode badge also carries a name."
        ),
        image: { src: pic("rp-step-2.jpg"), alt: t("Trzy tryby obok siebie: skupienie, krótka przerwa i długa przerwa", "The three modes side by side: focus, short break and long break") },
      },
      {
        title: t("Uczciwe zasady i dokładny czas", "Fair rules and accurate time"),
        options: t(
          "Prosty licznik, który odejmuje sekundy, albo minutnik, który zapamiętuje moment końca sesji.",
          "A simple counter that subtracts seconds, or a timer that remembers when the session ends."
        ),
        choice: t(
          "Minutnik zapamiętuje moment końca sesji. Reset i pominięcie nigdy nie liczą się jako ukończone pomodoro, a zmiana długości działa od następnej sesji. Trwająca sesja przetrwa zamknięcie aplikacji.",
          "The timer remembers when the session ends. Reset and skip never count as a finished pomodoro, and a new length applies from the next session. A running session survives closing the app."
        ),
        why: t(
          "Minutnik, któremu nie można ufać, jest gorszy niż żaden. Statystyka ukończonych sesji ma znaczyć to, co mówi.",
          "A timer you can't trust is worse than none. The count of finished sessions should mean what it says."
        ),
        cost: t(
          "Więcej logiki do sprawdzenia: zasady cyklu i zapis danych pokrywa 63 testy jednostkowe.",
          "More logic to verify: the cycle rules and data storage are covered by 63 unit tests."
        ),
        image: { src: pic("rp-step-3.jpg"), alt: t("Ustawienia w jasnym motywie i minutnik w ciemnym", "Settings in the light theme and the timer in the dark theme") },
      },
      {
        title: t("Bez konta, bez sieci, bez śledzenia", "No account, no network, no tracking"),
        options: t("Konto z synchronizacją i statystykami w chmurze albo aplikacja, która działa tylko lokalnie.", "An account with sync and cloud statistics, or an app that works only locally."),
        choice: t("Zero kont, połączeń z siecią i śledzenia. Ustawienia i postępy zostają na komputerze.", "No accounts, network calls or tracking. Settings and progress stay on the computer."),
        why: t(
          "Konta i rankingi to dokładnie to, co rozprasza w innych aplikacjach. Minutnik nie potrzebuje wiedzieć, kim jesteś.",
          "Accounts and leaderboards are exactly what distracts in other apps. A timer doesn't need to know who you are."
        ),
        cost: t(
          "Brak synchronizacji między komputerami i brak danych o tym, jak ludzie korzystają z aplikacji (więcej w sekcji 7).",
          "No sync between computers, and no data on how people use the app (more in section 7)."
        ),
      },
    ],
  },

  /* 5. Flows */
  flows: {
    title: c.flowsTitle,
    items: [
      {
        title: t("Sesja skupienia", "A focus session"),
        text: t(
          "Główna pętla aplikacji: start, skupienie, przerwa. Na koniec sesji gra cichy dzwonek i przychodzi powiadomienie z tym, co dalej. Od otwarcia aplikacji do startu sesji: {{liczba}} kroków.",
          "The app's core loop: start, focus, break. When a session ends, a soft chime plays and a notification says what's next. From opening the app to starting a session: {{number}} steps."
        ),
        image: { src: pic("rp-phone-2.jpg"), alt: t("Minutnik w ciemnym motywie w trakcie skupienia", "The timer in the dark theme during a focus session") },
      },
      {
        title: t("Minutnik w pasku menu", "The timer in the menu bar"),
        text: t(
          "Na macOS minutnik mieszka w pasku menu, a na Windows w zasobniku. Widać tam pozostały czas, a sesję można zatrzymać, pominąć albo zresetować bez otwierania okna.",
          "On macOS the timer lives in the menu bar, on Windows in the system tray. It shows the time left, and you can pause, skip or reset a session without opening the window."
        ),
        image: { src: pic("rp-detail.jpg"), alt: t("Menu w pasku menu z pozostałym czasem", "The menu bar menu with the time left") },
      },
      {
        title: t("Jasny i ciemny motyw", "Light and dark themes"),
        text: t(
          "Aplikacja przechodzi w ciemny motyw razem z systemem. Każda para tekstu i akcentu ma kontrast zgodny z WCAG AA, całość działa z klawiatury, a przy systemowym ograniczeniu ruchu animacje się wyłączają.",
          "The app follows the system into dark mode. Every text and accent pair meets WCAG AA contrast, everything works from the keyboard, and animations turn off when the system asks for reduced motion."
        ),
        image: { src: pic("rp-palette.jpg"), alt: t("Paleta kolorów i typografia w jasnym i ciemnym motywie", "The colour palette and typography in the light and dark themes") },
      },
      {
        title: t("Stany puste i błędów", "Empty and error states"),
        text: t(
          "Sesja przetrwa zamknięcie aplikacji i uśpienie komputera. {{Pokaż: pierwsze uruchomienie, brak zgody na powiadomienia, powrót po długiej przerwie.}}",
          "A session survives closing the app and the computer sleeping. {{Show: the first launch, notifications not allowed, coming back after a long break.}}"
        ),
        image: { src: "", alt: t("Stany puste i błędów", "Empty and error states") },
      },
    ],
  },

  /* 6. Validation */
  validation: {
    title: c.validationTitle,
    setup: t("Test z 5 osobami na aplikacji, 3 zadania:", "A test with 5 people on the app, 3 tasks:"),
    tasks: [
      t("Zacznij sesję skupienia, a potem pomiń przerwę.", "Start a focus session, then skip the break."),
      t("Zmień długość sesji na 50 minut.", "Change the session length to 50 minutes."),
      t("Sprawdź, ile zostało czasu, bez otwierania okna.", "Check how much time is left without opening the window."),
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
      t("Liczba pobrań po udostępnieniu", "Downloads once it's available"),
      t("Ile osób wraca do aplikacji po tygodniu", "How many people come back after a week"),
      t("Opinie: czy minutnik pomaga się skupić", "Feedback: does the timer help people focus"),
    ],
    metricsNote: t(
      "Aplikacja niczego nie śledzi, więc o powrotach i skupieniu mogę wiedzieć tylko z ankiet i rozmów, nigdy z danych z komputera.",
      "The app tracks nothing, so I can learn about returns and focus only from surveys and conversations, never from data on the computer."
    ),
    v2Title: c.v2Title,
    v2: [
      t("Podpisana aplikacja do pobrania", "A signed app to download"),
      t("Nowe pozy pandy", "New poses for the panda"),
    ],
    learnedTitle: c.learnedTitle,
    learned: c.learned,
  },
};
