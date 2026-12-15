# ASMR fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartma:** 2026 senesi 22 noyabr

**Hal:** esaslı · **Oflayn:** tam

Ara yüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Brauzerde yerli olaraq sintezlengen ses manzaraları, tuyuv tetikleyiciler ve binaural urğular; bir HTML fayılında.

**Canlı:** https://chiuta.github.io/ASMR/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Raatlanuv içün yazılğan, sade JavaScript ile işlengen ses qarıştırıcısı. Ses audio fayıllarından çalınmay: Web Audio API vasıtasınen real vaqıtta peyda etile. İlâve birleştirile bilgen muhit qatlamlarını, tuyuv ile işke tüşken qısqa seslerni, etkileşimli körüngen effektlerni, binaural urğularnı ve uyqu sayğıcını bir yerge toplay.

## İmkânlar

- **Ses manzaraları** (birleştirile bilgen qatlamlar, er birinin öz ses seviyesi bar): Yağmur, Okean dalğaları, Ateş, Yel, Cırcır böceklerli gece, Aq şav, Pembe şav, Qoñur şav, Çay, Ventilâtor, Uzaqtan gök gürültisi.
- **Tetikleyiciler**: Ağaçqa urmaq, Camğa urmaq, Masağa urmaq, Su damlası, Saife çevirmek, Klaviatura tıqırtısı, Qağıt şıtırtısı ve Fırçalamaq (basıp tutqanıñız müddetçe devam etken daimiy doku).
- **ASMR körüngen effektler**: Kinetik qum, Köpürçikli nayloñ, Suvda murekkep, Çatlağan buz, Simetrik nağış, Yaruq dalğaları; **Temizle** knopkası.
- **Binaural urğular**: Delta, Theta, Alpha ve Beta bantları, ayrı ses seviyesi ve **Başla** knopkası ile. İlâve stereo qulaqlıq tevsiye ete.
- **Uyqu sayğıcı**: 15, 30, 45, 60 yaki 90 daq, yaki "Sönük"; qalğan vaqıtnıñ kösterilüvi.
- **Aldan quruvlar**: altı içine qurulğan aldan quruv (Gece yağmuru, Okean fırtınası, Ateş, Diqqat, Uyqığa kete, Sakin) ve ad ile saqlanğan öz aldan quruvlarıñız (eñ çoq 24 işaret).
- **Bağlantı ile paylaşıla bilgen qarışıq**: "Qarışıq bağlantısını kopyala" `#mix=…` olğan adres yaratır (faal qatlamlar ses seviyesi ile ve açıq ise binaural bant). Bağlantını açqan kişi "Bağlantıdaki qarışıqnı çal" knopkasını kör; ses o kendi başlamay. Bağlantıdaki qıymetler tekşerile (tek belli qatlamlar, ses seviyesi 1–100). Aldan quruvlar hal haberlerini köstere (ad yoq, saqlandı, bağlantı kopyalandı).
- **Episini toqtat / Episini çal** knopkası ve **Umumiy ses seviyesi**; **Bütün qatlamlarnı toqtat** knopkası (qatlamlarnı 0'ğa getire ve binaural urğularnı toqtata).
- **Ihtiyariy müddetli** sayğıç (1–480 daq, yañlış qıymet içün hata haberi ile); sayğıç ekran oqıyıcıları içün `timer` rolüne saip.
- **Soñki kombinatsiya** aldan quruvı: eñ az bir qatlam yaki urğu faal olğan soñki qarışıq özü saqlana ve bir basuv ile devam ettirile bile.
- Umumiy qısqa yollar: fokus saha yaki knopkada olmağanda **Boşluq** yaki **P** = toqtat/çal, **+** / **−** = umumiy ses seviyesi (±5).
- Enter ve Boşluq tuşları fokusta olğanda tetikleyicilerni faalleştire.

## Yañı imkânlar (v1.1.0)

- **Cari qarışıqnıñ WAV yazısı**: ilâvenin çıqışını real vaqıtta tuta (faal qatlamlar, binaural urğular ve o arada tuyulğan tetikleyiciler), stereo, 16 bit, saylanğan müddet (15 san – 5 daq) yaki "Toqtat ve saqla"ğa qadar; soñunda `asmr-mix-*.wav` fayılı yüklene. Faal ses olmasa, haber ile ret ete. Çek: yazı sesniñ müddeti qadar devam ete (real vaqıt, tezleştirilgen render degil) ve `ScriptProcessorNode` qullana; brauzerde olmasa, haber çıqa.
- **Qarışıq içün QR**: qatlam seviyeleri (ve binaural urğular) ile QR kod yarata ve onı suretten yaki yapıştırılğan metinden keri oqıy bile; web bağlantısız QR tek `#mix=…` ihtiva ete. QR olmağan sureti bir şeyni de deñiştirmey.
- **Nefes sesli rehberi** (`FFF.tts`): yavaş tempo ile "Nefes al" (4 san) ve "Nefes ver" (6 san) deyir, körüngen metin ve `aria-pressed` ile; söz sintezi olmasa, haber çıqa. Tıbbiy tevsiye degil.
- **Kit**: Şeffaflıq ve `.fff.json` ihtiyat nusqası (aldan quruvlar indekslene), `core, label, bundle, qr, tts` modulleri.
- **Tiller ve tercimeler**: İlâvenin ara yüzü tek romen tilinde; yañı metinler romen tilinde. Kitniñ "Şeffaflıq" diyalogı 8 tilde (maşina tercimeleri, **ana tilli olğanlar tarafından tekşerilmegen**).

## Qullanıcı rehberi

1. Saifeni aç ve herhangi bir idare elementine tuy: brauzer ses çalmazdan evel qullanıcı areketini talap ete.
2. "Ses manzaraları"nda bir yaki birqaç qatlamnıñ sürgüsini yuqarı köter; "Umumiy ses seviyesi"ni sazla.
3. "Tetikleyiciler"de qısqa ses içün knopkağa tuy; "Fırçalamaq" içün dokuğa ne qadar lâzim olsa, o qadar basıp tut.
4. "ASMR körüngen effektler"de effektni sayla ve onıñ ile etkileş; "Temizle" onı eski alına getire.
5. "Binaural urğular"da bantnı (Delta, Theta, Alpha yaki Beta) sayla, ses seviyesini sazla ve **Başla**'ğa bas.
6. Uyqığa ketmek içün "Uyqu sayğıcı"nda müddetni sayla; vaqıt biterse ses toqtay. "Sönük" sayğıçnı ilğa ete.
7. "Aldan quruvlar"da içine qurulğan aldan quruvğa bas yaki cari qatlam kombinatsiyañıznı ve faal binaural bantnı saqlamaq içün ad yaz (Enter yaki **Saqla**).
8. **Episini toqtat** bütün seslerni muvaqqat toqtata; şu knopka olarnı devam ettire.

## Ihtar

Malümat ve raatlanuv mazmunıdır; tıbbiy tevsiyeni deñiştirmey. Binaural bantlarnıñ (Delta, Theta, Alpha, Beta) tasviri meşhur assotsiatsiyalardır; olarnıñ uyqu, diqqat yaki keyfiyet üzerine tesirine ilmiy ispatlar çekli ve ilâve tıbbiy cihaz degil, hiç bir hastalıqnı davalamay. Ses seviyesini rahat seviyede tut; epilepsiya, qulaqta şav (tinnitus) yaki başqa hastalığıñız olsa, uzun müddet qullanmazdan evel doktordan tevsiye sora.

## Mahfiylik ve ağ

- "Sınırsız" kit (`fff-kit`, modullar `core, label, bundle, qr, tts`) `index.html` ögüne yapıştırılğan: hiç bir ağ talabı yapmay. "Şeffaflıq" diyalogı (versiyağa bas) beyan etilgen ağnı (0 haricî talap), `localStorage` açqıçlarını, fayılnıñ SHA-256 qıymetini köstere ve `.fff.json` ihtiyat nusqasını teklif ete (ihtiyariy olaraq parol ile şifrelengen, AES-GCM). QR kodlar yerli olaraq yaratıla ve oqula; oqumaq tek qullanıcı saylağan suretten yapıla, kamerasız.

- **Yerli saqlav (localStorage):** eki açqıç: `asmr_ff_presets` (saqlanğan aldan quruvlarıñız: ad, qatlam seviyeleri, binaural bant) ve `asmr_ff_last` (soñki kombinatsiya: seviyeler ve bant, adsız). Brauzer saqlavnı bloklasa, aldan quruvlar yañıdan yüklenmege qadar tek hafızada qala.
- **Ağ:** kodda ağ talapları (`fetch`), tışqarıdan yüklengen skriptler, şriftler yaki suretler ve haricî bağlantılar yoq. Analitika yoq.

## Yerli / oflayn çalıştırmaq

`index.html` fayılını yükle ve brauzerde aç; internet kerek degil. Web Audio API destekli ve JavaScript açıq brauzer kerek.

## Meniñ sesim: yerli audio fayılı (2.2.0)

"Meniñ sesim" cihazıñızdan audio fayılnı yükley (25 MB ve 5 daqiqağa qadar) ve onı öz ses seviyesi ile, limitator (eşik −12 dB, nisbet 20) vasıtasınen devirli çala. Umumiy ses seviyesine, toqtatuvğa ve uyqu sayğıçnıñ yavaşça sönmesine (fade-out) tabi ola ve çıqışnıñ WAV yazısınıñ bir parçasıdır. Tek cari seansta qala: bir şey saqlanmay ve aldan quruvlarnıñ, `#mix=` bağlantısınıñ, QR kodnıñ yaki sahnelerniñ parçası **degil** (fayıl bağlantıda taşına bilmey). "Bütün qatlamlarnı toqtat" onı 0'ğa getire. Yañı metinler RO ve EN tillerinde yazıldı; FR/IT/ES/PT/DE/HU tercimeleri maşina tercimeleridir, ana tilli olğanlar tarafından tasdıqlanmağan.

## Yañı sesler ve sazlana bilgen sönüv (2.1.0)

Yerli olaraq sintezlengen üç yañı qatlam: **Çay**, **Ventilâtor** ve **Uzaqtan gök gürültisi** (nadir gürültiler, tek qatlam açıq olğanda). Uyqu sayğıçnıñ soñunda **sazlana bilgen sönüv (fade-out)**: 10 san, 30 san (kerçeklenme), 2 daq yaki 5 daq; saylav `localStorage`de saqlana (`asmr_ff_fade`). Sayğıç evelden bar edi (15–90 daq yaki ihtiyariy 1–480 daq); sönüv qalğan vaqıttan uzun olsa, derhal başlay. Yañı qatlamlar özünden aldan quruvlarnıñ, `#mix=` bağlantısınıñ, QR kodnıñ ve sahnelerniñ parçasıdır.

## Ayrıca baq: alâqalı ilâveler (birleştirilmegen)

Bu ilâveler maqsadı boyunca kesişe (raatlanuv ve uyqu içün sakin ses), lâkin başqa türlü işley ve **birleştirilmegen**. **ASMR** vaqıtlı sahneleri ve uyqu sayğıcı olğan ses manzaraları ve tuyuv tetikleyicileri (ASMR) qarıştırıcısıdır. Ayrıca baq: [CalmWaves](https://chiuta.github.io/CalmWaves/) — variant kodu, sintezlengen ses ve körüngen tasvirler olğan generativ ambient kompozitsiya (niyet, tonal palitra, yoğunlıq); [BorderlessMelodies](https://chiuta.github.io/BorderlessMelodies/) — janr ve tohum boyunca asıl musiqi bestekârı (WAV/FLAC/MIDI eksportı ve paylaşıla bilgen kodlar ile), ihtiyariy raatlanuv qatlamları ile; [Aurora](https://chiuta.github.io/Aurora/) — meditatsiya içün çakra tonları, binaural urğular ve nefes rehberi. İhtiyaçqa köre sayla: ses manzaraları ve tetikleyiciler = ASMR; yaratılğan ambient parça = CalmWaves; janr/tohum boyunca musiqi = BorderlessMelodies; çakra meditatsiyası = Aurora.

## Tarih / Deñişiklik jurnalı
- **2.2.0 — 2026-10-27:** "Meniñ sesim" (yerli audio fayılı, devir, limitator, tek seans); README qatlam listeleri tamamlandı (Çay, Ventilâtor, Uzaqtan gök gürültisi); CHANGELOG.md.
- **2.1.0 — 2026-10-27:** yañı qatlamlar (Çay, Ventilâtor, Uzaqtan gök gürültisi); sayğıç içün sazlana bilgen sönüv müddeti (10 san / 30 san / 2 daq / 5 daq); "ayrıca baq" notası (CalmWaves, BorderlessMelodies, Aurora), birleştirmesiz; Hal/Oflayn satırları; CHANGELOG.md (evelki: v2.0.0).

- 1.2.3 — 2026-10-22: fff-kit 1.1.4: tuyuv nişanları ve eñ az metin ölçüsi
- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 tekrarlav, clickjacking'ge qarşı qorçalav
- 1.2.1 — 2026-10-22: erişilebilirlik ve mobil cilâlav: gizli QR fayıl kirişi etiketlendi, qısqa yol tuşları ve sürgü tuyuv nişanları eñ az ölçüge uyğun (metin ≥12 px, nişanlar ≥24 px).
- 1.1.1 — 2026-10-18: `.fff.json` paketini import etmek, import etilgen aldan quruvlarnı öz aldan quruvlarıñız ile birleştire (aynı ad = fayıldakisi ile deñiştirile; 50 çek) ve olarnı silmey; testler.
- 1.1.0 — 2026-10-14: WAV yazısı, qarışıq içün QR, nefes sesli rehberi, "sınırsız" kit. Testler: `tests/fff-r8.test.mjs`.

### 2026 senesi 12 oktyabr (v1.0.0)
- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihi ilâvede kösterile

### 2026 senesi 11 oktyabr (üçünci yazı)
- Bağlantı ile paylaşıla bilgen qarışıq, tek knopkağa basqanda tatbiq etile; aldan quruvlar içün hal haberleri (evelce adsız saqlamaq cevap bermey edi).

### 2026 senesi 11 oktyabr
- Yañı: sayğıç içün ihtiyariy müddet, "Bütün qatlamlarnı toqtat", "Soñki kombinatsiya" aldan quruvı, klaviatura qısqa yolları; skript içün heş ile CSP (skriptler içün `'unsafe-inline'` yoq). Ekran körünişi yañartıldı.
- Qatı CSP qoşuldı (ağ yoq, haricî resurs yoq); tekşerüv: axe 0 qaidebozuv, konsol hatası yoq, 360 px'te gorizontal taşuv yoq.
- Sintezlengen ses keyfiyeti avtomatik olaraq añlatıla bilmey; bu turda deñişmedi.

## Lisenziya

İlâvenin kodu ve strukturası içün MIT — `LICENSE` fayılına baq. Fayılğa kirgizilgen üçünci taraf kitaphaneler öz lisenziyalarını saqlay.

İlâvenin özünde tek şu beyanat bar: "Fayıl siziñ. %100 yerli — hesap yoq, telemetriya yoq, server yoq."

## Müellif

Alexio — Alexandru-Ionuț Chiuță. Alâqa: alexio@trom.tf

## Hulâsa

ASMR fără frontiere — bir fayıllı ASMR ses qarıştırıcısı: qatlamlı ses manzaraları (yağmur, okean, ateş, yel, cırcır böcekler, aq/pembe/qoñur şav), tuyuv tetikleyicileri, etkileşimli körüngen effektler, binaural urğular (Delta/Theta/Alpha/Beta) ve uyqu sayğıcı, episi Web Audio API ile canlı sintezlene. Ağ talapları yapmay; localStorage'de tek qullanıcı saqlağan aldan quruvlar saqlana. Ara yüz romen tilinde. Lisenziya: MIT.

Audit: 2026-10-10 — kod (ağ talapları yoq), erişilebilirlik (axe) ve işleyiş tekşerildi; ihtar qoşuldı.
