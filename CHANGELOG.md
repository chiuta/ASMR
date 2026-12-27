# Jurnal de modificări — ASMR fără frontiere

Format: [SemVer](https://semver.org/lang/ro/) MAJOR.MINOR.PATCH.

## 2.4.2 — 2026-12-27

- Repară: cronometrul de adormire oprește și «Sunetul meu»
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.4.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.3.5 — 2026-12-13

Audit adversarial din 13 decembrie 2026.

- SEO: `<link rel="canonical">`, Open Graph și Twitter Card completate (adresă, imagine, limbă), JSON-LD cu autor, licență și limbile interfeței, `<meta name="referrer">` unde lipsea, `robots.txt` și `sitemap.xml`. Blocul stă imediat după `<meta charset>`.

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-19

- În limba maghiară la 320 px: butonul „A mix hivatkozásának másolása” nu mai împinge pagina în derulare orizontală; rândul de presetări trece pe o linie nouă (constatat de bateria adversarială din 19 noiembrie 2026, verificat înainte/după)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.11 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.6 — 2026-11-08

Linkul cu mix (`#mix=`) listează straturile și banda binaurală înainte de aplicare (mesajul de stare și `title` pe butonul «Redă mixul din link»); chei noi `link_contents`, `link_bin` în 8 limbi.

## 2.2.3 — 2026-11-03

Peisaj sonor comun (FFF): mixer Web Audio cu straturi de zgomot/ploaie/valuri/vânt/drone/ton, profile dormit/studiu/preparat (presetări, fără afirmații de efect), oprire automată, export/import sound/profile și randare WAV; local, fără server.

## 2.2.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.1 — 2026-10-31

Doar interfață (accesibilitate pe telefon, 360×740): câmpul de text „scName” (21 px înălțime) → minim 24 px. Fără alte schimbări de comportament.

## 2.2.0 — 2026-10-27 (anterior: v2.1.0)

Stare: stabil · Offline: complet

### Adăugat
- **Sunetul meu**: încarci un fișier audio local (maximum 25 MB și 5 minute); se redă în buclă, cu volum propriu, printr-un limitator (DynamicsCompressor, prag −12 dB, raport 20). Urmează volumul general, pauza și estomparea temporizatorului; intră în înregistrarea WAV a ieșirii. „Oprește toate straturile” îl aduce la 0.
- Rămâne doar în sesiune și NU intră în presetări, linkul `#mix=`, codul QR sau scene (un fișier nu poate fi pus într-un link și nu se salvează nimic).
- README (8 limbi): listele de straturi completate cu Pârâu, Ventilator, Tunet îndepărtat; secțiune nouă; linia „Neimplementat încă” actualizată.
- Texte noi scrise în RO și EN; traduceri FR/IT/ES/PT/DE/HU adăugate ulterior — traducere automată, nevalidată de vorbitori nativi.
- Test nou `tests/own-sound-v22.test.mjs` (20 verificări: refuzuri de fișiere, limitator, buclă, volum, oprire, eliminare, limbi).

### Neimplementat
- Bibliotecă persistentă de sunete proprii (IndexedDB), mai multe fișiere simultan, partajarea fișierelor prin link: omise — fișierele pot fi mari și nu pot fi puse într-un link; se păstrează caracterul 100% local și fără stocare ascunsă.

## 2.1.0 — 2026-10-27 (anterior: v2.0.0)

Stare: stabil · Offline: complet

Aplicat după mini-recenzia din 2026-10-27.

### Adăugat / modificat
- **Straturi noi (sintetizate local, fără fișiere audio):** Pârâu, Ventilator, Tunet îndepărtat; sunt incluse automat în presetări, linkul `#mix=`, codul QR și scene.
- **Durata estompării (fade-out) configurabilă** pentru temporizatorul de adormire: 10 s / 30 s (implicit, ca înainte) / 2 min / 5 min; se păstrează în `localStorage` (`asmr_ff_fade`).
- Nota „vezi și” în README (8 limbi): diferența dintre ASMR, CalmWaves, BorderlessMelodies și Aurora; aplicațiile NU au fost fuzionate.
- README (8 limbi): linii „Stare: stabil”, „Offline: complet”; secțiuni noi; istoric.
- Test nou `tests/layers-fade-v21.test.mjs` (19 verificări: straturi, 8 limbi, estompare măsurată pe nodul de câștig, persistență).

### Neimplementat
- Fuziunea cu CalmWaves/Aurora/BorderlessMelodies (recenzia o sugera): omisă intenționat; doar notă „vezi și”.
- Temporizatorul de oprire exista deja (15–90 min + durată proprie 1–480 min) și avea estompare fixă de 30 s; s-a adăugat doar configurabilitatea. „Mai multe sunete”: adăugate 3; lista nu e exhaustivă.
- Lista de straturi din secțiunea „Funcții” a README-urilor nu a fost rescrisă (noile straturi sunt descrise în secțiunea nouă).

## 2.0.0
- Versiunea anterioară (vezi istoricul din README).
