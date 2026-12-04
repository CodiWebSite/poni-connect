# Calendar de Advent pe dashboard

## Ce vede angajatul
- Un card nou pe dashboard, „Calendar de Advent", cu 24 de ferestre (1–24 decembrie), decorate ca niște plicuri/cadouri mici.
- Ferestrele zilelor trecute și a zilei de azi se pot deschide; cele viitoare apar încuiate, cu un lacăt și „Se deschide pe X decembrie".
- La deschidere: fereastra se deschide cu o mică animație, apoi apare o scrisoare pe hârtie de Crăciun (pergament crem, margine cu crenguțe de brad și ilex, sigiliu roșu de ceară), cu textul scris de mână, ca de stilou cu peniță, cerneală bleumarin, care „se scrie" ușor pe ecran.
- Fiecare mesaj deschis rămâne păstrat: fereastra deschisă arată o bifă aurie, iar la reapăsare se recitește aceeași scrisoare. Se poate deschide și o zi trecută ratată.
- Mesajele sunt diferite de la un coleg la altul: fiecare primește la întâmplare un mesaj din colecție, fără să-l primească de două ori, iar în aceeași zi colegii primesc pe cât posibil mesaje diferite.
- Cardul apare doar între 1 și 24 decembrie (rămâne vizibil până pe 7 ianuarie, ca să-ți poți reciti scrisorile), apoi dispare singur.

## Mesajele
- O colecție de circa 150 de mesaje în română: urări de sărbători, gânduri motivaționale, citate despre recunoștință, colegialitate, știință și noul an. Ton cald, academic, fără glume forțate.

## Detalii tehnice
- Tabel `advent_messages` (id, text, autor/citat opțional), populat cu colecția.
- Tabel `advent_openings` (user_id, day 1–24, message_id, opened_at), unic pe (user_id, day); RLS: fiecare își vede doar propriile deschideri; GRANT pentru authenticated și service_role.
- Funcție `open_advent_day(_day)` SECURITY DEFINER: verifică data în Europe/Bucharest (decembrie, ziua ≤ azi), întoarce mesajul existent dacă ziua e deja deschisă; altfel alege aleator un mesaj nefolosit de acel utilizator, preferând cele mai puțin date în acea zi, și îl salvează.
- Card nou în registrul `dashboardWidgets` (`AdventCalendarWidget`), așa că layout-urile salvate nu se strică.
- Font scris de mână cu diacritice (ex. „Caveat" / „Great Vibes" local), hârtia desenată din CSS și SVG, culori din tokenurile `--xmas-*`; animații oprite pe „reduce motion" cu excepția deschiderii simple.
- Test pentru regulă: o zi viitoare nu se poate deschide, iar același utilizator nu primește un mesaj repetat.
