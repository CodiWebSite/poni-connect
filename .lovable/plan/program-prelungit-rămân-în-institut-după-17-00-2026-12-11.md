# Program prelungit — „Rămân în institut după 17:00"

## Ce se schimbă pentru colegi
- Pe dashboard, după ora 16:30, apare un card: **„Rămâi în institut după 17:00?"** cu butonul **„Da, rămân"**.
- Colegul alege ora estimată de plecare (ex. 19:00) și, opțional, clădirea/camera și motivul (experiment, raport etc.).
- Când pleacă apasă **„Am plecat"**. Dacă uită, la ora estimată primește o notificare „Ai plecat din institut?"; la miezul nopții înregistrarea se închide singură.
- Se poate anunța și din telefon (aplicația intranet).

## Ce vede portarul
- O pagină simplă **„Poarta — prezență după program"**, mare, ușor de citit pe calculator sau tabletă la poartă.
- Două liste: **„Încă în institut"** (nume, clădire/cameră, ora estimată de plecare) și **„Au plecat azi"** (cu ora plecării).
- Se actualizează singură la 30 de secunde, fără reîncărcarea paginii.
- Portarul poate marca manual „a plecat" dacă un coleg a ieșit fără să apese.
- Cei care au depășit ora estimată apar evidențiați.

## Cine are acces
- Orice angajat își poate anunța doar propria prezență.
- Lista completă o văd doar: portarii desemnați, super-adminii și (opțional) responsabilul administrativ.
- Nu se afișează date personale în afară de nume și locație.

## Istoric
- Super-adminii văd un istoric pe zile (cine a rămas, cât), exportabil Excel — util la siguranță (incendiu, urgențe).

## Detalii tehnice
- Tabel nou `after_hours_presence` (user_id, data, ora estimată, locație, motiv, check-in, check-out, închis de portar/automat), RLS: utilizatorul doar rândurile proprii; citire completă prin funcție `can_view_gate_presence` (super_admin sau listat în `gate_presence_access`).
- Card dashboard înregistrat în `dashboardWidgets`, vizibil 16:30–23:59 ora Bucharest.
- Pagină nouă `/poarta` cu gardă de acces centralizată; polling 30s.
- Reminder la ora estimată prin notificările existente; închidere automată zilnică la 00:00 (un singur job pe zi).
- Teste pentru regulile de acces și închidere automată.

## De stabilit
- Cine sunt portarii (numele conturilor) — sau dacă poarta folosește un cont comun dedicat.
