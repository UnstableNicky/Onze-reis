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
