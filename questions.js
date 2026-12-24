// Klausimai. Kiekviena tema: 10 lygių, lygyje du variantai.
// q: klausimas, a: atsakymai (pirmas teisingas), f: faktas.
// qs, as, fs: kaip tą patį ištarti balsu, kai rašyba netinka skaityti garsiai.
const TOPICS = [
 { name: 'Lietuva', art: 'lt', color: '#2f9e5b', levels: [
  [{ q: 'Kuris miestas yra Lietuvos sostinė?', a: ['Vilnius', 'Kaunas', 'Klaipėda', 'Ryga'], f: 'Tarpukariu laikinąja sostine buvo Kaunas. Kauniečiai tai primena iki šiol.' },
   { q: 'Kokia jūra skalauja Lietuvos krantus?', a: ['Baltijos', 'Šiaurės', 'Juodoji', 'Kaspijos'], f: 'Lietuvos pajūris yra vos apie devyniasdešimt kilometrų ilgio.' }],
  [{ q: 'Koks paukštis yra nacionalinis Lietuvos paukštis?', a: ['Baltasis gandras', 'Gulbė nebylė', 'Naminė pelėda', 'Pilkoji varna'], f: 'Gandrų porų Lietuvoje gyvena tankiau nei bet kur kitur pasaulyje.' },
   { q: 'Kuri upė yra ilgiausia Lietuvoje?', a: ['Nemunas', 'Neris', 'Šventoji', 'Venta'], f: 'O ilgiausia upė, tekanti vien Lietuvoje, yra Šventoji.' }],
  [{ q: 'Kuriame mieste veikia Velnių muziejus?', a: ['Kaune', 'Vilniuje', 'Klaipėdoje', 'Šiauliuose'], f: 'Velnius pradėjo rinkti dailininkas Antanas Žmuidzinavičius.' },
   { q: 'Prie kurio miesto stūkso Kryžių kalnas?', a: ['Šiaulių', 'Panevėžio', 'Utenos', 'Alytaus'], f: '1993 metais čia lankėsi popiežius Jonas Paulius II.', fs: 'Tūkstantis devyni šimtai devyniasdešimt trečiais metais čia lankėsi popiežius Jonas Paulius Antrasis.' }],
  [{ q: 'Kuriame ežere stovi Trakų salos pilis?', a: ['Galvės', 'Drūkšių', 'Platelių', 'Tauragno'], f: 'Galvės ežere yra apie dvidešimt salų.' },
   { q: 'Koks ežeras yra didžiausias Lietuvoje?', a: ['Drūkšiai', 'Galvė', 'Plateliai', 'Tauragnas'], f: 'O giliausias yra Tauragnas, daugiau nei šešiasdešimties metrų gylio.' }],
  [{ q: 'Kas 1933 metais lėktuvu „Lituanica“ perskrido Atlantą?', qs: 'Kas tūkstantis devyni šimtai trisdešimt trečiais metais lėktuvu Lituanika perskrido Atlantą?', a: ['Darius ir Girėnas', 'Vaitkus ir Gustaitis', 'Basanavičius ir Kudirka', 'Maironis ir Čiurlionis'], f: 'Iki Kauno jiems buvo likę apie 650 kilometrų.', fs: 'Iki Kauno jiems buvo likę apie šešis šimtus penkiasdešimt kilometrų.' },
   { q: 'Kas sukūrė „Tautišką giesmę“, Lietuvos himną?', a: ['Vincas Kudirka', 'Maironis', 'Jonas Basanavičius', 'Mikalojus Konstantinas Čiurlionis'], f: 'Kudirka parašė ir himno žodžius, ir muziką.' }],
  [{ q: 'Kuriais metais įvyko Žalgirio mūšis?', a: ['1410', '1310', '1510', '1569'], as: ['Tūkstantis keturi šimtai dešimtais', 'Tūkstantis trys šimtai dešimtais', 'Tūkstantis penki šimtai dešimtais', 'Tūkstantis penki šimtai šešiasdešimt devintais'], f: 'Vokiečiai šį mūšį vadina Tanenbergo mūšiu.' },
   { q: 'Kuriais metais Mindaugas karūnuotas Lietuvos karaliumi?', a: ['1253', '1009', '1323', '1410'], as: ['Tūkstantis du šimtai penkiasdešimt trečiais', 'Tūkstantis devintais', 'Tūkstantis trys šimtai dvidešimt trečiais', 'Tūkstantis keturi šimtai dešimtais'], f: 'Todėl liepos šeštąją švenčiame Valstybės dieną.' }],
  [{ q: 'Kuriame mieste 1547 metais išspausdinta pirmoji lietuviška knyga?', qs: 'Kuriame mieste tūkstantis penki šimtai keturiasdešimt septintais metais išspausdinta pirmoji lietuviška knyga?', a: ['Karaliaučiuje', 'Vilniuje', 'Kaune', 'Varšuvoje'], f: 'Tai buvo Martyno Mažvydo katekizmas.' },
   { q: 'Kiek metų truko lietuviškos spaudos draudimas?', a: ['40 metų', '10 metų', '25 metus', '70 metų'], as: ['Keturiasdešimt metų', 'Dešimt metų', 'Dvidešimt penkerius metus', 'Septyniasdešimt metų'], f: 'Knygas per sieną slapta nešė knygnešiai.' }],
  [{ q: 'Kaip vadinasi aukščiausia Lietuvos kalva?', a: ['Aukštojas', 'Juozapinė', 'Kruopinė', 'Medvėgalis'], f: 'Juozapinę Aukštojas lenkia vos keliomis dešimtimis centimetrų.' },
   { q: 'Kur 1009 metais pirmą kartą paminėtas Lietuvos vardas?', qs: 'Kur tūkstantis devintais metais pirmą kartą paminėtas Lietuvos vardas?', a: ['Kvedlinburgo analuose', 'Gedimino laiškuose', 'Livonijos kronikoje', 'Lietuvos Statute'], f: 'Analuose rašoma apie misionieriaus Brunono žūtį.' }],
  [{ q: 'Kaip vadinosi 1883 metais pradėtas leisti tautinio atgimimo laikraštis?', qs: 'Kaip vadinosi tūkstantis aštuoni šimtai aštuoniasdešimt trečiais metais pradėtas leisti tautinio atgimimo laikraštis?', a: ['„Aušra“', '„Varpas“', '„Šviesa“', '„Vienybė“'], f: 'Jo sumanytojas buvo Jonas Basanavičius.' },
   { q: 'Koks architektas perstatė Vilniaus katedrą į klasicistinę?', a: ['Laurynas Gucevičius', 'Jonas Kristupas Glaubicas', 'Antanas Vivulskis', 'Vladimiras Dubeneckis'], f: 'Gucevičius suprojektavo ir Vilniaus rotušę.' }],
  [{ q: 'Prie kurio kaimo prancūzų mokslininkai nustatė Europos geografinį centrą?', a: ['Purnuškių', 'Rumšiškių', 'Merkinės', 'Kernavės'], f: 'Jis yra vos už dvidešimt šešių kilometrų nuo Vilniaus.' },
   { q: 'Kiek signatarų pasirašė Vasario 16-osios aktą?', qs: 'Kiek signatarų pasirašė Vasario šešioliktosios aktą?', a: ['20', '12', '16', '24'], as: ['Dvidešimt', 'Dvylika', 'Šešiolika', 'Dvidešimt keturi'], f: 'Akto originalą 2017 metais Berlyne rado profesorius Liudas Mažylis.', fs: 'Akto originalą du tūkstančiai septynioliktais metais Berlyne rado profesorius Liudas Mažylis.' }]
 ] },
 { name: 'Gyvūnai', art: 'animal', color: '#e4552f', levels: [
  [{ q: 'Kuris gyvūnas turi ilgiausią kaklą?', a: ['Žirafa', 'Strutis', 'Kupranugaris', 'Gulbė'], f: 'Kaklo slankstelių žirafa turi septynis, tiek pat, kiek ir žmogus.' },
   { q: 'Kuris gyvūnas jauniklį nešioja sterblėje?', a: ['Kengūra', 'Zebras', 'Dramblys', 'Lapė'], f: 'Vos gimęs kengūriukas yra pupelės dydžio.' }],
  [{ q: 'Kiek kojų turi voras?', a: ['Aštuonias', 'Šešias', 'Dešimt', 'Dvylika'], f: 'Todėl voras nėra vabzdys. Vabzdžiai turi šešias kojas.' },
   { q: 'Kuris sausumos gyvūnas bėga greičiausiai?', a: ['Gepardas', 'Liūtas', 'Stirna', 'Kiškis'], f: 'Gepardas gali viršyti šimto kilometrų per valandą greitį.' }],
  [{ q: 'Koks gyvūnas yra didžiausias Žemėje?', a: ['Mėlynasis banginis', 'Afrikinis dramblys', 'Kašalotas', 'Banginis ryklys'], f: 'Jis didesnis už bet kurį žinomą dinozaurą, bent jau pagal svorį.' },
   { q: 'Ką beveik visą dieną kramto didžioji panda?', a: ['Bambuką', 'Žuvį', 'Medų', 'Riešutus'], f: 'Valgiui panda skiria iki keturiolikos valandų per dieną. Mano idealas!' }],
  [{ q: 'Kiek širdžių turi aštuonkojis?', a: ['Tris', 'Vieną', 'Dvi', 'Aštuonias'], f: 'O jo kraujas yra mėlynas.' },
   { q: 'Kuris žinduolis iš tikrųjų skraido?', a: ['Šikšnosparnis', 'Voverė skraiduolė', 'Kiaunė', 'Lemūras'], f: 'Voverė skraiduolė tik gražiai sklendžia.' }],
  [{ q: 'Kokios spalvos yra baltojo lokio oda po kailiu?', a: ['Juoda', 'Balta', 'Rožinė', 'Ruda'], f: 'O jo kailio plaukai iš tiesų yra bespalviai.' },
   { q: 'Kuris paukštis moka skristi atbulas?', a: ['Kolibris', 'Kregždė', 'Erelis', 'Gandras'], f: 'Kolibrio širdis gali suplakti daugiau nei tūkstantį kartų per minutę.' }],
  [{ q: 'Kas gimdo jūrų arkliukų jauniklius?', a: ['Patinas', 'Patelė', 'Abu pakaitomis', 'Niekas, jie dygsta'], f: 'Patelė ikrus sudeda į patino maišelį, o toliau jau jo reikalas.' },
   { q: 'Kokios formos yra vombato išmatos?', a: ['Kubelių', 'Rutuliukų', 'Žvaigždučių', 'Spiralių'], f: 'Kubeliai nenurieda, todėl jais patogu žymėti savo teritoriją.' }],
  [{ q: 'Kiek akių turi bitė?', a: ['Penkias', 'Dvi', 'Keturias', 'Aštuonias'], f: 'Dvi didelės yra šonuose, o trys mažytės viršugalvyje.' },
   { q: 'Kurio gyvūno pirštų atspaudai labai panašūs į žmogaus?', a: ['Koalos', 'Meškėno', 'Kengūros', 'Triušio'], f: 'Juos sunku atskirti net pro mikroskopą.' }],
  [{ q: 'Kuris žinduolis deda kiaušinius?', a: ['Ančiasnapis', 'Bebras', 'Šarvuotis', 'Skujuotis'], f: 'Be ančiasnapio, kiaušinius deda tik echidnos.' },
   { q: 'Kuriam gyvūnui ištisa koja gali ataugti visą gyvenimą?', a: ['Aksolotliui', 'Ežiui', 'Krokodilui', 'Vėžliui'], f: 'Aksolotliui gali ataugti net dalis širdies.' }],
  [{ q: 'Kuris jūrų gyvūnas gali iš suaugusio vėl virsti polipu ir pradėti gyvenimą iš naujo?', a: ['Medūza', 'Jūrų žvaigždė', 'Krabas', 'Aštuonkojis'], f: 'Ši rūšis taip ir vadinama, nemirtingoji medūza.' },
   { q: 'Iš kiek kamerų sudarytas karvės skrandis?', a: ['Iš keturių', 'Iš dviejų', 'Iš trijų', 'Iš septynių'], f: 'Jos vadinasi didysis prieskrandis, tinklainis, knygenos ir šliužas.' }],
  [{ q: 'Kuris stuburinis gyvūnas gyvena ilgiausiai?', a: ['Grenlandinis ryklys', 'Dramblinis vėžlys', 'Grenlandinis banginis', 'Papūga ara'], f: 'Mokslininkų vertinimu, jis gali gyventi daugiau nei du šimtus septyniasdešimt metų.' },
   { q: 'Kuris gyvūnas be skafandro išgyveno atvirame kosmose?', a: ['Lėtūnas', 'Tarakonas', 'Skorpionas', 'Dėlė'], f: 'Lėtūnai yra vos matomi, bet ištvėrė dešimt dienų orbitoje.' }]
 ] },
 { name: 'Skoniai', art: 'food', color: '#e0a100', levels: [
  [{ q: 'Kokios spalvos yra lietuviški šaltibarščiai?', a: ['Rožinės', 'Žalios', 'Mėlynos', 'Juodos'], f: 'Vienas vedėjas iš kito kanalo tuo labai didžiuojasi.' },
   { q: 'Kurioje šalyje gimė pica?', a: ['Italijoje', 'Graikijoje', 'Ispanijoje', 'Prancūzijoje'], f: 'Tiksliau, Neapolyje. Su neapoliečiais dėl to geriau nesiginčyti.' }],
  [{ q: 'Iš ko gaminamas humusas?', a: ['Iš avinžirnių', 'Iš bulvių', 'Iš moliūgų', 'Iš ryžių'], f: 'Dar reikia sezamų pastos, citrinos ir česnako.' },
   { q: 'Kas išdžiūvęs tampa razina?', a: ['Vynuogė', 'Slyva', 'Vyšnia', 'Figa'], f: 'Džiovinama slyva išlieka tiesiog džiovinta slyva.' }],
  [{ q: 'Iš ko gaminamas tofu?', a: ['Iš sojų pupelių', 'Iš ožkos pieno', 'Iš kokosų', 'Iš kiaušinių'], f: 'Tofu dar vadinamas sojų varške.' },
   { q: 'Koks prieskonis laikomas brangiausiu pasaulyje?', a: ['Šafranas', 'Vanilė', 'Cinamonas', 'Kardamonas'], f: 'Kilogramui šafrano reikia daugiau nei šimto tūkstančių žiedų.' }],
  [{ q: 'Iš kurios šalies kilęs kruasano pirmtakas?', a: ['Iš Austrijos', 'Iš Prancūzijos', 'Iš Italijos', 'Iš Belgijos'], f: 'Austriškas ragelis vadinasi kipferlis.' },
   { q: 'Kuri šalis vienintelė Europos Sąjungoje gali gaminti sūrį, vadinamą feta?', a: ['Graikija', 'Bulgarija', 'Kipras', 'Danija'], f: 'Danai dėl šio vardo bylinėjosi teisme ir pralaimėjo.' }],
  [{ q: 'Iš ko dažniausiai pagaminta žalia pasta, kurią prie sušių vadina vasabiu?', a: ['Iš krienų', 'Iš špinatų', 'Iš avokadų', 'Iš žaliosios arbatos'], f: 'Tikras vasabis yra brangus ir greitai praranda aštrumą.' },
   { q: 'Kokių spalvų buvo pirmosios auginamos morkos?', a: ['Violetinės ir geltonos', 'Tik oranžinės', 'Raudonos ir mėlynos', 'Žalios ir juodos'], f: 'Oranžinės morkos išpopuliarėjo Nyderlanduose.' }],
  [{ q: 'Kas botanikų akimis yra tikra uoga?', a: ['Bananas', 'Braškė', 'Avietė', 'Gervuogė'], f: 'O braškė botanikams visai ne uoga. Gyvenimas neteisingas.' },
   { q: 'Kuo ypatinga brangi indonezietiška kava „kopi luwak“?', qs: 'Kuo ypatinga brangi indonezietiška kava kopi luvak?', a: ['Jos pupeles pirma suvalgo žvėrelis', 'Ji metus guli jūroje', 'Ją skrudina ant ugnikalnio', 'Ji renkama tik naktį'], f: 'Tas žvėrelis vadinasi civeta. Kaip pupelės iš jo išeina, patys suprantate.' }],
  [{ q: 'Kuriame mieste gimė garsusis Zacherio tortas?', a: ['Vienoje', 'Paryžiuje', 'Budapešte', 'Prahoje'], f: 'Jį sukūrė vos šešiolikos metų mokinys Francas Zacheris.' },
   { q: 'Kurios šalies nacionalinis patiekalas yra hagis?', a: ['Škotijos', 'Airijos', 'Islandijos', 'Norvegijos'], f: 'Tradiciškai jis verdamas avies skrandyje. Skanaus!' }],
  [{ q: 'Kuri šalis užaugina daugiausia kavos?', a: ['Brazilija', 'Kolumbija', 'Vietnamas', 'Etiopija'], f: 'Brazilija užaugina maždaug trečdalį pasaulio kavos.' },
   { q: 'Kurioje šalyje vienam gyventojui tenka daugiausia arbatos?', a: ['Turkijoje', 'Didžiojoje Britanijoje', 'Kinijoje', 'Indijoje'], f: 'Turkai arbatą geria iš mažų tulpės formos stiklinaičių.' }],
  [{ q: 'Kurios šalies mokslininkas atrado umami skonį?', a: ['Japonijos', 'Kinijos', 'Prancūzijos', 'Italijos'], f: 'Chemikas Ikeda jį aptiko jūros dumblių sultinyje.' },
   { q: 'Kurioje šalyje sugalvota Havajų pica su ananasais?', a: ['Kanadoje', 'Havajuose', 'Italijoje', 'Australijoje'], f: 'Ją sugalvojo iš Graikijos atvykęs virėjas. Italai dar pyksta.' }],
  [{ q: 'Kokio augalo vaisius yra vanilės ankštis?', a: ['Orchidėjos', 'Rožės', 'Palmės', 'Lelijos'], f: 'Už Meksikos ribų vanilės žiedus dažniausiai tenka apdulkinti rankomis.' },
   { q: 'Kuris patiekalas pavadintas dailininko vardu?', a: ['Karpačas', 'Tiramisu', 'Lazanija', 'Rizotas'], f: 'Mėsos raudonis priminė Venecijos tapytojo Karpačo paveikslus.' }]
 ] },
 { name: 'Muzika', art: 'music', color: '#a23fb0', levels: [
  [{ q: 'Kiek stygų turi įprasta gitara?', a: ['Šešias', 'Keturias', 'Tris', 'Dešimt'], f: 'O smuikas išsiverčia su keturiomis.' },
   { q: 'Kuris iš šių instrumentų turi klavišus?', a: ['Pianinas', 'Smuikas', 'Būgnas', 'Arfa'], f: 'Pianinas paprastai turi aštuoniasdešimt aštuonis klavišus.' }],
  [{ q: 'Iš kurios šalies kilusi grupė ABBA?', a: ['Iš Švedijos', 'Iš Norvegijos', 'Iš Danijos', 'Iš Suomijos'], f: '„Euroviziją“ jie laimėjo 1974 metais su daina „Waterloo“.', fs: 'Euroviziją jie laimėjo tūkstantis devyni šimtai septyniasdešimt ketvirtais metais su daina Waterloo.' },
   { q: 'Kuriame mieste susikūrė „The Beatles“?', a: ['Liverpulyje', 'Londone', 'Mančesteryje', 'Niujorke'], f: 'Šiandien Liverpulio oro uostas pavadintas Džono Lenono vardu.' }],
  [{ q: 'Kas vadinamas popmuzikos karaliumi?', a: ['Maiklas Džeksonas', 'Elvis Preslis', 'Eltonas Džonas', 'Džordžas Maiklas'], f: 'Jo „Thriller“ yra perkamiausias albumas istorijoje.' },
   { q: 'Kas buvo legendinis grupės „Queen“ vokalistas?', a: ['Fredis Merkuris', 'Mikas Džageris', 'Deividas Bovis', 'Stingas'], f: 'Fredis Merkuris gimė Zanzibare.' }],
  [{ q: 'Kuri grupė sukūrė dainą „Smells Like Teen Spirit“?', a: ['„Nirvana“', '„Metallica“', '„Oasis“', '„Pearl Jam“'], f: 'Dainos pavadinimas kilo nuo dezodoranto.' },
   { q: 'Kas parašė baletą „Gulbių ežeras“?', a: ['Čaikovskis', 'Mocartas', 'Šopenas', 'Štrausas'], f: 'Čaikovskis sukūrė ir kalėdinį „Spragtuką“.' }],
  [{ q: 'Su kokia daina „The Roop“ 2021 metais dalyvavo „Eurovizijoje“?', qs: 'Su kokia daina The Roop du tūkstančiai dvidešimt pirmais metais dalyvavo Eurovizijoje?', a: ['„Discoteque“', '„On Fire“', '„Sentimentai“', '„Luktelk“'], f: 'Finale „The Roop“ užėmė aštuntą vietą.' },
   { q: 'Kuris kompozitorius kūrė net ir apkurtęs?', a: ['Bethovenas', 'Bachas', 'Mocartas', 'Vivaldis'], f: 'Savo Devintosios simfonijos premjeros plojimų jis jau negirdėjo.' }],
  [{ q: 'Kas sukūrė „Keturis metų laikus“?', a: ['Antonijas Vivaldis', 'Johanas Sebastianas Bachas', 'Georgas Frydrichas Hendelis', 'Džuzepė Verdis'], f: 'Vivaldis buvo kunigas, pramintas Raudonuoju, nes buvo rudaplaukis.' },
   { q: 'Kuris lietuvis buvo ir garsus dailininkas, ir kompozitorius?', a: ['Čiurlionis', 'Žmuidzinavičius', 'Maironis', 'Petrauskas'], f: 'Kai kuriuos savo paveikslus jis pavadino sonatomis.' }],
  [{ q: 'Kuris lietuvių liaudies instrumentas turi stygas?', a: ['Kanklės', 'Birbynė', 'Skudučiai', 'Ožragis'], f: 'Suomiai labai panašų instrumentą vadina kantele.' },
   { q: 'Kas yra sutartinės?', a: ['Senovinės daugiabalsės giesmės', 'Vestuviniai pyragai', 'Medinės klumpės', 'Piemenų rageliai'], f: 'Sutartinės įrašytos į UNESCO paveldo sąrašą.', fs: 'Sutartinės įrašytos į Junesko paveldo sąrašą.' }],
  [{ q: 'Iš kurios šalies buvo saksofono išradėjas Adolfas Saksas?', a: ['Iš Belgijos', 'Iš Vokietijos', 'Iš Prancūzijos', 'Iš JAV'], as: ['Iš Belgijos', 'Iš Vokietijos', 'Iš Prancūzijos', 'Iš Amerikos'], f: 'Jo gimtajame Dinano mieste saksofonai stovi net ant tilto.' },
   { q: 'Kiek metų buvo Mocartui, kai jis mirė?', a: ['35 metai', '27 metai', '45 metai', '61 metai'], as: ['Trisdešimt penkeri', 'Dvidešimt septyneri', 'Keturiasdešimt penkeri', 'Šešiasdešimt vieneri'], f: 'Per tą laiką jis spėjo sukurti daugiau nei šešis šimtus kūrinių.' }],
  [{ q: 'Kuriuo instrumentu grojama jo neliečiant?', a: ['Termenvoksu', 'Čelesta', 'Klavesinu', 'Bandonija'], f: 'Muzikantas tik mosuoja rankomis šalia dviejų antenų.' },
   { q: 'Kas parašė operą „Karmen“?', a: ['Žoržas Bizė', 'Džuzepė Verdis', 'Džakomas Pučinis', 'Richardas Vagneris'], f: 'Bizė mirė praėjus vos trims mėnesiams po premjeros.' }],
  [{ q: 'Kiek trunka garsusis Džono Keidžo kūrinys, kuriame niekas negroja?', a: ['4 min. 33 sek.', '1 min.', '2 min. 22 sek.', '10 min. 10 sek.'], as: ['Keturias minutes trisdešimt tris sekundes', 'Vieną minutę', 'Dvi minutes dvidešimt dvi sekundes', 'Dešimt minučių dešimt sekundžių'], f: 'Aš taip ilgai tylėti negalėčiau.' },
   { q: 'Kaip vadinasi pirmoji lietuviška opera, pastatyta 1906 metais?', qs: 'Kaip vadinasi pirmoji lietuviška opera, pastatyta tūkstantis devyni šimtai šeštais metais?', a: ['„Birutė“', '„Pilėnai“', '„Gražina“', '„Jūratė ir Kastytis“'], f: 'Muziką jai parašė Mikas Petrauskas.' }]
 ] }
];
// Atsakymų tvarka pastovi, nes vedėjas juos perskaito įraše. order(raktas)[vieta] = atsakymo numeris
const ORDER = (() => { // teisingi atsakymai po lygiai pasiskirsto tarp A, B, C ir D
 let s = 20261224; const r = n => (s = (s * 1103515245 + 12345) & 0x7fffffff, (s >> 8) % n), mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = r(i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
 const keys = TOPICS.flatMap((t, i) => t.levels.flatMap((l, j) => l.map((_, k) => `${i}-${j}-${k}`))), spots = mix(keys.map((_, i) => i % 4)), out = {};
 keys.forEach((k, i) => { const o = mix([1, 2, 3]); o.splice(spots[i], 0, 0); out[k] = o; }); return out;
})();
if (typeof module !== 'undefined') module.exports = { TOPICS, ORDER };
