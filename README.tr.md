# ASMR fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tarayıcıda yerel olarak sentezlenen ses manzaraları, dokunsal tetikleyiciler ve binaural vuruşlar; tek bir HTML dosyasında.

**Canlı:** https://chiuta.github.io/ASMR/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Sade JavaScript ile yazılmış, rahatlama amaçlı bir ses karıştırıcısı. Ses, ses dosyalarından çalınmaz: Web Audio API aracılığıyla gerçek zamanlı olarak üretilir. Uygulama; birleştirilebilir ortam katmanlarını, dokunarak tetiklenen kısa sesleri, etkileşimli görsel efektleri, binaural vuruşları ve bir uyku zamanlayıcısını bir araya getirir.

## Özellikler

- **Ses manzaraları** (birleştirilebilir katmanlar, her birinin kendi ses düzeyi var): Yağmur, Okyanus dalgaları, Kamp ateşi, Rüzgâr, Cırcır böcekli gece, Beyaz gürültü, Pembe gürültü, Kahverengi gürültü, Dere, Vantilatör, Uzaktan gök gürültüsü.
- **Tetikleyiciler**: Ahşaba vurma, Cama vurma, Masaya vurma, Su damlası, Sayfa çevirme, Klavye tıklaması, Kâğıt hışırtısı ve Fırçalama (basılı tuttuğunuz sürece devam eden sürekli bir doku).
- **ASMR görsel efektleri**: Kinetik kum, Balonlu naylon, Suda mürekkep, Çatlayan buz, Simetrik desen, Işık dalgaları; **Temizle** düğmesi.
- **Binaural vuruşlar**: Delta, Theta, Alpha ve Beta bantları, ayrı bir ses düzeyi ve **Başlat** düğmesi ile. Uygulama stereo kulaklık önerir.
- **Uyku zamanlayıcısı**: 15, 30, 45, 60 veya 90 dk ya da "Kapalı"; kalan sürenin gösterimi.
- **Ön ayarlar**: altı yerleşik ön ayar (Gece yağmuru, Okyanus fırtınası, Kamp ateşi, Odaklanma, Uykuya dalma, Sakin) ve bir adla kaydedilen kendi ön ayarlarınız (en fazla 24 karakter).
- **Bağlantıyla paylaşılabilir karışım**: "Karışım bağlantısını kopyala", `#mix=…` içeren bir adres üretir (etkin katmanlar ses düzeyiyle birlikte ve açıksa binaural bant). Bağlantıyı açan kişi "Bağlantıdaki karışımı çal" düğmesini görür; ses kendiliğinden başlamaz. Bağlantıdaki değerler doğrulanır (yalnızca bilinen katmanlar, ses düzeyi 1–100). Ön ayarlar durum iletileri gösterir (ad eksik, kaydedildi, bağlantı kopyalandı).
- **Tümünü duraklat / Tümünü çal** düğmesi ve **Ana ses düzeyi**; **Tüm katmanları durdur** düğmesi (katmanları 0'a getirir ve binaural vuruşları durdurur).
- **Özel süreli** zamanlayıcı (1–480 dk, geçersiz değer için hata iletisiyle); zamanlayıcı, ekran okuyucular için `timer` rolüne sahiptir.
- **Son kombinasyon** ön ayarı: en az bir katmanın veya vuruşun etkin olduğu son karışım otomatik olarak saklanır ve tek tıkla sürdürülebilir.
- Genel kısayollar: odak bir alanda veya düğmede değilken **Boşluk** veya **P** = duraklat/çal, **+** / **−** = ana ses düzeyi (±5).
- Enter ve Boşluk tuşları, odaktayken tetikleyicileri etkinleştirir.

## Yeni özellikler (v1.1.0)

- **Geçerli karışımın WAV kaydı**: uygulamanın çıkışını gerçek zamanlı olarak yakalar (etkin katmanlar, binaural vuruşlar ve o sırada dokunulan tetikleyiciler), stereo, 16 bit, seçilen süre boyunca (15 sn – 5 dk) veya "Durdur ve kaydet"e kadar; sonunda `asmr-mix-*.wav` dosyası indirilir. Etkin ses yoksa bir iletiyle reddeder. Sınır: kayıt sesin süresi kadar sürer (gerçek zamanlı, hızlandırılmış işleme değil) ve `ScriptProcessorNode` kullanır; tarayıcıda yoksa bir ileti görünür.
- **Karışım için QR**: katman düzeylerini (ve binaural vuruşları) içeren bir QR kodu üretir ve bunu bir görüntüden veya yapıştırılan metinden geri okuyabilir; web bağlantısı olmayan QR yalnızca `#mix=…` içerir. QR içermeyen bir görüntü hiçbir şeyi değiştirmez.
- **Nefes sesli rehberi** (`FFF.tts`): yavaş bir tempoda "Nefes al" (4 sn) ve "Nefes ver" (6 sn) der; görünür metin ve `aria-pressed` ile; konuşma sentezi yoksa bir ileti görünür. Tıbbi tavsiye değildir.
- **Kit**: Şeffaflık ve `.fff.json` yedeği (ön ayarlar dizinlenir), `core, label, bundle, qr, tts` modülleri.
- **Diller ve çeviriler**: Uygulamanın arayüzü yalnızca Rumence; yeni metinler Rumence. Kit'in "Şeffaflık" iletişim kutusu 8 dildedir (makine çevirileri, **ana dili konuşanlarca doğrulanmamıştır**).

## Kullanım kılavuzu

1. Sayfayı açın ve herhangi bir denetime dokunun: tarayıcı, ses çalmadan önce bir kullanıcı hareketi ister.
2. "Ses manzaraları"nda bir veya birkaç katmanın kaydırıcısını yükseltin; "Ana ses düzeyi"ni ayarlayın.
3. "Tetikleyiciler"de kısa bir ses için bir düğmeye dokunun; "Fırçalama" için dokuyu istediğiniz süre boyunca basılı tutun.
4. "ASMR görsel efektleri"nde bir efekt seçin ve onunla etkileşime girin; "Temizle" onu sıfırlar.
5. "Binaural vuruşlar"da bandı (Delta, Theta, Alpha veya Beta) seçin, ses düzeyini ayarlayın ve **Başlat**'a basın.
6. Uykuya dalmak için "Uyku zamanlayıcısı"nda süreyi seçin; süre dolunca ses durur. "Kapalı" zamanlayıcıyı iptal eder.
7. "Ön ayarlar"da yerleşik bir ön ayara basın veya geçerli katman kombinasyonunuzu ve etkin binaural bandı kaydetmek için bir ad yazın (Enter veya **Kaydet**).
8. **Tümünü duraklat** tüm sesleri geçici olarak durdurur; aynı düğme onları sürdürür.

## Uyarı

Bilgilendirme ve rahatlama içeriğidir; tıbbi tavsiyenin yerini tutmaz. Binaural bantların (Delta, Theta, Alpha, Beta) açıklamaları yaygın çağrışımlardır; bunların uyku, konsantrasyon veya ruh hali üzerindeki etkisine dair bilimsel kanıt sınırlıdır ve uygulama bir tıbbi cihaz değildir, hiçbir rahatsızlığı tedavi etmez. Ses düzeyini rahat bir seviyede tutun; epilepsiniz, kulak çınlamanız (tinnitus) veya başka bir rahatsızlığınız varsa uzun süreli kullanımdan önce bir doktora danışın.

## Gizlilik ve ağ

- "Sınırsız" kit (`fff-kit`, modüller `core, label, bundle, qr, tts`) `index.html` içine yapıştırılmıştır: hiçbir ağ isteği yapmaz. "Şeffaflık" iletişim kutusu (sürüme tıklayın) bildirilen ağı (0 harici istek), `localStorage` anahtarlarını, dosyanın SHA-256 değerini gösterir ve bir `.fff.json` yedeği sunar (isteğe bağlı olarak parolayla şifrelenmiş, AES-GCM). QR kodları yerel olarak üretilir ve okunur; okuma yalnızca kullanıcının seçtiği bir görüntüden yapılır, kamera kullanılmaz.

- **Yerel depolama (localStorage):** iki anahtar: `asmr_ff_presets` (kaydettiğiniz ön ayarlar: ad, katman düzeyleri, binaural bant) ve `asmr_ff_last` (son kombinasyon: düzeyler ve bant, adsız). Tarayıcı depolamayı engellerse ön ayarlar yeniden yüklemeye kadar yalnızca bellekte kalır.
- **Ağ:** kodda ağ istekleri (`fetch`), dışarıdan yüklenen betikler, yazı tipleri veya görüntüler ve harici bağlantılar yoktur. Analitik yoktur.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet gerekmez. Web Audio API desteği olan ve JavaScript'in etkin olduğu bir tarayıcı gereklidir.

## Benim sesim: yerel bir ses dosyası (2.2.0)

"Benim sesim", cihazınızdan bir ses dosyası yükler (25 MB ve 5 dakikaya kadar) ve onu kendi ses düzeyiyle, bir sınırlayıcıdan (eşik −12 dB, oran 20) geçirerek döngüde çalar. Ana ses düzeyini, duraklatmayı ve uyku zamanlayıcısının yavaşça kısılmasını (fade-out) izler ve çıkışın WAV kaydının bir parçasıdır. Yalnızca geçerli oturumda kalır: hiçbir şey kaydedilmez ve ön ayarların, `#mix=` bağlantısının, QR kodunun veya sahnelerin parçası **değildir** (bir dosya bir bağlantıda taşınamaz). "Tüm katmanları durdur" onu 0'a getirir. Yeni metinler RO ve EN olarak yazıldı; FR/IT/ES/PT/DE/HU çevirileri makine çevirisidir, ana dili konuşanlarca doğrulanmamıştır.

## Yeni sesler ve ayarlanabilir kısılma (2.1.0)

Yerel olarak sentezlenen üç yeni katman: **Dere**, **Vantilatör** ve **Uzaktan gök gürültüsü** (seyrek gümbürtüler, yalnızca katman açıkken). Uyku zamanlayıcısının sonunda **ayarlanabilir kısılma (fade-out)**: 10 sn, 30 sn (varsayılan), 2 dk veya 5 dk; seçim `localStorage` içinde tutulur (`asmr_ff_fade`). Zamanlayıcı zaten vardı (15–90 dk veya özel 1–480 dk); kısılma kalan süreden uzunsa hemen başlar. Yeni katmanlar otomatik olarak ön ayarların, `#mix=` bağlantısının, QR kodunun ve sahnelerin parçasıdır.

## Ayrıca bkz.: ilgili uygulamalar (birleştirilmedi)

Bu uygulamalar amaç bakımından örtüşür (rahatlama ve uyku için sakin ses) ancak farklı çalışır ve **birleştirilmemiştir**. **ASMR**, zamanlı sahneleri ve uyku zamanlayıcısı olan bir ses manzaraları ve dokunma tetikleyicileri (ASMR) karıştırıcısıdır. Ayrıca bkz.: [CalmWaves](https://chiuta.github.io/CalmWaves/) — bir varyant kodu, sentezlenmiş ses ve görselleştirmeler içeren üretken bir ambient kompozisyon (niyet, tonal palet, yoğunluk); [BorderlessMelodies](https://chiuta.github.io/BorderlessMelodies/) — türe ve tohuma göre özgün müzik besteleyici (WAV/FLAC/MIDI dışa aktarımı ve paylaşılabilir kodlarla), isteğe bağlı rahatlama katmanlarıyla; [Aurora](https://chiuta.github.io/Aurora/) — meditasyon için çakra tonları, binaural vuruşlar ve nefes rehberi. İhtiyaca göre seçin: ses manzaraları ve tetikleyiciler = ASMR; üretilmiş bir ambient parça = CalmWaves; türe/tohuma göre müzik = BorderlessMelodies; çakra meditasyonu = Aurora.

## Geçmiş / Değişiklik günlüğü
- **2.2.0 — 2026-10-27:** "Benim sesim" (yerel ses dosyası, döngü, sınırlayıcı, yalnızca oturum); README katman listeleri tamamlandı (Dere, Vantilatör, Uzaktan gök gürültüsü); CHANGELOG.md.
- **2.1.0 — 2026-10-27:** yeni katmanlar (Dere, Vantilatör, Uzaktan gök gürültüsü); zamanlayıcı için ayarlanabilir kısılma süresi (10 sn / 30 sn / 2 dk / 5 dk); "ayrıca bkz." notu (CalmWaves, BorderlessMelodies, Aurora), birleştirme yok; Durum/Çevrimdışı satırları; CHANGELOG.md (önceki: v2.0.0).

- 1.2.3 — 2026-10-22: fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu
- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking karşıtı koruma
- 1.2.1 — 2026-10-22: erişilebilirlik ve mobil iyileştirmeler: gizli QR dosya girdisi etiketlendi, kısayol tuşları ve kaydırıcı dokunma hedefleri asgari boyuta uyuyor (≥12 px metin, ≥24 px hedefler).
- 1.1.1 — 2026-10-18: bir `.fff.json` paketini içe aktarmak, içe aktarılan ön ayarları kendi ön ayarlarınızla birleştirir (aynı ad = dosyadakiyle değiştirilir; 50 sınırı) ve onları silmez; testler.
- 1.1.0 — 2026-10-14: WAV kaydı, karışım için QR, nefes sesli rehberi, "sınırsız" kit. Testler: `tests/fff-r8.test.mjs`.

### 12 Ekim 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösteriliyor

### 11 Ekim 2026 (üçüncü giriş)
- Bağlantıyla paylaşılabilir karışım, yalnızca bir düğmeye basıldığında uygulanır; ön ayarlar için durum iletileri (önceden adsız kaydetme hiçbir yanıt vermiyordu).

### 11 Ekim 2026
- Yeni: zamanlayıcı için özel süre, "Tüm katmanları durdur", "Son kombinasyon" ön ayarı, klavye kısayolları; betik için karma değerli CSP (betikler için `'unsafe-inline'` yok). Ekran görüntüsü güncellendi.
- Katı bir CSP eklendi (ağ yok, harici kaynak yok); kontrol: axe 0 ihlal, konsol hatası yok, 360 px'te yatay taşma yok.
- Sentezlenen sesin kalitesi otomatik olarak değerlendirilemez; bu turda değişmedi.

## Lisans

Uygulamanın kodu ve yapısı için MIT — `LICENSE` dosyasına bakın. Dosyaya dahil edilen üçüncü taraf kütüphaneler kendi lisanslarını korur.

Uygulamanın kendisi yalnızca şu beyanı içerir: "Dosya sizindir. %100 yerel — hesap yok, telemetri yok, sunucu yok."

## Yazar

Alexio — Alexandru-Ionuț Chiuță. İletişim: alexio@trom.tf

## Özet

ASMR fără frontiere, tek dosyalı bir ASMR ses karıştırıcısıdır: katmanlı ses manzaraları (yağmur, okyanus, ateş, rüzgâr, cırcır böcekleri, beyaz/pembe/kahverengi gürültü), dokunma tetikleyicileri, etkileşimli görsel efektler, binaural vuruşlar (Delta/Theta/Alpha/Beta) ve bir uyku zamanlayıcısı; hepsi Web Audio API ile canlı olarak sentezlenir. Ağ isteği yapmaz; localStorage içinde yalnızca kullanıcının kaydettiği ön ayarlar tutulur. Arayüz Rumcadır. Lisans: MIT.

Denetim: 2026-10-10 — kod (ağ isteği yok), erişilebilirlik (axe) ve çalışma kontrol edildi; uyarı eklendi.
