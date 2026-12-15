# ASMR fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine rete:** plene

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Soni ambientales, impulsores tactiles et pulsus binaurales, in navigatro localiter synthetice effecti, in uno tabulario HTML.

**In vivo:** https://chiuta.github.io/ASMR/

![Imago screni](screenshot.en.png)

## Quid sit

Mixtor sonorum ad relaxationem, in JavaScript simplici scriptus. Sonus ex tabulariis audio non redditur: tempore reali per Web Audio API generatur. Applicatio componibiles stratos ambientales, breves sonos tactu excitatos, effectus visuales interactivos, pulsus binaurales et horologium somni coniungit.

## Facultates

- **Soni ambientales** (strata componibilia, unumquodque cum suo volumine): Pluvia, Fluctus oceani, Ignis castrensis, Ventus, Nox cum gryllis, Strepitus albus, Strepitus roseus, Strepitus fuscus, Rivulus, Ventilabrum, Tonitrus longinquum.
- **Impulsores**: Pulsatio ligni, Pulsatio vitri, Pulsatio mensae, Gutta aquae, Paginae versatio, Clicus claviaturae, Murmur chartae et Peniculatio (textura continua quamdiu premitum tenes).
- **Effectus visuales ASMR**: Arena cinetica, Membrana bullata, Atramentum in aqua, Glacies fragilis, Forma symmetrica, Undae lucis; bottonus **Purgare**.
- **Pulsus binaurales**: zonae Delta, Theta, Alpha et Beta, cum volumine separato et bottono **Incipere**. Applicatio auriculares stereophonicos commendat.
- **Horologium somni**: 15, 30, 45, 60 vel 90 min, vel „Deactivatum“; tempus reliquum ostenditur.
- **Praeoptiones**: sex praeoptiones insitae (Pluvia nocturna, Procella oceani, Ignis castrensis, Intentio, Obdormitio, Quies) et praeoptiones tuae, nomine servatae (maximum 24 signa).
- **Mixtura per nexum communicabilis**: „Nexum mixturae exscribere“ inscriptionem cum `#mix=…` generat (strata activa cum volumine et, si accensa est, zona binauralis). Qui nexum aperit, bottonum „Mixturam ex nexu reddere“ videt; sonus per se non incipit. Valores in nexu comprobantur (strata nota tantum, volumen 1–100). Praeoptiones nuntios status exhibent (nomen deest, servatum, nexus exscriptus).
- Bottonus **Omnia intermittere / Omnia reddere** et **Volumen principale**; bottonus **Omnia strata sistere** (strata ad 0 reducit et pulsus binaurales sistit).
- Horologium cum **duratione propria** (1–480 min, cum nuntio erroris pro valore invalido); horologium munus `timer` pro lectoribus screni habet.
- Praeoptio **Ultima compositio**: ultima mixtura cum saltem uno strato vel pulsibus activis sponte servatur et uno ictu resumi potest.
- Compendia universalia: **Space** vel **P** = intermissio/reditio, **+** / **−** = volumen principale (±5), cum focus non est in campo vel bottono.
- Claves Enter et Space impulsores activant cum focum habent.

## Facultates novae (v1.1.0)

- **Recordatio WAV mixturae praesentis**: exitum applicationis tempore reali capit (strata activa, pulsus binaurales et impulsores eo tempore tacti), stereophonicam, 16-bit, per durationem electam (15 s – 5 min) vel usque ad „Sistere et servare“; tabularium `asmr-mix-*.wav` in fine deponitur. Sine sono activo nuntio recusat. Limitatio: recordatio tam diu durat quam sonus (tempus reale, non redditio accelerata) et `ScriptProcessorNode` adhibet; si navigatrum eum non habet, nuntius apparet.
- **QR pro mixtura**: codicem QR cum gradibus stratorum (et pulsuum binauralium) generat et eum ex imagine vel ex textu inserto legere potest; QR sine nexu interretiali solum `#mix=…` continet. Imago sine QR nihil mutat.
- **Dux vocalis respirationis** (`FFF.tts`): „Inspira“ (4 s) et „Exspira“ (6 s) lento gradu dicit, cum textu conspicuo et `aria-pressed`; sine synthesi vocis nuntius apparet. Non est consilium medicum.
- **Kit**: Perspicuitas et exemplar subsidiarium `.fff.json` (praeoptiones indicantur), moduli `core, label, bundle, qr, tts`.
- **Linguae et translationes**: Applicatio interfaciem Romanice tantum habet; novi textus Romanice sunt. Dialogus „Perspicuitas“ kit in 8 linguis est (translationes automaticae, **a loquentibus nativis non comprobatae**).

## Manuale usoris

1. Paginam aperi et quodlibet instrumentum tange: navigatrum actionem usoris requirit antequam audio reddat.
2. In „Soni ambientales“ cursorem unius pluriumve stratorum attolle; „Volumen principale“ accommoda.
3. In „Impulsores“ bottonum tange pro sono brevi; pro „Peniculatio“ premitum tene quamdiu texturam vis.
4. In „Effectus visuales ASMR“ effectum elige et cum eo age; „Purgare“ eum ad initium reponit.
5. In „Pulsus binaurales“ zonam elige (Delta, Theta, Alpha vel Beta), volumen accommoda et **Incipere** preme.
6. Ad obdormiendum durationem in „Horologium somni“ elige; sonus desinit cum tempus exit. „Deactivatum“ horologium abrogat.
7. In „Praeoptiones“ praeoptionem insitam preme vel nomen scribe (Enter vel **Servare**) ut compositionem tuam praesentem stratorum et zonam binauralem activam serves.
8. **Omnia intermittere** omnes sonos ad tempus sistit; idem bottonus eos resumit.

## Monitum

Contentum informativum et relaxativum; consilium medicum non substituit. Descriptiones zonarum binauralium (Delta, Theta, Alpha, Beta) sunt consociationes populares; documenta scientifica de efficacia earum in somnum, intentionem vel animi habitum limitata sunt, et applicatio non est instrumentum medicum nec ullum morbum curat. Volumen in gradu commodo serva; si epilepsiam, tinnitum aliamve condicionem habes, medicum consule ante usum diuturnum.

## Secretum et rete

- Kit „sine finibus“ (`fff-kit`, moduli `core, label, bundle, qr, tts`) in `index.html` inseritur: nullas petitiones retis facit. Dialogus „Perspicuitas“ (ictus in versionem) rete declaratum (0 petitiones externae), claves `localStorage`, SHA-256 tabularii ostendit et exemplar subsidiarium `.fff.json` offert (ex arbitrio tessera cryptographica, AES-GCM, munitum). Codices QR localiter generantur et leguntur; lectio fit solum ex imagine ab usore electa, sine camera.

- **Repositorium locale (localStorage):** duae claves: `asmr_ff_presets` (praeoptiones tuae servatae: nomen, gradus stratorum, zona binauralis) et `asmr_ff_last` (ultima compositio: gradus et zona, sine nomine). Si navigatrum repositorium impedit, praeoptiones in memoria tantum manent usque ad recarcationem.
- **Rete:** in codice nullae sunt petitiones retis (`fetch`), nulla scripta, litterarum formae vel imagines extrinsecus onerata, nec nexus externi. Nullae sunt analyses.

## Cursus localis / sine rete

Deprime `index.html` et in navigatro aperi; interrete non eget. Navigatrum cum auxilio Web Audio API et JavaScript activato requiritur.

## Sonus meus: tabularium audio locale (2.2.0)

„Sonus meus“ tabularium audio ex instrumento tuo onerat (usque ad 25 MB et 5 minuta) et in orbem cum volumine proprio reddit, per limitatorem (limen −12 dB, ratio 20). Volumen principale, intermissionem et evanescentiam horologii somni sequitur, et pars est recordationis WAV exitus. In sessione praesenti tantum manet: nihil servatur, et **non** pars est praeoptionum, nexus `#mix=`, codicis QR nec scaenarum (tabularium in nexu iter facere non potest). „Omnia strata sistere“ eum ad 0 reducit. Novi textus Romanice et Anglice scripti sunt; translationes FR/IT/ES/PT/DE/HU automaticae sunt, a loquentibus nativis non comprobatae.

## Soni novi et evanescentia configurabilis (2.1.0)

Tria strata nova, localiter synthetice effecta: **Rivulus**, **Ventilabrum** et **Tonitrus longinquum** (rari fragores, solum dum stratum accensum est). **Evanescentia configurabilis** in fine horologii somni: 10 s, 30 s (praedefinitum), 2 min vel 5 min; electio in `localStorage` servatur (`asmr_ff_fade`). Horologium iam aderat (15–90 min vel propria 1–480 min); si evanescentia longior est quam tempus reliquum, statim incipit. Nova strata sponte pars sunt praeoptionum, nexus `#mix=`, codicis QR et scaenarum.

## Vide etiam: applicationes cognatae (non coniunctae)

Hae applicationes fine congruunt (sonus tranquillus ad relaxationem et somnum) sed aliter operantur et **non coniunctae sunt**. **ASMR** est mixtor sonorum ambientalium et impulsorum tactilium (ASMR), cum scaenis temporatis et horologio somni. Vide etiam: [CalmWaves](https://chiuta.github.io/CalmWaves/) — compositio ambientalis generativa (propositum, paletta tonalis, densitas) cum codice variantis, voce synthetica et visualizationibus; [BorderlessMelodies](https://chiuta.github.io/BorderlessMelodies/) — compositor musicae originalis secundum genus et semen (seed) (cum exportatione WAV/FLAC/MIDI et codicibus communicabilibus), cum stratis relaxationis ex arbitrio; [Aurora](https://chiuta.github.io/Aurora/) — soni chakrarum, pulsus binaurales et dux respirationis ad meditationem. Elige secundum necessitatem: soni ambientales et impulsores = ASMR; opus ambientale generatum = CalmWaves; musica secundum genus/semen = BorderlessMelodies; meditatio chakrarum = Aurora.

## Historia / Index mutationum
- **2.2.0 — 2026-10-27:** „Sonus meus“ (tabularium audio locale, orbis, limitator, sessio tantum); indices stratorum in README completi (Rivulus, Ventilabrum, Tonitrus longinquum); CHANGELOG.md.
- **2.1.0 — 2026-10-27:** strata nova (Rivulus, Ventilabrum, Tonitrus longinquum); duratio evanescentiae configurabilis pro horologio (10 s / 30 s / 2 min / 5 min); nota „vide etiam“ (CalmWaves, BorderlessMelodies, Aurora), sine coniunctione; lineae Status/Sine rete; CHANGELOG.md (prior: v2.0.0).

- 1.2.3 — 2026-10-22: fff-kit 1.1.4: scopi tactus et magnitudo minima textus
- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking
- 1.2.1 — 2026-10-22: perpolitio accessibilitatis et usus mobilis: campus tabularii QR absconditus titulum habet, claves compendiorum et scopi tactus cursorum magnitudinem minimam explent (textus ≥12 px, scopi ≥24 px).
- 1.1.1 — 2026-10-18: importatio fasciculi `.fff.json` praeoptiones importatas cum tuis miscet (idem nomen = substituitur ab eo ex tabulario; terminus 50) pro eo ut eas deleat; probationes.
- 1.1.0 — 2026-10-14: recordatio WAV, QR pro mixtura, dux vocalis respirationis, kit „sine finibus“. Probationes: `tests/fff-r8.test.mjs`.

### 12 Octobris 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026 (tertia inscriptio)
- Mixtura per nexum communicabilis, solum bottono presso applicata; nuntii status pro praeoptionibus (antea servatio sine nomine responsum non dabat).

### 11 Octobris 2026
- Novum: duratio propria pro horologio, „Omnia strata sistere“, praeoptio „Ultima compositio“, compendia claviaturae; CSP cum hash pro scripto (sine `'unsafe-inline'` pro scriptis). Imago screni renovata.
- CSP stricta addita (sine rete, sine facultatibus externis); comprobatio: axe 0 violationes, nulli errores in consola, nulla redundantia horizontalis ad 360 px.
- Qualitas soni synthetici automatice aestimari non potest; hoc circuitu immutata.

## Licentia

MIT pro codice et structura applicationis — vide tabularium `LICENSE`. Omnes bibliothecae tertiarum partium in tabulario inclusae suas licentias servant.

Ipsa applicatio solum declarationem continet: „Tabularium tuum est. 100% locale — sine ratione, sine telemetria, sine servitore.“

## Auctor

Alexio — Alexandru-Ionuț Chiuță. Contactus: alexio@trom.tf

## Summarium

ASMR fără frontiere est mixtor sonorum ASMR in uno tabulario: soni ambientales stratificati (pluvia, oceanus, ignis, ventus, grylli, strepitus albus/roseus/fuscus), impulsores tactus, effectus visuales interactivi, pulsus binaurales (Delta/Theta/Alpha/Beta) et horologium somni, omnia in vivo per Web Audio API synthetice effecta. Nullas petitiones retis facit; solum praeoptiones ab usore servatae in localStorage tenentur. Interfacies Romanice est. Licentia: MIT.

Inspectio: 2026-10-10 — codex comprobatus (sine petitionibus retis), accessibilitas (axe) et operatio; monitum additum.
