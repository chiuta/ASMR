# ASMR fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno

Jezici sučelja: **rumunjski, engleski, francuski, talijanski, španjolski, portugalski (PT), njemački, mađarski**

Zvučni krajolici, taktilni okidači i binauralni ritmovi, sintetizirani lokalno u pregledniku, u jednoj HTML datoteci.

**Uživo:** https://chiuta.github.io/ASMR/

![Snimka zaslona](screenshot.en.png)

## Što je to

Zvučni miks za opuštanje, napisan u čistom JavaScriptu. Zvuk se ne reproducira iz audiodatoteka: generira se u stvarnom vremenu putem Web Audio API-ja. Aplikacija objedinjuje slojeve ambijenta koji se mogu kombinirati, kratke zvukove pokrenute dodirom, interaktivne vizualne efekte, binauralne ritmove i mjerač vremena za spavanje.

## Značajke

- **Zvučni krajolici** (slojevi koji se mogu kombinirati, svaki sa svojom glasnoćom): Kiša, Morski valovi, Logorska vatra, Vjetar, Noć sa zrikavcima, Bijeli šum, Ružičasti šum, Smeđi šum, Potok, Ventilator, Daleka grmljavina.
- **Okidači**: Kucanje po drvetu, Kucanje po staklu, Kucanje po stolu, Kap vode, Okretanje stranice, Klik tipkovnice, Šuštanje papira i Četkanje (neprekidna tekstura dok ga držite pritisnutim).
- **Vizualni efekti ASMR**: Kinetički pijesak, Folija s mjehurićima, Tinta u vodi, Pucanje leda, Simetrični uzorak, Svjetlosni valovi; gumb **Očisti**.
- **Binauralni ritmovi**: pojasevi Delta, Theta, Alfa i Beta, sa zasebnom glasnoćom i gumbom **Start**. Aplikacija preporučuje stereo slušalice.
- **Mjerač vremena za spavanje**: 15, 30, 45, 60 ili 90 min, ili „Isključeno“; prikaz preostalog vremena.
- **Predlošci**: šest ugrađenih predložaka (Noćna kiša, Oceanska oluja, Logorska vatra, Fokus, Uspavljivanje, Smirenost) i vaši vlastiti predlošci, spremljeni s imenom (najviše 24 znaka).
- **Miks koji se dijeli poveznicom**: „Kopiraj poveznicu miksa“ generira adresu s `#mix=…` (aktivni slojevi s glasnoćom i, ako je uključen, binauralni pojas). Tko otvori poveznicu, vidi gumb „Reproduciraj miks iz poveznice“; zvuk se ne pokreće sam. Vrijednosti u poveznici se provjeravaju (samo poznati slojevi, glasnoća 1–100). Predlošci prikazuju poruke o stanju (nedostaje ime, spremljeno, poveznica kopirana).
- Gumb **Pauziraj sve / Reproduciraj sve** i **Glavna glasnoća**; gumb **Zaustavi sve slojeve** (vraća slojeve na 0 i zaustavlja binauralne ritmove).
- Mjerač vremena s **prilagođenim trajanjem** (1–480 min, s porukom o pogrešci za nevažeću vrijednost); mjerač vremena ima ulogu `timer` za čitače zaslona.
- Predložak **Posljednja kombinacija**: posljednji miks s barem jednim aktivnim slojem ili ritmovima automatski se čuva i može se nastaviti jednim klikom.
- Globalne tipkovne prečace: **Razmaknica** ili **P** = pauza/reprodukcija, **+** / **−** = glavna glasnoća (±5), kada fokus nije na polju ili gumbu.
- Tipke Enter i Razmaknica aktiviraju okidače kada imaju fokus.

## Nove značajke (v1.1.0)

- **WAV snimanje trenutnog miksa**: bilježi izlaz aplikacije u stvarnom vremenu (aktivni slojevi, binauralni ritmovi i okidači dodirnuti tijekom tog vremena), stereo, 16-bitno, za odabrano trajanje (15 s – 5 min) ili do „Zaustavi i spremi“; na kraju se preuzima datoteka `asmr-mix-*.wav`. Bez aktivnog zvuka odbija uz poruku. Ograničenje: snimanje traje koliko i zvuk (stvarno vrijeme, a ne ubrzano renderiranje) i koristi `ScriptProcessorNode`; ako ga preglednik nema, prikazuje se poruka.
- **QR za miks**: generira QR kod s razinama slojeva (i binauralnim ritmovima) te ga može ponovno pročitati iz slike ili iz zalijepljenog teksta; QR bez web-poveznice sadrži samo `#mix=…`. Slika bez QR koda ništa ne mijenja.
- **Glasovni vodič za disanje** (`FFF.tts`): sporim tempom govori „Udahnite“ (4 s) i „Izdahnite“ (6 s), s vidljivim tekstom i `aria-pressed`; bez sinteze govora prikazuje se poruka. Nije liječnički savjet.
- **Komplet (kit)**: Transparentnost i sigurnosna kopija `.fff.json` (predlošci su indeksirani), moduli `core, label, bundle, qr, tts`.
- **Jezici i prijevodi**: Aplikacija ima sučelje samo na rumunjskom; novi tekstovi su na rumunjskom. Dijaloški okvir „Transparentnost“ kompleta dostupan je na 8 jezika (strojni prijevodi, **nisu provjereni od izvornih govornika**).

## Korisnički vodič

1. Otvorite stranicu i dodirnite bilo koju kontrolu: preglednik zahtijeva korisnički gest prije reprodukcije zvuka.
2. U „Zvučnim krajolicima“ podignite klizač jednog ili više slojeva; podesite „Glavnu glasnoću“.
3. U „Okidačima“ dodirnite gumb za kratak zvuk; za „Četkanje“ ga držite pritisnutim koliko želite teksturu.
4. U „Vizualnim efektima ASMR“ odaberite efekt i djelujte na njega; „Očisti“ ga vraća na početak.
5. U „Binauralnim ritmovima“ odaberite pojas (Delta, Theta, Alfa ili Beta), podesite glasnoću i pritisnite **Start**.
6. Za uspavljivanje odaberite trajanje u „Mjeraču vremena za spavanje“; zvuk se zaustavlja kad vrijeme istekne. „Isključeno“ poništava mjerač vremena.
7. U „Predlošcima“ pritisnite ugrađeni predložak ili upišite ime (Enter ili **Spremi**) kako biste spremili svoju trenutnu kombinaciju slojeva i aktivni binauralni pojas.
8. **Pauziraj sve** privremeno zaustavlja sve zvukove; isti gumb ih nastavlja.

## Upozorenje

Informativni sadržaj i sadržaj za opuštanje; ne zamjenjuje liječnički savjet. Opisi binauralnih pojaseva (Delta, Theta, Alfa, Beta) popularne su asocijacije; znanstveni dokazi o njihovu učinku na spavanje, koncentraciju ili raspoloženje ograničeni su, a aplikacija nije medicinski proizvod i ne liječi nikakvo stanje. Držite glasnoću na ugodnoj razini; ako imate epilepsiju, tinitus ili neko drugo stanje, prije dužeg korištenja zatražite savjet liječnika.

## Privatnost i mreža

- Komplet „bez granica“ (`fff-kit`, moduli `core, label, bundle, qr, tts`) zalijepljen je u `index.html`: ne šalje nikakve mrežne zahtjeve. Dijaloški okvir „Transparentnost“ (klik na verziju) prikazuje deklariranu mrežu (0 vanjskih zahtjeva), ključeve `localStorage`, SHA-256 datoteke i nudi sigurnosnu kopiju `.fff.json` (po želji šifriranu lozinkom, AES-GCM). QR kodovi se generiraju i čitaju lokalno; čitanje se obavlja samo iz slike koju je odabrao korisnik, bez kamere.

- **Lokalna pohrana (localStorage):** dva ključa: `asmr_ff_presets` (vaši spremljeni predlošci: ime, razine slojeva, binauralni pojas) i `asmr_ff_last` (posljednja kombinacija: razine i pojas, bez imena). Ako preglednik blokira pohranu, predlošci ostaju samo u memoriji do ponovnog učitavanja.
- **Mreža:** u kodu nema mrežnih zahtjeva (`fetch`), skripti, fontova ni slika učitanih izvana, niti vanjskih poveznica. Nema analitike.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; internet nije potreban. Potreban je preglednik s podrškom za Web Audio API i uključenim JavaScriptom.

## Moj zvuk: lokalna audiodatoteka (2.2.0)

„Moj zvuk“ učitava audiodatoteku s vašeg uređaja (do 25 MB i 5 minuta) i reproducira je u petlji sa zasebnom glasnoćom, kroz limiter (prag −12 dB, omjer 20). Prati glavnu glasnoću, pauzu i postupno stišavanje mjerača vremena za spavanje te je dio WAV snimke izlaza. Ostaje samo u trenutnoj sesiji: ništa se ne sprema i **nije** dio predložaka, poveznice `#mix=`, QR koda ni scena (datoteka ne može putovati u poveznici). „Zaustavi sve slojeve“ ga vraća na 0. Novi tekstovi napisani su na RO i EN; prijevodi FR/IT/ES/PT/DE/HU strojni su prijevodi, nisu provjereni od izvornih govornika.

## Novi zvukovi i podesivo postupno stišavanje (2.1.0)

Tri nova sloja, sintetizirana lokalno: **Potok**, **Ventilator** i **Daleka grmljavina** (rijetki tutnjevi, samo dok je sloj uključen). **Podesivo postupno stišavanje** na kraju mjerača vremena za spavanje: 10 s, 30 s (zadano), 2 min ili 5 min; izbor se čuva u `localStorage` (`asmr_ff_fade`). Mjerač vremena već je postojao (15–90 min ili prilagođenih 1–480 min); ako je stišavanje dulje od preostalog vremena, počinje odmah. Novi slojevi automatski su dio predložaka, poveznice `#mix=`, QR koda i scena.

## Vidi također: srodne aplikacije (nisu spojene)

Ove se aplikacije namjenom preklapaju (smirujući zvuk za opuštanje i spavanje), ali rade drukčije i **nisu spojene**. **ASMR** je miks zvučnih krajolika i taktilnih okidača (ASMR), s vremenski određenim scenama i mjeračem vremena za spavanje. Vidi također: [CalmWaves](https://chiuta.github.io/CalmWaves/) — generativna ambijentalna kompozicija (namjera, tonska paleta, gustoća) s kodom varijante, sintetiziranim glasom i vizualizacijama; [BorderlessMelodies](https://chiuta.github.io/BorderlessMelodies/) — skladatelj originalne glazbe prema žanru i početnoj vrijednosti (seed) (s izvozom u WAV/FLAC/MIDI i kodovima za dijeljenje), s dodatnim slojevima za opuštanje; [Aurora](https://chiuta.github.io/Aurora/) — tonovi čakri, binauralni ritmovi i vodič za disanje za meditaciju. Birajte prema potrebi: zvučni krajolici i okidači = ASMR; generirana ambijentalna skladba = CalmWaves; glazba prema žanru/početnoj vrijednosti = BorderlessMelodies; meditacija s čakrama = Aurora.

## Povijest / Popis promjena
- **2.2.0 — 2026-10-27:** „Moj zvuk“ (lokalna audiodatoteka, petlja, limiter, samo sesija); popisi slojeva u README-ju dopunjeni (Potok, Ventilator, Daleka grmljavina); CHANGELOG.md.
- **2.1.0 — 2026-10-27:** novi slojevi (Potok, Ventilator, Daleka grmljavina); podesivo trajanje postupnog stišavanja za mjerač vremena (10 s / 30 s / 2 min / 5 min); napomena „vidi također“ (CalmWaves, BorderlessMelodies, Aurora), bez spajanja; retci Status/Izvan mreže; CHANGELOG.md (prethodna: v2.0.0).

- 1.2.3 — 2026-10-22: fff-kit 1.1.4: dodirne površine i minimalna veličina teksta
- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga
- 1.2.1 — 2026-10-22: poboljšanja pristupačnosti i mobilnog prikaza: skriveni unos QR datoteke ima oznaku, tipkovni prečaci i dodirne površine klizača zadovoljavaju minimalnu veličinu (tekst ≥12 px, površine ≥24 px).
- 1.1.1 — 2026-10-18: uvoz paketa `.fff.json` spaja uvezene predloške s vašim vlastitima (isto ime = zamijenjeno onim iz datoteke; ograničenje od 50) umjesto da ih briše; testovi.
- 1.1.0 — 2026-10-14: WAV snimanje, QR za miks, glasovni vodič za disanje, komplet „bez granica“. Testovi: `tests/fff-r8.test.mjs`.

### 12. listopada 2026. (v1.0.0)
- 1.0.0 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026. (treći unos)
- Miks koji se dijeli poveznicom, primjenjuje se tek pritiskom na gumb; poruke o stanju za predloške (prije toga spremanje bez imena nije davalo nikakav odgovor).

### 11. listopada 2026.
- Novo: prilagođeno trajanje mjerača vremena, „Zaustavi sve slojeve“, predložak „Posljednja kombinacija“, tipkovni prečaci; CSP s hashom za skriptu (bez `'unsafe-inline'` za skripte). Snimka zaslona ažurirana.
- Dodan strogi CSP (bez mreže, bez vanjskih resursa); provjera: axe 0 povreda, bez pogrešaka u konzoli, bez vodoravnog preljeva na 360 px.
- Kvalitetu sintetiziranog zvuka nije moguće automatski procijeniti; u ovom krugu nepromijenjena.

## Licenca

MIT za kôd i strukturu aplikacije — vidi datoteku `LICENSE`. Sve biblioteke trećih strana uključene u datoteku zadržavaju vlastite licence.

Sama aplikacija sadrži samo izjavu: „Datoteka je vaša. 100 % lokalno — bez računa, bez telemetrije, bez poslužitelja.“

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Sažetak

ASMR fără frontiere je ASMR zvučni miks u jednoj datoteci: slojeviti zvučni krajolici (kiša, ocean, vatra, vjetar, zrikavci, bijeli/ružičasti/smeđi šum), taktilni okidači, interaktivni vizualni efekti, binauralni ritmovi (Delta/Theta/Alfa/Beta) i mjerač vremena za spavanje, sve sintetizirano uživo pomoću Web Audio API-ja. Ne šalje nikakve mrežne zahtjeve; u localStorageu se čuvaju samo predlošci koje je spremio korisnik. Sučelje je na rumunjskom. Licenca: MIT.

Revizija: 2026-10-10 — provjereni su kôd (bez mrežnih zahtjeva), pristupačnost (axe) i rad; dodano upozorenje.
