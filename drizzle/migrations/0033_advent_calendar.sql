CREATE TABLE public.advent_messages (
  id serial PRIMARY KEY,
  body text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.advent_messages TO authenticated;
GRANT ALL ON public.advent_messages TO service_role;
ALTER TABLE public.advent_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Signed-in users read advent messages" ON public.advent_messages FOR SELECT TO authenticated USING (true);

CREATE TABLE public.advent_openings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  year integer NOT NULL,
  day integer NOT NULL CHECK (day BETWEEN 1 AND 24),
  message_id integer NOT NULL REFERENCES public.advent_messages(id),
  opened_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, year, day)
);
CREATE INDEX advent_openings_year_day_idx ON public.advent_openings(year, day);
GRANT SELECT ON public.advent_openings TO authenticated;
GRANT ALL ON public.advent_openings TO service_role;
ALTER TABLE public.advent_openings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own advent openings" ON public.advent_openings FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.open_advent_day(_day integer)
RETURNS TABLE(advent_day integer, message text, opened_on timestamptz)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _uid uuid := auth.uid();
  _now date := (now() AT TIME ZONE 'Europe/Bucharest')::date;
  _year integer;
  _msg integer;
BEGIN
  IF _uid IS NULL THEN RAISE EXCEPTION 'Neautentificat'; END IF;
  IF _day < 1 OR _day > 24 THEN RAISE EXCEPTION 'Zi invalidă'; END IF;
  IF extract(month FROM _now) = 12 THEN
    _year := extract(year FROM _now);
    IF _day > extract(day FROM _now) THEN RAISE EXCEPTION 'Această fereastră nu s-a deschis încă'; END IF;
  ELSIF extract(month FROM _now) = 1 AND extract(day FROM _now) <= 7 THEN
    _year := extract(year FROM _now) - 1;
  ELSE
    RAISE EXCEPTION 'Calendarul de Advent nu este activ';
  END IF;

  SELECT o.message_id INTO _msg FROM advent_openings o WHERE o.user_id = _uid AND o.year = _year AND o.day = _day;
  IF _msg IS NULL THEN
    PERFORM pg_advisory_xact_lock(hashtext('advent' || _year || '-' || _day));
    SELECT m.id INTO _msg FROM advent_messages m
    WHERE NOT EXISTS (SELECT 1 FROM advent_openings o WHERE o.user_id = _uid AND o.year = _year AND o.message_id = m.id)
    ORDER BY (SELECT count(*) FROM advent_openings o WHERE o.year = _year AND o.day = _day AND o.message_id = m.id), random()
    LIMIT 1;
    INSERT INTO advent_openings(user_id, year, day, message_id) VALUES (_uid, _year, _day, _msg)
    ON CONFLICT (user_id, year, day) DO NOTHING;
  END IF;

  RETURN QUERY SELECT o.day, m.body, o.opened_at FROM advent_openings o JOIN advent_messages m ON m.id = o.message_id
    WHERE o.user_id = _uid AND o.year = _year AND o.day = _day;
END $$;
REVOKE EXECUTE ON FUNCTION public.open_advent_day(integer) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.open_advent_day(integer) TO authenticated;

INSERT INTO public.advent_messages(body) VALUES
('Fie ca lumina acestor zile să-ți aducă liniște în suflet și claritate în gânduri.'),
('Cel mai frumos dar pe care îl poți oferi azi este un zâmbet sincer unui coleg.'),
('Fiecare experiment reușit a început cu o întrebare curajoasă. Pune-ți-o pe a ta.'),
('Încetinește puțin. Un ceai cald și un gând bun pot schimba o zi întreagă.'),
('Răbdarea este ingredientul secret al marilor descoperiri — și al cozonacului perfect.'),
('Mulțumește azi cuiva care te-a ajutat anul acesta. Recunoștința încălzește mai mult decât caloriferul.'),
('Nu trebuie să ai toate răspunsurile. E suficient să ai curajul de a căuta.'),
('Ca fulgii de zăpadă, nicio zi nu seamănă cu alta. Bucură-te de cea de azi.'),
('Lucrurile mari se construiesc din pași mici, făcuți cu bucurie, zi de zi.'),
('Sărbătorile ne amintesc că oamenii din jurul nostru sunt cea mai prețioasă resursă.'),
('Știința adevărată începe cu mirarea. Păstrează-ți mirarea de copil în fiecare zi.'),
('Un cuvânt bun spus la timp valorează cât o mie de rapoarte.'),
('Lasă un pic de loc în agenda de azi pentru ceva care te face fericit.'),
('Fiecare moleculă își are rostul ei. La fel și tu, în această mare familie ICMPP.'),
('Iarna ne învață că și odihna este o formă de creștere.'),
('Ce ai realizat anul acesta este mai mult decât crezi. Oferă-ți o clipă de mândrie.'),
('Speranța este o lumină mică, dar care se vede de foarte departe.'),
('Azi, fii tu bucuria pe care ai vrea s-o primești.'),
('Cele mai frumoase legături sunt cele care rezistă la temperaturi joase.'),
('Nu uita: și cel mai lung drum spre o publicație începe cu o primă frază.'),
('Lumânarea nu pierde nimic aprinzând o altă lumânare. Împărtășește din lumina ta.'),
('Bucuria se dublează atunci când o împarți cu cineva.'),
('O pauză bine meritată nu este timp pierdut, ci energie câștigată.'),
('Fie ca anul care vine să-ți aducă rezultate frumoase și oameni minunați alături.'),
('Crăciunul nu e un moment din calendar, ci o stare a inimii.'),
('Fiecare zi de muncă bine făcută este un mic dar pentru cei de lângă tine.'),
('Uneori cea mai bună idee vine în liniștea unei seri de iarnă. Ascult-o.'),
('Căldura unei echipe se măsoară în gesturi mici, nu în grade Celsius.'),
('Ai voie să fii mândru de drumul parcurs, chiar dacă nu ai ajuns încă la destinație.'),
('Să ai o zi senină, cu vești bune și cafea fierbinte.'),
('Curiozitatea este motorul care nu se oprește niciodată, nici măcar iarna.'),
('Un gând frumos trimis azi s-ar putea să fie exact ce avea nevoie cineva.'),
('Precum polimerii, și noi suntem mai puternici atunci când ne legăm unii de alții.'),
('Fie ca liniștea serilor de decembrie să-ți aducă odihna pe care o meriți.'),
('Greșelile de azi sunt lecțiile de mâine. Fii blând cu tine.'),
('Cine seamănă bunătate culege prietenie.'),
('Fiecare fulg cade la locul lui. Și lucrurile tale își vor găsi rostul.'),
('Nu măsura ziua după ce ai bifat, ci după ce ai dăruit.'),
('Ascultă o colindă azi. Sufletul are și el nevoie de muzică.'),
('Lumea are nevoie de oameni care pun întrebări bune. Tu ești unul dintre ei.'),
('Visele mari încap și în pași mici. Fă unul azi.'),
('Ziua de azi este o pagină albă. Scrie pe ea ceva frumos.'),
('Mulțumim pentru tot ce ai adus anul acesta în viața institutului.'),
('O echipă bună face ca munca grea să pară mai ușoară și zilele lungi mai scurte.'),
('Lasă grijile să se topească precum zăpada la soare.'),
('Cel mai bun cadou nu se împachetează: timpul petrecut cu cei dragi.'),
('Încrederea în tine este primul reactiv al oricărui succes.'),
('Fie ca fiecare zi a lunii decembrie să-ți aducă un motiv de zâmbet.'),
('Și stelele au nevoie de întuneric ca să strălucească. Nu te teme de zilele grele.'),
('Fii curios, fii blând, fii perseverent. Restul vine de la sine.'),
('Spiritul Crăciunului înseamnă să faci bine fără să aștepți nimic în schimb.'),
('Ai un talent pe care lumea îl așteaptă. Nu-l ține ascuns.'),
('Liniștea nu e absența zgomotului, ci prezența păcii în suflet.'),
('Orice ipoteză îndrăzneață merită cel puțin o încercare.'),
('Dăruiește azi o laudă sinceră. Costă puțin și valorează enorm.'),
('O zi frumoasă începe cu un gând recunoscător.'),
('Și cel mai rece decembrie e mai cald alături de oameni buni.'),
('Fie ca munca ta să rodească, iar sufletul să-ți fie ușor.'),
('Să nu uiți să te bucuri de drum, nu doar de destinație.'),
('Ce frumos ar fi dacă azi ai face o faptă bună anonimă.'),
('Generozitatea este singura investiție care nu dă niciodată faliment.'),
('Iarna aduce zăpada, dar oamenii aduc căldura.'),
('Fiecare început de an e o nouă șansă. Pregătește-te s-o primești cu bucurie.'),
('Nu există colegi mici sau roluri mici, ci doar inimi mari.'),
('Lucrul bine făcut aduce o bucurie liniștită. Bucură-te de ea.'),
('Ai făcut deja multe. Azi e voie să respiri adânc.'),
('Visează cu ochii deschiși, lucrează cu mâinile pricepute, iubește cu inima întreagă.'),
('O cană de vin fiert, o carte bună și un gând de pace — rețeta unei seri perfecte.'),
('Lumina din ferestrele aprinse ne amintește că nimeni nu e singur în această perioadă.'),
('Fiecare zi adaugă un strat de experiență. Ești mai înțelept decât ieri.'),
('Fie ca Moș Crăciun să-ți aducă exact ceea ce îți dorești în taină.'),
('Lucrurile frumoase se întâmplă celor care nu renunță.'),
('Zâmbetul tău e contagios. Lasă-l să circule liber pe holuri.'),
('Ai grijă de tine cu aceeași dăruire cu care ai grijă de alții.'),
('Știința ne arată cum funcționează lumea; bunătatea ne arată de ce merită.'),
('Fiecare colindă cântată e o urare trimisă mai departe.'),
('Nu lăsa agitația sărbătorilor să-ți fure bucuria lor.'),
('Bucuria nu are nevoie de motive mari. Un fulg pe geam e de ajuns.'),
('Fii mândru de echipa din care faci parte. Ea este mândră de tine.'),
('În fiecare om stă ascunsă o poveste frumoasă. Ascult-o azi pe a cuiva.'),
('Un an nou înseamnă 365 de pagini noi. Scrie o carte frumoasă.'),
('Odihnește-te fără vinovăție. Și pământul se odihnește iarna.'),
('Puterea unui gând bun e mai mare decât pare.'),
('Iartă, lasă în urmă și pășește ușor spre anul care vine.'),
('Nicio reacție nu are loc fără energie de activare. Azi, fii tu scânteia.'),
('Fie ca bradul din casa ta să fie înconjurat de râsete și oameni dragi.'),
('Ceea ce dăruiești se întoarce la tine, adesea multiplicat.'),
('Ai dreptul la o zi bună. Revendică-l chiar acum.'),
('Precum o soluție bine echilibrată, găsește-ți și tu armonia azi.'),
('Să ai parte de vești bune, de oameni buni și de clipe senine.'),
('Tradițiile ne leagă de cei dinaintea noastră. Bucură-te de ele.'),
('Spune azi „mulțumesc” mai des decât de obicei. Vei vedea diferența.'),
('Nu toate darurile vin în cutii; unele vin sub formă de prieteni.'),
('Perseverența transformă imposibilul în „încă puțin”.'),
('Fiecare om pe care îl întâlnești poartă o luptă despre care nu știi nimic. Fii blând.'),
('Fie ca Ajunul Crăciunului să te găsească acasă, cu inima plină.'),
('Decembrie este luna în care ne amintim cât de bogați suntem în oameni.'),
('Pune un dor în colindă și o speranță sub brad.'),
('Ziua de azi îți aparține. Fă din ea o amintire frumoasă.'),
('Nu e nevoie de zăpadă ca să simți magia sărbătorilor, doar de un suflet deschis.'),
('Ceea ce construim împreună rămâne mai mult decât orice realizare individuală.'),
('Cu răbdare și cu drag, orice an devine un an bun.'),
('Crăciun fericit! Fie ca pacea, sănătatea și bucuria să-ți umple casa și sufletul.'),
('Fie ca noul an să-ți aducă descoperiri frumoase, în laborator și în viață.'),
('Un mic gest de grijă poate lumina ziua cuiva. Fă-l azi.'),
('Lasă să intre în casă mirosul de brad și de cozonac, și odată cu el, bucuria.'),
('Ai ajuns aproape de finalul anului. Privește înapoi cu drag și înainte cu speranță.'),
('Ești parte dintr-o istorie de excelență. Fii mândru de ea.'),
('Fii lumina pe care ai vrea s-o vezi în lume.'),
('Sărbători fericite! Să ai parte de liniște, iubire și mulți ani frumoși înainte.');