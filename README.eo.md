# ASMR fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Lasta ĝisdatigo:** 2026-11-22

**Stato:** stabila · **Senrete:** plena

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Sonpejzaĝoj, tuŝaj ekigiloj kaj binauraj ritmoj, sintezitaj loke en la foliumilo, en unu HTML-dosiero.

**Rekte:** https://chiuta.github.io/ASMR/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Sonmiksilo por malstreĉiĝo, verkita en pura JavaScript. La sono ne estas ludata el aŭdiodosieroj: ĝi estas generata en reala tempo per la Web Audio API. La apliko kunigas kombineblajn ĉirkaŭajn tavolojn, mallongajn sonojn ekigatajn per tuŝo, interagajn vidajn efektojn, binaurajn ritmojn kaj dormtempigilon.

## Funkcioj

- **Sonpejzaĝoj** (kombineblaj tavoloj, ĉiu kun propra laŭteco): Pluvo, Oceanaj ondoj, Tendarfajro, Vento, Nokto kun grilkantado, Blanka bruo, Rozkolora bruo, Bruna bruo, Rivereto, Ventolilo, Fora tondro.
- **Ekigiloj**: Frapado sur ligno, Frapado sur vitro, Frapado sur tablo, Akvoguto, Paĝoturno, Klavara klako, Paperfrufrao kaj Brosado (kontinua teksturo tiom longe, kiom vi tenas ĝin premita).
- **ASMR-vidaj efektoj**: Kineta sablo, Vezika folio, Inko en akvo, Krakanta glacio, Simetria ŝablono, Lumondoj; butono **Forviŝi**.
- **Binauraj ritmoj**: la bandoj Delta, Theta, Alpha kaj Beta, kun aparta laŭteco kaj butono **Komenci**. La apliko rekomendas stereajn kapaŭskultilojn.
- **Dormtempigilo**: 15, 30, 45, 60 aŭ 90 min, aŭ „Malŝaltita“; montrado de la restanta tempo.
- **Antaŭagordoj**: ses enkonstruitaj antaŭagordoj (Nokta pluvo, Oceana ŝtormo, Tendarfajro, Koncentriĝo, Endormiĝo, Trankvilo) kaj viaj propraj antaŭagordoj, konservitaj kun nomo (maksimume 24 signoj).
- **Miksaĵo kunhavigebla per ligilo**: „Kopii miksaĵan ligilon“ generas adreson kun `#mix=…` (la aktivaj tavoloj kun laŭteco kaj, se ĝi estas ŝaltita, la binaura bando). Kiu malfermas la ligilon, vidas la butonon „Ludi la miksaĵon el la ligilo“; la sono ne ekas memstare. La valoroj en la ligilo estas validigataj (nur konataj tavoloj, laŭteco 1–100). La antaŭagordoj montras statusmesaĝojn (mankas nomo, konservita, ligilo kopiita).
- Butono **Paŭzigi ĉion / Ludi ĉion** kaj **Ĉefa laŭteco**; butono **Haltigi ĉiujn tavolojn** (revenigas la tavolojn al 0 kaj haltigas la binaurajn ritmojn).
- Tempigilo kun **propra daŭro** (1–480 min, kun erarmesaĝo pri nevalida valoro); la tempigilo havas la rolon `timer` por ekranlegiloj.
- La antaŭagordo **Lasta kombino**: la lasta miksaĵo kun almenaŭ unu aktiva tavolo aŭ ritmoj estas konservata aŭtomate kaj povas esti reprenita per unu alklako.
- Ĉieaj fulmklavoj: **Space** aŭ **P** = paŭzo/ludo, **+** / **−** = ĉefa laŭteco (±5), kiam la fokuso ne estas sur kampo aŭ butono.
- La klavoj Enter kaj Space aktivigas la ekigilojn, kiam ili havas fokuson.

## Novaj funkcioj (v1.1.0)

- **WAV-registrado de la nuna miksaĵo**: kaptas la eligon de la apliko en reala tempo (la aktivajn tavolojn, la binaurajn ritmojn kaj la ekigilojn tuŝitajn dum tiu tempo), stereo, 16-bita, por la elektita daŭro (15 s – 5 min) aŭ ĝis „Halti kaj konservi“; la dosiero `asmr-mix-*.wav` elŝutiĝas fine. Sen aktiva sono ĝi rifuzas per mesaĝo. Limigo: la registrado daŭras tiom, kiom la sono (reala tempo, ne akcelita bildigo) kaj uzas `ScriptProcessorNode`; se la foliumilo ne havas ĝin, aperas mesaĝo.
- **QR por la miksaĵo**: generas QR-kodon kun la niveloj de la tavoloj (kaj la binaurajn ritmojn) kaj povas relegi ĝin el bildo aŭ el algluita teksto; la QR sen retligilo enhavas nur `#mix=…`. Bildo sen QR nenion ŝanĝas.
- **Voĉa spirgvidilo** (`FFF.tts`): diras „Enspiru“ (4 s) kaj „Elspiru“ (6 s) en malrapida takto, kun videbla teksto kaj `aria-pressed`; sen voĉsintezo aperas mesaĝo. Ĝi ne estas medicina konsilo.
- **Kit**: Travidebleco kaj `.fff.json`-savkopio (la antaŭagordoj estas indeksitaj), la moduloj `core, label, bundle, qr, tts`.
- **Lingvoj kaj tradukoj**: La apliko havas interfacon nur en la rumana; la novaj tekstoj estas en la rumana. La dialogo „Travidebleco“ de la kit estas en 8 lingvoj (maŝinaj tradukoj, **nekontrolitaj de denaskaj parolantoj**).

## Uzogvido

1. Malfermu la paĝon kaj tuŝu ajnan kontrolilon: la foliumilo postulas uzantan agon antaŭ ol ludi sonon.
2. En „Sonpejzaĝoj“ altigu la glitilon de unu aŭ pluraj tavoloj; alĝustigu la „Ĉefan laŭtecon“.
3. En „Ekigiloj“ tuŝu butonon por mallonga sono; por „Brosado“ tenu ĝin premita tiom longe, kiom vi volas la teksturon.
4. En „ASMR-vidaj efektoj“ elektu efekton kaj interagu kun ĝi; „Forviŝi“ restarigas ĝin.
5. En „Binauraj ritmoj“ elektu la bandon (Delta, Theta, Alpha aŭ Beta), alĝustigu la laŭtecon kaj premu **Komenci**.
6. Por endormiĝi, elektu la daŭron en „Dormtempigilo“; la sono haltas kiam la tempo finiĝas. „Malŝaltita“ nuligas la tempigilon.
7. En „Antaŭagordoj“ premu enkonstruitan antaŭagordon aŭ tajpu nomon (Enter aŭ **Konservi**) por konservi vian nunan kombinon de tavoloj kaj la aktivan binauran bandon.
8. **Paŭzigi ĉion** provizore haltigas ĉiujn sonojn; la sama butono rekomencigas ilin.

## Averto

Informa kaj malstreĉiga enhavo; ĝi ne anstataŭas medicinan konsilon. La priskriboj de la binauraj bandoj (Delta, Theta, Alpha, Beta) estas popularaj asocioj; la scienca pruvo pri ilia efiko al dormo, koncentriĝo aŭ humoro estas limigita, kaj la apliko ne estas medicina aparato kaj ne kuracas ajnan malsanon. Tenu la laŭtecon je komforta nivelo; se vi havas epilepsion, tinniton aŭ alian malsanon, petu konsilon de kuracisto antaŭ longedaŭra uzo.

## Privateco kaj reto

- La kit „sen landlimoj“ (`fff-kit`, moduloj `core, label, bundle, qr, tts`) estas algluita en `index.html`: ĝi faras neniujn retpetojn. La dialogo „Travidebleco“ (alklako sur la versio) montras la deklaritan reton (0 eksteraj petoj), la ŝlosilojn de `localStorage`, la SHA-256 de la dosiero kaj proponas `.fff.json`-savkopion (laŭvole ĉifritan per pasvorto, AES-GCM). QR-kodoj estas generataj kaj legataj loke; la legado okazas nur el bildo elektita de la uzanto, sen fotilo.

- **Loka stokado (localStorage):** du ŝlosiloj: `asmr_ff_presets` (viaj konservitaj antaŭagordoj: nomo, niveloj de tavoloj, binaura bando) kaj `asmr_ff_last` (la lasta kombino: niveloj kaj bando, sen nomo). Se la foliumilo blokas stokadon, la antaŭagordoj restas nur en memoro ĝis reŝargo.
- **Reto:** en la kodo ne ekzistas retpetoj (`fetch`), skriptoj, tiparoj aŭ bildoj ŝargitaj de ekstere, nek eksteraj ligiloj. Ne ekzistas analizado.

## Loka ruligo / senrete

Elŝutu `index.html` kaj malfermu ĝin en foliumilo; ĝi ne bezonas interreton. Necesas foliumilo kun subteno de Web Audio API kaj ŝaltita JavaScript.

## Mia sono: loka aŭdiodosiero (2.2.0)

„Mia sono“ ŝargas aŭdiodosieron el via aparato (ĝis 25 MB kaj 5 minutoj) kaj ludas ĝin en buklo kun propra laŭteco, tra limigilo (sojlo −12 dB, proporcio 20). Ĝi sekvas la ĉefan laŭtecon, la paŭzon kaj la malintensiĝon de la dormtempigilo, kaj ĝi estas parto de la WAV-registrado de la eligo. Ĝi restas nur en la nuna seanco: nenio estas konservata, kaj ĝi **ne** estas parto de antaŭagordoj, de la ligilo `#mix=`, de la QR-kodo nek de scenoj (dosiero ne povas vojaĝi en ligilo). „Haltigi ĉiujn tavolojn“ revenigas ĝin al 0. Novaj tekstoj estis verkitaj en RO kaj EN; la tradukoj FR/IT/ES/PT/DE/HU estas maŝinaj, nevalidigitaj de denaskaj parolantoj.

## Novaj sonoj kaj agordebla malintensiĝo (2.1.0)

Tri novaj tavoloj, sintezitaj loke: **Rivereto**, **Ventolilo** kaj **Fora tondro** (maloftaj bruegoj, nur dum la tavolo estas ŝaltita). **Agordebla malintensiĝo** ĉe la fino de la dormtempigilo: 10 s, 30 s (defaŭlte), 2 min aŭ 5 min; la elekto estas konservata en `localStorage` (`asmr_ff_fade`). La tempigilo jam ekzistis (15–90 min aŭ propra 1–480 min); se la malintensiĝo estas pli longa ol la restanta tempo, ĝi ekas tuj. La novaj tavoloj aŭtomate estas parto de antaŭagordoj, de la ligilo `#mix=`, de la QR-kodo kaj de scenoj.

## Vidu ankaŭ: rilataj aplikoj (nefanditaj)

Tiuj aplikoj interkovras laŭ celo (trankvila sono por malstreĉiĝo kaj dormo), sed funkcias alie kaj **ne estas kunfanditaj**. **ASMR** estas miksilo de sonpejzaĝoj kaj tuŝaj ekigiloj (ASMR), kun tempigitaj scenoj kaj dormtempigilo. Vidu ankaŭ: [CalmWaves](https://chiuta.github.io/CalmWaves/) — generativa ĉirkaŭa komponaĵo (intenco, tona paletro, denseco) kun varianta kodo, sintezita voĉo kaj bildigoj; [BorderlessMelodies](https://chiuta.github.io/BorderlessMelodies/) — komponilo de originala muziko laŭ ĝenro kaj semo (seed) (kun eksporto WAV/FLAC/MIDI kaj kunhavigeblaj kodoj), kun laŭvolaj malstreĉaj tavoloj; [Aurora](https://chiuta.github.io/Aurora/) — ĉakraj tonoj, binauraj ritmoj kaj spirgvidilo por meditado. Elektu laŭ bezono: sonpejzaĝoj kaj ekigiloj = ASMR; generita ĉirkaŭa peco = CalmWaves; muziko laŭ ĝenro/semo = BorderlessMelodies; ĉakra meditado = Aurora.

## Historio / Ŝanĝoprotokolo
- **2.2.0 — 2026-10-27:** „Mia sono“ (loka aŭdiodosiero, buklo, limigilo, nur seanco); la listoj de tavoloj en README kompletigitaj (Rivereto, Ventolilo, Fora tondro); CHANGELOG.md.
- **2.1.0 — 2026-10-27:** novaj tavoloj (Rivereto, Ventolilo, Fora tondro); agordebla daŭro de malintensiĝo por la tempigilo (10 s / 30 s / 2 min / 5 min); noto „vidu ankaŭ“ (CalmWaves, BorderlessMelodies, Aurora), sen kunfandiĝo; linioj Stato/Senrete; CHANGELOG.md (antaŭa: v2.0.0).

- 1.2.3 — 2026-10-22: fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grando
- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 kun 600 000 ripetoj, protekto kontraŭ clickjacking
- 1.2.1 — 2026-10-22: poluro de alirebleco kaj poŝtelefona vido: la kaŝita QR-dosiera enigo havas etikedon, la fulmklavoj kaj la tuŝcelaj areoj de la glitiloj plenumas la minimuman grandon (teksto ≥12 px, celoj ≥24 px).
- 1.1.1 — 2026-10-18: importo de `.fff.json`-pakaĵo kunfandas la importitajn antaŭagordojn kun viaj propraj (sama nomo = anstataŭigita per tiu el la dosiero; limo 50) anstataŭ forigi ilin; testoj.
- 1.1.0 — 2026-10-14: WAV-registrado, QR por la miksaĵo, voĉa spirgvidilo, kit „sen landlimoj“. Testoj: `tests/fff-r8.test.mjs`.

### 12 oktobro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la apliko

### 11 oktobro 2026 (tria enskribo)
- Miksaĵo kunhavigebla per ligilo, aplikata nur premante butonon; statusmesaĝoj por la antaŭagordoj (antaŭe konservo sen nomo ne donis respondon).

### 11 oktobro 2026
- Nove: propra daŭro por la tempigilo, „Haltigi ĉiujn tavolojn“, la antaŭagordo „Lasta kombino“, klavaraj fulmklavoj; CSP kun haketo por la skripto (sen `'unsafe-inline'` por skriptoj). Ekrankopio ĝisdatigita.
- Aldonita strikta CSP (sen reto, sen eksteraj rimedoj); kontrolo: axe 0 malobservoj, neniuj konsolaj eraroj, neniu horizontala superfluo je 360 px.
- La kvalito de la sintezita sono ne povas esti taksata aŭtomate; neŝanĝita en ĉi tiu rondo.

## Licenco

MIT por la kodo kaj strukturo de la apliko — vidu la dosieron `LICENSE`. Ĉiuj triaj bibliotekoj inkluzivitaj en la dosiero konservas siajn proprajn licencojn.

La apliko mem enhavas nur la deklaron: „La dosiero estas via. 100% loka — sen konto, sen telemezuro, sen servilo.“

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Resumo

ASMR fără frontiere estas unudosiera ASMR-sonmiksilo: tavolaj sonpejzaĝoj (pluvo, oceano, fajro, vento, grilo, blanka/rozkolora/bruna bruo), tuŝaj ekigiloj, interagaj vidaj efektoj, binauraj ritmoj (Delta/Theta/Alpha/Beta) kaj dormtempigilo, ĉio sintezita viva per la Web Audio API. Ĝi faras neniujn retpetojn; nur antaŭagordoj konservitaj de la uzanto estas konservataj en localStorage. La interfaco estas en la rumana. Licenco: MIT.

Revizio: 2026-10-10 — kontrolitaj la kodo (sen retpetoj), la alirebleco (axe) kaj la funkciado; averto aldonita.
