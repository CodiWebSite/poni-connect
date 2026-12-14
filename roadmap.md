# Roadmap intranet ICMPP

## În lucru
- [x] Centralizare HR: toate cele 1216 cereri fără limita de 1000; filtrele decembrie, ianuarie și data depunerii verificate pe ecran în cont temporar; 12 teste trecute
- [x] Reporturi multianuale 2027: HR (adăugare, editare), aprobare finală și liste de sold folosesc doar reporturile deschise, cel mai vechi întâi
- [x] Excepție permanentă reciprocă în Calendar Concedii pentru Ciornei–Tabără, fără drepturi suplimentare de aprobare; verificată în ambele conturi pe calculator și telefon, accesul la date sensibile refuzat
- [x] Calendar concedii pentru înlocuitorii activi: echipa proprie și echipele preluate, acces limitat la concedii aprobate; calculator, telefon și navigare între luni verificate în cont temporar; expirare/dezactivare și protecția datelor verificate, 7 teste locale și 9 verificări live trecute, date fictive eliminate
- [x] Notificare în intranet la aprobarea doctorandului pentru conducătorul activ alocat, fără dubluri la editare/reactivare; profil deschis din notificare în cont temporar, 3 teste acces real și 2 teste destinație trecute; date fictive eliminate
- [x] Bun venit doctoral personalizat la prima intrare: numele din profilul propriu activ, confirmare păstrată în cont; desktop, telefon, reintrare și browser nou verificate cu doctorand temporar; 5 teste trecute, profil fictiv eliminat
- [x] Stabilizare doctoranzi: statut și acces sincronizate, profil și documente private, comunitate protejată
- [x] Parole: păstrarea 2FA la verificarea parolei și confirmare 2FA la resetare — schimbare și resetare AAL1 cu TOTP verificate în cont temporar
- [x] Verificare doctoranzi: telefon, document privat, note, suspendare, telefon mobil; 21 teste locale și 8 teste acces real trecute
- [ ] Validare finală înscriere → confirmare e-mail → aprobare → e-mail de bun venit: necesită un cont de probă cu adresă instituțională și confirmarea primirii mesajelor; conturile temporare folosesc example.com și nu pot trece aprobarea instituțională
- [x] Sunet radio pe Samsung TV: ambele variante pornesc pe adresa publicată, comandă vizibilă până la redare și 11 teste trecute; TV necesită deschiderea adresei cu versiune nouă după publicare
- [x] Înlocuitori concedii: blocare la concedii suprapuse aprobate sau în așteptare, în interfață și la salvare
- [x] Delegări aprobări: e-mailuri la desemnare, cerere nouă, transfer și dezactivare
- [x] Ștafetă între înlocuitori cu păstrarea compartimentului original, inclusiv Ciornei–Tabără
- [x] Teste de reguli și publicare funcții; flux real neverificat într-un cont de șef
- [x] Blocare încărcare fluturași remediată: loturi fără sursă neblocante, erori oprite, reluare limitată și anulare sigură; PDF invalid apoi valid verificate în contul Codrin, loturile de test eliminate
- [x] Link Intranet din confirmări și invitații corectat și verificat; expeditor neschimbat, funcția publicată
- [ ] Configurare e-mailuri de autentificare pe notify.intranet.icmpp.ro; păstrare SMTP operațional, publicare și verificare infrastructură
- [x] Cărți de vizită: stil unic minimalist RO/EN, contact și QR mic pe ambele fețe, câmpuri bilingve; acces din Profilul meu și ambele căutări verificat în contul Codrin, QR propriu și PDF 2 pagini 85×55 mm verificate; 11 teste trecute
- [x] Cărți de vizită: titulatură și departament opționale, imagine QR, față RO/verso EN și denumire/adresă corectate; toate stilurile, telefonul și PDF-ul 85×55 mm verificate în contul lui Codrin; 7 teste trecute
- [x] Dragoș Tofan adăugat la Programări vizite; meniu și pagină verificate în contul său, ghid trimis numai lui fără eșecuri sau retrimitere celorlalți
- [x] Deschidere anticipată 2027 blocată în HR și în calcul; 339 solduri verificate neschimbate
- [x] Reîncercare e-mailuri HR verificată: automatizare activă la 15 minute, toate cele 206 mesaje trimise
- [x] Avizier Dashboard protejat la retragerea afișului curent; test de regresie trecut
- [x] Ghid complet Programări vizite: aspect verificat și test trimis numai către Codrin
- [x] Ghidul confirmat trimis celor patru desemnați și ambilor super-admini (6 destinatari), cu contactul și semnătura lui Codrin; trimitere acceptată fără eșecuri
- [x] Ascundere temporară Registru Decizii pentru toți: meniuri desktop/telefon, acces direct și Administrare; date păstrate
- [x] Reorganizare avizier Dashboard în galerie academică, cu toate paginile vizibile și rotație Samsung compatibilă
- [x] Avizier Dashboard repoziționat sub salut, cu rotație automată între pagini
- [x] Avizier vizual comun pe toate variantele paginii principale, sincronizat cu kiosk-ul
- [x] Avizier digital kiosk: PDF/imagini, expirare opțională, 60 secunde/pagină și rotație după prezentare
- [x] Centru de notificări activ: deschidere directă și filtrare alerte false din rețeaua ICMPP
- [x] Noutăți recente în changelog și chenar vizibil pe Dashboard
- [x] Sărbători legale calculate automat (Vinerea Mare, Paște, Rusalii) pentru orice an
- [x] 5. Salvare automată a formularelor lungi (draft local + restaurare)
- [x] 6. Căutare unică extinsă (pagini, tichete, ședințe, noutăți)
- [x] 1. Centru de sănătate al platformei (eșecuri 24h + reîncercare) — tab „Eșecuri 24h" în /system-status
- [x] 4. Aprobare cu un clic din e-mail / telefon (link one-time 7 zile, pagină /aprobare/:token)
- [x] 11. Spațiul Doctoranzilor: înregistrare separată, aprobare, acces limitat, profil academic, parcurs, termene și documente private
- [x] 8. Raport trimestrial pentru conducere (pagină /raport-trimestrial + export PDF)
- [x] 12. Hardening securitate (backup protejat cu secret cron, PIN inventar criptat + anti-forțare brută, date publice restrânse)
- [x] 13. Pagina „Noutăți pentru mine" (/noutati)
- [ ] 7. Registru de deplasări legat de concedii (blocare suprapuneri)

## Notițe
- 7 continuă logica din src/utils/leaveTravelConflicts.ts.
