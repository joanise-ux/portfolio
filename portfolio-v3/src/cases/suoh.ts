/* The SUOH case study (e-commerce), in both languages. The structure and the
   {{gap}} convention are described in types.ts. Facts come from the shop,
   suoh-two.vercel.app, and the earlier case study in src/cases.js; images
   live in public/suoh/. */

import { t, gapRow, common as c, type CaseStudy } from "./types";

const pic = (f: string) => `${import.meta.env.BASE_URL}suoh/${f}`;

export const suoh: CaseStudy = {
  slug: "suoh",
  name: "SUOH",
  url: "https://suoh-two.vercel.app/",

  /* 0. Header */
  oneLiner: t(
    "SUOH to wrocławska marka szydełkowych torebek. Zaprojektowałam i zbudowałam dla niej sklep, który wygląda jak cichy butik, a kupuje się w nim jak w dużym sklepie.",
    "SUOH is a Wrocław brand of crochet bags. I designed and built its shop, which looks like a quiet boutique and works like a big store."
  ),
  hero: { src: pic("su-hero.jpg"), alt: t("Pierwszy ekran sklepu SUOH: brązowa i granatowa torebka z szydełka", "The SUOH shop's first screen: a brown and a navy crochet bag") },
  facts: [
    { k: t("Rola", "Role"), v: t("Całość: UX, UI, e-commerce, front-end", "End to end: UX, UI, e-commerce, front-end") },
    { k: t("Czas", "Timeline"), v: t("{{np. 5 tygodni, 2026}}", "{{e.g. 5 weeks, 2026}}") },
    { k: t("Narzędzia", "Tools"), v: t("Claude, Next.js, React, Tailwind CSS", "Claude, Next.js, React, Tailwind CSS") },
    { k: t("Status", "Status"), v: t("Sklep demonstracyjny online: 16 podstron, 2 języki, bez prawdziwych płatności", "Demo shop online: 16 pages, 2 languages, no real payments yet") },
  ],
  link: t("Zobacz sklep", "See the shop"),

  /* 1. Problem */
  problem: {
    title: t("Rzeczy jedyne w swoim rodzaju na stronie jak marketplace", "One-of-a-kind pieces on a site that feels like a marketplace"),
    text: [
      t(
        "SUOH szydełkuje torebki z poliestrowego sznurka jedwabnego i wykańcza je metalowymi okuciami i blaszką z logo. W ofercie są cztery torebki za 420–590 zł, breloki za 45 zł i dwa zestawy prezentowe. Każda rzecz powstaje ręcznie, więc każda jest jedyna.",
        "SUOH crochets bags from polyester silk cord and finishes them with metal hardware and a logo plate. The range is four bags at 420–590 PLN, keychains at 45 PLN and two gift sets. Every piece is made by hand, so every piece is one of a kind."
      ),
      t(
        "Rękodzieło zwykle sprzedaje się na marketplace'ach albo w szablonowych sklepach, gdzie torebka za 500 zł stoi obok wszystkiego innego. Sklep miał oddać ręczną robotę, spokój i ciepły luksus marki, a jednocześnie przeprowadzić klientkę przez całe zakupy po polsku: z Paczkomatem i BLIK-iem. {{Tu luka, którą widzisz w sklepach innych marek z rękodziełem.}}",
        "Handmade goods usually sell on marketplaces or in template shops, where a 500 PLN bag sits next to everything else. The shop had to capture the brand's handmade, calm, warm luxury, and still take the customer through the whole purchase the Polish way: with parcel lockers and BLIK. {{The gap you see in other handmade brands' shops.}}"
      ),
    ],
    image: { src: pic("su-start.webp"), alt: t("Pierwszy ekran sklepu SUOH na telefonie", "The first screen of the SUOH shop on a phone") },
  },

  /* 2. Audience */
  audience: {
    title: c.audienceTitle,
    text: t(
      "{{2–3 zdania o prawdziwych klientkach SUOH albo osobach, z którymi rozmawiałaś: kim są, gdzie dziś kupują rękodzieło i czego się boją przy zakupie torebki, której nie mogą dotknąć.}}",
      "{{2–3 sentences about real SUOH customers or the people you talked to: who they are, where they buy handmade things today and what worries them about buying a bag they can't touch.}}"
    ),
  },

  /* 3. Research */
  research: {
    title: c.researchTitle,
    tableTitle: c.tableTitle,
    cols: [t("Sklep", "Shop"), t("Ton", "Tone"), t("Karta produktu", "Product card"), t("Dostawa i płatność", "Delivery and payment"), t("Języki", "Languages"), t("Wygląd", "Look")],
    rows: [
      gapRow("marketplace, np. Etsy", 5),
      gapRow("marka z rękodziełem 1", 5),
      gapRow("marka z rękodziełem 2", 5),
      {
        name: "SUOH",
        own: true,
        cells: [
          t("Butik, „Art you can carry”", "A boutique, “Art you can carry”"),
          t("Materiał, wymiary, kolor i cena jak na metryczce", "Material, size, colour and price, like a label"),
          t("Paczkomat, DPD, DHL; karta, BLIK, Apple Pay, Google Pay, PayPal", "Parcel locker, DPD, DHL; card, BLIK, Apple Pay, Google Pay, PayPal"),
          t("Polski i angielski", "Polish and English"),
          t("Prawie czerń, brąz, szampan i złoto", "Near black, brown, champagne and gold"),
        ],
      },
    ],
    verdict: t("{{Jedno zdanie: gdzie SUOH się wyróżnia na tle tabeli.}}", "{{One sentence: where SUOH stands out against the table.}}"),
    interviewsTitle: c.interviewsTitle,
    questions: [
      t("Gdzie kupujesz rzeczy robione ręcznie?", "Where do you buy handmade things?"),
      t("Czego potrzebujesz, żeby kupić torebkę, której nie dotkniesz?", "What do you need before buying a bag you can't touch?"),
      t("Co sprawia, że porzucasz koszyk?", "What makes you abandon a cart?"),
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
        title: t("Butik przy przyciemnionym świetle", "A boutique in low light"),
        options: t(
          "Jasny, minimalistyczny sklep jak większość e-commerce albo ciemne, ciepłe tło, na którym prowadzą zdjęcia.",
          "A light, minimal shop like most e-commerce, or a dark, warm background where the photos lead."
        ),
        choice: t(
          "Tło prawie czarne, sekcje w brązie octu balsamicznego, tekst w kolorze szampana, a złoty odcień whisky tylko dla cen, przycisków i cienkich linii. Nagłówki w Cormorant Garamond, nawigacja w lekkim Jost.",
          "A near-black background, sections in balsamic brown, champagne text, and whiskey gold only for prices, buttons and hairlines. Headings in Cormorant Garamond, navigation in light Jost."
        ),
        why: t(
          "Na ciemnym tle najjaśniejsza na ekranie jest faktura splotu. Strona ma się kojarzyć z wizytą w pracowni, a nie z przeglądaniem katalogu.",
          "On a dark background the brightest thing on screen is the texture of the stitches. The site should feel like visiting a studio, not browsing a catalogue."
        ),
        cost: t(
          "Ciemny interfejs trudniej utrzymać czytelnym: każdy kolor tekstu trzeba sprawdzić pod kątem kontrastu, a zdjęcia muszą być robione z myślą o ciemnym tle.",
          "A dark interface is harder to keep legible: every text colour needs a contrast check, and photos have to be shot with the dark background in mind."
        ),
        image: { src: pic("su-step-1.webp"), alt: t("Pierwszy ekran sklepu z dwiema torebkami i hasłem Art you can carry", "The shop's first screen with two bags and the line Art you can carry") },
      },
      {
        title: t("Karta produktu jak metryczka", "A product card like a label"),
        options: t(
          "Krótki opis w stylu marketingowym albo pełne dane: materiał, wymiary, kolor i cena na samej karcie.",
          "A short marketing blurb, or the full details: material, size, colour and price right on the card."
        ),
        choice: t(
          "Na karcie jest nazwa, kolor, cena, materiał i wymiary. Sklep dzieli się na torebki, breloki i prezenty, a filtry mieszczą się w jednym rzędzie.",
          "The card shows the name, colour, price, material and size. The shop splits into bags, keychains and gifts, and the filters fit in one row."
        ),
        why: t(
          "Kupująca nie dotknie torebki, więc dostaje wszystko, o co zapytałaby w pracowni. Przy czterech torebkach rozbudowane filtry tylko by przeszkadzały.",
          "The buyer can't touch the bag, so she gets everything she'd ask about in the studio. With four bags, elaborate filters would only get in the way."
        ),
        cost: t(
          "Więcej tekstu na karcie i mniej miejsca na zdjęcie. Na liście nowości dane chowają się do najechania kursorem, więc na telefonie trzeba wejść w produkt.",
          "More text on the card and less room for the photo. In the new arrivals the details hide until hover, so on a phone you have to open the product."
        ),
        image: { src: pic("su-step-2.webp"), alt: t("Sklep z filtrami kategorii, a z przodu karta torebki Noir Crossbody po dodaniu do koszyka", "The shop with category filters, and in front the Noir Crossbody card after adding it to the cart") },
      },
      {
        title: t("Zakupy po polsku", "Shopping the Polish way"),
        options: t(
          "Gotowy, międzynarodowy checkout z kartą i kurierem albo checkout dopasowany do tego, jak kupuje się w Polsce.",
          "A ready-made international checkout with card and courier, or one fitted to how people shop in Poland."
        ),
        choice: t(
          "Paczkomat InPost z listą paczkomatów, kurier DPD i DHL, płatność kartą, BLIK-iem, Apple Pay, Google Pay albo PayPalem. Od 200 zł wysyłka jest gratis.",
          "An InPost parcel locker picked from a list, DPD and DHL couriers, and payment by card, BLIK, Apple Pay, Google Pay or PayPal. Shipping is free above 200 PLN."
        ),
        why: t(
          "Sklep ma pasować do polskich przyzwyczajeń, a te to Paczkomaty i BLIK. Próg darmowej wysyłki jest niższy niż cena każdej torebki, więc torebka zawsze jedzie za darmo.",
          "The shop has to fit how people in Poland are used to shopping, and that means parcel lockers and BLIK. The free-shipping threshold is below the price of every bag, so a bag always ships free."
        ),
        cost: t(
          "Pięć metod płatności i trzy sposoby dostawy to więcej integracji do podpięcia i utrzymania, gdy sklep zacznie przyjmować prawdziwe zamówienia.",
          "Five payment methods and three delivery options mean more integrations to connect and maintain once the shop takes real orders."
        ),
        image: { src: pic("su-step-3.webp"), alt: t("Koszyk, a z przodu checkout z wyborem Paczkomatu InPost i sposobu płatności", "The cart, and in front the checkout with an InPost parcel locker and payment options") },
      },
      {
        title: t("Koszyk i ulubione bez logowania", "Cart and wishlist without signing in"),
        options: t("Konto wymagane przed zakupem albo zakupy jako gość, z kontem jako dodatkiem.", "An account required before buying, or guest checkout with an account as an extra."),
        choice: t(
          "Koszyk i lista ulubionych działają bez logowania i pamiętają swoją zawartość. Konto jest po to, żeby widzieć historię zamówień.",
          "The cart and wishlist work without signing in and remember what's in them. The account is there to see order history."
        ),
        why: t(
          "Zakładanie konta przed pierwszym zakupem to dodatkowa przeszkoda w małym sklepie, do którego klientka trafia często pierwszy raz.",
          "Creating an account before a first purchase is an extra hurdle in a small shop that the customer is often visiting for the first time."
        ),
        cost: t(
          "Bez konta koszyk zostaje na jednym urządzeniu: torebka dodana na telefonie nie czeka na komputerze.",
          "Without an account the cart stays on one device: a bag added on a phone isn't waiting on the laptop."
        ),
      },
      {
        title: t("Sklep demonstracyjny przed prawdziwymi płatnościami", "A demo shop before real payments"),
        options: t(
          "Start od razu z bramką płatności albo najpierw cała ścieżka zakupu do sprawdzenia, a płatności na końcu.",
          "Launch straight away with a payment gateway, or first the whole purchase flow to check, with payments last."
        ),
        choice: t(
          "Kompletny sklep od strony głównej po potwierdzenie, śledzenie paczki i konto, bez przyjmowania prawdziwych zamówień. Jest gotowy na podpięcie płatności, na przykład Przelewy24 albo Stripe z BLIK-iem, i bazy zamówień.",
          "A complete shop from the home page to the confirmation, parcel tracking and account, without taking real orders. It's ready for payments, for example Przelewy24 or Stripe with BLIK, and an order database."
        ),
        why: t(
          "Marka może sprawdzić każdy ekran i każdą ścieżkę, zanim zacznie płacić za bramkę i obsługiwać zamówienia.",
          "The brand can check every screen and every path before it starts paying for a gateway and handling orders."
        ),
        cost: t("Na razie zero sprzedaży przez sklep. {{Jak SUOH sprzedaje dziś i kiedy planuje start?}}", "No sales through the shop for now. {{How does SUOH sell today, and when does it plan to launch?}}"),
      },
    ],
  },

  /* 5. Flows */
  flows: {
    title: c.flowsTitle,
    items: [
      {
        title: t("Od strony głównej do torebki", "From the home page to a bag"),
        text: t(
          "Na liście nowości zdjęcie stoi samo. Nazwa, cena i przycisk „Do koszyka” pojawiają się dopiero po najechaniu, żeby nic nie zasłaniało splotu. Całość działa po polsku i angielsku.",
          "In the new arrivals the photo stands on its own. The name, price and “Add to bag” button only show up on hover, so nothing covers the stitches. Everything works in Polish and English."
        ),
        image: { src: pic("su-detail.webp"), alt: t("Karta torebki po najechaniu kursorem", "A bag card on hover") },
      },
      {
        title: t("Karta produktu", "The product card"),
        text: t(
          "Zdjęcie, kolor, cena, materiał i wymiary, przycisk do koszyka i dodanie do ulubionych. Od wejścia na stronę do koszyka: {{liczba}} kroków.",
          "Photo, colour, price, material and size, an add-to-bag button and adding to the wishlist. From landing on the site to the cart: {{number}} steps."
        ),
        image: { src: pic("su-phone-1.webp"), alt: t("Karta torebki Noir Crossbody na telefonie", "The Noir Crossbody card on a phone") },
      },
      {
        title: t("Koszyk i checkout", "Cart and checkout"),
        text: t(
          "Checkout prowadzi przez wybór Paczkomatu z listy albo kuriera i sposobu płatności. Formularz nie przepuści zamówienia z brakami i mówi, którego pola brakuje.",
          "Checkout takes you through picking a parcel locker from a list or a courier, and a payment method. The form won't let an incomplete order through and names the missing field."
        ),
        image: { src: pic("su-step-3.webp"), alt: t("Koszyk i checkout", "The cart and checkout") },
      },
      {
        title: t("Po zakupie", "After the purchase"),
        text: t(
          "Klientka dostaje potwierdzenie i numer do śledzenia paczki, a na koncie widzi historię zamówień. {{Dodaj ekran potwierdzenia albo śledzenia paczki.}}",
          "The customer gets a confirmation and a tracking number, and her account shows her order history. {{Add the confirmation or parcel tracking screen.}}"
        ),
        image: { src: "", alt: t("Potwierdzenie zamówienia i śledzenie paczki", "Order confirmation and parcel tracking") },
      },
      {
        title: t("Stany puste i błędów", "Empty and error states"),
        text: t(
          "Formularz zamówienia wskazuje brakujące pole. {{Pokaż: pusty koszyk, pusta lista ulubionych, wyprzedana torebka, nieudana płatność.}}",
          "The order form points to the missing field. {{Show: an empty cart, an empty wishlist, a sold-out bag, a failed payment.}}"
        ),
        image: { src: "", alt: t("Stany puste i błędów", "Empty and error states") },
      },
    ],
  },

  /* 6. Validation */
  validation: {
    title: c.validationTitle,
    setup: t("Test z 5 osobami w sklepie, 3 zadania:", "A test with 5 people in the shop, 3 tasks:"),
    tasks: [
      t("Kup torebkę z dostawą do Paczkomatu i zapłać BLIK-iem.", "Buy a bag delivered to a parcel locker and pay with BLIK."),
      t("Znajdź wymiary torebki Noir Crossbody.", "Find the size of the Noir Crossbody bag."),
      t("Dodaj brelok do ulubionych i wróć do niego później.", "Add a keychain to the wishlist and come back to it later."),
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
      t("Konwersja z wejścia na zamówienie", "Conversion from visit to order"),
      t("Odsetek porzuconych koszyków i checkoutów", "Share of abandoned carts and checkouts"),
      t("Udział BLIK-a i Paczkomatów w zamówieniach", "Share of BLIK and parcel lockers in orders"),
    ],
    v2Title: c.v2Title,
    v2: [
      t("Płatności i baza zamówień", "Payments and an order database"),
      t("Panel do dodawania produktów", "A panel for adding products"),
      t("Kilka zdjęć na każdą torebkę", "Several photos for each bag"),
    ],
    learnedTitle: c.learnedTitle,
    learned: c.learned,
  },
};
