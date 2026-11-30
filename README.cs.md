# ASMR fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 2026-11-22

**Stav:** stabilní · **Offline:** úplně

Jazyky rozhraní: **rumunština, angličtina, francouzština, italština, španělština, portugalština (PT), němčina, maďarština**

Zvukové kulisy, hmatové spouštěče a binaurální rytmy, syntetizované lokálně v prohlížeči, v jediném souboru HTML.

**Živě:** https://chiuta.github.io/ASMR/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Zvukový mixér pro relaxaci, napsaný v čistém JavaScriptu. Zvuk se nepřehrává ze zvukových souborů: generuje se v reálném čase pomocí Web Audio API. Aplikace spojuje kombinovatelné ambientní vrstvy, krátké zvuky spouštěné dotykem, interaktivní vizuální efekty, binaurální rytmy a časovač spánku.

## Funkce

- **Zvukové kulisy** (kombinovatelné vrstvy, každá s vlastní hlasitostí): Déšť, Mořské vlny, Táborák, Vítr, Noc se svrčky, Bílý šum, Růžový šum, Hnědý šum, Potok, Ventilátor, Vzdálený hrom.
- **Spouštěče**: Klepání na dřevo, Klepání na sklo, Klepání na stůl, Kapka vody, Otočení stránky, Kliknutí klávesnice, Šustění papíru a Kartáčování (souvislá textura, dokud ho držíte stisknuté).
- **Vizuální efekty ASMR**: Kinetický písek, Bublinková fólie, Inkoust ve vodě, Praskající led, Symetrický vzor, Světelné vlny; tlačítko **Vymazat**.
- **Binaurální rytmy**: pásma Delta, Théta, Alfa a Beta, s oddělenou hlasitostí a tlačítkem **Start**. Aplikace doporučuje stereofonní sluchátka.
- **Časovač spánku**: 15, 30, 45, 60 nebo 90 min, nebo „Vypnuto“; zobrazení zbývajícího času.
- **Předvolby**: šest vestavěných předvoleb (Noční déšť, Oceánská bouře, Táborák, Soustředění, Usínání, Klid) a vaše vlastní předvolby, uložené pod názvem (nejvýše 24 znaků).
- **Mix sdílitelný odkazem**: „Kopírovat odkaz na mix“ vygeneruje adresu s `#mix=…` (aktivní vrstvy s hlasitostí a, je-li zapnuto, binaurální pásmo). Kdo odkaz otevře, uvidí tlačítko „Přehrát mix z odkazu“; zvuk se sám nespustí. Hodnoty v odkazu se ověřují (pouze známé vrstvy, hlasitost 1–100). Předvolby zobrazují stavová hlášení (chybějící název, uloženo, odkaz zkopírován).
- Tlačítko **Pozastavit vše / Přehrát vše** a **Hlavní hlasitost**; tlačítko **Zastavit všechny vrstvy** (nastaví vrstvy na 0 a zastaví binaurální rytmy).
- Časovač s **vlastní délkou** (1–480 min, s chybovým hlášením u neplatné hodnoty); časovač má pro odečítače obrazovky roli `timer`.
- Předvolba **Poslední kombinace**: poslední mix s alespoň jednou aktivní vrstvou nebo rytmy se uchovává automaticky a lze v něm pokračovat jedním kliknutím.
- Globální zkratky: **Mezerník** nebo **P** = pozastavit/přehrát, **+** / **−** = hlavní hlasitost (±5), když fokus není na poli nebo tlačítku.
- Klávesy Enter a Mezerník aktivují spouštěče, když mají fokus.

## Novinky (v1.1.0)

- **Nahrávání aktuálního mixu do WAV**: zachytává výstup aplikace v reálném čase (aktivní vrstvy, binaurální rytmy a spouštěče, kterých jste se mezitím dotkli), stereo, 16bitově, na zvolenou délku (15 s – 5 min) nebo do „Zastavit a uložit“; na konci se stáhne soubor `asmr-mix-*.wav`. Bez aktivního zvuku odmítne s hlášením. Omezení: nahrávání trvá stejně dlouho jako zvuk (reálný čas, nikoli zrychlené renderování) a používá `ScriptProcessorNode`; pokud jej prohlížeč nemá, zobrazí se hlášení.
- **QR pro mix**: vygeneruje QR kód s úrovněmi vrstev (a binaurálními rytmy) a umí jej znovu načíst z obrázku nebo z vloženého textu; QR bez webového odkazu obsahuje pouze `#mix=…`. Obrázek bez QR kódu nic nezmění.
- **Hlasový průvodce dýcháním** (`FFF.tts`): pomalým tempem říká „Nadechněte se“ (4 s) a „Vydechněte“ (6 s), s viditelným textem a `aria-pressed`; bez syntézy řeči se zobrazí hlášení. Není to lékařská rada.
- **Sada (kit)**: Transparentnost a záloha `.fff.json` (předvolby jsou indexovány), moduly `core, label, bundle, qr, tts`.
- **Jazyky a překlady**: Aplikace má rozhraní pouze v rumunštině; nové texty jsou v rumunštině. Dialog „Transparentnost“ sady je v 8 jazycích (strojové překlady, **neověřené rodilými mluvčími**).

## Uživatelská příručka

1. Otevřete stránku a dotkněte se libovolného ovládacího prvku: prohlížeč před přehráváním zvuku vyžaduje gesto uživatele.
2. V části „Zvukové kulisy“ zvedněte posuvník jedné nebo více vrstev; upravte „Hlavní hlasitost“.
3. V části „Spouštěče“ se dotkněte tlačítka pro krátký zvuk; u „Kartáčování“ je držte stisknuté, jak dlouho chcete texturu.
4. V části „Vizuální efekty ASMR“ vyberte efekt a pracujte s ním; „Vymazat“ jej vynuluje.
5. V části „Binaurální rytmy“ vyberte pásmo (Delta, Théta, Alfa nebo Beta), upravte hlasitost a stiskněte **Start**.
6. Pro usínání vyberte délku v části „Časovač spánku“; po uplynutí času se zvuk zastaví. „Vypnuto“ časovač zruší.
7. V části „Předvolby“ stiskněte vestavěnou předvolbu nebo zadejte název (Enter nebo **Uložit**) a uložte svou aktuální kombinaci vrstev a aktivní binaurální pásmo.
8. **Pozastavit vše** dočasně zastaví všechny zvuky; stejné tlačítko je opět spustí.

## Upozornění

Informativní a relaxační obsah; nenahrazuje lékařskou radu. Popisy binaurálních pásem (Delta, Théta, Alfa, Beta) jsou populární asociace; vědecké důkazy o jejich vlivu na spánek, soustředění nebo náladu jsou omezené a aplikace není zdravotnický prostředek a neléčí žádný stav. Hlasitost držte na příjemné úrovni; pokud máte epilepsii, tinnitus nebo jiné onemocnění, před dlouhodobým používáním se poraďte s lékařem.

## Soukromí a síť

- Sada „bez hranic“ (`fff-kit`, moduly `core, label, bundle, qr, tts`) je vložena do `index.html`: nevytváří žádné síťové požadavky. Dialog „Transparentnost“ (kliknutí na verzi) zobrazuje deklarovanou síť (0 externích požadavků), klíče `localStorage`, SHA-256 souboru a nabízí zálohu `.fff.json` (volitelně šifrovanou heslem, AES-GCM). QR kódy se generují a čtou lokálně; čtení probíhá pouze z obrázku zvoleného uživatelem, bez kamery.

- **Lokální úložiště (localStorage):** dva klíče: `asmr_ff_presets` (vaše uložené předvolby: název, úrovně vrstev, binaurální pásmo) a `asmr_ff_last` (poslední kombinace: úrovně a pásmo, bez názvu). Pokud prohlížeč úložiště zablokuje, předvolby zůstanou v paměti pouze do opětovného načtení.
- **Síť:** v kódu nejsou žádné síťové požadavky (`fetch`), skripty, písma ani obrázky načítané zvenčí a žádné externí odkazy. Neexistuje žádná analytika.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; internet nepotřebuje. Vyžaduje se prohlížeč s podporou Web Audio API a zapnutým JavaScriptem.

## Můj zvuk: lokální zvukový soubor (2.2.0)

„Můj zvuk“ načte zvukový soubor z vašeho zařízení (do 25 MB a 5 minut) a přehrává jej ve smyčce s vlastní hlasitostí přes limiter (práh −12 dB, poměr 20). Řídí se hlavní hlasitostí, pozastavením a postupným zeslabením časovače spánku a je součástí WAV nahrávky výstupu. Zůstává pouze v aktuální relaci: nic se neukládá a **není** součástí předvoleb, odkazu `#mix=`, QR kódu ani scén (soubor nelze přenášet v odkazu). „Zastavit všechny vrstvy“ jej nastaví na 0. Nové texty byly napsány v RO a EN; překlady FR/IT/ES/PT/DE/HU jsou strojové, neověřené rodilými mluvčími.

## Nové zvuky a nastavitelné postupné zeslabení (2.1.0)

Tři nové vrstvy, syntetizované lokálně: **Potok**, **Ventilátor** a **Vzdálený hrom** (vzácné dunění, jen dokud je vrstva zapnutá). **Nastavitelné postupné zeslabení** na konci časovače spánku: 10 s, 30 s (výchozí), 2 min nebo 5 min; volba se uchovává v `localStorage` (`asmr_ff_fade`). Časovač již existoval (15–90 min nebo vlastních 1–480 min); je-li zeslabení delší než zbývající čas, začne okamžitě. Nové vrstvy jsou automaticky součástí předvoleb, odkazu `#mix=`, QR kódu a scén.

## Viz také: související aplikace (nesloučené)

Tyto aplikace se účelem překrývají (klidný zvuk pro relaxaci a spánek), ale fungují jinak a **nebyly sloučeny**. **ASMR** je mixér zvukových kulis a hmatových spouštěčů (ASMR), s časovanými scénami a časovačem spánku. Viz také: [CalmWaves](https://chiuta.github.io/CalmWaves/) — generativní ambientní kompozice (záměr, tónová paleta, hustota) s kódem varianty, syntetizovaným hlasem a vizualizacemi; [BorderlessMelodies](https://chiuta.github.io/BorderlessMelodies/) — skladatel originální hudby podle žánru a výchozí hodnoty (seed) (s exportem do WAV/FLAC/MIDI a sdílitelnými kódy), s volitelnými relaxačními vrstvami; [Aurora](https://chiuta.github.io/Aurora/) — tóny čaker, binaurální rytmy a průvodce dýcháním pro meditaci. Vyberte podle potřeby: zvukové kulisy a spouštěče = ASMR; generovaná ambientní skladba = CalmWaves; hudba podle žánru/výchozí hodnoty = BorderlessMelodies; meditace s čakrami = Aurora.

## Historie / Seznam změn
- **2.2.0 — 2026-10-27:** „Můj zvuk“ (lokální zvukový soubor, smyčka, limiter, pouze relace); seznamy vrstev v README doplněny (Potok, Ventilátor, Vzdálený hrom); CHANGELOG.md.
- **2.1.0 — 2026-10-27:** nové vrstvy (Potok, Ventilátor, Vzdálený hrom); nastavitelná délka postupného zeslabení pro časovač (10 s / 30 s / 2 min / 5 min); poznámka „viz také“ (CalmWaves, BorderlessMelodies, Aurora), bez sloučení; řádky Stav/Offline; CHANGELOG.md (předchozí: v2.0.0).

- 1.2.3 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimální velikost textu
- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu
- 1.2.1 — 2026-10-22: vylepšení přístupnosti a mobilního zobrazení: skrytý vstup souboru QR je označen, klávesové zkratky a dotykové plochy posuvníků splňují minimální velikost (text ≥12 px, plochy ≥24 px).
- 1.1.1 — 2026-10-18: import balíčku `.fff.json` sloučí importované předvolby s vašimi vlastními (stejný název = nahrazeno tou ze souboru; limit 50) místo jejich smazání; testy.
- 1.1.0 — 2026-10-14: nahrávání do WAV, QR pro mix, hlasový průvodce dýcháním, sada „bez hranic“. Testy: `tests/fff-r8.test.mjs`.

### 12. října 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace

### 11. října 2026 (třetí záznam)
- Mix sdílitelný odkazem, použitý až po stisknutí tlačítka; stavová hlášení pro předvolby (dříve uložení bez názvu nedalo žádnou odpověď).

### 11. října 2026
- Nové: vlastní délka časovače, „Zastavit všechny vrstvy“, předvolba „Poslední kombinace“, klávesové zkratky; CSP s hashem pro skript (bez `'unsafe-inline'` pro skripty). Snímek obrazovky aktualizován.
- Přidána přísná CSP (bez sítě, bez externích zdrojů); kontrola: axe 0 porušení, žádné chyby v konzoli, žádné horizontální přetečení při 360 px.
- Kvalitu syntetizovaného zvuku nelze vyhodnotit automaticky; v tomto kole beze změny.

## Licence

MIT pro kód a strukturu aplikace — viz soubor `LICENSE`. Všechny knihovny třetích stran obsažené v souboru si zachovávají vlastní licence.

Samotná aplikace obsahuje pouze prohlášení: „Soubor je váš. 100 % lokálně — bez účtu, bez telemetrie, bez serveru.“

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Shrnutí

ASMR fără frontiere je jednosouborový zvukový mixér ASMR: vrstvené zvukové kulisy (déšť, oceán, oheň, vítr, svrčci, bílý/růžový/hnědý šum), hmatové spouštěče, interaktivní vizuální efekty, binaurální rytmy (Delta/Théta/Alfa/Beta) a časovač spánku, vše syntetizované živě pomocí Web Audio API. Nevytváří žádné síťové požadavky; v localStorage se uchovávají pouze předvolby uložené uživatelem. Rozhraní je v rumunštině. Licence: MIT.

Audit: 2026-10-10 — zkontrolován kód (žádné síťové požadavky), přístupnost (axe) a provoz; přidáno upozornění.
