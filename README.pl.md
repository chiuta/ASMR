# ASMR fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **rumuński, angielski, francuski, włoski, hiszpański, portugalski (PT), niemiecki, węgierski**

Pejzaże dźwiękowe, dotykowe wyzwalacze i rytmy binauralne, syntezowane lokalnie w przeglądarce, w jednym pliku HTML.

**Na żywo:** https://chiuta.github.io/ASMR/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Mikser dźwięku do relaksu, napisany w czystym JavaScripcie. Dźwięk nie jest odtwarzany z plików audio: jest generowany w czasie rzeczywistym przez Web Audio API. Aplikacja łączy warstwy tła, które można łączyć, krótkie dźwięki wyzwalane dotykiem, interaktywne efekty wizualne, rytmy binauralne i wyłącznik czasowy do snu.

## Funkcje

- **Pejzaże dźwiękowe** (warstwy, które można łączyć, każda z własną głośnością): Deszcz, Fale oceanu, Ognisko, Wiatr, Noc ze świerszczami, Biały szum, Różowy szum, Brązowy szum, Strumień, Wentylator, Odległy grzmot.
- **Wyzwalacze**: Stukanie w drewno, Stukanie w szkło, Stukanie w stół, Kropla wody, Przewracanie strony, Kliknięcie klawiatury, Szelest papieru i Szczotkowanie (ciągła faktura, dopóki trzymasz wciśnięte).
- **Efekty wizualne ASMR**: Piasek kinetyczny, Folia bąbelkowa, Atrament w wodzie, Pękający lód, Wzór symetryczny, Fale światła; przycisk **Wyczyść**.
- **Rytmy binauralne**: pasma Delta, Theta, Alfa i Beta, z osobną głośnością i przyciskiem **Start**. Aplikacja zaleca słuchawki stereo.
- **Wyłącznik czasowy do snu**: 15, 30, 45, 60 lub 90 min, albo „Wyłączony”; wyświetlanie pozostałego czasu.
- **Ustawienia wstępne**: sześć wbudowanych ustawień (Nocny deszcz, Burza na oceanie, Ognisko, Skupienie, Zasypianie, Spokój) oraz własne ustawienia, zapisywane pod nazwą (maksymalnie 24 znaki).
- **Miks do udostępnienia linkiem**: „Kopiuj link do miksu” generuje adres z `#mix=…` (aktywne warstwy z głośnością oraz, jeśli jest włączone, pasmo binauralne). Kto otworzy link, zobaczy przycisk „Odtwórz miks z linku”; dźwięk nie uruchamia się sam. Wartości w linku są walidowane (tylko znane warstwy, głośność 1–100). Ustawienia wstępne wyświetlają komunikaty o stanie (brak nazwy, zapisano, link skopiowany).
- Przycisk **Wstrzymaj wszystko / Odtwórz wszystko** i **Głośność główna**; przycisk **Zatrzymaj wszystkie warstwy** (sprowadza warstwy do 0 i zatrzymuje rytmy binauralne).
- Wyłącznik czasowy z **własnym czasem trwania** (1–480 min, z komunikatem o błędzie dla nieprawidłowej wartości); wyłącznik ma dla czytników ekranu rolę `timer`.
- Ustawienie **Ostatnia kombinacja**: ostatni miks z co najmniej jedną aktywną warstwą lub rytmami jest zachowywany automatycznie i można go wznowić jednym kliknięciem.
- Skróty globalne: **Spacja** lub **P** = wstrzymaj/odtwórz, **+** / **−** = głośność główna (±5), gdy fokus nie znajduje się na polu ani przycisku.
- Klawisze Enter i Spacja aktywują wyzwalacze, gdy mają fokus.

## Nowe funkcje (v1.1.0)

- **Nagrywanie bieżącego miksu do WAV**: przechwytuje wyjście aplikacji w czasie rzeczywistym (aktywne warstwy, rytmy binauralne i wyzwalacze dotknięte w tym czasie), stereo, 16-bitowo, na wybrany czas (15 s – 5 min) lub do „Zatrzymaj i zapisz”; na końcu pobierany jest plik `asmr-mix-*.wav`. Bez aktywnego dźwięku odmawia z komunikatem. Ograniczenie: nagranie trwa tyle, co dźwięk (czas rzeczywisty, a nie przyspieszone renderowanie) i używa `ScriptProcessorNode`; jeśli przeglądarka go nie ma, pojawia się komunikat.
- **QR dla miksu**: generuje kod QR z poziomami warstw (i rytmami binauralnymi) i potrafi go ponownie odczytać z obrazu lub ze wklejonego tekstu; QR bez linku internetowego zawiera tylko `#mix=…`. Obraz bez kodu QR niczego nie zmienia.
- **Głosowy przewodnik oddechu** (`FFF.tts`): w wolnym tempie mówi „Wdech” (4 s) i „Wydech” (6 s), z widocznym tekstem i `aria-pressed`; bez syntezy mowy pojawia się komunikat. To nie jest porada medyczna.
- **Zestaw (kit)**: Przejrzystość i kopia zapasowa `.fff.json` (ustawienia wstępne są indeksowane), moduły `core, label, bundle, qr, tts`.
- **Języki i tłumaczenia**: Aplikacja ma interfejs tylko po rumuńsku; nowe teksty są po rumuńsku. Okno „Przejrzystość” zestawu jest w 8 językach (tłumaczenia maszynowe, **niezweryfikowane przez rodzimych użytkowników języka**).

## Instrukcja użytkownika

1. Otwórz stronę i dotknij dowolnej kontrolki: przeglądarka wymaga gestu użytkownika przed odtworzeniem dźwięku.
2. W „Pejzażach dźwiękowych” podnieś suwak jednej lub kilku warstw; dostosuj „Głośność główną”.
3. W „Wyzwalaczach” dotknij przycisku, aby usłyszeć krótki dźwięk; przy „Szczotkowaniu” przytrzymaj go tak długo, jak chcesz mieć fakturę.
4. W „Efektach wizualnych ASMR” wybierz efekt i wejdź z nim w interakcję; „Wyczyść” go resetuje.
5. W „Rytmach binauralnych” wybierz pasmo (Delta, Theta, Alfa lub Beta), ustaw głośność i naciśnij **Start**.
6. Aby zasnąć, wybierz czas trwania w „Wyłączniku czasowym do snu”; dźwięk zatrzymuje się po upływie czasu. „Wyłączony” anuluje wyłącznik.
7. W „Ustawieniach wstępnych” naciśnij wbudowane ustawienie lub wpisz nazwę (Enter lub **Zapisz**), aby zapisać bieżącą kombinację warstw i aktywne pasmo binauralne.
8. **Wstrzymaj wszystko** tymczasowo zatrzymuje wszystkie dźwięki; ten sam przycisk je wznawia.

## Ostrzeżenie

Treści informacyjne i relaksacyjne; nie zastępują porady lekarskiej. Opisy pasm binauralnych (Delta, Theta, Alfa, Beta) to popularne skojarzenia; dowody naukowe na ich wpływ na sen, koncentrację czy nastrój są ograniczone, a aplikacja nie jest wyrobem medycznym i nie leczy żadnego schorzenia. Utrzymuj głośność na komfortowym poziomie; jeśli masz epilepsję, szumy uszne lub inną chorobę, przed dłuższym użytkowaniem zasięgnij porady lekarza.

## Prywatność i sieć

- Zestaw „bez granic” (`fff-kit`, moduły `core, label, bundle, qr, tts`) jest wklejony do `index.html`: nie wysyła żadnych żądań sieciowych. Okno „Przejrzystość” (kliknięcie wersji) pokazuje zadeklarowaną sieć (0 żądań zewnętrznych), klucze `localStorage`, SHA-256 pliku i oferuje kopię zapasową `.fff.json` (opcjonalnie zaszyfrowaną hasłem, AES-GCM). Kody QR są generowane i odczytywane lokalnie; odczyt odbywa się tylko z obrazu wybranego przez użytkownika, bez kamery.

- **Pamięć lokalna (localStorage):** dwa klucze: `asmr_ff_presets` (twoje zapisane ustawienia wstępne: nazwa, poziomy warstw, pasmo binauralne) i `asmr_ff_last` (ostatnia kombinacja: poziomy i pasmo, bez nazwy). Jeśli przeglądarka blokuje pamięć, ustawienia wstępne pozostają tylko w pamięci operacyjnej do czasu ponownego załadowania.
- **Sieć:** w kodzie nie ma żądań sieciowych (`fetch`), skryptów, czcionek ani obrazów ładowanych z zewnątrz, ani linków zewnętrznych. Nie ma analityki.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; nie potrzebuje internetu. Wymagana jest przeglądarka z obsługą Web Audio API i włączonym JavaScriptem.

## Mój dźwięk: lokalny plik audio (2.2.0)

„Mój dźwięk” wczytuje plik audio z twojego urządzenia (do 25 MB i 5 minut) i odtwarza go w pętli z własną głośnością, przez limiter (próg −12 dB, współczynnik 20). Podlega głośności głównej, pauzie i wyciszaniu wyłącznika czasowego do snu oraz jest częścią nagrania WAV wyjścia. Pozostaje tylko w bieżącej sesji: nic nie jest zapisywane i **nie** wchodzi w skład ustawień wstępnych, linku `#mix=`, kodu QR ani scen (plik nie może podróżować w linku). „Zatrzymaj wszystkie warstwy” sprowadza go do 0. Nowe teksty napisano po RO i EN; tłumaczenia FR/IT/ES/PT/DE/HU są maszynowe, niezweryfikowane przez rodzimych użytkowników języka.

## Nowe dźwięki i konfigurowalne wyciszanie (2.1.0)

Trzy nowe warstwy, syntezowane lokalnie: **Strumień**, **Wentylator** i **Odległy grzmot** (rzadkie pomruki, tylko gdy warstwa jest włączona). **Konfigurowalne wyciszanie** na końcu wyłącznika czasowego do snu: 10 s, 30 s (domyślnie), 2 min lub 5 min; wybór jest przechowywany w `localStorage` (`asmr_ff_fade`). Wyłącznik już istniał (15–90 min lub własne 1–480 min); jeśli wyciszanie jest dłuższe niż pozostały czas, zaczyna się natychmiast. Nowe warstwy automatycznie wchodzą w skład ustawień wstępnych, linku `#mix=`, kodu QR i scen.

## Zobacz także: powiązane aplikacje (niepołączone)

Te aplikacje pokrywają się przeznaczeniem (spokojny dźwięk do relaksu i snu), ale działają inaczej i **nie zostały połączone**. **ASMR** to mikser pejzaży dźwiękowych i dotykowych wyzwalaczy (ASMR), z zaplanowanymi w czasie scenami i wyłącznikiem czasowym do snu. Zobacz także: [CalmWaves](https://chiuta.github.io/CalmWaves/) — generatywna kompozycja ambient (zamiar, paleta tonalna, gęstość) z kodem wariantu, syntezowanym głosem i wizualizacjami; [BorderlessMelodies](https://chiuta.github.io/BorderlessMelodies/) — kompozytor oryginalnej muzyki według gatunku i ziarna (seed) (z eksportem WAV/FLAC/MIDI i kodami do udostępniania), z opcjonalnymi warstwami relaksacyjnymi; [Aurora](https://chiuta.github.io/Aurora/) — tony czakr, rytmy binauralne i przewodnik oddechu do medytacji. Wybierz według potrzeby: pejzaże dźwiękowe i wyzwalacze = ASMR; wygenerowany utwór ambient = CalmWaves; muzyka według gatunku/ziarna = BorderlessMelodies; medytacja z czakrami = Aurora.

## Historia / Dziennik zmian
- **2.2.0 — 2026-10-27:** „Mój dźwięk” (lokalny plik audio, pętla, limiter, tylko sesja); uzupełnione listy warstw w README (Strumień, Wentylator, Odległy grzmot); CHANGELOG.md.
- **2.1.0 — 2026-10-27:** nowe warstwy (Strumień, Wentylator, Odległy grzmot); konfigurowalny czas wyciszania dla wyłącznika czasowego (10 s / 30 s / 2 min / 5 min); uwaga „zobacz także” (CalmWaves, BorderlessMelodies, Aurora), bez łączenia; wiersze Status/Offline; CHANGELOG.md (poprzednia: v2.0.0).

- 1.2.3 — 2026-10-22: fff-kit 1.1.4: obszary dotyku i minimalny rozmiar tekstu
- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem
- 1.2.1 — 2026-10-22: dopracowanie dostępności i wersji mobilnej: ukryte pole pliku QR ma etykietę, klawisze skrótów i obszary dotyku suwaków spełniają minimalny rozmiar (tekst ≥12 px, obszary ≥24 px).
- 1.1.1 — 2026-10-18: import pakietu `.fff.json` scala zaimportowane ustawienia wstępne z własnymi (ta sama nazwa = zastąpione tym z pliku; limit 50) zamiast je usuwać; testy.
- 1.1.0 — 2026-10-14: nagrywanie do WAV, QR dla miksu, głosowy przewodnik oddechu, zestaw „bez granic”. Testy: `tests/fff-r8.test.mjs`.

### 12 października 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: w aplikacji wyświetlana jest wersja i data ostatniej aktualizacji

### 11 października 2026 (trzeci wpis)
- Miks do udostępnienia linkiem, stosowany dopiero po naciśnięciu przycisku; komunikaty o stanie dla ustawień wstępnych (wcześniej zapis bez nazwy nie dawał żadnej odpowiedzi).

### 11 października 2026
- Nowe: własny czas trwania wyłącznika czasowego, „Zatrzymaj wszystkie warstwy”, ustawienie „Ostatnia kombinacja”, skróty klawiszowe; CSP z hashem dla skryptu (bez `'unsafe-inline'` dla skryptów). Zrzut ekranu zaktualizowany.
- Dodano ścisłe CSP (bez sieci, bez zasobów zewnętrznych); sprawdzenie: axe 0 naruszeń, brak błędów w konsoli, brak poziomego przepełnienia przy 360 px.
- Jakości syntezowanego dźwięku nie można ocenić automatycznie; bez zmian w tej rundzie.

## Licencja

MIT dla kodu i struktury aplikacji — zob. plik `LICENSE`. Wszelkie biblioteki stron trzecich zawarte w pliku zachowują własne licencje.

Sama aplikacja zawiera tylko oświadczenie: „Plik jest twój. 100% lokalnie — bez konta, bez telemetrii, bez serwera.”

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Podsumowanie

ASMR fără frontiere to jednoplikowy mikser dźwięku ASMR: warstwowe pejzaże dźwiękowe (deszcz, ocean, ogień, wiatr, świerszcze, biały/różowy/brązowy szum), dotykowe wyzwalacze, interaktywne efekty wizualne, rytmy binauralne (Delta/Theta/Alfa/Beta) i wyłącznik czasowy do snu, wszystko syntezowane na żywo przez Web Audio API. Nie wysyła żadnych żądań sieciowych; w localStorage przechowywane są tylko ustawienia wstępne zapisane przez użytkownika. Interfejs jest po rumuńsku. Licencja: MIT.

Audyt: 2026-10-10 — sprawdzono kod (brak żądań sieciowych), dostępność (axe) i działanie; dodano ostrzeżenie.
