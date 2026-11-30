# ASMR fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **rumunčina, angličtina, francúzština, taliančina, španielčina, portugalčina (PT), nemčina, maďarčina**

Zvukové kulisy, hmatové spúšťače a binaurálne rytmy, syntetizované lokálne v prehliadači, v jedinom súbore HTML.

**Naživo:** https://chiuta.github.io/ASMR/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Zvukový mixér na relaxáciu, napísaný v čistom JavaScripte. Zvuk sa neprehráva zo zvukových súborov: generuje sa v reálnom čase pomocou Web Audio API. Aplikácia spája kombinovateľné ambientné vrstvy, krátke zvuky spúšťané dotykom, interaktívne vizuálne efekty, binaurálne rytmy a časovač spánku.

## Funkcie

- **Zvukové kulisy** (kombinovateľné vrstvy, každá s vlastnou hlasitosťou): Dážď, Morské vlny, Táborák, Vietor, Noc so svrčkami, Biely šum, Ružový šum, Hnedý šum, Potok, Ventilátor, Vzdialený hrom.
- **Spúšťače**: Klopanie na drevo, Klopanie na sklo, Klopanie na stôl, Kvapka vody, Otočenie stránky, Kliknutie na klávesnicu, Šuchot papiera a Kefovanie (súvislá textúra, kým ho držíte stlačený).
- **Vizuálne efekty ASMR**: Kinetický piesok, Bublinková fólia, Atrament vo vode, Praskajúci ľad, Symetrický vzor, Svetelné vlny; tlačidlo **Vymazať**.
- **Binaurálne rytmy**: pásma Delta, Théta, Alfa a Beta, so samostatnou hlasitosťou a tlačidlom **Štart**. Aplikácia odporúča stereofónne slúchadlá.
- **Časovač spánku**: 15, 30, 45, 60 alebo 90 min, alebo „Vypnuté“; zobrazenie zostávajúceho času.
- **Predvoľby**: šesť vstavaných predvolieb (Nočný dážď, Búrka na oceáne, Táborák, Sústredenie, Zaspávanie, Pokoj) a vaše vlastné predvoľby, uložené pod názvom (maximálne 24 znakov).
- **Mix zdieľateľný odkazom**: „Kopírovať odkaz na mix“ vygeneruje adresu s `#mix=…` (aktívne vrstvy s hlasitosťou a, ak je zapnuté, binaurálne pásmo). Kto odkaz otvorí, uvidí tlačidlo „Prehrať mix z odkazu“; zvuk sa sám nespustí. Hodnoty v odkaze sa overujú (iba známe vrstvy, hlasitosť 1–100). Predvoľby zobrazujú stavové hlásenia (chýbajúci názov, uložené, odkaz skopírovaný).
- Tlačidlo **Pozastaviť všetko / Prehrať všetko** a **Hlavná hlasitosť**; tlačidlo **Zastaviť všetky vrstvy** (nastaví vrstvy na 0 a zastaví binaurálne rytmy).
- Časovač s **vlastným trvaním** (1–480 min, s chybovým hlásením pri neplatnej hodnote); časovač má pre čítačky obrazovky rolu `timer`.
- Predvoľba **Posledná kombinácia**: posledný mix s aspoň jednou aktívnou vrstvou alebo rytmami sa uchováva automaticky a možno v ňom pokračovať jedným kliknutím.
- Globálne skratky: **Medzerník** alebo **P** = pozastaviť/prehrať, **+** / **−** = hlavná hlasitosť (±5), ak fokus nie je na poli alebo tlačidle.
- Klávesy Enter a medzerník aktivujú spúšťače, keď majú fokus.

## Novinky (v1.1.0)

- **Nahrávanie aktuálneho mixu do WAV**: zachytáva výstup aplikácie v reálnom čase (aktívne vrstvy, binaurálne rytmy a spúšťače, ktorých ste sa v tom čase dotkli), stereo, 16-bitovo, na zvolené trvanie (15 s – 5 min) alebo až do „Zastaviť a uložiť“; na konci sa stiahne súbor `asmr-mix-*.wav`. Bez aktívneho zvuku to odmietne s hlásením. Obmedzenie: nahrávanie trvá rovnako dlho ako zvuk (reálny čas, nie zrýchlené renderovanie) a používa `ScriptProcessorNode`; ak ho prehliadač nemá, zobrazí sa hlásenie.
- **QR kód pre mix**: vygeneruje QR kód s úrovňami vrstiev (a binaurálnymi rytmami) a vie ho znova načítať z obrázka alebo zo vloženého textu; QR kód bez webového odkazu obsahuje iba `#mix=…`. Obrázok bez QR kódu nič nezmení.
- **Hlasový sprievodca dýchaním** (`FFF.tts`): pomalým tempom hovorí „Nadýchnite sa“ (4 s) a „Vydýchnite“ (6 s), s viditeľným textom a `aria-pressed`; bez syntézy reči sa zobrazí hlásenie. Nie je to lekárska rada.
- **Kit**: Transparentnosť a záloha `.fff.json` (predvoľby sú indexované), moduly `core, label, bundle, qr, tts`.
- **Jazyky a preklady**: Aplikácia má rozhranie iba v rumunčine; nové texty sú v rumunčine. Dialóg „Transparentnosť“ kitu je v 8 jazykoch (strojové preklady, **neoverené rodenými hovoriacimi**).

## Používateľská príručka

1. Otvorte stránku a dotknite sa ľubovoľného ovládacieho prvku: prehliadač vyžaduje pred prehrávaním zvuku gesto používateľa.
2. V časti „Zvukové kulisy“ zdvihnite posuvník jednej alebo viacerých vrstiev; upravte „Hlavnú hlasitosť“.
3. V časti „Spúšťače“ sa dotknite tlačidla pre krátky zvuk; pri „Kefovaní“ ho držte stlačené tak dlho, ako chcete textúru.
4. V časti „Vizuálne efekty ASMR“ vyberte efekt a pracujte s ním; „Vymazať“ ho vynuluje.
5. V časti „Binaurálne rytmy“ vyberte pásmo (Delta, Théta, Alfa alebo Beta), upravte hlasitosť a stlačte **Štart**.
6. Na zaspávanie vyberte trvanie v časti „Časovač spánku“; keď čas uplynie, zvuk sa zastaví. „Vypnuté“ časovač zruší.
7. V časti „Predvoľby“ stlačte vstavanú predvoľbu alebo zadajte názov (Enter alebo **Uložiť**) a uložte svoju aktuálnu kombináciu vrstiev a aktívne binaurálne pásmo.
8. **Pozastaviť všetko** dočasne zastaví všetky zvuky; to isté tlačidlo ich opäť spustí.

## Upozornenie

Informačný a relaxačný obsah; nenahrádza lekársku radu. Opisy binaurálnych pásiem (Delta, Théta, Alfa, Beta) sú populárne asociácie; vedecké dôkazy o ich vplyve na spánok, koncentráciu alebo náladu sú obmedzené a aplikácia nie je zdravotnícka pomôcka a nelieči žiadne ochorenie. Hlasitosť držte na príjemnej úrovni; ak máte epilepsiu, tinitus alebo iné ochorenie, pred dlhodobým používaním sa poraďte s lekárom.

## Súkromie a sieť

- Kit „bez hraníc“ (`fff-kit`, moduly `core, label, bundle, qr, tts`) je vložený do `index.html`: nevykonáva žiadne sieťové požiadavky. Dialóg „Transparentnosť“ (kliknutie na verziu) zobrazuje deklarovanú sieť (0 externých požiadaviek), kľúče `localStorage`, SHA-256 súboru a ponúka zálohu `.fff.json` (voliteľne šifrovanú heslom, AES-GCM). QR kódy sa generujú a čítajú lokálne; čítanie prebieha iba z obrázka zvoleného používateľom, bez kamery.

- **Lokálne úložisko (localStorage):** dva kľúče: `asmr_ff_presets` (vaše uložené predvoľby: názov, úrovne vrstiev, binaurálne pásmo) a `asmr_ff_last` (posledná kombinácia: úrovne a pásmo, bez názvu). Ak prehliadač úložisko zablokuje, predvoľby zostanú v pamäti iba do opätovného načítania.
- **Sieť:** v kóde nie sú žiadne sieťové požiadavky (`fetch`), skripty, písma ani obrázky načítavané zvonka a žiadne externé odkazy. Neexistuje žiadna analytika.

## Spustenie lokálne / offline

Stiahnite `index.html` a otvorte ho v prehliadači; internet nepotrebuje. Vyžaduje sa prehliadač s podporou Web Audio API a zapnutým JavaScriptom.

## Môj zvuk: lokálny zvukový súbor (2.2.0)

„Môj zvuk“ načíta zvukový súbor z vášho zariadenia (do 25 MB a 5 minút) a prehráva ho v slučke s vlastnou hlasitosťou cez limiter (prah −12 dB, pomer 20). Riadi sa hlavnou hlasitosťou, pozastavením a postupným zoslabením časovača spánku a je súčasťou nahrávky výstupu do WAV. Zostáva iba v aktuálnej relácii: nič sa neukladá a **nie je** súčasťou predvolieb, odkazu `#mix=`, QR kódu ani scén (súbor sa nedá prenášať v odkaze). „Zastaviť všetky vrstvy“ ho nastaví na 0. Nové texty boli napísané v RO a EN; preklady FR/IT/ES/PT/DE/HU sú strojové preklady, neoverené rodenými hovoriacimi.

## Nové zvuky a nastaviteľné postupné zoslabenie (2.1.0)

Tri nové vrstvy, syntetizované lokálne: **Potok**, **Ventilátor** a **Vzdialený hrom** (zriedkavé dunenie, len kým je vrstva zapnutá). **Nastaviteľné postupné zoslabenie** na konci časovača spánku: 10 s, 30 s (predvolené), 2 min alebo 5 min; voľba sa uchováva v `localStorage` (`asmr_ff_fade`). Časovač už existoval (15–90 min alebo vlastných 1–480 min); ak je zoslabenie dlhšie ako zostávajúci čas, začne okamžite. Nové vrstvy sú automaticky súčasťou predvolieb, odkazu `#mix=`, QR kódu a scén.

## Pozri tiež: súvisiace aplikácie (nezlúčené)

Tieto aplikácie sa účelom prekrývajú (pokojný zvuk na relaxáciu a spánok), ale fungujú inak a **neboli zlúčené**. **ASMR** je mixér zvukových kulís a hmatových spúšťačov (ASMR) s časovanými scénami a časovačom spánku. Pozri tiež: [CalmWaves](https://chiuta.github.io/CalmWaves/) — generatívna ambientná skladba (zámer, tonálna paleta, hustota) s kódom variantu, syntetizovaným hlasom a vizualizáciami; [BorderlessMelodies](https://chiuta.github.io/BorderlessMelodies/) — skladateľ originálnej hudby podľa žánru a zrna (seed) (s exportom do WAV/FLAC/MIDI a zdieľateľnými kódmi), s voliteľnými relaxačnými vrstvami; [Aurora](https://chiuta.github.io/Aurora/) — tóny čakier, binaurálne rytmy a sprievodca dýchaním na meditáciu. Vyberte podľa potreby: zvukové kulisy a spúšťače = ASMR; generovaná ambientná skladba = CalmWaves; hudba podľa žánru/zrna = BorderlessMelodies; meditácia s čakrami = Aurora.

## História / Zoznam zmien
- **2.2.0 — 2026-10-27:** „Môj zvuk“ (lokálny zvukový súbor, slučka, limiter, iba relácia); zoznamy vrstiev v README doplnené (Potok, Ventilátor, Vzdialený hrom); CHANGELOG.md.
- **2.1.0 — 2026-10-27:** nové vrstvy (Potok, Ventilátor, Vzdialený hrom); nastaviteľné trvanie postupného zoslabenia pre časovač (10 s / 30 s / 2 min / 5 min); poznámka „pozri tiež“ (CalmWaves, BorderlessMelodies, Aurora), bez zlúčenia; riadky Stav/Offline; CHANGELOG.md (predchádzajúca: v2.0.0).

- 1.2.3 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu
- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu
- 1.2.1 — 2026-10-22: vylepšenia prístupnosti a mobilného zobrazenia: skrytý vstup súboru QR je označený, klávesové skratky a dotykové plochy posuvníkov spĺňajú minimálnu veľkosť (text ≥12 px, plochy ≥24 px).
- 1.1.1 — 2026-10-18: import balíka `.fff.json` zlúči importované predvoľby s vašimi vlastnými (rovnaký názov = nahradený tým zo súboru; limit 50) namiesto ich odstránenia; testy.
- 1.1.0 — 2026-10-14: nahrávanie do WAV, QR kód pre mix, hlasový sprievodca dýchaním, kit „bez hraníc“. Testy: `tests/fff-r8.test.mjs`.

### 12. októbra 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: v aplikácii sa zobrazuje verzia a dátum poslednej aktualizácie

### 11. októbra 2026 (tretí záznam)
- Mix zdieľateľný odkazom, použitý až po stlačení tlačidla; stavové hlásenia pre predvoľby (predtým uloženie bez názvu nedalo žiadnu odpoveď).

### 11. októbra 2026
- Nové: vlastné trvanie časovača, „Zastaviť všetky vrstvy“, predvoľba „Posledná kombinácia“, klávesové skratky; CSP s hashom pre skript (bez `'unsafe-inline'` pre skripty). Snímka obrazovky aktualizovaná.
- Pridaná prísna CSP (bez siete, bez externých zdrojov); kontrola: axe 0 porušení, žiadne chyby v konzole, žiadne horizontálne pretečenie pri 360 px.
- Kvalitu syntetizovaného zvuku nemožno vyhodnotiť automaticky; v tomto kole nezmenená.

## Licencia

MIT pre kód a štruktúru aplikácie — pozri súbor `LICENSE`. Všetky knižnice tretích strán zahrnuté v súbore si zachovávajú vlastné licencie.

Samotná aplikácia obsahuje iba vyhlásenie: „Súbor je váš. 100 % lokálne — bez účtu, bez telemetrie, bez servera.“

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Zhrnutie

ASMR fără frontiere je jednosúborový zvukový mixér ASMR: vrstvené zvukové kulisy (dážď, oceán, oheň, vietor, svrčky, biely/ružový/hnedý šum), dotykové spúšťače, interaktívne vizuálne efekty, binaurálne rytmy (Delta/Théta/Alfa/Beta) a časovač spánku, všetko syntetizované naživo pomocou Web Audio API. Nevykonáva žiadne sieťové požiadavky; v localStorage sa uchovávajú iba predvoľby uložené používateľom. Rozhranie je v rumunčine. Licencia: MIT.

Audit: 2026-10-10 — skontrolovaný kód (žiadne sieťové požiadavky), prístupnosť (axe) a činnosť; pridané upozornenie.
