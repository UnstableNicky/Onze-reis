// Onze Dansreis — zelfstandige cursusinhoud, met stabiele lescodes uit v1.
// Bronnenaudit 1 januari 2027: openbare pagina's en videometadata; afspelen niet getest.
export const phases = [
  {id: 0, name: "Oriëntatie", style: "Stijlen"},
  {id: 1, name: "Foundation Reset", style: "Kizomba"},
  {id: 2, name: "Urban Kiz Core", style: "Urban Kiz"},
  {id: 3, name: "Douceur I", style: "Douceur"},
  {id: 4, name: "Konpa I", style: "Konpa"},
  {id: 5, name: "Urban Kiz Technical I", style: "Urban Kiz"}
];

const lesson = (code, title, minutes, goal, theory, leader, follower, practice, mastery, commonMistake, sourceLabel, sourceUrl, videoId, question, options, answer) => ({
  code, phase: Number(code.split(".")[0]), title, minutes, goal, theory, leader, follower,
  practice, mastery, commonMistake, sourceLabel, sourceUrl, videoId,
  quiz: {question, options, answer}
});

export const lessons = [
lesson("0.1", "Stijlen herkennen", 20,
  "Herken verschillende dansintenties zonder ze voor dezelfde dans aan te zien.",
  "Kizomba ontstond in Angola en heeft onder meer nauwe banden met semba. Urban Kiz ontwikkelde zich later in Europa met een eigen bewegingsesthetiek. Douceur benadrukt vaak zachte, subtiele interpretatie binnen de bredere Urban Kiz-scene; benamingen verschillen per school. Konpa is een zelfstandige Haïtiaanse muziek- en danscultuur. Vergelijk ritme, lichaamsgebruik, ruimte en verbinding, niet alleen de figuren.",
  "Observeer per stijl hoe de richting en timing worden voorbereid. Probeer niet dezelfde aangeleerde combinatie in iedere stijl te stoppen.",
  "Let op je eigen groove, het gevoel van ruimte en hoe de uitnodiging tot beweging verschilt. Benoem wat comfortabel voelt, los van het etiket.",
  ["5 min: lees de aanvullende bronnen en bekijk waar beschikbaar voorbeelden; noteer per stijl twee kenmerken.", "5 min: oefen solo een eenvoudige gewichtsverplaatsing met twee verschillende bewegingsintenties.", "7 min: dans samen twee korte passages met andere intenties, zonder moeilijke figuren.", "3 min: bespreek wat hetzelfde bleef en wat veranderde."],
  ["Jullie kunnen de vier stijlen in eigen woorden onderscheiden.", "Jullie noemen minstens twee waarneembare kenmerken per gekozen voorbeeld.", "Jullie verwarren Konpa niet met een Kizomba-variant."],
  "Alleen op de muziek afgaan. Kijk ook naar wat de dansers lichamelijk doen; stijlen kunnen overlappen.",
  "Kizomba & Urban Kiz — Kizomba Classes", "https://kizombaclasses.thinkific.com/pages/about-kizomba", null,
  "Welke uitspraak is het nauwkeurigst?", ["Konpa is een subvorm van Urban Kiz.", "Stijlen verschillen alleen in tempo.", "Konpa heeft een zelfstandige Haïtiaanse traditie."], 2),

lesson("0.2", "Urban Kiz begrijpen", 20,
  "Begrijp het onderscheid tussen een technisch principe en een vaste combinatie.",
  "Urban Kiz maakt vaak gebruik van lineaire beweging, nauwkeurige richtingswissels, ritmische variaties en gecontroleerde stops. De vorm draagt de intentie: een verandering van richting moet door de partner te herkennen zijn voordat de stap plaatsvindt. Een figuur is een mogelijke toepassing; de onderliggende principes blijven bruikbaar in andere combinaties.",
  "Bereid een richting voor met je eigen verplaatsing en afstemming op de partner. Geef voldoende tijd; gebruik de armen niet om iemand in positie te zetten.",
  "Blijf beschikbaar voor nieuwe richting en timing. Maak de huidige gewichtsverplaatsing af en laat de volgende impuls bepalen wat je doet.",
  ["4 min: lees de theorie en benoem drie principes en één figuur die jullie kennen.", "5 min: oefen solo stappen en stops in een kleine ruimte.", "7 min: leid samen wandelen, een richtingswissel of stop in onvoorspelbare maar rustige volgorde.", "4 min: verwerk dezelfde elementen in vrij dansen."],
  ["De partner hoeft de keuze niet vooraf te kennen.", "Richtingswissels en stops blijven herkenbaar zonder extra armkracht.", "Dezelfde principes werken in verschillende volgordes."],
  "Een patroon sneller uitvoeren om technisch over te komen; vertraag totdat de partner de richting kan volgen.",
  "The Kiz Lab — History of Urban Kiz", "https://www.thekizlab.com/history-of-urban-kiz", null,
  "Wat is een technisch principe?", ["Een algemeen bruikbaar bewegingsmechanisme.", "De exacte volgorde van een choreografie.", "Een moeilijke figuur met een lange naam."], 0),

lesson("0.3", "Douceur versus Konpa", 20,
  "Ervaar verschillen tussen zachte interpretatie en Konpa-groove, met respect voor hun eigen context.",
  "Douceur wordt vaak gekenmerkt door compacte, zachte bewegingen en aandacht voor vertraging, aanraking en muzikale textuur. Konpa gebruikt een doorgaande ritmische groove binnen een eigen Haïtiaanse traditie, met lichaamsbeweging die per stijl en danser kan variëren. Beide bieden ruimte voor expressie; klein bewegen is niet automatisch Douceur en heupbeweging is niet automatisch Konpa.",
  "Kies voor Douceur een kleine verplaatsing, met ruimte om te reageren. Houd in de Konpa-oefening de ritmische basis herkenbaar zonder heupen van de ander te sturen.",
  "Houd je balans vast en kies een passende bewegingsgrootte. Maak het verschil niet groter dan prettig voelt; laat je eigen groove ontstaan.",
  ["5 min: vergelijk de bronnen en de uitleg in fase 4; gebruik de beschrijvingen als de video niet speelt.", "5 min: oefen solo één compacte verplaatsing en één doorgaande groove.", "7 min: dans per intentie enkele rustige minuten.", "3 min: vergelijk jullie ritmisch gevoel en comfort."],
  ["Jullie kunnen minstens twee verschillen in bewegingskwaliteit benoemen.", "Jullie veranderen het karakter zonder druk of overdreven heupbeweging.", "De ritmische basis blijft in beide oefeningen herkenbaar."],
  "Een zelfgekozen label baseren op één bewegingskenmerk. Let op de samenhang van muziek, groove en verbinding.",
  "Laurent Yìshù — 3 Douceur moves", "https://www.youtube.com/watch?v=ASi27ti7j5w", "ASi27ti7j5w",
  "Wat vergelijken we vooral?", ["Alleen de snelheid van de muziek.", "De groove, bewegingskwaliteit en verbinding.", "Welk paar de meeste figuren kent."], 1),

lesson("1.1", "Axis, balans & weight transfer", 25,
  "Maak volledige, gecontroleerde gewichtsverplaatsingen zichtbaar en voelbaar.",
  "Je rotatieas is een denkbeeldige lijn waar je omheen kunt draaien. Balans hangt samen met de positie van je zwaartepunt en je steunvlak. Bij een volledige transfer draagt de nieuwe steunvoet voldoende gewicht om de andere voet vrij te maken. Een tussenpositie is niet per se verkeerd, maar mag niet onbedoeld ontstaan wanneer je een vrije voet nodig hebt.",
  "Verplaats eerst je eigen gewicht en observeer of je partner klaar is voor de volgende actie. Maak de beweging klein zodat een gemiste transfer makkelijk te herstellen is.",
  "Controleer na iedere transfer of je vrije voet werkelijk kan bewegen zonder afzetten of een herstelstap. Blijf op eigen benen staan; leun niet in het frame.",
  ["5 min: verplaats solo rustig gewicht voor/achter en zijwaarts; til daarna de vrije voet kort op.", "5 min: herhaal met wisselende timing, met ontspannen knieën.", "8 min: oefen samen acht rustige transfers in willekeurige richting; pauzeer na elke transfer.", "5 min: wandel samen op rustige muziek.", "2 min: benoem samen jullie duidelijkste transfer."],
  ["Jullie maken acht transfers zonder armsturing of herstelstap.", "Beiden kunnen op verzoek de onbelaste voet kort vrijmaken.", "De partner voelt wanneer een transfer is afgerond."],
  "Al aan de volgende stap beginnen terwijl het gewicht nog onduidelijk verdeeld is. Eindig de huidige beweging; maak de volgende pas pas daarna.",
  "Albir Rojas & Natalia — Star Balance", "https://kiz.dance/freetrainingpreview1", null,
  "Waarom controleren we de vrije voet?", ["Om te testen of de transfer af is.", "Om zo hoog mogelijk te kunnen schoppen.", "Omdat je altijd op één voet moet blijven staan."], 0),

lesson("1.2", "Houding, frame & startpositie", 25,
  "Bouw een stabiele verbinding die beweegt zonder te trekken, drukken of verstijven.",
  "Een frame is geen rigide constructie maar een werkbare relatie tussen houding, afstand en contact. Een neutrale, comfortabele houding maakt kleine veranderingen voelbaar. Open en gesloten posities stellen verschillende eisen aan ruimte; de vorm moet zich aanpassen aan beide dansers.",
  "Nodig een andere afstand uit en wacht op een reactie; houd schouders en handen ontspannen. Controleer of je eigen beweging de richting al duidelijk maakt.",
  "Houd je eigen houding in plaats van jezelf in een positie te laten zetten. Geef aan wanneer afstand of druk onprettig is; blijf responsief zonder slap te worden.",
  ["5 min: controleer solo stand, rustige schouders en beweeglijke knieën.", "5 min: vind samen een comfortabele open positie en bespreek contactdruk.", "8 min: wissel langzaam tussen iets dichterbij en verder weg, telkens met wederzijdse afstemming.", "5 min: wandel in beide vormen met eenvoudige richtingen.", "2 min: beoordeel comfort en duidelijkheid afzonderlijk."],
  ["Beiden ervaren de contactdruk als prettig.", "De richting is herkenbaar zonder trekken of duwen.", "Positiewisselingen vragen geen plotselinge houdingscorrectie."],
  "Een stevig frame verwarren met gespannen armen. Verminder de druk en test of de uitnodiging nog verstaanbaar is.",
  "Messina Dance — Connection, Hold & Frame", "https://www.youtube.com/watch?v=Ar-1m55XsyQ", "Ar-1m55XsyQ",
  "Wat is het doel van een frame?", ["De ander stevig op zijn plaats houden.", "Informatie uitwisselen met comfort en stabiliteit.", "De armen zo strak mogelijk houden."], 1),

lesson("1.3", "Lead & Follow zonder ruis", 25,
  "Maak richting, begin en einde van een actie begrijpelijk zonder dat het patroon wordt afgesproken.",
  "Leiden is een uitnodiging tot beweging, volgen is een actieve interpretatie en reactie. De kwaliteit hangt onder meer af van timing, afstemming, comfortabele verbinding en het herkennen van de huidige steunvoet. Een duidelijk signaal is niet hetzelfde als een krachtig signaal.",
  "Kies slechts één verandering per keer. Wacht tot de aangeboden beweging is opgepakt voordat je een nieuwe richting kiest. Onderbreek de oefening bij onduidelijkheid.",
  "Voorspel de volgorde niet. Blijf actief in balans, laat de informatie binnenkomen en meld welke verandering je niet goed kon herkennen.",
  ["5 min: bespreek een duidelijk start- en stopsignaal.", "5 min: oefen samen alleen starten en stoppen met ruime pauzes.", "8 min: kies willekeurig voor/achter/zij of stop; de volger kent het patroon niet.", "5 min: gebruik de keuzes in een langzaam nummer of op een rustige telling.", "2 min: benoem één heldere en één onduidelijke uitnodiging."],
  ["De volger kan minstens vijf opeenvolgende eenvoudige keuzes volgen zonder voorkennis.", "De leider hoeft niet meer armkracht te gebruiken bij een nieuwe richting.", "Jullie kunnen aangeven welk signaal duidelijk of onduidelijk was."],
  "Een fout bij de ander leggen. Herhaal langzamer en onderzoek samen of de uitnodiging, timing of balans het verschil maakte.",
  "Paula & Ricardo ALC — How to Lead & Follow", "https://paularicardoalc.com/kizomba-leading-following/", null,
  "Waardoor wordt een lead duidelijk?", ["Door altijd meer kracht te gebruiken.", "Door de volgorde vooraf te verklappen.", "Door herkenbare timing, richting en afstemming."], 2),

lesson("1.4", "Saída en openen/sluiten", 25,
  "Pas één bekende saída-variant toe met herkenbare entree en terugkeer naar de basis.",
  "Saída betekent uitgaan of uitstap en wordt binnen Kizomba gebruikt voor bewegingsvarianten die de positie of het pad van partners veranderen. De precieze stappen verschillen per variant en school. Analyseer de door jullie gekozen variant: uitgangspositie, steunvoeten, beschikbare ruimte, verandering van pad en terugkeer. De stijl en het ritme moeten behouden blijven.",
  "Kies eerst een bekende basisvariant en bespreek de paden van beide partners. Bereid de ruimte voor; geef de uitgang niet met de armen aan.",
  "Blijf de actuele uitnodiging volgen en let op eigen steunvoet en pad. Maak een zijwaartse stap niet groter dan nodig; keer pas terug op een herkenbare uitnodiging.",
  ["5 min: kies de open saída uit de bron of een bekende variant; benoem samen entree, kern en exit.", "5 min: loop ieder afzonderlijk het eigen pad.", "8 min: oefen de variant samen langzaam; stop zo nodig bij de positieovergang.", "5 min: verwerk de bekende variant vanuit twee momenten van vrij dansen.", "2 min: bespreek op welk moment de overgang merkbaar was."],
  ["De variant is herkenbaar zonder aankondiging tijdens het dansen.", "De beschikbare ruimte is voldoende en de eigen balans blijft intact.", "Jullie keren terug naar een vertrouwde basis zonder haast."],
  "Alleen eigen passen onthouden. Controleer ook waar de partner ruimte en gewicht nodig heeft.",
  "Armand & Lavinia — Open Saida", "https://www.youtube.com/watch?v=kBtbqZ8lXys", "kBtbqZ8lXys",
  "Wat moet je bij een saída analyseren?", ["Alleen de passen van de leider.", "Entree, gewichtsverdeling, beide paden en exit.", "Vooral de grootst mogelijke verplaatsing."], 1),

lesson("1.5", "Pivots, balans & counterbalance", 25,
  "Oefen gecontroleerde rotatie en begrijp wanneer wederzijdse balans nodig is.",
  "Een pivot is een rotatie waarbij een voet of steun naar gelang de techniek de draai toelaat. Ontwijk gedwongen verdraaiing van een belast gewricht: maak de richting klein en laat de voet meebewegen waar nodig. Counterbalance is een afgesproken wederzijdse balansrelatie die andere eisen stelt dan onafhankelijke balans. Oefen deze alleen in een bekende, comfortabele variant; het is geen doel om aan elkaar te hangen.",
  "Begin met een kleine, herkenbare draai-uitnodiging en zorg voor voldoende plaats. Forceer geen bovenlichaam of knie; sla counterbalance over wanneer jullie er geen ervaren instructie voor hebben.",
  "Houd je as boven de steun en laat je voet de beweging toelaten. Als de draai onprettig voelt, stop je en zet veilig een voet neer.",
  ["5 min: oefen solo kleine kwartdraai-varianten met vrije voetplaatsing.", "5 min: herhaal naar beide kanten zonder snelheid.", "8 min: oefen samen een kleine richtingsverandering vanuit een vertrouwde positie.", "5 min: verwerk de rotatie langzaam in wandelen; counterbalance uitsluitend na adequate instructie.", "2 min: bespreek stabiliteit en comfort."],
  ["De rotaties zijn pijnvrij en stabiel.", "Beiden kunnen de draai beëindigen zonder hun partner op te vangen.", "Jullie onderscheiden eigen balans en counterbalance in eigen woorden."],
  "Een voet vast op de vloer houden terwijl het lichaam geforceerd draait. Verklein, laat de voet meebewegen en kies stabiliteit.",
  "Chris Da White — Urban Kiz: crosses, pivot & slide", "https://www.dailymotion.com/video/xbp2wla", null,
  "Wat heeft prioriteit bij een pivot?", ["Een zo groot mogelijke draai.", "Een snel tempo.", "Comfortabele, gecontroleerde rotatie en balans."], 2),

lesson("2.1", "Diagonal Step", 25,
  "Breng een diagonale verplaatsing over zonder het frame te forceren.",
  "Een diagonale verplaatsing combineert richtingscomponenten: je beweegt niet uitsluitend recht voor/achter of zijwaarts. De benodigde informatie komt vóór of tijdens de voorbereiding van de stap, niet pas wanneer de partner al onderweg is. De exacte geometrie hangt af van de gekozen Urban Kiz-variant en de oriëntatie van beide partners.",
  "Bekijk beide paden van de gekozen variant. Leid eerst een kleine diagonale richting; respecteer waar de volger gewicht en ruimte heeft.",
  "Volg de richting en breng gewicht pas over wanneer je een veilige landingsplek hebt. Houd je eigen as en verklein indien nodig.",
  ["5 min: loop de twee diagonale richtingen solo in een vrij vierkant op de vloer.", "5 min: analyseer de diagonale richting van het verwante voorbeeld, of loop samen jullie eenvoudige diagonaal.", "8 min: oefen de diagonaal in beide richtingen, afgewisseld met rechtdoor.", "5 min: voeg twee verschillende rustige entrees of exits toe.", "2 min: beoordeel duidelijkheid en ruimte."],
  ["Beiden onderscheiden diagonaal van rechtdoor.", "De volger blijft op eigen balans.", "De variant lukt vanuit twee gekozen starts."],
  "De gewenste diagonaal met de armen afdwingen. Werk vanuit de eigen voorbereiding en verklein de richting.",
  "Armand & Lavinia — Virgula + Retrocesso", "https://www.youtube.com/watch?v=rIfESRhAd2Q", "rIfESRhAd2Q",
  "Wanneer moet de diagonale richting herkenbaar worden?", ["Bij de voorbereiding van de stap.", "Pas wanneer de volger al een rechte stap maakt.", "Uitsluitend bij het beëindigen."], 0),

lesson("2.2", "Around the World — rotatieprincipes", 30,
  "Begrijp een compact cirkelvormig partnerpad en keer stabiel terug naar de basis.",
  "Around the World is een benaming die per dansschool verschillende rotatiecombinaties kan aanduiden. Deze oefening behandelt het algemene rotatieprincipe, niet een specifieke Around the World-figuur. Onderscheid het relatieve partnerpad van de eigen draai. Een goede rotatie vereist een stabiele steun, voldoende ruimte en terughoudendheid met trekken of versnellen. Snelheid is een gevolg van controle, geen vervanging ervoor.",
  "Markeer eerst een klein cirkelvormig pad, de gewichtsmomenten en de terugkeer naar de basis. Stop of verklein zodra je de positie van de partner niet betrouwbaar kunt volgen.",
  "Houd je eigen steun stabiel, volg de actuele draaiactie en versnel niet op basis van het verwacht patroon. Meld direct als de rotatie te snel of onprettig voelt.",
  ["6 min: markeer twee startposities en teken een klein cirkelvormig pad om elkaar heen.", "6 min: wandel solo over een kwartcirkel, in beide richtingen.", "10 min: loop samen enkele kleine stappen langs een kwartcirkel; pauzeer na iedere transfer.", "6 min: oefen de overgang van de basis naar het cirkelpad en terug; houd de stappen klein.", "2 min: bespreek welke deelbeweging het meest betrouwbaar is."],
  ["De rotatie is comfortabel en blijft compact.", "De exit is duidelijk en vereist geen ongeplande herstelstap.", "Jullie kunnen het rotatieprincipe in eigen woorden beschrijven."],
  "De hele combinatie ineens uitvoeren zonder de steunmomenten te begrijpen. Isoleer de overgang die nog niet stabiel is.",
  "Geen specifieke openbare tutorial geverifieerd", null, null,
  "Wat is de beste eerste aanpak?", ["De volledige combinatie op hoog tempo proberen.", "Eén variant analyseren in deelbewegingen.", "Alle varianten tegelijk leren."], 1),

lesson("2.3", "Position changes", 25,
  "Verander de relatieve positie van partners zonder stilvallen, slepen of ongewenst contact.",
  "Partners kunnen tegenover elkaar, meer haaks of tijdelijk in dezelfde richting staan. Elke relatie verandert het pad, de beschikbare ruimte en de gebruikte verbinding. Een positiewisseling is een bewegingsopdracht, geen verplicht eindplaatje: de overgang telt minstens zo zwaar als de uiteindelijke plaats.",
  "Maak de overgang mogelijk door ruimte in te nemen of vrij te geven en je eigen positie aan te passen. Laat de partner een eigen stabiel pad nemen.",
  "Volg de aangeboden route terwijl je controle houdt over je eigen stappen. Als een positie onduidelijk of onaangenaam is, ga dan terug naar een vertrouwde verbinding.",
  ["5 min: teken of loop twee mogelijke posities met ruime afstand.", "5 min: oefen solo de overgangspaden.", "8 min: wissel samen langzaam tussen twee bekende posities.", "5 min: gebruik een positiewisseling als onderdeel van wandelen, zonder extra technische figuren.", "2 min: beoordeel overgang en comfort."],
  ["De overgang verloopt zonder dat één van jullie wordt weggeduwd.", "Beiden weten hoe veilig terug te keren naar de basis.", "Jullie kunnen de positie aanpassen zonder de ritmische relatie te verliezen."],
  "Het eindbeeld willen bereiken via armsturing. Kies eerst een pad dat voor beide lichamen beschikbaar is.",
  "Online UrbanKiz School — Positiewisselingen en improvisatie", "https://onlineurbankizschool.com/article-02/", null,
  "Waarop beoordelen we positiewisselingen vooral?", ["Op hoe groot de afstand wordt.", "Op hoe indrukwekkend de eindpositie is.", "Op ruimte, verbinding en het verloop van de overgang."], 2),

lesson("2.4", "Footwork & taps", 25,
  "Voeg individueel voetenwerk toe terwijl het partnercontact begrijpelijk blijft.",
  "Een tap is een korte aanraking van de vloer die, afhankelijk van het patroon, geen volledige gewichtsverplaatsing hoeft te betekenen. Onderscheid dus plaatsing en gewicht. Ritmische versiering in het voetenwerk mag de partner niet per ongeluk uitnodigen tot een andere gezamenlijke actie; precisie en controle zijn belangrijker dan drukte.",
  "Houd de informatie naar de partner voorspelbaar terwijl je met een vrije voet een kleine versiering toepast. Maak duidelijk wanneer een actie juist wél gezamenlijk bedoeld is.",
  "Bewaak je steunvoet en voeg alleen versiering toe als de uitnodiging en ruimte dit toelaten. Blijf beschikbaar voor verandering van timing.",
  ["5 min: oefen solo gewone stappen en taps; benoem telkens waar het gewicht blijft.", "5 min: herhaal twee eenvoudige ritmische variaties.", "8 min: één partner experimenteert met een tap terwijl de ander de rustige basis houdt; wissel.", "5 min: combineer in een vrij dansfragment en keer terug naar wandelen.", "2 min: bespreek welk voetenwerk de verbinding intact liet."],
  ["Een onbelaste tap is herkenbaar van een transfer.", "Jullie behouden ieder de basisritmiek tijdens eenvoudige versiering.", "Jullie keren terug naar de basis zonder timingverlies."],
  "Een tap onbedoeld als stap uitvoeren. Controleer de steunvoet vóór en na de beweging.",
  "Chris Da White — Footwork & Touch", "https://www.dailymotion.com/video/xc6nnpm", null,
  "Wat is het verschil tussen een tap en een gewone stap met transfer?", ["Een tap hoeft geen volledige transfer te bevatten.", "Een tap moet altijd op de tenen.", "Een tap is altijd een extra snelle stap."], 0),

lesson("2.5", "Urban-Kiz Lab", 30,
  "Improviseer met de bekende Urban Kiz-bouwstenen en herstel ontspannen wanneer iets niet lukt.",
  "Improvisatie betekent hier keuzes maken uit bekende principes: richting, positie, rotatie, transfer en ritme. Dezelfde bouwsteen kan vanuit verschillende contexten worden gebruikt. De toets is niet hoeveel verschillende figuren jullie kennen, maar of een combinatie logisch, comfortabel en duidelijk voortvloeit uit de actuele situatie.",
  "Kies een nieuw vervolg op basis van steunvoet, plaats, partnerrespons en muziek. Vermijd het uit het hoofd afwerken van een lange combinatie.",
  "Blijf luisteren naar de actuele beweging. Wanneer een keuze mist, zoek samen een bekende basis in plaats van er met een voorspelling doorheen te dansen.",
  ["5 min: kies samen vier eerder geoefende bouwstenen.", "5 min: oefen drie korte overgangen tussen die bouwstenen.", "15 min: improviseer per ronde met maar twee bouwstenen; verander de combinatie iedere ronde.", "3 min: dans één vrij fragment met ruimte voor pauzes.", "2 min: kies één overgang voor het repertoire."],
  ["Jullie vinden vijf verschillende korte reeksen zonder vaste choreografie.", "Een gemiste actie leidt tot een rustige terugkeer naar de basis.", "Beiden kunnen benoemen waarom één overgang goed werkt."],
  "Nieuwe figuren blijven toevoegen in plaats van oude verbindingen beheersen. Verminder het aantal bouwstenen en varieer de overgangen.",
  "Online UrbanKiz School — Positiewisselingen en improvisatie", "https://onlineurbankizschool.com/article-02/", null,
  "Wanneer is improvisatie in deze oefening geslaagd?", ["Als elke combinatie langer is dan de vorige.", "Als de keuzes uit de situatie voortvloeien en te volgen zijn.", "Als de volger het volledige patroon onthoudt."], 1),

lesson("3.1", "Douceur: wat gebeurt er?", 20,
  "Dans met weinig verplaatsing en aandacht voor zachte, wederzijdse verbinding.",
  "Douceur is geen verplicht patroon en geen universeel afgebakende techniek. In veel Douceur-trainingen staan zachtheid, compacte gewichtsverplaatsing en ruimte voor subtiele muzikale interpretatie centraal. Intensiteit van verbinding en tempo zijn afzonderlijke kenmerken: langzaam dansen vraagt nog steeds heldere timing.",
  "Gebruik een kleine, begrijpelijke uitnodiging en laat ruimte voor antwoord. Maak niet automatisch een nieuwe stap zodra de ander klaar lijkt.",
  "Volg ook kleine veranderingen zonder ze onnodig te vergroten. Houd je eigen balans en kies een afstand en beweging die voor jou prettig zijn.",
  ["5 min: observeer de demonstratie indien beschikbaar; kies anders een kleine rustige gewichtsverplaatsing uit de theorie.", "4 min: oefen solo een kleine gewichtsverplaatsing met lange pauze.", "8 min: dans een langzaam fragment met alleen gewicht, eenvoudige richting en rust.", "3 min: benoem ieder één moment van fijne verbinding."],
  ["Jullie kunnen rustig een fragment dansen zonder veel figuren.", "Kleine uitnodigingen leiden niet tot extra armkracht.", "Beiden ervaren de afstand en de beweging als comfortabel."],
  "Zachtheid verwarren met passiviteit. Blijf duidelijk en responsief, ook als de beweging heel klein is.",
  "Laurent Yìshù — 3 Douceur moves", "https://www.youtube.com/watch?v=ASi27ti7j5w", "ASi27ti7j5w",
  "Wat blijft nodig bij een kleine beweging?", ["Grote armgebaren.", "Een vaste choreografie.", "Duidelijke timing en respons."], 2),

lesson("3.2", "Connection Energy", 25,
  "Varieer hoe een uitnodiging voelt, zonder de ander harder vast te houden.",
  "De gevoelde energie van een beweging kan veranderen door je intentie, voorbereiding, snelheid, continuïteit en de kwaliteit van contact. Zacht betekent niet onduidelijk, sterk betekent niet duwen. 'Energie' is een bruikbare belevingsbeschrijving, geen exacte maat voor een lichamelijke kracht.",
  "Probeer variaties in vloeiendheid en timing in plaats van grip. Vraag na ieder fragment wat je partner waarnam; stel je bedoeling bij op basis van de reactie.",
  "Let op het verschil tussen een duidelijker tijdsverloop en meer contactdruk. Beschrijf je gewaarwording zonder te hoeven raden welke optie vooraf bedoeld was.",
  ["5 min: spreek een comfortabele neutrale verbinding af.", "5 min: oefen één gewichtsactie met een geleidelijke en een compactere voorbereiding.", "8 min: herhaal in willekeurige volgorde; de volger beschrijft achteraf het gevoel.", "5 min: verwerk beide kwaliteiten in een langzaam nummer.", "2 min: kies samen een prettige contactintensiteit."],
  ["De variaties blijven herkenbaar zonder harder te knijpen.", "Beiden kunnen het gevoelde verschil beschrijven.", "De gekozen intensiteit is wederzijds comfortabel."],
  "Meer energie vertalen naar duwen of trekken. Verander eerst tempo of verloop van je eigen beweging.",
  "Richard Powers — Connection (Stanford Social Dance)", "https://socialdance.stanford.edu/syllabi/connection.htm", null,
  "Hoe verander je de bewegingskwaliteit zonder extra druk?", ["Door timing en bewegingsverloop te variëren.", "Door harder vast te houden.", "Door de partner te dwingen een grotere stap te maken."], 0),

lesson("3.3", "Micro-movement & isolations", 25,
  "Maak kleine lichaamsbewegingen gecontroleerd zonder onbedoelde signalen of verlies van balans.",
  "Een isolatie is het relatief onafhankelijk bewegen van een lichaamsdeel binnen de mogelijkheden van je lichaam. Een kleine beweging van borstkas of bekken kan muzikale expressie geven, maar hoeft geen gezamenlijke leidingsimpuls te zijn. Dissociatie is de praktische vaardigheid om delen van het lichaam verschillend te laten bewegen; geen deel hoeft geforceerd te worden.",
  "Bewaak je eigen stand en laat ruimte voor de expressie van de partner. Introduceer geen borst- of bekkenbeweging met druk op de ander.",
  "Ontwikkel kleine, comfortabele isolaties vanuit een stabiele steun; verklein als je balans of verbinding verandert. Laat je eigen expressie bestaan zonder richting uit te lokken.",
  ["5 min: oefen solo een kleine borstkasverplaatsing met stabiele voeten.", "5 min: onderzoek comfortabele, kleine bekken- of ribbenbewegingen zonder forceren.", "8 min: dans samen een simpele basis terwijl elk om de beurt een subtiele expressie toevoegt.", "5 min: verander langzaam de timing; behoud tegelijk je eigen controle.", "2 min: bespreek welke expressie onafhankelijk bleef."],
  ["De isolatie is klein, vrijwillig en pijnvrij.", "De steun en partnerverbinding blijven betrouwbaar.", "Jullie onderscheiden persoonlijke expressie van gezamenlijke lead."],
  "De isolatie overdreven groot maken of de ander lichamelijk meebewegen. Verklein tot je eigen balans behouden blijft.",
  "S-Dance — Douceur: zachte beweging en isolaties", "https://www.sdances.com/douceur", null,
  "Wanneer is een isolatie in partnerdans bruikbaar?", ["Als de ander verplicht hetzelfde doet.", "Als ze eigen balans en de bedoelde verbinding respecteert.", "Als ze altijd een nieuwe stap veroorzaakt."], 1),

lesson("3.4", "Pause, flow & niets hoeven doen", 25,
  "Gebruik stilte en hervatting als bewuste, comfortabele muzikale keuzes.",
  "Een pauze is een tijdelijke afname of onderbreking van verplaatsing, niet noodzakelijk het einde van de verbinding of expressie. Flow gaat over hoe acties op elkaar aansluiten. Door niet elke puls met een grote actie in te vullen, kan er ruimte ontstaan voor muzikale textuur en een wederzijdse reactie.",
  "Durf een stabiele situatie te laten bestaan zonder extra figuur; bereid daarna een duidelijke hervatting voor. Geef de partner geen plotselinge versnelling na de pauze.",
  "Blijf comfortabel in balans tijdens de rust; voel of een nieuwe uitnodiging komt in plaats van alvast op de volgende puls te stappen.",
  ["5 min: luister naar een rustig fragment en benoem waar de spanning verandert.", "5 min: oefen solo pauze en hervatting op verschillende momenten.", "8 min: dans samen met een beperkt aantal grote verplaatsingen.", "5 min: improviseer een fragment met ruimte voor stilte.", "2 min: benoem welke pauze muzikaal betekenisvol was."],
  ["Een pauze voelt niet alsof de verbinding wegvalt.", "De hervatting is begrijpelijk zonder schok of extra armspanning.", "Jullie kunnen één muzikale reden voor een gekozen pauze benoemen."],
  "Pauzeren door het lichaam en de partner vast te zetten. Blijf ontspannen en behoud een rustige mogelijkheid tot hervatten.",
  "S-Dance — Douceur", "https://www.sdances.com/douceur", null,
  "Wat kan een pauze betekenen?", ["Dat de verbinding beslist is afgelopen.", "Dat de volger een fout maakte.", "Ruimte voor expressie en een bewuste hervatting."], 2),

lesson("4.1", "Konpa basic & mechanica", 25,
  "Vorm een herkenbare Konpa-basis zonder terug te vallen op een automatische Kizomba-basic.",
  "Konpa, ook compas genoemd, is een zelfstandige Haïtiaanse muziek- en danscultuur. In de partnerdans bestaat vaak een voortdurende ritmische groove, gedragen door gewichtsverplaatsing en soepele lichaamsbeweging. Variaties verschillen per school en context. Leer eerst een concreet basisvoorbeeld en laat lichaamsbeweging ontstaan uit ontspannen ritmiek, niet uit gedwongen heupacties.",
  "Volg de ritmische structuur van de gekozen Konpa-basic. Beperk richtingsveranderingen totdat de partner de groove samen kan behouden.",
  "Oefen jouw eigen basis en lichaamsritme. Probeer niet lukraak Kizomba-passen in te vullen; gebruik het voorbeeld als referentie.",
  ["5 min: lees de basisinstructies en observeer, indien de video beschikbaar is, het patroon van gewichtsverplaatsing.", "5 min: oefen de getoonde basis solo op rustige telling.", "8 min: dans samen alleen het basispatroon zonder figuren.", "5 min: gebruik een klein aantal vertrouwde richtingsveranderingen zonder grooveverlies.", "2 min: benoem het verschil met jullie Kizomba-gevoel."],
  ["De basic blijft ritmisch tijdens eenvoudige richtingsverandering.", "Beiden voeren de gekozen transfer zelfstandig uit.", "De beweging vraagt geen geforceerde heupactie."],
  "Een Kizomba-basic met extra heupzwaai als Konpa zien. Ga terug naar de concrete Konpa-bron en het eigen ritmische karakter.",
  "Dady & Manuela — Kompa basics", "https://www.dancelifemap.com/how-to-dance-kompa-basic-steps-for-beginners/", null,
  "Welk uitgangspunt gebruiken we voor Konpa?", ["Een eigen Haïtiaanse ritmische en culturele basis.", "Een willekeurige Kizomba-basic met grotere heupbeweging.", "Zo veel mogelijk figuren toevoegen."], 0),

lesson("4.2", "Figure 8 & body groove", 25,
  "Onderzoek een soepele achtvormige lichaamsbeweging vanuit balans en ritmiek.",
  "De figure 8 beschrijft ongeveer een achtvormig bewegingspad van het lichaam of bekken; het is geen verplicht exact geometrisch spoor. Een ontspannen knieflexie en gecontroleerde gewichtsverplaatsing kunnen een vloeiende groove ondersteunen. Bewegingsbereik verschilt per persoon; probeer geen uiterste heup- of onderrugbeweging af te dwingen.",
  "Oefen je eigen groove en geef ruimte aan die van je partner. Dwing geen bekkenbeweging af via contact of benen.",
  "Onderzoek welke kleine, zachte beweging voor jouw lichaam comfortabel is. Houd de ritmische basis aan en kies een veilig bewegingsbereik.",
  ["5 min: onderzoek solo kleine verplaatsingen naar beide zijden.", "5 min: lees de uitleg over figure 8 en verken zelfstandig een kleine, zachte achtvorm; forceer niets.", "8 min: wissel iedere minuut tussen basic en figure 8; eerst solo, daarna met partner.", "5 min: dans met een ontspannen groove en zonder groter worden.", "2 min: beoordeel gemak en ritme."],
  ["De figure 8 blijft comfortabel en vrijwillig.", "Jullie kunnen wisselen tussen de basic en kleine body groove.", "Er ontstaat geen verlies van balans of onprettige druk."],
  "Het gewenste patroon vooral vanuit geforceerd heupzwaaien produceren. Begin kleiner met gewicht en ontspannen beweging.",
  "KOTR — How to Gouye", "https://wikotr.com/how-to-gouye/", null,
  "Wat bepaalt hoe groot de figure 8 moet zijn?", ["Dat je een perfecte geometrische acht tekent.", "Eigen comfort, controle en ritmiek.", "Hoe groot de ander beweegt."], 1),

lesson("4.3", "Partnerhold & connection", 25,
  "Vind een bij jullie gekozen Konpa-basis passende, wederzijds comfortabele partnerverbinding.",
  "Een Konpa-hold kan dicht of meer open worden gedanst, afhankelijk van traditie, situatie, voorkeur en oefenvorm. De partnerverbinding moet de doorgaande groove toelaten en mag geen specifieke intimiteit afdwingen. Verschillen met Kizomba- of Urban Kiz-connectie zijn nuttige vergelijkingspunten, geen absolute voorschriften over hoe elk paar moet staan.",
  "Vraag welke afstand prettig is. Laat ruimte voor de onafhankelijke ritmiek van je partner, en maak richtingsuitnodigingen duidelijk zonder de groove te blokkeren.",
  "Kies een afstand en handpositie die comfortabel voelt. Houd je eigen steun; voel het verschil tussen gezamenlijke richting en zelfstandige groove.",
  ["5 min: lees Position Your Body en let op ontspannen houding en afstand; bekijk indien beschikbaar de video.", "5 min: vergelijk rustig twee eerder bekende houdingen met de Konpa-verbinding.", "8 min: dans alleen een Konpa-basic in een afgesproken partnerhold.", "5 min: voeg eenvoudige richtingsveranderingen toe zonder contactdruk te vergroten.", "2 min: bespreek ritme en comfort."],
  ["Jullie kunnen een eigen comfortabele Konpa-hold vinden.", "De groove blijft hoorbaar/voelbaar bij een kleine richtingswisseling.", "Beiden kunnen een verandering in afstand aangeven."],
  "Verwachten dat één vaste hold overal verplicht is. Stem af op stijlvariant en de grenzen van beide partners.",
  "Dady & Manuela — Kompa basics", "https://www.dancelifemap.com/how-to-dance-kompa-basic-steps-for-beginners/", null,
  "Wat heeft bij een partnerhold altijd voorrang?", ["Zo dicht mogelijk tegen elkaar staan.", "De pose van de docent exact kopiëren.", "Wederzijds comfort, balans en herkenbare verbinding."], 2),

lesson("4.4", "Konpa footwork", 25,
  "Voeg een eenvoudig voetenwerkpatroon toe zonder de kenmerkende groove kwijt te raken.",
  "Footwork kan individuele expressie of een gezamenlijke ritmische variatie zijn. Controleer of een voetcontact een volledige transfer is of alleen een versiering; een gevarieerd patroon moet in de bestaande basic kunnen terugkeren. In Konpa blijft de ritmische continuïteit een belangrijk beoordelingspunt.",
  "Kies één haalbare variatie uit de bron of jullie bekende basis, en bewaak je ritmische relatie met je partner. Voer eerst solo uit en laat ruimte voor eigen variaties van de ander.",
  "Herken het basisritme en let op je eigen steunvoet. Spreek bij gezamenlijk footwork af wat bedoeld wordt; bij individuele versiering hoef je niet elk voetdetail van de ander te kopiëren.",
  ["5 min: kies één eenvoudig patroon uit de video of oefen een kleine onbelaste tap naast de steunvoet; splits het in twee stukjes.", "5 min: oefen het patroon solo met rustige telling.", "8 min: gebruik individuele variatie om de beurt in de gezamenlijke basic.", "5 min: oefen terugkeer naar de basic na iedere variatie.", "2 min: bespreek het moment waarop de groove stabiel bleef."],
  ["Het gekozen patroon is zelfstandig herhaalbaar.", "De groove blijft behouden of wordt rustig hervonden.", "De partner wordt niet onbedoeld in het patroon getrokken."],
  "Sneller voetenwerk gelijkstellen aan beter dansen. Oefen trager totdat je terugkeer naar de basis eenvoudig is.",
  "Konpa Ontherise — Free Footwork Lessons", "https://www.youtube.com/watch?v=3VGJZqwHAh0", "3VGJZqwHAh0",
  "Wanneer is footwork geslaagd?", ["Als het patroon uitvoerbaar is en de groove behouden blijft.", "Als je de meeste extra stappen toevoegt.", "Als je partner precies dezelfde versiering uitvoert."], 0),

lesson("4.5", "Intro Gouyad", 25,
  "Onderzoek een kleine, vrijwillige Gouyad-beweging met behoud van persoonlijke grenzen.",
  "Gouyad wordt gebruikt voor expressieve Konpa-gerelateerde groove en lichaamsbeweging, waarbij onder meer circulaire of achtvormige heupacties kunnen voorkomen. De vorm varieert per context, docent en danser. De afstand en mate van lichamelijk contact zijn altijd een keuze van beide partners; sensualiteit is geen beheerscriterium.",
  "Bespreek eerst de voorkeur van je partner en houd de beweging klein. Bewaak beschikbare ruimte rond benen en knieën, zonder je partner met contact te sturen.",
  "Kies zelfstandig jouw bewegingsbereik en afstand, ook als die afwijkt van een demonstratie. Stop of maak ruimte wanneer iets ongemakkelijk voelt.",
  ["5 min: lees de uitleg of bekijk het voorbeeld indien beschikbaar; bespreek de beweging en jullie grenzen.", "5 min: oefen een kleine lichaamsbeweging individueel.", "8 min: oefen samen op een afgesproken afstand, eerst zeer rustig.", "5 min: voeg ritmische groove toe zonder afgedwongen nabijheid.", "2 min: bespreek welke variant voor beiden prettig was."],
  ["De beweging blijft wederzijds vrijwillig, comfortabel en gecontroleerd.", "Jullie kunnen op ieder moment afstand vergroten of stoppen.", "De ritmische basis blijft intact zonder geforceerd lichaamscontact."],
  "Nabijheid of grote heupactie als bewijs van beheersing zien. Kwaliteit zit in comfort, ritme en wederzijdse afstemming.",
  "Konpa Ontherise — Gouyad: a big vibe in Haitian Konpa", "https://www.youtube.com/watch?v=mPALkIzJEM0", "mPALkIzJEM0",
  "Wat is het belangrijkste criterium voor het oefenen van Gouyad?", ["Steeds intiemer dansen.", "Een zo groot mogelijke heupactie.", "Wederzijds comfort, vrijwilligheid en ritmische controle."], 2),

lesson("5.1", "Tempo begrijpen", 25,
  "Maak onderscheid tussen de basispuls van de muziek en de snelheid/frequentie van jullie stappen.",
  "Tempo verwijst onder meer naar het aantal pulsen per minuut (BPM). In een dans kun je dezelfde muzikale puls op uiteenlopende manieren interpreteren: bijvoorbeeld één stap per puls of één stap per twee pulsen. Wanneer je jullie stapfrequentie verandert, verandert de afgespeelde muziek niet. Een goede timingverandering blijft herkenbaar en beheersbaar voor beide partners.",
  "Maak een vertraging voorspelbaar door het bewegingsverloop rustiger te maken. Bereid een terugkeer naar het normale ritme voor zonder plotselinge armspanning.",
  "Bewaak de relatie tot de puls en let op de aangeboden stapfrequentie. Volg een langere verplaatsing zonder halverwege al een extra stap te nemen.",
  ["5 min: voel of tel de puls van één nummer.", "5 min: oefen solo één transfer per puls en per twee pulsen.", "8 min: oefen samen vier tot acht pulsen normaal, langzamer, en normaal.", "5 min: laat de overgang wisselen zonder vooraf afgesproken patroon.", "2 min: benoem het verschil tussen muziektempo en stapfrequentie."],
  ["Jullie herkennen de puls tijdens een verandering van stapfrequentie.", "De volger kan een onverwachte maar herkenbare vertraging volgen.", "Beiden blijven stabiel bij een rustige hervatting."],
  "Bij vertragen gewoon stoppen met elke transfer. Oefen de timing van een langere beweging voordat je pauzes introduceert.",
  "Human Kinetics — Elements of Dance", "https://us.humankinetics.com/blogs/excerpt/elements-of-dance", null,
  "Verandert de BPM van een nummer wanneer jullie een stap over twee pulsen verdelen?", ["Ja, de BPM halveert.", "Nee, de muziek blijft gelijk; jullie stapfrequentie verandert.", "Ja, maar alleen bij Urban Kiz."], 1),

lesson("5.2", "Slow motion", 25,
  "Vertraag een bekende transfer of verplaatsing zonder balansverlies of geforceerde tegenhouding.",
  "Slow motion verdeelt een bekende beweging over meer tijd dan gebruikelijk. Het gaat om continuïteit en controle: de beweging hoeft niet op iedere puls een nieuwe stap te starten. Een vertraagde transfer vraagt voldoende ondersteuning; vertraag geen onstabiele rotatie en vermijd het tegenhouden van je partner met je armen.",
  "Kies een eenvoudige verplaatsing en bereid de langere duur met je eigen beweging voor. Laat de partner tijd om het gewicht gecontroleerd te verplaatsen.",
  "Verleng de beweging zonder te moeten wachten op gespannen armen. Houd controle over de steun en onderbreek veilig wanneer de balans wegvalt.",
  ["5 min: oefen solo één bekende zijwaartse transfer.", "5 min: verdeel diezelfde beweging over een langere telling.", "8 min: gebruik samen een rustige normale en vertraagde uitvoering.", "5 min: keer vanuit de slow motion terug naar jullie vertrouwde basis.", "2 min: bespreek welk tempo nog vloeiend was."],
  ["Vertraging is merkbaar zonder armspanning.", "De beweging blijft gecontroleerd, niet schokkerig.", "De terugkeer naar het normale tempo is herkenbaar."],
  "Slow motion afdwingen door de ander tegen te houden. Maak je eigen uitnodiging geleidelijk en respecteer het gewichtsverloop.",
  "International Dance Association — Musicality and Timing", "https://idance.org.au/musicality-and-timing", null,
  "Wat vertraag je bij slow motion?", ["De voortgang van een beheersbare beweging, niet de partner met armkracht.", "De muziek zelf.", "Uitsluitend de armen."], 0),

lesson("5.3", "Stops & accents", 25,
  "Onderscheid een muzikaal accent van een stop en hervat een actie met controle.",
  "Een accent is een benadrukking van een muzikaal of bewegingsmoment; dit hoeft niet te betekenen dat de verplaatsing ophoudt. Een stop bevat een bewuste beperking of onderbreking van beweging. Het vooraf opvangen van momentum en het beschikbaar houden van balans maken een stop comfortabeler. Hervatting is een herkenbare nieuwe uitnodiging, geen ruk.",
  "Bereid een stop tijdig en maak hem klein. Oefen een accent met een subtiele verandering van ritme of bewegingskwaliteit, zonder een rembeweging met de armen.",
  "Voltooi de aangeboden actie veilig en reageer pas op een volgende uitnodiging. Houd een stabiele steun en voorkom dat je de hervatting vooraf invult.",
  ["5 min: markeer in een muziekfragment hoorbare accenten.", "5 min: oefen solo een accent en een afzonderlijke stop.", "8 min: wissel samen tussen basic, accent, stop en hervatten.", "5 min: verbind de keuzes met een duidelijk hoorbaar moment.", "2 min: beoordeel comfort en timing."],
  ["De volger onderscheidt een accent van een volledige stop.", "Stops vragen geen plotse tegenkracht of balanscorrectie.", "Hervatting volgt als een vloeiende voortzetting."],
  "Een stop met een ruk afdwingen. Bereid momenten eerder voor en verminder bewegingssnelheid en omvang.",
  "International Dance Association — Musicality and Timing", "https://idance.org.au/musicality-and-timing", null,
  "Moet een accent altijd een stop zijn?", ["Ja, anders is het geen accent.", "Nee, een accent kan ook voortkomen uit timing of kwaliteit van beweging.", "Alleen als de muziek langzaam is."], 1),

lesson("5.4", "Azzedine Technical I", 30,
  "Ontleed een concreet bestaand technical-voorbeeld en maak de mechanica begrijpelijk vóór het combineren.",
  "Een technical step combineert vaak onder meer richting, timing, positie en/of een rotatie. De naam van een tutorial zegt niet welk exact bewegingspatroon bedoeld wordt; gebruik de demonstratie als referentie. Een bruikbare analyse legt start, technische kern, beide gewichtsmomenten, uitnodiging en exit uiteen. Schrap delen waar jullie nog geen controle over hebben.",
  "Noteer voor de gekozen tutorial of bekende combinatie beide paden en de gewichtsmomenten. Leid de technische kern alleen vanuit een stabiele entree. Varieer een entree enkel wanneer de steun en ruimte passen.",
  "Oefen jouw pad afzonderlijk en identificeer de momenten waarop gewicht overgaat. Volg de uitnodiging tijdens partnerdans; meld als een overgang nog niet duidelijk is.",
  ["6 min: kies één korte combinatie uit de tutorial indien beschikbaar, of uit jullie eigen repertoire; noteer entree, technische kern en exit.", "6 min: oefen de deelbewegingen afzonderlijk.", "10 min: oefen samen langzaam vanaf één vertrouwde entree.", "6 min: onderzoek een tweede entree of exit, uitsluitend bij stabiele uitvoering.", "2 min: evalueer de les en bewaar de bruikbare combinatie."],
  ["Beiden kunnen de kern van het gekozen voorbeeld uitleggen.", "De uitvoering werkt zonder vooraf afgesproken patroon tijdens de partneroefening.", "Jullie kunnen een toepasbare alternatieve entree of exit aanwijzen."],
  "Alleen het volledige patroon memoriseren. Ga terug naar de deelbeweging waarvan de voorbereiding onduidelijk is.",
  "Azzedine & Andrea — UrbanKiz TRICKS Tutorial (I)", "https://www.youtube.com/watch?v=t_DlKiL-Bw0", "t_DlKiL-Bw0",
  "Wat analyseren we voordat we variaties toevoegen?", ["De technische kern, het gewicht van beide partners en de exit.", "Alleen de passen van de leider.", "Vooral hoeveel tellen de combinatie lang is."], 0),

lesson("5.5", "Azzedine Technical II", 30,
  "Verken in een tweede technical-voorbeeld de rol van ritmische variatie en timing.",
  "Syncopatie kan accenten leggen op andere momenten dan de verwachte sterke pulsen. In Urban Kiz kunnen timingvariaties technisch interessant zijn, maar niet elk complex patroon is syncopatie. Analyseer de gekozen demonstratie of bekende combinatie: ontleed eerst het bewegingsmechanisme, markeer daarna waar de timing afwijkt en bepaal of die gezamenlijk wordt geleid of individueel ingevuld.",
  "Oefen de kern eerst in een regelmatige timing. Verander daarna één ritmisch aspect tegelijk; laat de partner de variatie begrijpen voordat je snelheid toevoegt.",
  "Herken welke actie een transfer vereist en welke slechts een ritmische versiering is. Laat de variatie niet leiden tot een stap die niet was uitgenodigd.",
  ["6 min: kies een technical uit de tutorial indien beschikbaar, of een bekende combinatie; noteer de timing.", "6 min: oefen solo eerst regelmatig, dan met één duidelijke ritmische variatie.", "10 min: oefen de kern samen zonder extra timingcomplexiteit.", "6 min: voeg één ritmische variant toe en keer terug naar de basis.", "2 min: bespreek of timing en richting afzonderlijk duidelijk bleven."],
  ["Jullie onderscheiden de beweging van haar timingvariant.", "De volger hoeft niet te raden of een extra transfer volgt.", "Een ritmische variatie wordt comfortabel teruggeleid naar de basis."],
  "Timingvariaties introduceren terwijl de transfer nog onzeker is. Beheers eerst de beweging in een eenvoudig ritme.",
  "Azzedine & Andrea — UrbanKiz TRICKS Tutorial (II)", "https://www.youtube.com/watch?v=riYCpqFs3L4", "riYCpqFs3L4",
  "Wanneer voeg je timingcomplexiteit toe?", ["Aan het begin, om de techniek indrukwekkender te maken.", "Pas nadat de bewegingskern stabiel is.", "Als beide partners het patroon snel uit het hoofd kennen."], 1),

lesson("5.6", "Phrasing & vrije technische dans", 30,
  "Maak technische keuzes vanuit muziek, ruimte, partnerrespons en de beweging die al gaande is.",
  "Frasering is de ervaring van muzikale zinsbouw, bijvoorbeeld waar een passage zich ontwikkelt, verandert of tot rust komt. Het is geen universele regel dat elke frase exact even lang is. Wie een bekende dansbouwsteen op een passend muzikaal moment plaatst, kan de samenhang tussen techniek en expressie laten ervaren. Niet iedere muzikale wissel verlangt een nieuwe figuur.",
  "Luister vooruit zonder de actuele verbinding los te laten. Kies bijvoorbeeld een stop bij een hoorbaar accent of een vloeiende vertraging bij ontspanning van de muziek, wanneer de situatie het toelaat.",
  "Blijf actief in balans en volg actuele timing; geef subtiele eigen expressie ruimte zonder het volgende patroon in te vullen.",
  ["6 min: luister naar één nummer en benoem in eigen woorden enkele muzikale overgangen.", "6 min: oefen één stop, één vertraagde actie en één eenvoudige richting.", "12 min: dans twee volledige of korte vrije fragmenten; kies alleen technieken die passen bij situatie en muziek.", "4 min: bespreek enkele keuzes en alternatieven.", "2 min: kies één zinvolle oefening voor jullie volgende sessie."],
  ["Jullie kunnen voor twee technische keuzes een concrete muzikale of ruimtelijke reden geven.", "Jullie blijven verbonden terwijl de keuze onverwacht kan zijn.", "Jullie durven een muzikaal moment zonder nieuwe figuur te laten bestaan."],
  "Muzikale accenten willen invullen met telkens een andere techniek. Kies soms een rustige basis of niets; gebruik alleen beheersbare keuzes.",
  "International Dance Association — Musicality and Timing", "https://idance.org.au/musicality-and-timing", null,
  "Wat is de bedoeling van frasering in vrij dansen?", ["Elke muzikale overgang met een zo moeilijk mogelijke figuur vullen.", "Altijd dezelfde technische reeks herhalen.", "Technische keuzes verbinden met hoorbare muziek en de actuele situatie."], 2)
];


// Bronnen per les; video’s zijn gecontroleerd op metadata, niet op afspeelbaarheid.
const auditedSources = {
  "0.1": [
    {
      "label": "Kizomba & Urban Kiz — Kizomba Classes",
      "url": "https://kizombaclasses.thinkific.com/pages/about-kizomba",
      "description": "Vergelijk houding, beweging en connectie.",
      "kind": "Artikel / lespagina"
    },
    {
      "label": "S-Dance — Douceur",
      "url": "https://www.sdances.com/douceur",
      "description": "Lees over zachtheid, kleine bewegingen en isolaties.",
      "kind": "Artikel / lespagina"
    },
    {
      "label": "UNESCO — Konpa (Compas)",
      "url": "https://www.unesco.org/en/intangible-cultural-heritage/committee-2025?ck_subscriber_id=3278536172",
      "description": "Zoek op de pagina naar ‘The Compas of Haiti’ voor de culturele context.",
      "kind": "Artikel / lespagina"
    }
  ],
  "0.2": [
    {
      "label": "The Kiz Lab — History of Urban Kiz",
      "url": "https://www.thekizlab.com/history-of-urban-kiz",
      "description": "Historische context; gebruik de les zelf voor de technische oefeningen.",
      "kind": "Artikel / lespagina"
    },
    {
      "label": "Online UrbanKiz School — Positiewisselingen en improvisatie",
      "url": "https://onlineurbankizschool.com/article-02/",
      "description": "Openbare uitleg van relatieve posities en het verbinden van bouwstenen.",
      "kind": "Artikel / lespagina"
    }
  ],
  "0.3": [
    {
      "label": "Laurent Yìshù — 3 Douceur moves",
      "url": "https://www.youtube.com/watch?v=ASi27ti7j5w",
      "description": "Demonstratie van drie compacte bewegingen; geen volledige stapsgewijze les.",
      "kind": "Video · gevonden op titel en beschrijving",
      "videoId": "ASi27ti7j5w"
    },
    {
      "label": "Dady & Manuela — Kompa basics",
      "url": "https://www.dancelifemap.com/how-to-dance-kompa-basic-steps-for-beginners/",
      "description": "Openbare uitleg over basispassen en partnerhouding.",
      "kind": "Artikel / lespagina"
    }
  ],
  "1.1": [
    {
      "label": "Albir Rojas & Natalia — Star Balance",
      "url": "https://kiz.dance/freetrainingpreview1",
      "description": "Gratis lespagina over gewichtsverplaatsing en balans in verschillende richtingen.",
      "kind": "Artikel / lespagina"
    }
  ],
  "1.2": [
    {
      "label": "Messina Dance — Connection, Hold & Frame",
      "url": "https://www.youtube.com/watch?v=Ar-1m55XsyQ",
      "description": "Verwante Kizomba/Semba-basisles over houding, contact en frame.",
      "kind": "Video · gevonden op titel en beschrijving",
      "videoId": "Ar-1m55XsyQ"
    }
  ],
  "1.3": [
    {
      "label": "Paula & Ricardo ALC — How to Lead & Follow",
      "url": "https://paularicardoalc.com/kizomba-leading-following/",
      "description": "Openbare lespagina over communicatie tussen danspartners.",
      "kind": "Artikel / lespagina"
    }
  ],
  "1.4": [
    {
      "label": "Armand & Lavinia — Open Saida",
      "url": "https://www.youtube.com/watch?v=kBtbqZ8lXys",
      "description": "Tutorial over de open saída, voetenwerk en verbinding. Gebruik één bekende variant.",
      "kind": "Video · gevonden op titel en beschrijving",
      "videoId": "kBtbqZ8lXys"
    }
  ],
  "1.5": [
    {
      "label": "Chris Da White — Urban Kiz: crosses, pivot & slide",
      "url": "https://www.dailymotion.com/video/xbp2wla",
      "description": "Verwant pivotvoorbeeld, geen instructie voor counterbalance.",
      "kind": "Videopagina · afspelen niet getest"
    }
  ],
  "2.1": [
    {
      "label": "Armand & Lavinia — Virgula + Retrocesso",
      "url": "https://www.youtube.com/watch?v=rIfESRhAd2Q",
      "description": "Verwant voorbeeld van diagonale verplaatsing; niet per se dezelfde Urban Kiz-variant.",
      "kind": "Video · gevonden op titel en beschrijving",
      "videoId": "rIfESRhAd2Q"
    }
  ],
  "2.2": [],
  "2.3": [
    {
      "label": "Online UrbanKiz School — Positiewisselingen en improvisatie",
      "url": "https://onlineurbankizschool.com/article-02/",
      "description": "Openbare uitleg van relatieve posities en het verbinden van bouwstenen.",
      "kind": "Artikel / lespagina"
    }
  ],
  "2.4": [
    {
      "label": "Chris Da White — Footwork & Touch",
      "url": "https://www.dailymotion.com/video/xc6nnpm",
      "description": "Verwant voetenwerkvoorbeeld. De specifieke taps worden in de eigen oefening uitgelegd.",
      "kind": "Videopagina · afspelen niet getest"
    }
  ],
  "2.5": [
    {
      "label": "Online UrbanKiz School — Positiewisselingen en improvisatie",
      "url": "https://onlineurbankizschool.com/article-02/",
      "description": "Openbare uitleg van relatieve posities en het verbinden van bouwstenen.",
      "kind": "Artikel / lespagina"
    }
  ],
  "3.1": [
    {
      "label": "Laurent Yìshù — 3 Douceur moves",
      "url": "https://www.youtube.com/watch?v=ASi27ti7j5w",
      "description": "Demonstratie van drie compacte bewegingen; geen volledige stapsgewijze les.",
      "kind": "Video · gevonden op titel en beschrijving",
      "videoId": "ASi27ti7j5w"
    }
  ],
  "3.2": [
    {
      "label": "Richard Powers — Connection (Stanford Social Dance)",
      "url": "https://socialdance.stanford.edu/syllabi/connection.htm",
      "description": "Algemene partnerdans: wederzijdse afstemming, contact en comfort; niet specifiek Douceur.",
      "kind": "Artikel / lespagina"
    }
  ],
  "3.3": [
    {
      "label": "S-Dance — Douceur: zachte beweging en isolaties",
      "url": "https://www.sdances.com/douceur",
      "description": "Stijlcontext en kleine bovenlichaam-isolaties; geen stapsgewijze tutorial.",
      "kind": "Artikel / lespagina"
    }
  ],
  "3.4": [
    {
      "label": "S-Dance — Douceur",
      "url": "https://www.sdances.com/douceur",
      "description": "Stijlcontext voor kleine, zachte bewegingen; oefen de pauzes volgens de les.",
      "kind": "Artikel / lespagina"
    }
  ],
  "4.1": [
    {
      "label": "Dady & Manuela — Kompa basics",
      "url": "https://www.dancelifemap.com/how-to-dance-kompa-basic-steps-for-beginners/",
      "description": "Openbare uitleg over basispassen en partnerhouding.",
      "kind": "Artikel / lespagina"
    }
  ],
  "4.2": [
    {
      "label": "KOTR — How to Gouye",
      "url": "https://wikotr.com/how-to-gouye/",
      "description": "Openbare uitleg over achtvormige en circulaire heupbewegingen. Geen volledige sololes.",
      "kind": "Artikel / lespagina"
    }
  ],
  "4.3": [
    {
      "label": "Dady & Manuela — Kompa basics",
      "url": "https://www.dancelifemap.com/how-to-dance-kompa-basic-steps-for-beginners/",
      "description": "Lees vooral het onderdeel Position Your Body over houding, afstand en partnercontact.",
      "kind": "Artikel / lespagina"
    }
  ],
  "4.4": [
    {
      "label": "Konpa Ontherise — Free Footwork Lessons",
      "url": "https://www.youtube.com/watch?v=3VGJZqwHAh0",
      "description": "Tutorial over Konpa-voetenwerk; kies één eenvoudige variatie.",
      "kind": "Video · gevonden op titel en beschrijving",
      "videoId": "3VGJZqwHAh0"
    }
  ],
  "4.5": [
    {
      "label": "Konpa Ontherise — Gouyad: a big vibe in Haitian Konpa",
      "url": "https://www.youtube.com/watch?v=mPALkIzJEM0",
      "description": "Voorbeeld van heupbewegingen en posities; nabijheid is altijd vrijwillig.",
      "kind": "Video · gevonden op titel en beschrijving",
      "videoId": "mPALkIzJEM0"
    },
    {
      "label": "KOTR — How to Gouye",
      "url": "https://wikotr.com/how-to-gouye/",
      "description": "Leesbare uitleg over de basisbeweging.",
      "kind": "Artikel / lespagina"
    }
  ],
  "5.1": [
    {
      "label": "Human Kinetics — Elements of Dance",
      "url": "https://us.humankinetics.com/blogs/excerpt/elements-of-dance",
      "description": "Algemene dansuitleg over tijd, tellen en beweging. Gebruik de eigen tempo-oefening.",
      "kind": "Artikel / lespagina"
    },
    {
      "label": "International Dance Association — Musicality and Timing",
      "url": "https://idance.org.au/musicality-and-timing",
      "description": "Algemene dansuitleg over ritme, melodie, dynamiek en timing; niet Urban Kiz-specifiek.",
      "kind": "Artikel / lespagina"
    }
  ],
  "5.2": [
    {
      "label": "International Dance Association — Musicality and Timing",
      "url": "https://idance.org.au/musicality-and-timing",
      "description": "Achtergrond over timing en bewegingskwaliteit; de slow-motionoefening in deze les is zelfstandig.",
      "kind": "Artikel / lespagina"
    }
  ],
  "5.3": [
    {
      "label": "International Dance Association — Musicality and Timing",
      "url": "https://idance.org.au/musicality-and-timing",
      "description": "Achtergrond over dynamiek en muzikale accenten; de eigen stopoefening is geen kopie van een externe tutorial.",
      "kind": "Artikel / lespagina"
    }
  ],
  "5.4": [
    {
      "label": "Azzedine & Andrea — UrbanKiz TRICKS Tutorial (I)",
      "url": "https://www.youtube.com/watch?v=t_DlKiL-Bw0",
      "description": "Intermediate tutorial; analyseer één beheersbare deelbeweging, sla risicovolle trucs over.",
      "kind": "Video · gevonden op titel en beschrijving",
      "videoId": "t_DlKiL-Bw0"
    }
  ],
  "5.5": [
    {
      "label": "Azzedine & Andrea — UrbanKiz TRICKS Tutorial (II)",
      "url": "https://www.youtube.com/watch?v=riYCpqFs3L4",
      "description": "Tweede intermediate tutorial; observeer timing zonder aan te nemen dat elke variatie syncopatie is.",
      "kind": "Video · gevonden op titel en beschrijving",
      "videoId": "riYCpqFs3L4"
    }
  ],
  "5.6": [
    {
      "label": "International Dance Association — Musicality and Timing",
      "url": "https://idance.org.au/musicality-and-timing",
      "description": "Algemene uitleg over ritme, melodie, dynamiek en het interpreteren van muziek.",
      "kind": "Artikel / lespagina"
    },
    {
      "label": "Online UrbanKiz School — Positiewisselingen en improvisatie",
      "url": "https://onlineurbankizschool.com/article-02/",
      "description": "Openbare uitleg van relatieve posities en het verbinden van bouwstenen.",
      "kind": "Artikel / lespagina"
    }
  ]
};
for (const l of lessons) {
  l.sources = auditedSources[l.code];
  if (l.code === '2.2') l.sourceNote = 'Geen specifieke openbare Around the World-tutorial geverifieerd. De les oefent daarom rotatieprincipes zelfstandig, niet één voorgeschreven figuur.';
}


// Onafhankelijke coachoefeningen: 2 januari 2027.
const coachData = {
  "0.1": {
    "why": "Stijl is een samenhang van ritmiek, bewegingskwaliteit, richting en partnercontact. Door steeds maar één kenmerk te veranderen, ontdekken jullie welk verschil jullie daadwerkelijk voelen.",
    "leaderCue": "Nicky: dans eerst acht tellen met kleine, gelijkmatige transfers. Verander daarna alleen de bewegingsgrootte of de timing; houd je handcontact en afstand gelijk.",
    "followerCue": "Linda: benoem na elk fragment onafhankelijk of je meer doorgaande groove, korte acties of pauzes voelde. Geef ook aan wat comfortabel bleef.",
    "drill": "Kies twee bronvoorbeelden of beschrijvingen. Noteer elk afzonderlijk twee zichtbare kenmerken. Oefen daarna vier blokken van acht tellen met dezelfde eenvoudige transfer en wissel per blok één bewegingskenmerk.",
    "issues": [
      {
        "symptom": "Jullie noemen alleen snel of langzaam als verschil.",
        "cause": "Tempo wordt verward met een volledige dansstijl.",
        "fix": "Vergelijk twee voorbeelden ook op richting, contact en doorgaand versus onderbroken bewegen."
      },
      {
        "symptom": "De ene variant voelt meteen veel zwaarder.",
        "cause": "De veranderde stijlkwaliteit wordt mogelijk uitgebeeld met extra armkracht.",
        "fix": "Behoud dezelfde zachte verbinding en maak uitsluitend de transfer kleiner of langer."
      }
    ],
    "progression": "Benoem per gekozen voorbeeld twee verschillende kenmerken en toon één verschil zelfstandig, zonder een aangeleerde figuur te gebruiken."
  },
  "0.2": {
    "why": "Een richting, stop of gewichtswissel is een herbruikbare bouwsteen. Als Linda de keuze pas tijdens de beweging herkent, ontstaat echte improvisatie in plaats van gezamenlijk opzeggen van een patroon.",
    "leaderCue": "Nicky: bepaal na elke voltooide transfer pas de volgende keuze. Bereid richting voor vanuit je eigen beweging; houd je handen rustig.",
    "followerCue": "Linda: maak je huidige transfer rustig af en blijf beschikbaar. Zet pas een volgende stap zodra je die uitnodiging herkent; laat een onduidelijke uitnodiging onbeantwoord.",
    "drill": "Spreek drie keuzemogelijkheden af: doorgaan, kleine richtingswissel of stop. Nicky kiest zes keer zonder volgorde aan te kondigen. Linda zegt na iedere stop welke actie zij herkende. Begin zonder muziek.",
    "issues": [
      {
        "symptom": "Linda zet al een stap vóór Nicky een keuze maakt.",
        "cause": "Een vertrouwd patroon is mogelijk voorspelbaar geworden.",
        "fix": "Onderbreek de reeks op een willekeurig moment; hou twee tellen stil en wissel de keuzes."
      },
      {
        "symptom": "Nicky stuurt een richtingswissel zichtbaar met de handen.",
        "cause": "De richting is mogelijk te laat voorbereid of te groot.",
        "fix": "Verklein de stap en herhaal met eerst een herkenbare voorbereiding vanuit je eigen beweging."
      }
    ],
    "progression": "Vijf van zes keuzes zijn herkenbaar zonder aankondiging, extra armkracht of herstelstap. Voeg daarna een rustige muzikale puls toe."
  },
  "0.3": {
    "why": "Beweging kan klein en zacht zijn zonder het kenmerkende ritme van een andere dans te imiteren. Als dezelfde transfer een andere intentie krijgt, onderscheiden jullie ritmisch karakter van specifieke pasjes.",
    "leaderCue": "Nicky: bied in de eerste ronde compacte transfers aan met duidelijke rustmomenten. Houd in de tweede ronde een gelijkmatige puls aan en laat ruimte voor Linda's eigen groove.",
    "followerCue": "Linda: bewaak in beide rondes je eigen steunvoet. Laat lichaamsbeweging klein en ontspannen ontstaan; maak haar niet groter omdat je denkt dat een stijl dat verlangt.",
    "drill": "Oefen tweemaal acht transfers in compacte, rustige bewegingskwaliteit en daarna tweemaal acht transfers met een doorgaande puls. Vergelijk de uitvoering, niet alsof dit een volledige Douceur- of Konpa-basic is.",
    "issues": [
      {
        "symptom": "De rustige variant wordt onduidelijk of valt stil.",
        "cause": "Zachtheid wordt mogelijk verward met geen richting geven.",
        "fix": "Maak elke kleine transfer volledig, geef daarna bewust ruimte voor een pauze."
      },
      {
        "symptom": "De groove wordt een grote gedwongen heupbeweging.",
        "cause": "De vorm krijgt voorrang boven puls en comfort.",
        "fix": "Begin opnieuw met gelijkmatige gewichtsverplaatsing en voeg alleen een natuurlijke kleine beweging toe."
      }
    ],
    "progression": "Jullie kunnen de twee oefenkwaliteiten aantoonbaar afwisselen en twee verschillen benoemen. Verdiep het echte Konpa-basispad vervolgens in fase 4."
  },
  "1.1": {
    "why": "Een vrijgekomen voet maakt de volgende keuze mogelijk. Onduidelijke gewichtsverdeling veroorzaakt vaak een extra herstelstap of maakt een uitnodiging onnodig zwaar.",
    "leaderCue": "Nicky: verplaats je eigen gewicht beheerst naar de nieuwe steun. Wacht tot jullie klaar zijn voor een vervolg; verplaats Linda niet met je handen.",
    "followerCue": "Linda: probeer na een rustige stop de vrije voet een paar centimeter te bewegen zonder je romp eerst te verplaatsen. Gebruik je partner niet als steun.",
    "drill": "Loop ieder solo acht kleine zij- of voor/achtertransfers. Pauzeer één tel na elke overdracht en beweeg de vrije voet licht. Herhaal samen acht keer met een onafhankelijke balanscontrole aan iedere stop.",
    "issues": [
      {
        "symptom": "De vrije voet kan niet bewegen zonder eerst te schommelen.",
        "cause": "De transfer is mogelijk nog niet af.",
        "fix": "Verklein de stap, neem langer de tijd om gewicht naar de steunvoet te brengen en test opnieuw."
      },
      {
        "symptom": "Het contact wordt zwaarder wanneer één voet vrij komt.",
        "cause": "Een partner vindt mogelijk nog steun in het frame.",
        "fix": "Oefen naast elkaar zonder contact; houd de stap kleiner totdat beiden zelf stabiel staan."
      }
    ],
    "progression": "Acht opeenvolgende rustige transfers met een werkelijk vrije voet en zonder onverwachte herstelstap. Varieer daarna de richting of duur, één tegelijk."
  },
  "1.2": {
    "why": "Een frame is een beweeglijke informatieverbinding. Als de druk te hoog is, verdringt die subtiele veranderingen; als beide partners geen eigen houding behouden, wordt de verbinding ook onbetrouwbaar.",
    "leaderCue": "Nicky: laat je schouders rustig, zorg voor een comfortabele afstand en nodig de richting uit via je eigen beweging. Controleer of dat ook met licht contact begrijpelijk blijft.",
    "followerCue": "Linda: sta op je eigen steun, houd je armen beweeglijk en geef direct aan als afstand of contactdruk oncomfortabel wordt. Volg een uitnodiging zonder tegen te duwen.",
    "drill": "Spreek een comfortabele open verbinding af. Wandel samen zes korte transfers, pauzeer en geef ieder contactcomfort een score van 1–5. Herhaal met iets aangepaste afstand; vergelijk comfort én verstaanbaarheid.",
    "issues": [
      {
        "symptom": "Schouders gaan omhoog bij elke richtingswissel.",
        "cause": "Het frame wordt mogelijk verstijfd om duidelijkheid te krijgen.",
        "fix": "Stop, maak contact lichter en oefen één kleine voor- of achterwaartse transfer opnieuw."
      },
      {
        "symptom": "De verbinding verdwijnt wanneer de afstand verandert.",
        "cause": "De overgang is mogelijk te groot of wordt niet afgestemd.",
        "fix": "Maak de afstandsverandering kleiner, wacht op instemming en behoud eerst de vertrouwde houding."
      }
    ],
    "progression": "Beiden beoordelen de verbinding minstens 4/5 op comfort én herkennen zes rustige richtingskeuzes zonder duwen of trekken."
  },
  "1.3": {
    "why": "Een uitnodiging werkt wanneer richting, het begin en de voltooiing herkenbaar zijn. Het gaat om informatie en afstemming, niet om de kracht waarmee iemand een stap afdwingt.",
    "leaderCue": "Nicky: kies per transfer één richting, start klein en verander pas opnieuw na Linda's respons. Bespreek liever een gemiste keuze dan harder te sturen.",
    "followerCue": "Linda: reageer op de actuele uitnodiging met je eigen stap. Blijf bij een onduidelijk signaal staan en vertel daarna of richting of startmoment onduidelijk was.",
    "drill": "Spreek voor, achter, zij en stop af als mogelijke keuzes. Nicky geeft zes willekeurige uitnodigingen. Na elke ronde noemt Linda eerst wat zij herkende; vergelijk dat vervolgens met de bedoelde keuze.",
    "issues": [
      {
        "symptom": "Linda beweegt in een andere richting dan Nicky bedoelde.",
        "cause": "Voorbereiding kan verschillen van de uiteindelijke richting.",
        "fix": "Herhaal dezelfde keuze langzaam met een korte pauze vooraf; verander verder niets."
      },
      {
        "symptom": "De eerste keuze lukt, maar de tweede leidt tot een extra stap.",
        "cause": "De vorige transfer was mogelijk nog niet voltooid.",
        "fix": "Voeg na iedere actie één duidelijke pauze toe en controleer samen de steunvoeten."
      }
    ],
    "progression": "Minstens vijf opeenvolgende keuzes zonder vooraf bekende volgorde; daarna oefen je met een geleidelijk kortere pauze tussen keuzes."
  },
  "1.4": {
    "why": "Bij een saída veranderen beide dansers hun onderlinge positie of pad. De entree, vrije ruimte en exit moeten kloppen, anders weten de voeten wel waarheen maar ontbreekt een veilige overgang.",
    "leaderCue": "Nicky: neem de gekozen bekende variant als uitgangspunt. Maak vóór het openen ruimte voor Linda's pad; behoud een herkenbare uitnodiging tot aan de terugkeer.",
    "followerCue": "Linda: controleer voor elke overgang welke voet vrij is. Volg je eigen beschikbare pad en wacht op de uitnodiging om terug te sluiten.",
    "drill": "Loop elk eerst je pad van een bekende saída zonder partner. Oefen samen alleen entree en kern, stop op stabiele steun, en voeg de exit toe. Herhaal viermaal voordat jullie de variant in vrij wandelen plaatsen.",
    "issues": [
      {
        "symptom": "De voeten kruisen onbedoeld elkaars pad.",
        "cause": "Eén positieovergang neemt mogelijk ruimte weg.",
        "fix": "Markeer of wijs ieder pad aan, verklein de passen en herhaal alleen het openen."
      },
      {
        "symptom": "Bij het sluiten moet Linda haasten.",
        "cause": "De exit wordt mogelijk ingezet vóór haar huidige transfer af is.",
        "fix": "Pauzeer in de open positie, controleer beide steunvoeten en nodig pas dan de terugkeer uit."
      }
    ],
    "progression": "Vier rustige uitvoeringen met een herkenbare entree en exit, daarna twee verschillende starts vanuit vertrouwd vrij dansen."
  },
  "1.5": {
    "why": "Een rotatie blijft beheersbaar wanneer je eigen steun en bewegingsruimte de draai toelaten. Een grotere hoek of wederzijdse balansrelatie is geen vereiste voor een goede eenvoudige draai.",
    "leaderCue": "Nicky: bereid een kleine richtingsverandering voor, geef ruimte voor de draai en laat de partner de eigen steun zoeken. Stop zodra stabiliteit of comfort verdwijnt.",
    "followerCue": "Linda: houd de draai klein en laat je voet of een rustige stap meebewegen. Eindig op een eigen stabiele steun, zonder Nicky te moeten gebruiken als anker.",
    "drill": "Oefen solo drie kleine kwartdraaien per kant met vrije voetplaatsing. Herhaal samen een vertrouwde kleine richtingsverandering en pauzeer na afloop. Laat counterbalance buiten deze oefening, tenzij afzonderlijk deskundig aangeleerd.",
    "issues": [
      {
        "symptom": "Een voet blijft vaststaan terwijl het bovenlichaam draait.",
        "cause": "De gekozen hoek is mogelijk groter dan de steun toelaat.",
        "fix": "Stop; oefen opnieuw met minder rotatie en een voetplaatsing die de beweging vrijlaat."
      },
      {
        "symptom": "Na de draai leunt één partner op de ander.",
        "cause": "De draai eindigt mogelijk buiten de eigen stabiele steun.",
        "fix": "Keer terug naar een solo-oefening en eindig iedere kleine draai met een rustige, stabiele stop."
      }
    ],
    "progression": "Drie gecontroleerde rotaties per kant, elk met een stabiele stop en zonder opvang door de ander. Vergroot de hoek niet zolang dit niet lukt."
  },
  "2.1": {
    "why": "Een diagonaal combineert voor/achterwaarts en zijwaarts bewegen. Als de richting eerder herkenbaar is, kan de volger haar vrije voet passend plaatsen zonder dat de handen het pad corrigeren.",
    "leaderCue": "Nicky: kies rechtdoor of een kleine diagonaal vóór je transfer. Bereid die richting herkenbaar voor en maak ruimte; stuur niet tijdens de stap alsnog opzij.",
    "followerCue": "Linda: wacht op de richting, laat de vrije voet het aangeboden pad volgen en behoud je eigen balans. Kies bij weinig ruimte een kleinere stap.",
    "drill": "Wijs op de vloer een denkbeeldige rechte lijn en twee diagonalen aan. Loop ze ieder solo. Oefen samen zes kleine transfers met willekeurige keuze tussen rechtuit en diagonaal, zonder vooraf aankondigen.",
    "issues": [
      {
        "symptom": "De diagonale uitnodiging eindigt bij Linda rechtdoor.",
        "cause": "De zijwaartse component is mogelijk pas tijdens de stap herkenbaar.",
        "fix": "Pauzeer vóór de transfer en laat de gekozen richting eerder en kleiner ontstaan."
      },
      {
        "symptom": "Linda wordt zijwaarts uit balans getrokken.",
        "cause": "Er wordt mogelijk armsturing gebruikt om de diagonaal groter te maken.",
        "fix": "Verklein de hoek en afstand; herhaal zonder zijwaarts trekken aan het frame."
      }
    ],
    "progression": "Minstens vijf van zes richtingskeuzes komen overeen met de bedoeling; herhaal daarna vanuit twee vertrouwde startposities."
  },
  "2.2": {
    "why": "Bij een cirkelvormig partnerpad is de looprichting iets anders dan de eigen lichaamsrotatie. Door de route op te delen in kleine transfers, kunnen beiden hun balans en ruimte blijven controleren.",
    "leaderCue": "Nicky: kies eerst een klein gezamenlijk kwartcirkelpad. Laat na elke transfer ruimte over voor een stop; kies de terugkeer voordat de route onduidelijk wordt.",
    "followerCue": "Linda: volg het actuele gebogen pad, niet een verwachte volledige cirkel. Behoud zelfstandige steun en vertraag zodra de uitnodiging of beschikbare ruimte onduidelijk wordt.",
    "drill": "Markeer denkbeeldig twee startplaatsen en een kwartcirkel. Loop die solo in beide richtingen. Doe samen drie kleine stappende transfers langs een boog, pauzeer na elk en keer vanuit stabiele steun terug naar vertrouwde basis.",
    "issues": [
      {
        "symptom": "De cirkel wordt steeds groter of sneller.",
        "cause": "De volgende actie wordt mogelijk gekozen vóór stabiliteit is hersteld.",
        "fix": "Beperk de route tot een kwartcirkel en stop na iedere kleine transfer."
      },
      {
        "symptom": "De terugkeer vraagt een onverwachte zijstap.",
        "cause": "De exit is mogelijk nog niet voorbereid vanuit de actuele steun.",
        "fix": "Onderbreek de boog eerder, controleer vrije voeten en oefen alleen de terugkeer."
      }
    ],
    "progression": "Drie compacte kwartcirkelroutes met stabiele stops en duidelijke exit. Dit blijft een rotatieprincipe; een specifieke Around the World-variant vraagt aparte instructie."
  },
  "2.3": {
    "why": "Een verandering van relatieve positie is een gezamenlijk pad door de ruimte. Het eindplaatje is minder belangrijk dan een overgang die beiden kunnen volgen zonder druk, verlies van ritme of botsende voeten.",
    "leaderCue": "Nicky: kies een vertrouwde eindpositie en loop je eigen pad zodanig dat Linda's route vrij blijft. Laat de overgang ontstaan in plaats van haar met armen op de eindplek te zetten.",
    "followerCue": "Linda: behoud een eigen steun bij elke transfer. Blijf reageren op de actuele richting; neem geen nieuwe eindpositie aan voordat de ruimte en uitnodiging daarvoor duidelijk zijn.",
    "drill": "Wijs twee comfortabele bekende posities aan en loop afzonderlijk jullie routes ertussen. Oefen samen vier keer A naar B en terug, telkens met een korte stop halverwege om ruimte en steun te controleren.",
    "issues": [
      {
        "symptom": "Jullie raken elkaar met voeten of benen tijdens de overgang.",
        "cause": "De individuele routes lopen mogelijk door dezelfde ruimte.",
        "fix": "Stop, teken of wijs beide routes aan en pas eerst de pasgrootte aan."
      },
      {
        "symptom": "Het ritme stopt zodra de nieuwe positie wordt bereikt.",
        "cause": "De aandacht ligt mogelijk op het eindplaatje, niet op het vervolg.",
        "fix": "Spreek een vertrouwde basis als exit af en oefen de laatste transfer plus eerste vervolgstap."
      }
    ],
    "progression": "Vier positiewisselingen en veilige terugkeer zonder duwen, ongeplande herstelstap of verlies van zelfstandige balans. Voeg daarna een rustige puls toe."
  },
  "2.4": {
    "why": "Voetplaatsing is niet hetzelfde als gewicht overbrengen. Een onbelaste tap kan expressie toevoegen terwijl de gezamenlijke transfer beschikbaar blijft.",
    "leaderCue": "Nicky: houd tijdens een individueel tapje je steun en partnerinformatie duidelijk. Maak de versiering zo klein dat Linda geen extra gezamenlijke stap ervaart.",
    "followerCue": "Linda: voeg een tap alleen toe als je vrije voet en beschikbare tijd dat toelaten. De volgende gezamenlijke transfer blijft belangrijker dan de versiering.",
    "drill": "Maak solo vier rustige transfers en vier zachte tikjes met de vrije voet. Oefen samen een eenvoudige basis met een afgesproken rustmoment: één partner tikt eenmaal naast de steunvoet, de ander houdt zijn steun. Wissel na zes rondes.",
    "issues": [
      {
        "symptom": "Na de tap staat het gewicht op de tikkende voet.",
        "cause": "Het tikje is mogelijk als transfer uitgevoerd.",
        "fix": "Maak het tikje kleiner en test of de tikkende voet onmiddellijk weer vrij is."
      },
      {
        "symptom": "De partner maakt onbedoeld ook een extra stap.",
        "cause": "De tap verandert mogelijk de gezamenlijke timing of verbinding.",
        "fix": "Oefen tijdens een duidelijke gezamenlijke pauze, met minder lichaamsverplaatsing en een kleine lichte tap."
      }
    ],
    "progression": "Zes individuele taps zonder onbedoelde transfer of extra partnerstap; daarna één tap in een vertrouwde wandelreeks en direct terug naar de basis."
  },
  "2.5": {
    "why": "Improvisatie wordt eenvoudiger als je een beperkt aantal bouwstenen vanuit meerdere starts kunt gebruiken. Een rustige reset na een gemiste actie is daarbij even belangrijk als een nieuwe combinatie.",
    "leaderCue": "Nicky: gebruik eerst slechts wandelen, stop en een bekende richtingswissel. Kies het vervolg op basis van ruimte, steunvoet en Linda's respons, niet uit een vooraf onthouden volgorde.",
    "followerCue": "Linda: blijf bij de actuele beweging. Als iets niet duidelijk is, kies geen eigen onbekende exit: stabiliseer en bevestig samen een vertrouwde basis.",
    "drill": "Maak vijf korte rondes van maximaal vier acties met uitsluitend vertrouwde bouwstenen. Onderbreek tussendoor bewust één ronde, stabiliseer op eigen steun, stem af en herstart met een simpele basis.",
    "issues": [
      {
        "symptom": "Iedere ronde eindigt in dezelfde reeks.",
        "cause": "Een vertrouwde choreografie bepaalt mogelijk het vervolg.",
        "fix": "Begin vanuit een andere bekende positie of kies één andere bouwsteen op het tweede moment."
      },
      {
        "symptom": "Een gemiste actie leidt tot gehaast corrigeren.",
        "cause": "Het geplande vervolg krijgt mogelijk voorrang boven de huidige positie.",
        "fix": "Stop rustig, verifieer steunvoeten en vrije ruimte, en kies een eenvoudige gezamenlijke herstart."
      }
    ],
    "progression": "Vijf verschillende korte, herkenbare reeksen en ten minste één bewuste, comfortabele reset. Voeg pas daarna één nieuwe bouwsteen toe."
  },
  "3.1": {
    "why": "Bij een kleine beweging draagt niet de afstand, maar het duidelijke begin en einde van de gewichtsverplaatsing de informatie. Een rustige respons hoeft geen nieuwe stap te zijn.",
    "leaderCue": "Nicky: verplaats je eigen gewicht eerst rustig naar één kant. Houd je handen op dezelfde comfortabele contactdruk en laat na iedere transfer twee pulsen ruimte.",
    "followerCue": "Linda: volg de aangeboden gewichtsverplaatsing tot je stabiel staat. Wacht daar op een nieuwe uitnodiging; maak geen extra stap om de stilte op te vullen.",
    "drill": "Neem een afgesproken comfortabele houding. Nicky kiest acht kleine transfers in willekeurige richting, met twee rustige pulsen ertussen; Linda noemt na afloop welke uitnodigingen duidelijk waren. Draai de oefenrollen om ter vergelijking.",
    "issues": [
      {
        "symptom": "Linda voelt niet wanneer een nieuwe transfer begint.",
        "cause": "Het begin is mogelijk te klein of de handen bewegen eerder dan het lichaamsgewicht.",
        "fix": "Maak de transfer iets duidelijker met het eigen lichaamsgewicht, zonder meer druk; herhaal dezelfde richting driemaal."
      },
      {
        "symptom": "Een van jullie vult iedere stilte met een stap.",
        "cause": "Een bekend ritmisch patroon wordt automatisch voortgezet.",
        "fix": "Oefen drie transfers met wisselende wachttijd en controleer of jullie zonder extra stap stabiel kunnen blijven."
      }
    ],
    "progression": "Als minstens zes van acht transfers herkenbaar zijn en beiden de contactdruk prettig vinden: varieer de lengte van de pauze op muziek."
  },
  "3.2": {
    "why": "Dezelfde verplaatsing kan anders aanvoelen door het verloop in de tijd. Meer druk toevoegen verandert het contact, maar levert niet vanzelf betere informatie over timing.",
    "leaderCue": "Nicky: kies één kleine zijwaartse transfer. Maak variant A gelijkmatig over twee pulsen; geef variant B een iets duidelijker begin, met dezelfde afstand en contactdruk.",
    "followerCue": "Linda: beschrijf het verschil als geleidelijk of duidelijk begonnen. Benoem ook wanneer de druk verandert; probeer niet vooraf de variant te voorspellen.",
    "drill": "Doe zes transfers met willekeurig A of B. Nicky vertelt de keuze pas nadat Linda haar indruk heeft gegeven. Test daarna dezelfde zes zonder muziek en vergelijk de reacties.",
    "issues": [
      {
        "symptom": "B voelt als harder vastpakken.",
        "cause": "De variatie zit mogelijk vooral in de armspanning.",
        "fix": "Oefen A en B eerst solo. Voeg dan licht contact toe en behoud dezelfde handdruk in beide varianten."
      },
      {
        "symptom": "Linda onderscheidt A en B nauwelijks.",
        "cause": "Het timingverschil is mogelijk te klein of de andere bewegingskenmerken wisselen tegelijk.",
        "fix": "Houd richting, afstand en tempo constant en vergroot alleen het verschil in beginverloop, binnen comfort."
      }
    ],
    "progression": "Bij vier of meer herkenbare verschillen uit zes pogingen zonder onaangename druk: probeer A en B op een tweede richting."
  },
  "3.3": {
    "why": "Persoonlijke expressie en een gezamenlijke richtingsuitnodiging zijn verschillende taken. Een isolatie wordt bruikbaar als je de eigen steun en gewenste informatie naar je partner behoudt.",
    "leaderCue": "Nicky: oefen een kleine ribbenbeweging boven een stabiele steun. Houd de gewenste gezamenlijke pas ongewijzigd en laat Linda vrij in haar lichaamsbeweging.",
    "followerCue": "Linda: onderzoek solo een kleine comfortabele isolatie terwijl je steunvoet dezelfde blijft. Voeg deze alleen toe wanneer je de gezamenlijke richting nog duidelijk voelt.",
    "drill": "Test eerst vier kleine isolaties solo zonder extra voetplaatsing. Dans vervolgens samen vier rustige transfers; één voegt bij twee transfers een eigen kleine isolatie toe. De ander benoemt of dit als nieuwe gezamenlijke stap voelde. Wissel.",
    "issues": [
      {
        "symptom": "De partner zet onbedoeld een extra stap.",
        "cause": "De isolatie verplaatst waarschijnlijk de gezamenlijke richting of contactpunten.",
        "fix": "Verklein de isolatie, oefen met lossere verbinding en controleer eerst of de basisrichting zonder isolatie herkenbaar is."
      },
      {
        "symptom": "De steun verandert of spieren spannen sterk aan.",
        "cause": "Het gekozen bewegingsbereik is mogelijk groter dan beheersbaar.",
        "fix": "Maak de beweging kleiner en oefen solo; laat haar weg zodra zij onprettig aanvoelt."
      }
    ],
    "progression": "Pas als vier rustige transfers met eigen expressie zonder ongeplande stappen lukken: probeer een andere timing."
  },
  "3.4": {
    "why": "Een pauze behoudt de mogelijkheid om verder te bewegen. Door eerst een stabiele situatie te bereiken, kan een hervatting een nieuwe leesbare uitnodiging zijn in plaats van een correctie.",
    "leaderCue": "Nicky: rond een transfer af, laat twee of vier pulsen rust en nodig daarna rustig opnieuw uit met je eigen verplaatsing. Verhoog de grip niet als de tijd verandert.",
    "followerCue": "Linda: blijf beschikbaar op een comfortabele steun; tel tijdens de pauze door. Hervat pas wanneer je daadwerkelijk een nieuwe richting voelt.",
    "drill": "Dans één minuut met slechts drie afgesproken elementen: kleine gewone transfer, pauze van twee of vier pulsen, hervatting. Kies de pauzes tijdens het dansen. Bespreek twee momenten waarop muziek en hervatting voor jullie klopten.",
    "issues": [
      {
        "symptom": "De hervatting voelt als een onverwachte ruk.",
        "cause": "De uitnodiging begint mogelijk te abrupt na de rust.",
        "fix": "Vertraag het begin van de eerste nieuwe transfer; oefen driemaal dezelfde hervatting zonder muziek."
      },
      {
        "symptom": "Tijdens de pauze ontstaat instabiliteit of harde contactdruk.",
        "cause": "Jullie zijn mogelijk gestopt voordat de transfer voldoende stabiel was.",
        "fix": "Kies een kortere verplaatsing en rond haar af vóór de rust; laat de pauze vervallen als de steun niet comfortabel is."
      }
    ],
    "progression": "Na vier comfortabele pauzes en herkenbare hervattingen: wissel de duur op basis van een gekozen muzikale overgang."
  },
  "4.1": {
    "why": "Konpa is een zelfstandige dans met een eigen ritmische basis. Door eerst één gekozen basic zelfstandig te kunnen herhalen, ontstaat ruimte voor een herkenbare groove zonder extra geforceerde lichaamsactie.",
    "leaderCue": "Nicky: gebruik één basisvariant uit de lesbron of een eerder geleerde Konpa-basic. Houd het gekozen ritme vast; vermijd figuren en grote richtingswissels.",
    "followerCue": "Linda: controleer solo waar je gewicht zich bij iedere transfer bevindt. Houd dezelfde ritmiek aan in contact, zonder naar een vertrouwde Kizomba-basic te schakelen.",
    "drill": "Kies samen één concrete basisvariant. Oefen ieder afzonderlijk vier herhalingen met rustige telling. Dans dan dertig seconden samen en test één eenvoudige richtingsverandering. Geen bron beschikbaar? Gebruik een eerder geleerde Konpa-basic; oefen anders eerst alleen rustige transfers zonder die als Konpa-patroon te bestempelen.",
    "issues": [
      {
        "symptom": "De timing verandert zodra jullie draaien.",
        "cause": "De richtingsverandering is mogelijk nog te groot of de basic is niet zelfstandig stabiel.",
        "fix": "Herhaal dertig seconden zonder richtingwissels en voeg daarna één kleinere verandering toe."
      },
      {
        "symptom": "De heupbeweging voelt gemaakt of gespannen.",
        "cause": "De lichaamsactie wordt mogelijk los van de gewichtsverplaatsing afgedwongen.",
        "fix": "Laat de extra heupactie weg; oefen een ontspannen kleine basis en voeg alleen een vrijwillige comfortabele groove toe."
      }
    ],
    "progression": "Als jullie dertig seconden dezelfde basic en één kleine richtingswissel zonder ritmeverlies uitvoeren: onderzoek een tweede vertrouwde richting."
  },
  "4.2": {
    "why": "Een kleine, vloeiende achtvormige beweging kan expressie toevoegen zonder een extra gewichtsactie te eisen. Stabiliteit en ritme blijven belangrijker dan de geometrische vorm.",
    "leaderCue": "Nicky: behoud het ritme van jullie basic wanneer je jouw eigen kleine groove verkent. Laat je partner zelf kiezen hoeveel lichaamsbeweging prettig is.",
    "followerCue": "Linda: begin met een kleine soepele verplaatsing naar links en rechts en onderzoek daarna een zachte circulaire verbinding. Vergroot niet wanneer de knie- of rugbeweging onprettig voelt.",
    "drill": "Oefen solo twintig seconden gewone basis, twintig seconden met een kleine achtvormige bewegingsintentie en twintig seconden basis. Herhaal samen op comfortabele afstand, ieder met zelfstandig gekozen bereik. Tel de puls door.",
    "issues": [
      {
        "symptom": "De figure 8 verandert de basispassen.",
        "cause": "De lichaamsbeweging vraagt mogelijk meer gewichtsverplaatsing dan bedoeld.",
        "fix": "Verklein haar totdat het oorspronkelijke patroon weer mogelijk is; oefen eerst solo zonder extra pas."
      },
      {
        "symptom": "De partner voelt duwende beweging bij heupen of armen.",
        "cause": "Eigen groove wordt mogelijk als gezamenlijke lichaamsactie opgelegd.",
        "fix": "Vergroot de onderlinge afstand en oefen ieder de eigen groove zonder lichamelijke sturing."
      }
    ],
    "progression": "Als twee overgangen van basic naar groove en terug comfortabel lukken zonder ritmeverlies: wissel de momenten op muziek."
  },
  "4.3": {
    "why": "Een goede hold maakt gezamenlijke richting leesbaar en laat onafhankelijke groove bestaan. De afstand is daarom een functionele en wederzijds afgesproken keuze, geen vast voorschrift.",
    "leaderCue": "Nicky: spreek een afstand af, maak een rustige basic en test één kleine richtingsuitnodiging zonder harder vast te houden.",
    "followerCue": "Linda: controleer of je je eigen gewicht en groove kunt behouden. Vraag om een andere afstand als de beweging begrensd of oncomfortabel voelt.",
    "drill": "Kies twee houdingen die beiden prettig vinden. Dans in iedere houding dertig seconden dezelfde bekende basic, inclusief één zachte richtingwissel. Geef daarna ieder een score van 1–5 voor comfort en duidelijkheid.",
    "issues": [
      {
        "symptom": "De groove stopt zodra jullie elkaar vasthouden.",
        "cause": "De gekozen houding beperkt mogelijk zelfstandige beweging.",
        "fix": "Maak meer ruimte, ontspan het contact en test opnieuw eerst alleen de basic."
      },
      {
        "symptom": "Een richtingwissel voelt als trekken.",
        "cause": "De uitnodiging is mogelijk te groot of begint in de armen.",
        "fix": "Oefen de kleine richtingswisseling vanuit eigen verplaatsing en behoud dezelfde comfortabele contactdruk."
      }
    ],
    "progression": "Gebruik de houding die beiden minstens 4 op 5 voor comfort geven en waarin de richtingwissel herkenbaar blijft. Experimenteer pas daarna met een andere afstand."
  },
  "4.4": {
    "why": "Een voet kan de vloer aanraken zonder het lichaamsgewicht over te nemen. Het onderscheid bepaalt of een versiering extra gezamenlijke richting veroorzaakt of naast de basic kan bestaan.",
    "leaderCue": "Nicky: voeg alleen op een stabiele steun een kleine onbelaste tap toe. Laat de partner haar basic voortzetten; breng daarna de vrije voet terug vóór de volgende bedoelde transfer.",
    "followerCue": "Linda: voel eerst welke voet werkelijk steun geeft. Oefen een tap als persoonlijke versiering zonder de richting of timing van de gezamenlijke basis te veranderen.",
    "drill": "Oefen ieder viermaal dezelfde bekende basic met één kleine vrijevoet-tap op een zelfgekozen passend moment. Dans samen en laat één partner telkens één tap doen; de ander behoudt de basic. Wissel na vier herhalingen.",
    "issues": [
      {
        "symptom": "Na de tap begint de volgende pas met de verkeerde voet.",
        "cause": "De tap nam mogelijk onbedoeld gewicht over.",
        "fix": "Oefen staand: raak de vloer licht aan met de vrije voet en til haar weer op zonder extra gewichtsverplaatsing. Voeg pas daarna de tap terug toe."
      },
      {
        "symptom": "De partner stopt of volgt de tap onbedoeld.",
        "cause": "De versiering geeft mogelijk een nieuwe gezamenlijke impuls.",
        "fix": "Verklein de tap en oefen onderling met meer ruimte; behoud hetzelfde basisritme en dezelfde richtingsinformatie."
      }
    ],
    "progression": "Na vier duidelijke terugkeren naar de basic zonder dat de ander hoeft te corrigeren: test een andere haalbare tapplaatsing."
  },
  "4.5": {
    "why": "De kwaliteit van Gouyad-expressie hangt niet af van fysieke nabijheid. De beweging wordt pas een bruikbare gezamenlijke ervaring als ieder eigen ritme, lichaamsbereik en grenzen kan kiezen.",
    "leaderCue": "Nicky: vraag vóór de oefening welke afstand prettig is. Houd de eigen lichaamsbeweging klein en laat ruimte voor een afwijkende groove of een stop van Linda.",
    "followerCue": "Linda: kies zelfstandig een kleine circulaire of achtvormige intentie binnen jouw comfort. Zeg direct 'meer ruimte' of 'stop' zodra dat nodig is; je hoeft de demonstratie niet te kopiëren.",
    "drill": "Maak een stopafspraak voordat jullie beginnen. Oefen twintig seconden apart, gevolgd door twintig seconden samen op een overeengekomen afstand. Test eenmaal bewust 'meer ruimte' en stop; daarna hervatten alleen als beiden dat willen.",
    "issues": [
      {
        "symptom": "Een partner voelt dat de lichaamsbeweging wordt opgelegd.",
        "cause": "Nabijheid of contactdruk is mogelijk groter dan afgesproken.",
        "fix": "Stop samen, vergroot afstand en ga terug naar individuele groove. Hervat alleen na nieuwe instemming."
      },
      {
        "symptom": "De basisgroove verdwijnt zodra de lichaamsbeweging groter wordt.",
        "cause": "Het gekozen bereik maakt de gewichtscontrole mogelijk moeilijker.",
        "fix": "Verklein de lichaamsbeweging en tel de basispuls. Gebruik desnoods alleen rustige eigen gewichtsverplaatsingen."
      }
    ],
    "progression": "Als beiden de afstand prettig vinden, ritme behouden en een stop direct mogelijk is: varieer alleen timing of richting, niet automatisch de nabijheid."
  },
  "5.1": {
    "why": "De muziekpuls is het referentiekader; je transferfrequentie kan daar een andere verhouding toe hebben. Dat is iets anders dan de muziek zelf sneller of langzamer maken.",
    "leaderCue": "Nicky: oefen met de visuele metronoom vier pulsen één transfer per puls, daarna vier pulsen één transfer per twee pulsen. Kondig de langere transfer aan met je eigen bewegingsverloop.",
    "followerCue": "Linda: tel de onderliggende pulsen door, ook bij minder stappen. Blijf bij de aangeboden transfer totdat een volgende beweging herkenbaar wordt.",
    "drill": "Kies 70 BPM op de visuele metronoom. Dans vier pulsen normaal, vier pulsen langzamer en vier normaal: in totaal 10 transfers. Herhaal tweemaal en laat Nicky daarna het wisselmoment kiezen terwijl Linda blijft tellen.",
    "issues": [
      {
        "symptom": "Linda zet een extra stap halverwege een langzame transfer.",
        "cause": "De wijziging in stapfrequentie is mogelijk niet tijdig herkenbaar.",
        "fix": "Oefen eerst de langere transfer afzonderlijk over twee pulsen en voeg pas daarna de overgang naar de gewone timing toe."
      },
      {
        "symptom": "Na de langzame passage raken jullie de tel kwijt.",
        "cause": "De muziekpuls is mogelijk niet onafhankelijk van de stappen bijgehouden.",
        "fix": "Tel vier pulsen zonder te stappen en oefen daarna de overgang opnieuw met visuele puls."
      }
    ],
    "progression": "Als twee reeksen correct lukken zonder extra transfer of ruk: varieer de lengte van de langzame passage zonder vooraf het wisselmoment te zeggen."
  },
  "5.2": {
    "why": "Vertraging verandert de tijd waarin dezelfde beweging plaatsvindt. Als gewicht en afstand beheersbaar blijven, kan de beweging langzaam verlopen zonder dat de ene partner de andere tegenhoudt.",
    "leaderCue": "Nicky: kies dezelfde kleine zijwaartse transfer voor variant A en B. Verdeel A over één puls en B over twee; maak het begin geleidelijk en houd de contactdruk gelijk.",
    "followerCue": "Linda: volg het geleidelijke verloop zonder al halverwege de tweede transfer te beginnen. Rond de verplaatsing comfortabel af en behoud je eigen steun.",
    "drill": "Kies een rustige visuele puls. Doe solo vier korte transfers over één puls en vier over twee pulsen. Herhaal samen driemaal in gemengde volgorde. Beoordeel of de langere beweging continu blijft en de volgende normale pas herkenbaar is.",
    "issues": [
      {
        "symptom": "De slow motion voelt schokkerig.",
        "cause": "De beweging stopt mogelijk halverwege in plaats van geleidelijk verder te lopen.",
        "fix": "Verklein de afstand en probeer de verplaatsing gelijkmatig over twee pulsen te verdelen; laat langere timing voorlopig weg."
      },
      {
        "symptom": "Er ontstaat gespannen contact bij het vertragen.",
        "cause": "De timing wordt mogelijk met armen geremd in plaats van met eigen bewegingsverloop aangegeven.",
        "fix": "Oefen eerst solo en vervolgens met licht contact; laat de partner stoppen als de timing niet comfortabel is."
      }
    ],
    "progression": "Bij zes van acht vloeiende gezamenlijke transfers zonder extra druk: varieer een langere transfer binnen jullie gewone basic."
  },
  "5.3": {
    "why": "Een accent markeert iets in muziek of beweging, terwijl een stop daadwerkelijk minder of geen verplaatsing geeft. Door momentum vroeg af te bouwen blijft het onderscheid leesbaar en comfortabel.",
    "leaderCue": "Nicky: laat een accent eens ontstaan uit het verloop van een kleine transfer zonder deze te stoppen. Bereid een echte stop eerder voor en vermijd iedere abrupte armrem.",
    "followerCue": "Linda: rond de actuele beweging af met eigen balans en neem geen hervattingspas vanzelf. Beschrijf of je een accent, een stop of onduidelijkheid voelde.",
    "drill": "Oefen eerst één accent en één stabiele stop afzonderlijk. Dans daarna zes korte fragmenten; Nicky kiest accent of stop en Linda zegt pas achteraf welke zij voelde. Tel tijdens een stop door.",
    "issues": [
      {
        "symptom": "Ieder accent wordt ervaren als een stop.",
        "cause": "Het accent onderbreekt mogelijk onbedoeld de transfer.",
        "fix": "Laat de gekozen verplaatsing doorlopen; markeer de puls alleen met een kleine verandering in het bewegingsverloop."
      },
      {
        "symptom": "Een stop vraagt een herstelstap.",
        "cause": "De snelheid of omvang van de voorgaande beweging is mogelijk te groot.",
        "fix": "Verklein de voorafgaande verplaatsing en bereid de stabiele steun eerder voor; oefen een rustige hervatting afzonderlijk."
      }
    ],
    "progression": "Bij vier of meer herkenbare accenten/stops uit zes pogingen zonder verlies van balans: verbind de keuze aan een hoorbaar muzikaal moment."
  },
  "5.4": {
    "why": "Een technical wordt herbruikbaar als je de gemeenschappelijke bewegingskern en steunmomenten begrijpt. Dan kun je vanuit een passende entree leiden zonder dat de partner een volledig patroon moet raden.",
    "leaderCue": "Nicky: teken voor een bekende veilige combinatie de entree, kern en exit. Markeer waar beide partners gewicht dragen en kies slechts één kernactie die zonder forceren kan worden uitgenodigd.",
    "followerCue": "Linda: loop eerst je eigen pad in rustige telling. Benoem bij ieder overgangsmoment welke voet steun draagt; wacht in partnerdans op de actuele uitnodiging in plaats van de volgende pas te onthouden.",
    "drill": "Kies één haalbare deelcombinatie uit de bron of jullie repertoire; sla onbeheerste trucs over. Oefen drie soloherhalingen, daarna drie gezamenlijke herhalingen. Test vervolgens twee willekeurige keuzes: vanuit dezelfde entree de technische kern of de vertrouwde basic.",
    "issues": [
      {
        "symptom": "De combinatie lukt alleen als Linda vooraf weet wat komt.",
        "cause": "De richting of transfer van minstens één overgang wordt mogelijk niet duidelijk uitgenodigd.",
        "fix": "Isoleer het eerste onduidelijke moment en oefen het naast één herkenbaar alternatief; keer tussendoor terug naar de basis."
      },
      {
        "symptom": "De variatie eindigt instabiel of met extra passen.",
        "cause": "De draagvoet, uitgangspositie of beschikbare ruimte past mogelijk niet bij de gekozen exit.",
        "fix": "Gebruik de vertrouwde exit en controleer solo de steunmomenten en ruimte; test een nieuwe exit pas als de kern stabiel is."
      }
    ],
    "progression": "Na drie stabiele herhalingen en een herkenbaar alternatief zonder vooraf afgesproken patroon: onderzoek één andere veilige entree of exit."
  },
  "5.5": {
    "why": "Ritmische variatie verandert niet automatisch de bewegingskern. Door één timingparameter tegelijk te wijzigen, wordt zichtbaar welk probleem door richting en welk probleem door ritme ontstaat.",
    "leaderCue": "Nicky: kies een stabiele technische kern in normale telling. Verleng bijvoorbeeld één beheersbare transfer van één naar twee pulsen, zonder tegelijk de richting te veranderen.",
    "followerCue": "Linda: benoem voor de kern waar de steunvoet staat. Volg de gewijzigde transferduur zonder een extra stap op de tussenpuls te plannen.",
    "drill": "Oefen een korte veilige bekende combinatie in normale timing. Kies één concrete timingvariant, bijvoorbeeld een langere transfer, en maak die eerst solo. Herhaal samen drie gewone en drie gevarieerde uitvoeringen in willekeurige volgorde; keer telkens terug naar dezelfde basic.",
    "issues": [
      {
        "symptom": "Linda wisselt steunvoet op een moment dat geen transfer bedoeld was.",
        "cause": "De timingvariant is mogelijk onvoldoende onderscheiden van een extra voetactie.",
        "fix": "Oefen alleen de betreffende transfer over twee pulsen; voeg geen extra voetversiering toe totdat de uitnodiging helder is."
      },
      {
        "symptom": "De richting verandert onbedoeld zodra het ritme wijzigt.",
        "cause": "Timing en mechanica worden misschien tegelijk aangepast.",
        "fix": "Behoud precies dezelfde veilige kern en verander alleen één tijdsduur. Loop daarna weer de normale variant."
      }
    ],
    "progression": "Als drie uitvoeringen met de variant stabiel terugkeren naar de basic: kies pas dan een andere ritmische variatie en benoem waar de afwijking ten opzichte van de puls werkelijk zit."
  },
  "5.6": {
    "why": "Muzikale frasering is niet hetzelfde als iedere tel invullen. Door uit enkele beheerste acties te kiezen op betekenisvolle momenten, ontstaat samenhang zonder dat nieuwe figuren nodig zijn.",
    "leaderCue": "Nicky: kies maximaal drie beschikbare acties: een gewone transfer, rustige vertraging en stabiele pauze. Luister op een muzikaal overgangsmoment en kies alleen wat nu bij ruimte en steun past.",
    "followerCue": "Linda: luister mee, behoud balans en laat muzikale expressie klein genoeg dat de actuele gezamenlijke richting herkenbaar blijft. Vertel achteraf welke keuze bij muziek en contact aansloot.",
    "drill": "Luister één keer naar een kort fragment en benoem samen twee hoorbare veranderingen, bijvoorbeeld in dynamiek of ritme. Dans het opnieuw met jullie drie beschikbare acties. Dans nogmaals met andere keuzes en bespreek welke door beweging of muziek werden ingegeven.",
    "issues": [
      {
        "symptom": "Er volgt op ieder accent een nieuwe figuur.",
        "cause": "Muzikale interpretatie wordt mogelijk verward met het tonen van techniek.",
        "fix": "Beperk de ronde tot basic en één pauze; gebruik de gewone basis bewust als keuze en luister naar het verschil."
      },
      {
        "symptom": "Een muzikaal passend idee leidt tot een onduidelijke partneractie.",
        "cause": "De gekozen actie houdt mogelijk geen rekening met de steun of beweging die al gaande is.",
        "fix": "Stel de technische keuze uit, voltooi de actuele transfer en neem de eerstvolgende comfortabele gelegenheid."
      }
    ],
    "progression": "Als jullie twee keuzes concreet kunnen koppelen aan muziek én beide partners ze comfortabel vonden: dans een ander fragment met dezelfde beperkte set acties."
  }
};
for (const l of lessons) l.coach = coachData[l.code];
