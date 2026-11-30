# ASMR fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** i plotë

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Peizazhe zanore, nxitës prekës dhe ritme binaurale, të sintetizuara lokalisht në shfletues, në një skedar të vetëm HTML.

**Drejtpërdrejt:** https://chiuta.github.io/ASMR/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Një mikser zanor për çlodhje, i shkruar në JavaScript të thjeshtë. Zëri nuk luhet nga skedarë audio: gjenerohet në kohë reale përmes Web Audio API. Aplikacioni bashkon shtresa ambientale të kombinueshme, tinguj të shkurtër të nxitur me prekje, efekte vizuale ndërvepruese, ritme binaurale dhe një kohëmatës gjumi.

## Veçoritë

- **Peizazhe zanore** (shtresa të kombinueshme, secila me volumin e vet): Shi, Dallgë oqeani, Zjarr kampi, Erë, Natë me bulkthi, Zhurmë e bardhë, Zhurmë rozë, Zhurmë kafe, Përrua, Ventilator, Gjëmim i largët.
- **Nxitësit**: Trokitje në dru, Trokitje në qelq, Trokitje në tavolinë, Pikë uji, Kthim faqeje, Klikim tastiere, Shushurimë letre dhe Fshirje me furçë (një teksturë e vazhdueshme për aq kohë sa e mbani të shtypur).
- **Efekte vizuale ASMR**: Rërë kinetike, Fletë me flluska, Bojë në ujë, Akull që çahet, Model simetrik, Valë drite; butoni **Pastro**.
- **Ritme binaurale**: brezat Delta, Theta, Alpha dhe Beta, me volum të veçantë dhe një buton **Nise**. Aplikacioni rekomandon kufje stereo.
- **Kohëmatës gjumi**: 15, 30, 45, 60 ose 90 min, ose „Joaktiv“; shfaqje e kohës së mbetur.
- **Paravendosje**: gjashtë paravendosje të brendshme (Shi nate, Stuhi oqeani, Zjarr kampi, Përqendrim, Përgjumje, Qetësi) dhe paravendosjet tuaja, të ruajtura me emër (maksimumi 24 karaktere).
- **Miks i ndashëm me lidhje**: „Kopjo lidhjen e miksit“ gjeneron një adresë me `#mix=…` (shtresat aktive me volum dhe, nëse është i ndezur, brezin binaural). Kush e hap lidhjen sheh butonin „Luaj miksin nga lidhja“; zëri nuk niset vetë. Vlerat në lidhje validohen (vetëm shtresa të njohura, volum 1–100). Paravendosjet shfaqin mesazhe statusi (emër që mungon, u ruajt, lidhja u kopjua).
- Butoni **Ndalo të gjitha / Luaj të gjitha** dhe **Volumi kryesor**; butoni **Ndalo të gjitha shtresat** (i sjell shtresat në 0 dhe ndalon ritmet binaurale).
- Kohëmatës me **kohëzgjatje të personalizuar** (1–480 min, me mesazh gabimi për vlerë të pavlefshme); kohëmatësi ka rolin `timer` për lexuesit e ekranit.
- Paravendosja **Kombinimi i fundit**: miksi i fundit me të paktën një shtresë ose ritme aktive ruhet automatikisht dhe mund të rifillohet me një klikim.
- Shkurtore globale: **Space** ose **P** = pauzë/luaj, **+** / **−** = volumi kryesor (±5), kur fokusi nuk është te një fushë ose buton.
- Tastet Enter dhe Space aktivizojnë nxitësit kur ata kanë fokusin.

## Veçori të reja (v1.1.0)

- **Regjistrim WAV i miksit aktual**: kap daljen e aplikacionit në kohë reale (shtresat aktive, ritmet binaurale dhe nxitësit e prekur gjatë asaj kohe), stereo, 16-bit, për kohëzgjatjen e zgjedhur (15 s – 5 min) ose deri te „Ndalo dhe ruaj“; skedari `asmr-mix-*.wav` shkarkohet në fund. Pa zë aktiv refuzon me një mesazh. Kufizim: regjistrimi zgjat aq sa zëri (kohë reale, jo renderim i përshpejtuar) dhe përdor `ScriptProcessorNode`; nëse shfletuesi nuk e ka, shfaqet një mesazh.
- **QR për miksin**: gjeneron një kod QR me nivelet e shtresave (dhe ritmet binaurale) dhe mund ta lexojë nga një imazh ose nga teksti i ngjitur; QR pa lidhje uebi përmban vetëm `#mix=…`. Një imazh pa QR nuk ndryshon asgjë.
- **Udhëzues zanor i frymëmarrjes** (`FFF.tts`): thotë „Thith ajër“ (4 s) dhe „Nxirr ajër“ (6 s) me ritëm të ngadaltë, me tekst të dukshëm dhe `aria-pressed`; pa sintezë të të folurit shfaqet një mesazh. Nuk është këshillë mjekësore.
- **Kit**: Transparencë dhe kopje rezervë `.fff.json` (paravendosjet indeksohen), modulet `core, label, bundle, qr, tts`.
- **Gjuhët dhe përkthimet**: Aplikacioni ka ndërfaqe vetëm në rumanisht; tekstet e reja janë në rumanisht. Dialogu „Transparencë“ i kit-it është në 8 gjuhë (përkthime automatike, **të paverifikuara nga folës amtarë**).

## Udhëzues përdorimi

1. Hapni faqen dhe prekni çdo kontroll: shfletuesi kërkon një veprim të përdoruesit para se të luajë audio.
2. Te „Peizazhe zanore“, ngrini rrëshqitësin e një ose më shumë shtresave; rregulloni „Volumi kryesor“.
3. Te „Nxitësit“, prekni një buton për një tingull të shkurtër; për „Fshirje me furçë“ mbajeni të shtypur për aq kohë sa doni teksturën.
4. Te „Efekte vizuale ASMR“, zgjidhni një efekt dhe ndërveproni me të; „Pastro“ e rivendos.
5. Te „Ritme binaurale“, zgjidhni brezin (Delta, Theta, Alpha ose Beta), rregulloni volumin dhe shtypni **Nise**.
6. Për t'ju zënë gjumi, zgjidhni kohëzgjatjen te „Kohëmatës gjumi“; zëri ndalon kur mbaron koha. „Joaktiv“ e anulon kohëmatësin.
7. Te „Paravendosje“, shtypni një paravendosje të brendshme ose shkruani një emër (Enter ose **Ruaj**) për të ruajtur kombinimin tuaj aktual të shtresave dhe brezin binaural aktiv.
8. **Ndalo të gjitha** ndalon përkohësisht të gjithë tingujt; i njëjti buton i rifillon.

## Paralajmërim

Përmbajtje informuese dhe çlodhëse; nuk zëvendëson këshillën mjekësore. Përshkrimet e brezave binaural (Delta, Theta, Alpha, Beta) janë shoqërime popullore; provat shkencore për efektin e tyre te gjumi, përqendrimi ose gjendja shpirtërore janë të kufizuara, dhe aplikacioni nuk është pajisje mjekësore dhe nuk trajton asnjë gjendje. Mbajeni volumin në një nivel të rehatshëm; nëse keni epilepsi, tinitus ose një gjendje tjetër, kërkoni këshillën e një mjeku para përdorimit të zgjatur.

## Privatësia dhe rrjeti

- Kit-i „pa kufij“ (`fff-kit`, modulet `core, label, bundle, qr, tts`) është ngjitur në `index.html`: nuk bën asnjë kërkesë rrjeti. Dialogu „Transparencë“ (klikim te versioni) tregon rrjetin e deklaruar (0 kërkesa të jashtme), çelësat e `localStorage`, SHA-256 e skedarit dhe ofron një kopje rezervë `.fff.json` (opsionalisht e enkriptuar me fjalëkalim, AES-GCM). Kodet QR gjenerohen dhe lexohen lokalisht; leximi bëhet vetëm nga një imazh i zgjedhur nga përdoruesi, pa kamerë.

- **Ruajtja lokale (localStorage):** dy çelësa: `asmr_ff_presets` (paravendosjet tuaja të ruajtura: emri, nivelet e shtresave, brezi binaural) dhe `asmr_ff_last` (kombinimi i fundit: nivelet dhe brezi, pa emër). Nëse shfletuesi bllokon ruajtjen, paravendosjet mbeten vetëm në memorie deri në rifreskim.
- **Rrjeti:** në kod nuk ka kërkesa rrjeti (`fetch`), skripte, shkronja ose imazhe të ngarkuara nga jashtë, dhe as lidhje të jashtme. Nuk ka analitikë.

## Ekzekutimi lokalisht / jashtë linje

Shkarkoni `index.html` dhe hapeni në një shfletues; nuk ka nevojë për internet. Kërkohet një shfletues me mbështetje për Web Audio API dhe JavaScript të aktivizuar.

## Zëri im: një skedar audio lokal (2.2.0)

„Zëri im“ ngarkon një skedar audio nga pajisja juaj (deri në 25 MB dhe 5 minuta) dhe e luan në lak me volumin e vet, përmes një kufizuesi (pragu −12 dB, raporti 20). Ndjek volumin kryesor, pauzën dhe zbehjen e kohëmatësit të gjumit, dhe është pjesë e regjistrimit WAV të daljes. Mbetet vetëm në seancën aktuale: nuk ruhet asgjë, dhe **nuk** është pjesë e paravendosjeve, lidhjes `#mix=`, kodit QR ose skenave (një skedar nuk mund të udhëtojë në një lidhje). „Ndalo të gjitha shtresat“ e sjell në 0. Tekstet e reja u shkruan në RO dhe EN; përkthimet FR/IT/ES/PT/DE/HU janë përkthime automatike, të pavalidura nga folës amtarë.

## Tinguj të rinj dhe zbehje e konfigurueshme (2.1.0)

Tri shtresa të reja, të sintetizuara lokalisht: **Përrua**, **Ventilator** dhe **Gjëmim i largët** (gjëmime të rralla, vetëm kur shtresa është e ndezur). **Zbehje e konfigurueshme** në fund të kohëmatësit të gjumit: 10 s, 30 s (parazgjedhja), 2 min ose 5 min; zgjedhja ruhet në `localStorage` (`asmr_ff_fade`). Kohëmatësi ekzistonte tashmë (15–90 min ose një kohëzgjatje e personalizuar 1–480 min); nëse zbehja është më e gjatë se koha e mbetur, fillon menjëherë. Shtresat e reja janë automatikisht pjesë e paravendosjeve, lidhjes `#mix=`, kodit QR dhe skenave.

## Shih edhe: aplikacione të lidhura (të pabashkuara)

Këto aplikacione përputhen në qëllim (zë i qetë për çlodhje dhe gjumë) por funksionojnë ndryshe dhe **nuk janë bashkuar**. **ASMR** është një mikser peizazhesh zanore dhe nxitësish prekës (ASMR), me skena të kohëzuara dhe një kohëmatës gjumi. Shih edhe: [CalmWaves](https://chiuta.github.io/CalmWaves/) — një kompozim ambiental gjenerativ (qëllim, paletë tonale, dendësi) me kod varianti, zë të sintetizuar dhe vizualizime; [BorderlessMelodies](https://chiuta.github.io/BorderlessMelodies/) — një kompozitor muzike origjinale sipas zhanrit dhe farës (me eksport WAV/FLAC/MIDI dhe kode të ndashme), me shtresa opsionale çlodhjeje; [Aurora](https://chiuta.github.io/Aurora/) — tone çakrash, ritme binaurale dhe një udhëzues frymëmarrjeje për meditim. Zgjidhni sipas nevojës: peizazhe zanore dhe nxitës = ASMR; një pjesë ambientale e gjeneruar = CalmWaves; muzikë sipas zhanrit/farës = BorderlessMelodies; meditim me çakra = Aurora.

## Historiku / Ndryshimet
- **2.2.0 — 2026-10-27:** „Zëri im“ (skedar audio lokal, lak, kufizues, vetëm për seancën); listat e shtresave në README u plotësuan (Përrua, Ventilator, Gjëmim i largët); CHANGELOG.md.
- **2.1.0 — 2026-10-27:** shtresa të reja (Përrua, Ventilator, Gjëmim i largët); kohëzgjatje e konfigurueshme e zbehjes për kohëmatësin (10 s / 30 s / 2 min / 5 min); shënimi „shih edhe“ (CalmWaves, BorderlessMelodies, Aurora), pa bashkim; rreshtat Statusi/Jashtë linje; CHANGELOG.md (e mëparshmja: v2.0.0).

- 1.2.3 — 2026-10-22: fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit
- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking
- 1.2.1 — 2026-10-22: përmirësime të aksesueshmërisë dhe të celularit: fusha e fshehur e skedarit QR ka etiketë, tastet e shkurtoreve dhe objektivat e prekjes së rrëshqitësve përmbushin madhësinë minimale (tekst ≥12 px, objektiva ≥24 px).
- 1.1.1 — 2026-10-18: importimi i një pakete `.fff.json` bashkon paravendosjet e importuara me ato tuajat (i njëjti emër = zëvendësohet me atë nga skedari; kufi 50) në vend që t'i fshijë; teste.
- 1.1.0 — 2026-10-14: regjistrim WAV, QR për miksin, udhëzues zanor i frymëmarrjes, kit-i „pa kufij“. Teste: `tests/fff-r8.test.mjs`.

### 12 tetor 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026 (hyrja e tretë)
- Miks i ndashëm me lidhje, i zbatuar vetëm kur shtypet një buton; mesazhe statusi për paravendosjet (më parë, ruajtja pa emër nuk jepte përgjigje).

### 11 tetor 2026
- E re: kohëzgjatje e personalizuar për kohëmatësin, „Ndalo të gjitha shtresat“, paravendosja „Kombinimi i fundit“, shkurtore tastiere; CSP me hash për skriptin (pa `'unsafe-inline'` për skriptet). Pamja e ekranit u përditësua.
- U shtua një CSP e rreptë (pa rrjet, pa burime të jashtme); kontroll: axe 0 shkelje, pa gabime në konsolë, pa tejkalim horizontal në 360 px.
- Cilësia e zërit të sintetizuar nuk mund të vlerësohet automatikisht; e pandryshuar në këtë raund.

## Licenca

MIT për kodin dhe strukturën e aplikacionit — shihni skedarin `LICENSE`. Çdo bibliotekë e palëve të treta e përfshirë në skedar ruan licencat e veta.

Vetë aplikacioni përmban vetëm deklaratën: „Skedari është i juaji. 100% lokal — pa llogari, pa telemetri, pa server.“

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Përmbledhje

ASMR fără frontiere është një mikser zanor ASMR në një skedar të vetëm: peizazhe zanore me shtresa (shi, oqean, zjarr, erë, bulkthi, zhurmë e bardhë/rozë/kafe), nxitës prekës, efekte vizuale ndërvepruese, ritme binaurale (Delta/Theta/Alpha/Beta) dhe një kohëmatës gjumi, të gjitha të sintetizuara drejtpërdrejt me Web Audio API. Nuk bën kërkesa rrjeti; në localStorage ruhen vetëm paravendosjet e ruajtura nga përdoruesi. Ndërfaqja është në rumanisht. Licenca: MIT.

Auditimi: 2026-10-10 — kodi u kontrollua (pa kërkesa rrjeti), aksesueshmëria (axe) dhe funksionimi; u shtua paralajmërimi.
