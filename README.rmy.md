# ASMR fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Applikimo palutno:** 22 noembrie 2026

**Status:** stabilo · **Offline:** sa

Chiba e interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Zuvindine pejzaja, tactile trigerya thaj binaurale ritmurya, sintetizime lokal ando browser, ando jekh HTML file.

**Live:** https://chiuta.github.io/ASMR/

![Screenshot](screenshot.en.png)

## So si

Jekh zuvindipnaskero mixer vaś relaxipe, ramome ando sade JavaScript. E zuvin na si pheldi andar audio file: sikavel pe ando čačo vreme prekal e Web Audio API. E aplikacia ankalavel jekhetane slojurya e fonosqere save šaj te kombinines pe, kurte zuvya save kerdon e atingimasqe, interaktivne vizualne efekturya, binaurale ritmurya thaj jekh timer vaś sunipe.

## Funkcie

- **Zuvindine pejzaja** (slojurya save šaj te kombinines pe, sakone peskero volum): Brišind, Oceanoskere valuri, Jag e taborosqi, Balval, Rat le cirikliensa, Parno zgomoto, Roz zgomoto, Kafeno zgomoto, Rovli, Ventilator, Dur o grajmos.
- **Trigerya**: Atingimos e kaštesqo, Atingimos e šusasqo, Atingimos e astalosqo, Pikinipe paniesqo, Pheravipe e pajinako, Klik e klaviaturakoro, Šuštimos e hartiakoro thaj Periavipe (jekh bango textura sa dži kana ano ineles thaj na mukhes les).
- **ASMR vizualne efekturya**: Kinetiko thar, Bubuliko folia, Cerna ando pani, Phagipe e ghiaćako, Simetriko dizajn, Svetlosqe valuri; buton **Čisti**.
- **Binaurale ritmurya**: e bandi Delta, Theta, Alpha thaj Beta, peskere volumesa thaj jekh buton **Start**. E aplikacia sikavel te lel pe stereo kasti ando kan.
- **Timer vaś sunipe**: 15, 30, 45, 60 vaj 90 min, vaj "Mudardo"; sikavipe e vremesqo save armarel.
- **Presete**: šov andre kerde presete (Rat brišind, Oceanoskeri furtuna, Jag e taborosqi, Koncentracia, Sovipe, Šantipe) thaj tumare presete, thode peske anav (maximum 24 karaktere).
- **Mix save šaj te del pe prekal linki**: "Kopiaz o linki e mixosqo" kerel jekh adresa e `#mix=…` (e aktivne slojurya volumesa thaj, te si ankhlo, e binauralo banda). Kon putrel o linki dikhel o buton "Pele o mix andar o linki"; e zuvin na lel pe korkoro. E vrednosti andar o linki si verifikime (numa slojurya save džanen pe, volum 1–100). E presete sikaven mesajurya vaś statusi (naj anav, thodo, linki kopiazino).
- Buton **Pauza sa / Pele sa** thaj **Volum generalo**; buton **Atke sa e slojurya** (anel e slojurya ko 0 thaj atkel e binaurale ritmurya).
- Timer **kerdi durata** (1–480 min, mesajesa vaś ekrore vaś nalačhi vrednost); o timer si leski rola `timer` vaś ekranoskere čitatorya.
- O preset **Palutni kombinacia**: o palutno mix kaj si te kamas jekh sloj vaj ritmurya aktivne ruminel pe korkoro thaj šaj te len pe pale jekhe klikosa.
- Globale shortcuturya: **Space** vaj **P** = pauza/pele, **+** / **−** = volum generalo (±5), kana o fokus naj pe jekh khetano vaj buton.
- E clavie Enter thaj Space aktiviline e trigerya kana si len fokus.

## Neve funkcie (v1.1.0)

- **WAV zapis e mixosqo kaj si akana**: len e ankalipe e aplikaciakoro ando čačo vreme (e aktivne slojurya, e binaurale ritmurya thaj e trigerya save atingardile ande kodova vreme), stereo, 16-bit, vaś i alosardi durata (15 s – 5 min) vaj dži kana "Atke thaj zapisin"; o file `asmr-mix-*.wav` descarkil ando agor. Bi aktivo zuvin odrin le jekh mesajesa. Limita: o zapis ačhel sa dži kana si zuvin (čačo vreme, na sigo renderinipe) thaj lel `ScriptProcessorNode`; te o browser nane les, ikliavel pe jekh mesaj.
- **QR vaś o mix**: kerel jekh QR kodo e nivelurenca e slojurenqe (thaj e binaurale ritmurenqe) thaj šaj te del les pale andar jekh imagine vaj andar tekst lipime; o QR bi web linki ruminel numa `#mix=…`. Jekh imagine bi QR ni ruminel khanči.
- **Zuvindo ghidos vaś o ianghlo-ianghlo** (`FFF.tts`): phenel "Ianghlo andre" (4 s) thaj "Ianghlo avri" (6 s) ando mulo ritmo, tekstosa save dikhel pe thaj `aria-pressed`; bi sintezi e vorbakiri ikliavel pe jekh mesaj. Na si medikalo gindo.
- **Kit**: Transparencia thaj backup `.fff.json` (e presete si indexime), e moduli `core, label, bundle, qr, tts`.
- **Chiba thaj traducipe**: E aplikacia si interfacea numa ando romanes; e neve teksturya si ando romanes. O dialogo "Transparencia" e kitosqo si ando 8 chiba (mašinake traducipe, **na verifikime katar e nativa vorbitorya**).

## Ghidos e userosqo

1. Putr i pajina thaj atinge jekh kontrolo: o browser mangel jekh gesto e userosqo angla te pelel audio.
2. Ande "Zuvindine pejzaja", ušti o slider e jekhe vaj maj but slojurenqo; regulin o "Volum generalo".
3. Ande "Trigerya", atinge jekh buton vaś jekh cini zuvin; vaś "Periavipe" ineles les sa dži kana kames i textura.
4. Ande "ASMR vizualne efekturya", alosar jekh efekto thaj interaktuin lesa; "Čisti" anel les palpale.
5. Ande "Binaurale ritmurya", alosar o banda (Delta, Theta, Alpha vaj Beta), regulin o volum thaj thab **Start**.
6. Vaś te sovel, alosar i durata ando "Timer vaś sunipe"; i zuvin atkel kana nakhel o vreme. "Mudardo" kerel o timer bi efekto.
7. Ando "Presete", thab jekh andre kerdo preset vaj ramo jekh anav (Enter vaj **Zapisin**) vaś te zapisines i tumari akanutni kombinacia e slojurenqi thaj o aktivo binauralo banda.
8. **Pauza sa** atkel pala jekh cini vreme sa e zuvya; o ijek buton pelel len pale.

## Phandipe

Informativo thaj relaxipnaskero ando; na thol pe pe o medikalo gindo. E ladipa e binaurale bandenqe (Delta, Theta, Alpha, Beta) si populare asociacie; e sciintifike dokazurya vaś lengo efekto pe sunipe, koncentracia vaj dikhipe si limitime, thaj e aplikacia na si medikalo instrumento thaj na sastarel khonik bolimos. Ačhar o volum pe jekh lačho nivelo; te si tut epilepsia, zuvin ando kan vaj aver bolimos, phuč jekhe doktoros angla te lines les but vreme.

## Privatnost thaj rețea

- O kit "bi ghranici" (`fff-kit`, moduli `core, label, bundle, qr, tts`) si thodo andre ando `index.html`: ni kerel khoni rețea cerimata. O dialogo "Transparencia" (klik pe versia) sikavel i phenimi rețea (0 avrutne cerimata), e clavie `localStorage`, o SHA-256 e file thaj del jekh backup `.fff.json` (opcional kriptime parolasa, AES-GCM). E QR kodurya kerdon thaj lakhon pe lokal; o lakhipe kerel pe numa andar jekh imagine alosardi e userosa, bi kamera.

- **Lokalo thanipe (localStorage):** duj clavie: `asmr_ff_presets` (tumare zapisime presete: anav, nivelurya e slojurenqe, binauralo banda) thaj `asmr_ff_last` (i palutni kombinacia: nivelurya thaj banda, bi anav). Te o browser blokil o thanipe, e presete ačhen numa ando memoria dži kana ladines pale.
- **Rețea:** ando kodo nane rețea cerimata (`fetch`), skriptya, šrifturya vaj imagine ladime avrial, thaj nane avrutne linkurya. Nane analitika.

## Lokalo kherutnipe / offline

Descarkin `index.html` thaj putr les ando browser; na trubul les internet. Si trubul jekh browser Web Audio API supportosa thaj JavaScript aktivo.

## Miro zuvin: jekh lokalo audio file (2.2.0)

"Miro zuvin" ladinel jekh audio file andar tumaro aparato (dži ko 25 MB thaj 5 minute) thaj pelel les ande jekh kolo peskere volumesa, prekal jekh limitator (prag −12 dB, ratio 20). Dikhel o volum generalo, i pauza thaj o fade-out e timerosqo vaś sunipe, thaj si kotor andar o WAV zapis e ankalipnaskoro. Ačhel numa ande akaja sesia: khanči na zapisil pe, thaj **nane** kotor andar e presete, o linki `#mix=`, o QR kodo vaj e scene (jekh file na šaj te phirel ande jekh linki). "Atke sa e slojurya" anel les ko 0. E neve teksturya si ramome ando RO thaj EN; e traducipe FR/IT/ES/PT/DE/HU si mašinake traducipe, na validime katar nativa vorbitorya.

## Neve zuvya thaj kerdo fade-out (2.1.0)

Trin neve slojurya, sintetizime lokal: **Rovli**, **Ventilator** thaj **Dur o grajmos** (rare grajmos, numa dži kana si o sloj aktivo). **Kerdo fade-out** ando agor e timerosqo vaś sunipe: 10 s, 30 s (defalt), 2 min vaj 5 min; i alosaripe ačhel ando `localStorage` (`asmr_ff_fade`). O timer sas jekhvar (15–90 min vaj kerdo 1–480 min); te o fade si maj lungo sar o vreme save armarel, lel pe sigo. E neve slojurya si korkoro kotor andar e presete, o linki `#mix=`, o QR kodo thaj e scene.

## Dikh vi: aver aplikacie save si pašes (na jekhetane)

Kala aplikacie jekhetane ande o kamipe (šantiko zuvin vaś relaxipe thaj sunipe) numa kerdon pe aver than thaj **na si jekhetane kerde**. **ASMR** si jekh mixer e zuvindine pejzajenqo thaj e atingimasqe trigeryenqo (ASMR), e scenenca pe vreme thaj jekh timer vaś sunipe. Dikh vi: [CalmWaves](https://chiuta.github.io/CalmWaves/) — jekh generativo ambiento kompoziția (kamipe, tonalo palet, densitate) jekh kodosa e variantasqo, sintetizimi vorba thaj vizualizacie; [BorderlessMelodies](https://chiuta.github.io/BorderlessMelodies/) — jekh kompozitor e originalo muzikako pala žanro thaj seme (WAV/FLAC/MIDI exportosa thaj kodurya save šaj te del pe), opcionale relaxipnaskere slojurenca; [Aurora](https://chiuta.github.io/Aurora/) — tonuri e čakrenqe, binaurale ritmurya thaj jekh ghidos vaś o ianghlo-ianghlo vaś meditacia. Alosar pala so trubul tut: zuvindine pejzaja thaj trigerya = ASMR; jekh kerdo ambiento kotor = CalmWaves; muzika pala žanro/seme = BorderlessMelodies; meditacia e čakrenqi = Aurora.

## Istoria / Changelog
- **2.2.0 — 2026-10-27:** "Miro zuvin" (lokalo audio file, kolo, limitator, numa ande sesia); README liste e slojurenqe kompletime (Rovli, Ventilator, Dur o grajmos); CHANGELOG.md.
- **2.1.0 — 2026-10-27:** neve slojurya (Rovli, Ventilator, Dur o grajmos); kerdi durata e fade-out e timerosqi (10 s / 30 s / 2 min / 5 min); nota "dikh vi" (CalmWaves, BorderlessMelodies, Aurora), bi jekhetane keripe; rindi Status/Offline; CHANGELOG.md (angluno: v2.0.0).

- 1.2.3 — 2026-10-22: fff-kit 1.1.4: thanuri vaś atingipe thaj minimalo baripe e tekstosqo
- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iteracie, arakhipe maškar clickjacking
- 1.2.1 — 2026-10-22: lačharipe vaś dostupnipe thaj mobilo: o garudo QR file input si anav, e clavie vaś shortcuturya thaj e thanuri vaś atingipe e sliderengo avilen ando minimalo baripe (tekst ≥12 px, thanuri ≥24 px).
- 1.1.1 — 2026-10-18: importosqo e bundlesqo `.fff.json` ruminel e importime presete tumare (o ijek anav = pherdo e kolesa andar o file; limita 50) ando than te mudardel len; testurya.
- 1.1.0 — 2026-10-14: WAV zapis, QR vaś o mix, zuvindo ghidos vaś o ianghlo-ianghlo, kit "bi ghranici". Testurya: `tests/fff-r8.test.mjs`.

### 12 oktombre 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: i versia thaj i data e palutne applikimaqi sikavel pe ando aplikacia

### 11 oktombre 2026 (trito ramipe)
- Mix save šaj te del pe prekal linki, keribe numa kana thabes jekh buton; mesajurya vaś statusi vaś e presete (maj anglal, o zapisipe bi anav ni delas khanči palpale).

### 11 oktombre 2026
- Neve: kerdi durata vaś o timer, "Atke sa e slojurya", o preset "Palutni kombinacia", clavie shortcut; CSP hashosa vaś o skripto (bi `'unsafe-inline'` vaś skriptya). Screenshot neve kerdo.
- Thodi jekh strikto CSP (bi rețea, bi avrutne resursi); verifikipe: axe 0 violacie, bi erori ando konzola, bi orizontalo overflow ko 360 px.
- I kvalitate e sintetizime zuvinaki na šaj te dikhel pe automatik; bi mutaripe ande kava raundo.

## Licenca

MIT vaś o kodo thaj i struktura e aplikaciakiri — dikh o file `LICENSE`. Sa e librarie e trito rigaqe save si andre ando file ačhaven peskeri licenca.

I aplikacia korkori ruminel numa i phenimi: «O file si tumaro. 100% lokalo — bi akaunto, bi telemetria, bi server.»

## Autoris

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Rezumato

ASMR fără frontiere si jekh ASMR zuvindino mixer ando jekh file: zuvindine pejzaja ando slojurya (brišind, ocean, jag, balval, cirikle, parno/roz/kafeno zgomoto), atingimasqe trigerya, interaktivne vizualne efekturya, binaurale ritmurya (Delta/Theta/Alpha/Beta) thaj jekh timer vaś sunipe, sa sintetizime ando čačo vreme e Web Audio API. Ni kerel rețea cerimata; ando localStorage ačhen numa e presete zapisime e userosa. I interfacea si ando romanes. Licenca: MIT.

Audit: 2026-10-10 — kontrolime o kodo (bi rețea cerimata), dostupnipe (axe) thaj funkcionipe; thodo phandipe.
