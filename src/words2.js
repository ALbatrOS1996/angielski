/* ============================================================
   ROZSZERZENIE SŁOWNICTWA (2026-11) – nowe lekcje B1–C2
   Lekcje trafiają na koniec swojego poziomu (sortowanie na dole pliku).
   ============================================================ */
var UA = window.UA || (window.UA = {});
(function () {
  var cur;
  function L(level, id, name) { cur = id; UA.TOPICS.push({ id: id, name: name, level: level }); }
  function W(ua, pos, pl, forms, sim, ex, exPl) {
    UA.WORDS.push({ ua: ua, pos: pos, pl: pl, forms: forms || '', sim: sim, ex: ex || '', exPl: exPl || '', topic: cur });
  }

  /* ===================== B1 ===================== */
  L('B1', 'b1_home', 'Mieszkanie i wynajem');
  W('landlord', 'n', 'właściciel (wynajmujący)', 'landlady – właścicielka', 'o', 'Our {landlord} lives next door.', 'Nasz właściciel mieszka obok.');
  W('tenant', 'n', 'najemca, lokator', '', 'o', 'The {tenants} complained about the noise.', 'Lokatorzy skarżyli się na hałas.');
  W('rent', 'n', 'czynsz; wynajmować', 'to rent a flat – wynająć mieszkanie', 'p', 'The {rent} is due on the first of the month.', 'Czynsz płaci się pierwszego dnia miesiąca.');
  W('deposit', 'n', 'kaucja; wpłata', '', 'p', 'We paid a {deposit} of two months’ rent.', 'Zapłaciliśmy kaucję w wysokości dwóch czynszów.');
  W('utility bills', 'n', 'rachunki za media', 'BrE też: bills', 'o', 'Are {utility bills} included in the rent?', 'Czy rachunki za media są wliczone w czynsz?');
  W('flatmate', 'n', 'współlokator', 'AmE: roommate', 'o', 'My {flatmate} never does the washing-up.', 'Mój współlokator nigdy nie zmywa.');
  W('to move house', 'phr', 'przeprowadzać się', 'moved house', 'o', 'We {moved house} three times last year.', 'W zeszłym roku przeprowadzaliśmy się trzy razy.');
  W('furnished', 'adj', 'umeblowany', 'unfurnished – nieumeblowany', 'o', 'I’m looking for a {furnished} flat.', 'Szukam umeblowanego mieszkania.');
  W('neighbourhood', 'n', 'okolica, dzielnica', 'AmE: neighborhood', 'o', 'It’s a quiet {neighbourhood} with lots of parks.', 'To spokojna okolica z wieloma parkami.');
  W('central heating', 'n', 'centralne ogrzewanie', '', 'p', 'The old house has no {central heating}.', 'Stary dom nie ma centralnego ogrzewania.');
  W('leak', 'n', 'przeciek, wyciek', 'to leak – przeciekać', 'o', 'There’s a {leak} in the bathroom ceiling.', 'Przecieka sufit w łazience.');
  W('to do up', 'pv', 'odnowić, wyremontować', 'did up · done up', 'o', 'They bought an old cottage and {did} it {up}.', 'Kupili stary domek i go odnowili.');

  L('B1', 'b1_shops', 'Zakupy i usługi');
  W('bargain', 'n', 'okazja (tani zakup)', '', 'o', 'Only £10? That’s a real {bargain}!', 'Tylko 10 funtów? To prawdziwa okazja!');
  W('discount', 'n', 'zniżka, rabat', '', 'p', 'Students get a 10% {discount}.', 'Studenci dostają 10% zniżki.');
  W('to afford', 'v', 'pozwolić sobie (finansowo)', 'can’t afford – nie stać mnie', 'o', 'We can’t {afford} a new car.', 'Nie stać nas na nowy samochód.');
  W('out of stock', 'phr', 'niedostępny, wyprzedany', 'in stock – dostępny', 'o', 'Sorry, this model is {out of stock}.', 'Przykro mi, tego modelu nie ma na stanie.');
  W('checkout', 'n', 'kasa (w sklepie)', 'self-checkout – kasa samoobsługowa', 'o', 'Please pay at the {checkout}.', 'Proszę zapłacić przy kasie.');
  W('trolley', 'n', 'wózek (na zakupy)', 'AmE: cart', 'o', 'Can you push the {trolley}?', 'Możesz pchać wózek?');
  W('loyalty card', 'n', 'karta stałego klienta', '', 'o', 'Do you have a {loyalty card}?', 'Ma pan kartę stałego klienta?');
  W('shop assistant', 'n', 'sprzedawca, ekspedient', 'AmE: sales clerk', 'o', 'Ask the {shop assistant} for help.', 'Poproś sprzedawcę o pomoc.');
  W('to browse', 'v', 'rozglądać się, przeglądać', 'browsed', 'o', 'I’m not buying anything, I’m just {browsing}.', 'Niczego nie kupuję, tylko się rozglądam.');
  W('delivery', 'n', 'dostawa', 'free delivery – darmowa dostawa', 'o', '{Delivery} takes three working days.', 'Dostawa trwa trzy dni robocze.');
  W('to take back', 'pv', 'zwrócić (towar do sklepu)', 'took back · taken back', 'o', 'The shoes were too small, so I {took} them {back}.', 'Buty były za małe, więc je zwróciłem.');
  W('dry cleaner’s', 'n', 'pralnia chemiczna', '', 'o', 'I left my suit at the {dry cleaner’s}.', 'Zostawiłem garnitur w pralni chemicznej.');

  L('B1', 'b1_weather', 'Pogoda i przyroda');
  W('forecast', 'n', 'prognoza', 'weather forecast', 'o', 'The {forecast} says it will rain tomorrow.', 'Prognoza mówi, że jutro będzie padać.');
  W('shower', 'n', 'przelotny deszcz; prysznic', 'scattered showers', 'f', 'There will be {showers} in the afternoon.', 'Po południu będą przelotne opady.');
  W('drizzle', 'n', 'mżawka', 'to drizzle – mżyć', 'o', 'It’s not raining, it’s just {drizzle}.', 'Nie pada, tylko mży.');
  W('fog', 'n', 'mgła', 'foggy – mglisty', 'o', 'Flights were delayed because of thick {fog}.', 'Loty były opóźnione z powodu gęstej mgły.');
  W('thunderstorm', 'n', 'burza z piorunami', 'thunder – grzmot, lightning – błyskawica', 'o', 'A {thunderstorm} hit the city last night.', 'Wczoraj w nocy nad miastem przeszła burza.');
  W('heatwave', 'n', 'fala upałów', '', 'o', 'Europe is facing another {heatwave}.', 'Europa zmaga się z kolejną falą upałów.');
  W('frost', 'n', 'szron; przymrozek', 'frosty – mroźny', 'o', 'There was {frost} on the car this morning.', 'Rano na samochodzie był szron.');
  W('chilly', 'adj', 'chłodny, zimnawy', '', 'o', 'It’s a bit {chilly} – take a jumper.', 'Jest trochę chłodno – weź sweter.');
  W('breeze', 'n', 'wietrzyk, bryza', '', 'p', 'A cool {breeze} came from the sea.', 'Od morza wiał chłodny wietrzyk.');
  W('puddle', 'n', 'kałuża', '', 'o', 'The children jumped in the {puddles}.', 'Dzieci skakały po kałużach.');
  W('to pour', 'v', 'lać (o deszczu); nalewać', 'It’s pouring (with rain).', 'o', 'Take an umbrella – it’s {pouring}!', 'Weź parasol – leje!');
  W('changeable', 'adj', 'zmienny (o pogodzie)', '', 'o', 'British weather is very {changeable}.', 'Brytyjska pogoda jest bardzo zmienna.');

  L('B1', 'b1_jobs', 'Szukanie pracy');
  W('CV', 'n', 'CV, życiorys', 'AmE: résumé', 't', 'Please send your {CV} by Friday.', 'Proszę przesłać CV do piątku.');
  W('cover letter', 'n', 'list motywacyjny', 'BrE też: covering letter', 'o', 'Your {cover letter} should be one page long.', 'List motywacyjny powinien mieć jedną stronę.');
  W('vacancy', 'n', 'wakat, wolne stanowisko; wolny pokój', 'No vacancies – brak wolnych miejsc', 'o', 'There’s a {vacancy} for a history teacher.', 'Jest wolny etat dla nauczyciela historii.');
  W('to hire', 'v', 'zatrudniać; wynajmować', 'hired', 'o', 'The company is {hiring} new staff.', 'Firma zatrudnia nowych pracowników.');
  W('employer', 'n', 'pracodawca', 'employee – pracownik', 'o', 'My {employer} pays for the training.', 'Mój pracodawca płaci za szkolenie.');
  W('full-time', 'adj', 'na pełny etat', 'part-time – na niepełny etat', 'o', 'She has a {full-time} job.', 'Ma pracę na pełny etat.');
  W('part-time', 'adj', 'na niepełny etat, w niepełnym wymiarze', '', 'o', 'He works {part-time} in a café.', 'Pracuje dorywczo w kawiarni.');
  W('probation period', 'n', 'okres próbny', '', 'o', 'The {probation period} lasts three months.', 'Okres próbny trwa trzy miesiące.');
  W('skills', 'n', 'umiejętności', 'soft skills – umiejętności miękkie', 'o', 'What {skills} can you offer?', 'Jakie umiejętności może pan zaoferować?');
  W('qualifications', 'n', 'kwalifikacje; dyplomy', '', 'p', 'You need teaching {qualifications} for this job.', 'Do tej pracy potrzebne są kwalifikacje pedagogiczne.');
  W('to get the sack', 'idm', 'zostać zwolnionym (pot.)', 'to be fired', 'o', 'He {got the sack} for being late.', 'Wyrzucili go z pracy za spóźnienia.');
  W('to be promoted', 'phr', 'awansować', 'promotion – awans', 'o', 'She {was promoted} to head of department.', 'Awansowała na kierowniczkę działu.');

  L('B1', 'b1_routine', 'Czasowniki codzienne');
  W('to wake up', 'pv', 'budzić się', 'woke up · woken up', 'o', 'I {woke up} at five this morning.', 'Obudziłem się dziś o piątej.');
  W('to get dressed', 'phr', 'ubierać się', 'got dressed', 'o', 'Hurry up and {get dressed}!', 'Pospiesz się i ubierz się!');
  W('to hurry up', 'pv', 'pospieszyć się', 'hurried up', 'o', '{Hurry up}, the bus is coming!', 'Pospiesz się, autobus jedzie!');
  W('to tidy up', 'pv', 'posprzątać', 'tidied up', 'o', 'Please {tidy up} your room.', 'Proszę, posprzątaj swój pokój.');
  W('to switch off', 'pv', 'wyłączyć', 'switch on – włączyć', 'o', 'Don’t forget to {switch off} the lights.', 'Nie zapomnij wyłączyć świateł.');
  W('to oversleep', 'v', 'zaspać', 'overslept', 'o', 'I {overslept} and missed the train.', 'Zaspałem i spóźniłem się na pociąg.');
  W('to be running late', 'phr', 'być spóźnionym, nie wyrobić się', '', 'o', 'Sorry, I’m {running late} – see you at ten.', 'Przepraszam, spóźnię się – do zobaczenia o dziesiątej.');
  W('to commute', 'v', 'dojeżdżać (do pracy)', 'commuter – osoba dojeżdżająca', 'o', 'He {commutes} to London every day.', 'Codziennie dojeżdża do Londynu.');
  W('to do the washing-up', 'phr', 'zmywać naczynia', 'AmE: do the dishes', 'o', 'It’s your turn to {do the washing-up}.', 'Twoja kolej na zmywanie.');
  W('to do the shopping', 'phr', 'robić zakupy (spożywcze)', '', 'o', 'I usually {do the shopping} on Saturdays.', 'Zakupy robię zwykle w soboty.');
  W('to catch the bus', 'phr', 'zdążyć na autobus', 'miss the bus – spóźnić się na autobus', 'o', 'I ran to {catch the bus}.', 'Biegłem, żeby zdążyć na autobus.');
  W('to fix', 'v', 'naprawić; ustalić', 'fixed', 'o', 'Can you {fix} my bike?', 'Możesz naprawić mój rower?');

  /* ===================== B2 ===================== */
  L('B2', 'b2_digital', 'Świat cyfrowy');
  W('data protection', 'n', 'ochrona danych', 'GDPR – RODO', 'o', '{Data protection} laws are strict in the EU.', 'Przepisy o ochronie danych w UE są surowe.');
  W('user', 'n', 'użytkownik', 'user-friendly – przyjazny dla użytkownika', 'o', 'The platform has two billion {users}.', 'Platforma ma dwa miliardy użytkowników.');
  W('search engine', 'n', 'wyszukiwarka', '', 'o', 'Type it into a {search engine}.', 'Wpisz to w wyszukiwarkę.');
  W('artificial intelligence', 'n', 'sztuczna inteligencja', 'AI', 'p', '{Artificial intelligence} is changing education.', 'Sztuczna inteligencja zmienia edukację.');
  W('to upload', 'v', 'wgrać, przesłać (do sieci)', 'download – pobrać', 'o', 'She {uploaded} the video to YouTube.', 'Wrzuciła film na YouTube.');
  W('encryption', 'n', 'szyfrowanie', 'to encrypt – szyfrować', 'o', 'End-to-end {encryption} protects your messages.', 'Szyfrowanie end-to-end chroni twoje wiadomości.');
  W('account', 'n', 'konto; relacja, opis', 'to delete an account', 'p', 'I’ve deleted my Facebook {account}.', 'Usunąłem konto na Facebooku.');
  W('cybersecurity', 'n', 'cyberbezpieczeństwo', '', 'p', 'Banks invest heavily in {cybersecurity}.', 'Banki dużo inwestują w cyberbezpieczeństwo.');
  W('to hack', 'v', 'włamać się (do systemu)', 'hacker', 'p', 'Someone {hacked} my email account.', 'Ktoś włamał się na moją skrzynkę.');
  W('social media', 'n', 'media społecznościowe', 'zwykle bez rodzajnika', 'p', 'Teenagers spend hours on {social media}.', 'Nastolatki spędzają godziny w mediach społecznościowych.');
  W('remote work', 'n', 'praca zdalna', 'to work remotely, to work from home', 'o', '{Remote work} became common after 2020.', 'Praca zdalna stała się powszechna po 2020 r.');
  W('to stream', 'v', 'transmitować na żywo; oglądać online', 'streaming service', 'o', 'The concert will be {streamed} live.', 'Koncert będzie transmitowany na żywo.');

  L('B2', 'b2_migration', 'Migracja i tożsamość');
  W('refugee', 'n', 'uchodźca', 'refugee camp – obóz dla uchodźców', 'o', 'Millions of {refugees} fled the war.', 'Miliony uchodźców uciekły przed wojną.');
  W('asylum seeker', 'n', 'osoba ubiegająca się o azyl', 'asylum – azyl', 'o', 'The {asylum seeker} waited two years for a decision.', 'Osoba ubiegająca się o azyl czekała dwa lata na decyzję.');
  W('citizenship', 'n', 'obywatelstwo', 'dual citizenship – podwójne obywatelstwo', 'o', 'She applied for British {citizenship}.', 'Złożyła wniosek o brytyjskie obywatelstwo.');
  W('residence permit', 'n', 'zezwolenie na pobyt', '', 'o', 'He has a {residence permit} for five years.', 'Ma zezwolenie na pobyt na pięć lat.');
  W('homeland', 'n', 'ojczyzna', '', 'o', 'They never returned to their {homeland}.', 'Nigdy nie wrócili do ojczyzny.');
  W('prejudice', 'n', 'uprzedzenie', 'prejudiced – uprzedzony', 'p', 'We must fight {prejudice} against newcomers.', 'Musimy walczyć z uprzedzeniami wobec przybyszów.');
  W('diversity', 'n', 'różnorodność', 'diverse – zróżnicowany', 'p', 'London is famous for its cultural {diversity}.', 'Londyn słynie z różnorodności kulturowej.');
  W('to settle in', 'pv', 'zadomowić się, przywyknąć', 'settled in', 'o', 'It took us a year to {settle in}.', 'Zadomowienie się zajęło nam rok.');
  W('to emigrate', 'v', 'emigrować', 'emigration', 't', 'His grandparents {emigrated} to Canada in 1950.', 'Jego dziadkowie wyemigrowali do Kanady w 1950 r.');
  W('host country', 'n', 'kraj przyjmujący', '', 'o', 'Learning the language of the {host country} is essential.', 'Nauka języka kraju przyjmującego jest kluczowa.');
  W('diaspora', 'n', 'diaspora', '/daɪˈæspərə/', 't', 'The Polish {diaspora} in Chicago is huge.', 'Polska diaspora w Chicago jest ogromna.');
  W('xenophobia', 'n', 'ksenofobia', 'xenophobic', 't', 'The report warns of rising {xenophobia}.', 'Raport ostrzega przed rosnącą ksenofobią.');

  L('B2', 'b2_mind', 'Psychika i samopoczucie');
  W('relief', 'n', 'ulga', 'What a relief! – Co za ulga!', 'o', 'It was a great {relief} to hear the news.', 'Ta wiadomość przyniosła wielką ulgę.');
  W('shame', 'n', 'wstyd; szkoda', 'What a shame! – Jaka szkoda!', 'o', 'He felt deep {shame} for what he had done.', 'Czuł głęboki wstyd za to, co zrobił.');
  W('self-esteem', 'n', 'poczucie własnej wartości', '', 'o', 'Praise can boost children’s {self-esteem}.', 'Pochwały mogą podnieść poczucie wartości dzieci.');
  W('exhausted', 'adj', 'wyczerpany', 'exhausting – wyczerpujący', 'o', 'After the trip I was completely {exhausted}.', 'Po podróży byłem kompletnie wyczerpany.');
  W('patience', 'n', 'cierpliwość', 'patient – cierpliwy; pacjent', 'p', 'Teaching requires a lot of {patience}.', 'Uczenie wymaga dużo cierpliwości.');
  W('to get annoyed', 'phr', 'zdenerwować się, zirytować', 'annoying – irytujący', 'o', 'Don’t {get annoyed} – it was only a joke.', 'Nie denerwuj się – to był tylko żart.');
  W('to worry about', 'v', 'martwić się o', 'Don’t worry!', 'o', 'Parents always {worry about} their children.', 'Rodzice zawsze martwią się o dzieci.');
  W('curiosity', 'n', 'ciekawość', 'curious – ciekawy', 'o', 'Out of {curiosity}, he opened the letter.', 'Z ciekawości otworzył list.');
  W('conscience', 'n', 'sumienie', '/ˈkɒnʃəns/ · guilty conscience – wyrzuty sumienia', 'o', 'I have a clear {conscience}.', 'Mam czyste sumienie.');
  W('calm', 'adj', 'spokojny', 'Keep calm! – Zachowaj spokój!', 'o', 'Stay {calm} and listen to me.', 'Zachowaj spokój i posłuchaj mnie.');
  W('overwhelmed', 'adj', 'przytłoczony', '', 'o', 'I feel {overwhelmed} by all this work.', 'Czuję się przytłoczony całą tą pracą.');
  W('resilient', 'adj', 'odporny (psychicznie), prężny', 'resilience – odporność', 'o', 'Children are often more {resilient} than we think.', 'Dzieci są często bardziej odporne, niż sądzimy.');

  L('B2', 'b2_justice', 'Przestępstwo i wymiar sprawiedliwości');
  W('burglary', 'n', 'włamanie', 'burglar – włamywacz', 'o', 'There has been a {burglary} next door.', 'Obok było włamanie.');
  W('theft', 'n', 'kradzież', 'thief – złodziej', 'o', 'He was arrested for {theft}.', 'Został aresztowany za kradzież.');
  W('suspect', 'n', 'podejrzany', 'to suspect – podejrzewać', 'o', 'The police have arrested a {suspect}.', 'Policja aresztowała podejrzanego.');
  W('witness', 'n', 'świadek', '', 'o', 'Were there any {witnesses}?', 'Czy byli jacyś świadkowie?');
  W('to arrest', 'v', 'aresztować', 'arrested', 't', 'Two men were {arrested} last night.', 'Wczoraj w nocy aresztowano dwóch mężczyzn.');
  W('to charge sb with', 'phr', 'postawić komuś zarzut', 'charged with murder', 'o', 'He was {charged with} fraud.', 'Postawiono mu zarzut oszustwa.');
  W('guilty', 'adj', 'winny', 'not guilty – niewinny', 'o', 'The jury found her {guilty}.', 'Ława przysięgłych uznała ją za winną.');
  W('innocent', 'adj', 'niewinny', 'innocence', 'p', 'Everyone is {innocent} until proven guilty.', 'Każdy jest niewinny, dopóki nie udowodni mu się winy.');
  W('jury', 'n', 'ława przysięgłych', '/ˈdʒʊəri/', 'o', 'The {jury} took two days to reach a verdict.', 'Ława przysięgłych obradowała dwa dni.');
  W('prison', 'n', 'więzienie', 'to go to prison', 'o', 'He spent ten years in {prison}.', 'Spędził dziesięć lat w więzieniu.');
  W('solicitor', 'n', 'radca prawny, adwokat (BrE)', 'barrister – adwokat sądowy', 'o', 'You should talk to a {solicitor}.', 'Powinieneś porozmawiać z prawnikiem.');
  W('to sue', 'v', 'pozwać (do sądu)', 'sued', 'o', 'She {sued} the company for damages.', 'Pozwała firmę o odszkodowanie.');

  L('B2', 'b2_c20', 'Historia XX wieku');
  W('the Great Depression', 'n', 'Wielki Kryzys (1929–1939)', '', 'p', '{The Great Depression} began with the Wall Street Crash.', 'Wielki Kryzys zaczął się od krachu na Wall Street.');
  W('appeasement', 'n', 'polityka ustępstw (wobec Hitlera)', '', 'o', 'Chamberlain’s policy of {appeasement} failed.', 'Polityka ustępstw Chamberlaina zawiodła.');
  W('the Home Front', 'n', 'front wewnętrzny (życie cywilów w czasie wojny)', '', 'o', 'Women played a key role on {the Home Front}.', 'Kobiety odegrały kluczową rolę na froncie wewnętrznym.');
  W('rationing', 'n', 'reglamentacja (kartki)', 'ration book – książeczka kartkowa', 'o', 'In Britain {rationing} lasted until 1954.', 'W Wielkiej Brytanii kartki obowiązywały do 1954 r.');
  W('the Marshall Plan', 'n', 'plan Marshalla (1948)', '', 'p', '{The Marshall Plan} helped rebuild Western Europe.', 'Plan Marshalla pomógł odbudować Europę Zachodnią.');
  W('decolonisation', 'n', 'dekolonizacja', 'AmE: decolonization', 't', '{Decolonisation} changed the map of Africa.', 'Dekolonizacja zmieniła mapę Afryki.');
  W('the Berlin Airlift', 'n', 'most powietrzny do Berlina (1948–49)', '', 'o', '{The Berlin Airlift} supplied the city for almost a year.', 'Most powietrzny zaopatrywał miasto przez prawie rok.');
  W('the Cuban Missile Crisis', 'n', 'kryzys kubański (1962)', '', 'p', 'During {the Cuban Missile Crisis} the world was close to nuclear war.', 'Podczas kryzysu kubańskiego świat był blisko wojny atomowej.');
  W('the space race', 'n', 'wyścig kosmiczny', '', 'o', 'Sputnik started {the space race}.', 'Sputnik rozpoczął wyścig kosmiczny.');
  W('détente', 'n', 'odprężenie (lata 70.)', '/deɪˈtɒnt/', 'p', 'The 1970s were a period of {détente}.', 'Lata 70. były okresem odprężenia.');
  W('the fall of the Berlin Wall', 'n', 'upadek muru berlińskiego (1989)', '', 'p', '{The fall of the Berlin Wall} symbolised the end of communism.', 'Upadek muru berlińskiego symbolizował koniec komunizmu.');
  W('the Troubles', 'n', 'konflikt w Irlandii Północnej (1968–1998)', '', 'o', '{The Troubles} ended with the Good Friday Agreement.', 'Konflikt zakończyło porozumienie wielkopiątkowe.');

  /* ===================== C1 ===================== */
  L('C1', 'c1_military', 'Wojna i wojsko');
  W('armed forces', 'n', 'siły zbrojne', '', 'o', 'The {armed forces} were put on alert.', 'Siły zbrojne postawiono w stan gotowości.');
  W('frontline', 'n', 'linia frontu', 'też: front line', 'o', 'He served on the {frontline} for two years.', 'Służył na linii frontu przez dwa lata.');
  W('ceasefire', 'n', 'zawieszenie broni', '', 'o', 'Both sides agreed to a {ceasefire}.', 'Obie strony zgodziły się na zawieszenie broni.');
  W('to surrender', 'v', 'poddać się, skapitulować', 'unconditional surrender – bezwarunkowa kapitulacja', 'o', 'The garrison {surrendered} after a long siege.', 'Garnizon poddał się po długim oblężeniu.');
  W('prisoner of war', 'n', 'jeniec wojenny', 'POW', 'o', 'He spent four years as a {prisoner of war}.', 'Spędził cztery lata jako jeniec wojenny.');
  W('conscription', 'n', 'pobór, obowiązkowa służba wojskowa', 'AmE: the draft', 'o', 'Britain introduced {conscription} in 1916.', 'Wielka Brytania wprowadziła pobór w 1916 r.');
  W('alliance', 'n', 'sojusz', 'ally – sojusznik', 'p', 'Poland joined the {alliance} in 1999.', 'Polska przystąpiła do sojuszu w 1999 r.');
  W('offensive', 'n', 'ofensywa', 'też adj. – obraźliwy', 'p', 'The spring {offensive} broke through the lines.', 'Wiosenna ofensywa przełamała linie.');
  W('retreat', 'n', 'odwrót; odosobnienie', 'to retreat – wycofywać się', 'o', 'Napoleon’s {retreat} from Moscow was a disaster.', 'Odwrót Napoleona spod Moskwy był katastrofą.');
  W('casualties', 'n', 'straty w ludziach (zabici i ranni)', 'NIE: kazualne', 'f', 'The battle caused heavy {casualties}.', 'Bitwa spowodowała ciężkie straty.');
  W('troops', 'n', 'wojska, oddziały', '', 'o', 'The {troops} were withdrawn in 1993.', 'Wojska wycofano w 1993 r.');
  W('siege', 'n', 'oblężenie', '/siːdʒ/', 'o', 'The {siege} of Leningrad lasted almost 900 days.', 'Oblężenie Leningradu trwało prawie 900 dni.');

  L('C1', 'c1_religion', 'Religia i Kościół');
  W('faith', 'n', 'wiara', 'faithful – wierny', 'o', 'His {faith} gave him strength.', 'Wiara dawała mu siłę.');
  W('clergy', 'n', 'duchowieństwo', 'clergyman – duchowny', 'o', 'The {clergy} kept the parish registers.', 'Duchowieństwo prowadziło księgi parafialne.');
  W('parish', 'n', 'parafia', 'parishioner – parafianin', 'p', 'The village belongs to the {parish} of St Mary.', 'Wieś należy do parafii Mariackiej.');
  W('sermon', 'n', 'kazanie', '', 'o', 'The vicar’s {sermon} lasted an hour.', 'Kazanie pastora trwało godzinę.');
  W('monastery', 'n', 'klasztor (męski)', 'convent / nunnery – klasztor żeński', 'o', 'The {monastery} was founded in the 12th century.', 'Klasztor założono w XII w.');
  W('monk', 'n', 'mnich', 'nun – zakonnica', 'o', 'A {monk} copied the chronicle by hand.', 'Mnich ręcznie przepisał kronikę.');
  W('pilgrimage', 'n', 'pielgrzymka', 'pilgrim – pielgrzym', 'p', 'Chaucer’s pilgrims were on a {pilgrimage} to Canterbury.', 'Pielgrzymi Chaucera zmierzali do Canterbury.');
  W('baptism', 'n', 'chrzest', 'to baptise – chrzcić', 'p', 'The record of his {baptism} survives.', 'Zachował się zapis jego chrztu.');
  W('the Church of England', 'n', 'Kościół anglikański', 'Anglican', 'o', 'The monarch is the head of {the Church of England}.', 'Monarcha jest głową Kościoła anglikańskiego.');
  W('the Dissolution of the Monasteries', 'n', 'kasata klasztorów (Henryk VIII, 1536–1541)', '', 'o', '{The Dissolution of the Monasteries} made Henry VIII rich.', 'Kasata klasztorów wzbogaciła Henryka VIII.');
  W('heresy', 'n', 'herezja', 'heretic – heretyk', 't', 'Jan Hus was burned for {heresy} in 1415.', 'Jan Hus został spalony za herezję w 1415 r.');
  W('saint', 'n', 'święty', 'St – skrót przed imieniem', 'o', 'The church is dedicated to a local {saint}.', 'Kościół jest pod wezwaniem miejscowego świętego.');

  L('C1', 'c1_press', 'Język prasy');
  W('allegedly', 'adv', 'rzekomo', 'alleged – rzekomy', 'o', 'The minister {allegedly} knew nothing about it.', 'Minister rzekomo nic o tym nie wiedział.');
  W('according to', 'f', 'według', '', 'o', '{According to} the police, nobody was hurt.', 'Według policji nikt nie został ranny.');
  W('resignation', 'n', 'rezygnacja, dymisja', 'to resign – ustąpić', 'p', 'The opposition demanded his {resignation}.', 'Opozycja zażądała jego dymisji.');
  W('poll', 'n', 'sondaż; głosowanie', 'opinion poll', 'o', 'A new {poll} puts Labour ahead.', 'Nowy sondaż daje prowadzenie laburzystom.');
  W('negotiations', 'n', 'negocjacje', '', 't', 'The {negotiations} have broken down.', 'Negocjacje zostały zerwane.');
  W('strike', 'n', 'strajk; uderzenie', 'to go on strike – zastrajkować', 'o', 'Rail workers are on {strike} again.', 'Kolejarze znowu strajkują.');
  W('to confirm', 'v', 'potwierdzić', 'confirmation', 'p', 'The palace has {confirmed} the news.', 'Pałac potwierdził tę wiadomość.');
  W('spokesperson', 'n', 'rzecznik, rzeczniczka', 'spokesman / spokeswoman', 'o', 'A government {spokesperson} declined to comment.', 'Rzecznik rządu odmówił komentarza.');
  W('investigation', 'n', 'śledztwo, dochodzenie', 'to investigate', 'o', 'The police have launched an {investigation}.', 'Policja wszczęła śledztwo.');
  W('to leak', 'v', 'ujawnić (przeciek)', 'a leak – przeciek', 'o', 'The document was {leaked} to the press.', 'Dokument wyciekł do prasy.');
  W('to clamp down on', 'pv', 'ukrócić, rozprawić się z', 'clampdown', 'o', 'The government wants to {clamp down on} tax evasion.', 'Rząd chce ukrócić uchylanie się od podatków.');
  W('landslide', 'n', 'miażdżące zwycięstwo (wyborcze); osuwisko', 'landslide victory', 'o', 'Labour won by a {landslide} in 1997.', 'Laburzyści wygrali miażdżąco w 1997 r.');

  L('C1', 'c1_data', 'Opis danych i wykresów');
  W('to soar', 'v', 'gwałtownie wzrosnąć, poszybować', 'soared', 'o', 'Prices {soared} after the war.', 'Ceny poszybowały w górę po wojnie.');
  W('to plummet', 'v', 'gwałtownie spaść, runąć', 'plummeted', 'o', 'The population {plummeted} during the famine.', 'Liczba ludności drastycznie spadła podczas głodu.');
  W('to fluctuate', 'v', 'wahać się, oscylować', 'fluctuation', 'p', 'Grain prices {fluctuated} wildly.', 'Ceny zboża gwałtownie się wahały.');
  W('steady', 'adj', 'stały, równomierny', 'steadily – stopniowo', 'o', 'There was a {steady} rise in literacy.', 'Nastąpił stały wzrost umiejętności czytania.');
  W('to peak', 'v', 'osiągnąć szczyt', 'peak – szczyt', 'o', 'Emigration {peaked} in 1913.', 'Emigracja osiągnęła szczyt w 1913 r.');
  W('to level off', 'pv', 'ustabilizować się', 'levelled off', 'o', 'After 1950 the birth rate {levelled off}.', 'Po 1950 r. przyrost naturalny się ustabilizował.');
  W('a sharp decline', 'phr', 'gwałtowny spadek', 'decline – spadek; to decline – spadać', 'o', 'The table shows {a sharp decline} in exports.', 'Tabela pokazuje gwałtowny spadek eksportu.');
  W('proportion', 'n', 'odsetek, proporcja', 'a large proportion of', 'p', 'A large {proportion} of the peasants could not read.', 'Duży odsetek chłopów nie umiał czytać.');
  W('respectively', 'adv', 'odpowiednio (w tej kolejności)', '', 'o', 'The figures for 1900 and 1910 are 20% and 35% {respectively}.', 'Dane dla 1900 i 1910 r. wynoszą odpowiednio 20% i 35%.');
  W('approximately', 'adv', 'około, w przybliżeniu', 'approx.', 'p', '{Approximately} two million people emigrated.', 'Wyemigrowało około dwóch milionów ludzi.');
  W('to double', 'v', 'podwoić (się)', 'to triple – potroić', 'o', 'The city’s population {doubled} in twenty years.', 'Ludność miasta podwoiła się w ciągu dwudziestu lat.');
  W('a significant increase', 'phr', 'znaczący wzrost', 'increase – wzrost', 'o', 'There was {a significant increase} in wages.', 'Nastąpił znaczący wzrost płac.');

  /* ===================== C2 ===================== */
  L('C2', 'c2_discourse', 'Wtrącenia i niuanse rozmowy');
  W('mind you', 'f', 'zauważ jednak, choć z drugiej strony', '', 'o', 'It’s expensive. {Mind you}, it’s very good.', 'Jest drogie. Choć, trzeba przyznać, bardzo dobre.');
  W('come to think of it', 'phr', 'skoro o tym mowa, teraz jak o tym myślę', '', 'o', '{Come to think of it}, I haven’t seen him for weeks.', 'Teraz jak o tym myślę, nie widziałem go od tygodni.');
  W('as it were', 'f', 'że tak powiem', '', 'o', 'He became, {as it were}, a stranger in his own country.', 'Stał się, że tak powiem, obcym we własnym kraju.');
  W('if anything', 'f', 'jeśli już, to raczej', '', 'o', 'It didn’t help. {If anything}, it made things worse.', 'Nie pomogło. Jeśli już, to raczej pogorszyło sprawę.');
  W('all the same', 'f', 'mimo to, tak czy inaczej', '', 'o', 'I know it’s risky. {All the same}, I’ll try.', 'Wiem, że to ryzykowne. Mimo to spróbuję.');
  W('for what it’s worth', 'phr', 'na ile to coś znaczy, jeśli mogę coś dodać', '', 'o', '{For what it’s worth}, I think you were right.', 'Na ile to coś znaczy – uważam, że miałeś rację.');
  W('to be fair', 'phr', 'uczciwie mówiąc, trzeba przyznać', '', 'o', '{To be fair}, he did apologise.', 'Trzeba przyznać, że przeprosił.');
  W('that said', 'f', 'mimo to, to powiedziawszy', '= having said that', 'o', 'The book is long. {That said}, it’s worth reading.', 'Książka jest długa. Mimo to warto ją przeczytać.');
  W('at any rate', 'f', 'w każdym razie', '', 'o', 'He’ll be here soon – {at any rate} before dinner.', 'Zaraz tu będzie – w każdym razie przed kolacją.');
  W('so much for', 'phr', 'tyle, jeśli chodzi o… (z ironią)', '', 'o', 'It’s raining again. {So much for} the summer!', 'Znowu pada. Tyle było z lata!');
  W('let alone', 'f', 'nie mówiąc już o', '', 'o', 'He can’t read Latin, {let alone} Greek.', 'Nie umie czytać po łacinie, nie mówiąc już o grece.');
  W('as such', 'f', 'jako taki, sam w sobie', '', 'o', 'There is no archive {as such}, just a few boxes.', 'Nie ma archiwum jako takiego, tylko kilka pudeł.');

  L('C2', 'c2_histlex', 'Słownictwo historyka (zaawansowane)');
  W('albeit', 'f', 'choć, aczkolwiek', '/ɔːlˈbiːɪt/', 'o', 'The reform was a success, {albeit} a limited one.', 'Reforma była sukcesem, aczkolwiek ograniczonym.');
  W('erstwhile', 'adj', 'dawny, były', '= former', 'o', 'He met his {erstwhile} enemies at the conference.', 'Na konferencji spotkał dawnych wrogów.');
  W('hegemony', 'n', 'hegemonia', '/hɪˈɡeməni/', 't', 'Prussia sought {hegemony} in Germany.', 'Prusy dążyły do hegemonii w Niemczech.');
  W('rapprochement', 'n', 'zbliżenie (między państwami)', 'z francuskiego', 'o', 'The treaty marked a {rapprochement} between the two states.', 'Traktat oznaczał zbliżenie obu państw.');
  W('fait accompli', 'n', 'fakt dokonany', 'z francuskiego', 'o', 'The annexation was presented as a {fait accompli}.', 'Aneksję przedstawiono jako fakt dokonany.');
  W('realpolitik', 'n', 'realpolitik, polityka realna', 'z niemieckiego', 't', 'Bismarck was a master of {realpolitik}.', 'Bismarck był mistrzem realpolitik.');
  W('bulwark', 'n', 'bastion, przedmurze', 'bulwark of Christendom – przedmurze chrześcijaństwa', 'o', 'Poland saw itself as a {bulwark} against the East.', 'Polska postrzegała się jako przedmurze wobec Wschodu.');
  W('ascendancy', 'n', 'przewaga, dominacja', '', 'o', 'The gentry gained {ascendancy} over the crown.', 'Szlachta uzyskała przewagę nad koroną.');
  W('insurrection', 'n', 'powstanie, insurekcja', 'the Kościuszko Insurrection', 'p', 'The {insurrection} of 1794 was crushed.', 'Insurekcja 1794 r. została stłumiona.');
  W('partition', 'n', 'rozbiór, podział', 'the Partitions of Poland', 'o', 'The third {partition} wiped Poland off the map.', 'Trzeci rozbiór wymazał Polskę z mapy.');
  W('suzerainty', 'n', 'zwierzchnictwo (lenne)', '/ˈsuːzərənti/', 'o', 'Ducal Prussia remained under Polish {suzerainty} until 1657.', 'Prusy Książęce pozostawały pod polskim zwierzchnictwem do 1657 r.');
  W('vassal', 'n', 'wasal, lennik', 'vassal state – państwo wasalne', 'p', 'The duke became a {vassal} of the king.', 'Książę został lennikiem króla.');
})();

/* Nowe lekcje na koniec swojego poziomu; ścieżki tematyczne na sam koniec. */
(function () {
  var R = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 }, t = UA.TOPICS.slice();
  t.sort(function (a, b) { return (R[a.level] || 9) - (R[b.level] || 9); });
  UA.TOPICS.length = 0; Array.prototype.push.apply(UA.TOPICS, t);
})();
