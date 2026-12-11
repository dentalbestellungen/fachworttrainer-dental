// Lern- & Prüfungsakademie Dental – zentrale Fachwortdatenbank
const fachwoerter = [
  {
    "id": 1,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Approximal",
    "erklaerung": "Dem Nachbarzahn zugewandt."
  },
  {
    "id": 2,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Fissur",
    "erklaerung": "Schmale Vertiefung zwischen Erhebungen der Zahnoberfläche."
  },
  {
    "id": 3,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Zervikal",
    "erklaerung": "Zum Zahnhals hin gelegen."
  },
  {
    "id": 4,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Mesial",
    "erklaerung": "Zur Mitte des Zahnbogens hin gelegen."
  },
  {
    "id": 5,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Distal",
    "erklaerung": "Von der Mitte des Zahnbogens weg gelegen."
  },
  {
    "id": 6,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Vestibulär",
    "erklaerung": "Zum Mundvorhof hin gelegen."
  },
  {
    "id": 7,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Oral",
    "erklaerung": "Zur Mundhöhle hin gelegen."
  },
  {
    "id": 8,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Bukkal",
    "erklaerung": "Zur Wange hin gelegen."
  },
  {
    "id": 9,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Labial",
    "erklaerung": "Zur Lippe hin gelegen."
  },
  {
    "id": 10,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Lingual",
    "erklaerung": "Zur Zunge hin gelegen."
  },
  {
    "id": 11,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Palatinal",
    "erklaerung": "Zum Gaumen hin gelegen."
  },
  {
    "id": 12,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Okklusal",
    "erklaerung": "Zur Kaufläche hin gelegen."
  },
  {
    "id": 13,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Inzisal",
    "erklaerung": "Zur Schneidekante hin gelegen."
  },
  {
    "id": 14,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Apikal",
    "erklaerung": "Zur Wurzelspitze hin gelegen."
  },
  {
    "id": 15,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Koronal",
    "erklaerung": "Zur Zahnkrone hin gelegen."
  },
  {
    "id": 16,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Zahnschmelz",
    "erklaerung": "Hoch mineralisierte äußere Hartsubstanz der Zahnkrone."
  },
  {
    "id": 17,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Dentin",
    "erklaerung": "Zahnhartsubstanz unter Schmelz und Wurzelzement."
  },
  {
    "id": 18,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Pulpa",
    "erklaerung": "Gefäß- und nervenreiches Weichgewebe im Zahninneren."
  },
  {
    "id": 19,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Wurzelzement",
    "erklaerung": "Mineralisiertes Gewebe auf der Zahnwurzel."
  },
  {
    "id": 20,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Parodontium",
    "erklaerung": "Zahnhalteapparat aus Gingiva, Wurzelzement, Desmodont und Alveolarknochen."
  },
  {
    "id": 21,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Gingiva",
    "erklaerung": "Zahnfleisch als Teil des Zahnhalteapparats."
  },
  {
    "id": 22,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Desmodont",
    "erklaerung": "Faserreiches Gewebe zwischen Wurzelzement und Alveolarknochen."
  },
  {
    "id": 23,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Alveole",
    "erklaerung": "Knöchernes Zahnfach."
  },
  {
    "id": 24,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Alveolarfortsatz",
    "erklaerung": "Zahntragender Knochenabschnitt des Kiefers."
  },
  {
    "id": 25,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Zahnkrone",
    "erklaerung": "Anatomischer Zahnabschnitt, der von Schmelz bedeckt ist."
  },
  {
    "id": 26,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Zahnhals",
    "erklaerung": "Übergangsbereich zwischen Zahnkrone und Zahnwurzel."
  },
  {
    "id": 27,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Zahnwurzel",
    "erklaerung": "Zahnabschnitt, der den Zahn im Zahnhalteapparat verankert."
  },
  {
    "id": 28,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Apex",
    "erklaerung": "Spitze der Zahnwurzel."
  },
  {
    "id": 29,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Foramen apicale",
    "erklaerung": "Öffnung im Bereich der Wurzelspitze für Gefäße und Nerven."
  },
  {
    "id": 30,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Pulpakammer",
    "erklaerung": "Hohlraum für die Kronenpulpa."
  },
  {
    "id": 31,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Wurzelkanal",
    "erklaerung": "Hohlraum innerhalb der Wurzel, der Pulpagewebe enthält."
  },
  {
    "id": 32,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Höcker",
    "erklaerung": "Erhebung auf der Kaufläche eines Zahnes."
  },
  {
    "id": 33,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Randleiste",
    "erklaerung": "Erhabene Begrenzung einer Kaufläche oder oralen Frontzahnfläche."
  },
  {
    "id": 34,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Fossa",
    "erklaerung": "Muldenförmige Vertiefung einer Zahnoberfläche."
  },
  {
    "id": 35,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Grübchen",
    "erklaerung": "Kleine punktförmige Vertiefung einer Zahnoberfläche."
  },
  {
    "id": 36,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Schneidekante",
    "erklaerung": "Schneidender Rand eines Frontzahnes."
  },
  {
    "id": 37,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Kontaktfläche",
    "erklaerung": "Bereich der Berührung benachbarter Zähne."
  },
  {
    "id": 38,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Äquator",
    "erklaerung": "Linie der größten Umfangswölbung einer Zahnkrone bezogen auf eine Achse."
  },
  {
    "id": 39,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Cingulum",
    "erklaerung": "Zervikale Wölbung auf der oralen Fläche eines Frontzahnes."
  },
  {
    "id": 40,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Mamelon",
    "erklaerung": "Kleine rundliche Erhebung an der Schneidekante frisch durchgebrochener Schneidezähne."
  },
  {
    "id": 41,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Inzisivus",
    "erklaerung": "Schneidezahn zum Abbeißen."
  },
  {
    "id": 42,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Caninus",
    "erklaerung": "Eckzahn mit ausgeprägter Kronenspitze."
  },
  {
    "id": 43,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Prämolar",
    "erklaerung": "Kleiner Backenzahn zwischen Eckzahn und Molaren."
  },
  {
    "id": 44,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Molar",
    "erklaerung": "Großer Backenzahn mit ausgeprägter Kaufläche."
  },
  {
    "id": 45,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Dentition",
    "erklaerung": "Zahnbestand beziehungsweise Entwicklung und Durchbruch der Zähne."
  },
  {
    "id": 46,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Milchgebiss",
    "erklaerung": "Erste natürliche Bezahnung mit normalerweise 20 Zähnen."
  },
  {
    "id": 47,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Bleibendes Gebiss",
    "erklaerung": "Zweite natürliche Bezahnung mit normalerweise bis zu 32 Zähnen."
  },
  {
    "id": 48,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "FDI-Zahnschema",
    "erklaerung": "Zweistelliges System zur Kennzeichnung von Quadrant und Zahnposition."
  },
  {
    "id": 49,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Quadrant",
    "erklaerung": "Eines der vier Viertel des Ober- und Unterkiefergebisses."
  },
  {
    "id": 50,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Furkation",
    "erklaerung": "Teilungsbereich der Wurzeln eines mehrwurzeligen Zahnes."
  },
  {
    "id": 51,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Okklusion",
    "erklaerung": "Kontakt zwischen Zähnen des Ober- und Unterkiefers."
  },
  {
    "id": 52,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Artikulation",
    "erklaerung": "Dynamische Zahnkontakte bei Unterkieferbewegungen."
  },
  {
    "id": 53,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Protrusion",
    "erklaerung": "Vorwärtsbewegung des Unterkiefers."
  },
  {
    "id": 54,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Retrusion",
    "erklaerung": "Rückwärtsbewegung des Unterkiefers."
  },
  {
    "id": 55,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Laterotrusion",
    "erklaerung": "Seitwärtsbewegung des Unterkiefers zur Arbeitsseite."
  },
  {
    "id": 56,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Mediotrusion",
    "erklaerung": "Bewegung des Kondylus der Gegenseite nach medial."
  },
  {
    "id": 57,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Arbeitsseite",
    "erklaerung": "Seite, zu der sich der Unterkiefer bei einer Seitwärtsbewegung bewegt."
  },
  {
    "id": 58,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Balanceseite",
    "erklaerung": "Der Arbeitsseite gegenüberliegende Seite."
  },
  {
    "id": 59,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Kondylus",
    "erklaerung": "Gelenkkopf des Unterkiefers."
  },
  {
    "id": 60,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Diskus articularis",
    "erklaerung": "Faserknorpelige Gelenkscheibe im Kiefergelenk."
  },
  {
    "id": 61,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Gelenkgrube",
    "erklaerung": "Vertiefung des Schläfenbeins zur Aufnahme des Unterkiefergelenkkopfes."
  },
  {
    "id": 62,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Gelenkbahn",
    "erklaerung": "Bewegungsbahn des Kondylus bei Unterkieferbewegungen."
  },
  {
    "id": 63,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Bennett-Winkel",
    "erklaerung": "Winkel zwischen Sagittalrichtung und Bahn des mediotrusiven Kondylus in der Horizontalebene."
  },
  {
    "id": 64,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Bennett-Bewegung",
    "erklaerung": "Seitliche Verschiebung des Unterkiefers bei Laterotrusion."
  },
  {
    "id": 65,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Interkuspidation",
    "erklaerung": "Verzahnung der Höcker mit den gegenüberliegenden Zahnflächen."
  },
  {
    "id": 66,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Maximale Interkuspidation",
    "erklaerung": "Position mit maximaler Verzahnung unabhängig von der Gelenkposition."
  },
  {
    "id": 67,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Zentrische Relation",
    "erklaerung": "Gelenkbezogene Referenzposition des Unterkiefers unabhängig von Zahnkontakten."
  },
  {
    "id": 68,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Statische Okklusion",
    "erklaerung": "Zahnkontakte ohne Unterkieferbewegung."
  },
  {
    "id": 69,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Dynamische Okklusion",
    "erklaerung": "Zahnkontakte während Unterkieferbewegungen."
  },
  {
    "id": 70,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Frontzahnführung",
    "erklaerung": "Führung des Unterkiefers durch Frontzahnkontakte."
  },
  {
    "id": 71,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Eckzahnführung",
    "erklaerung": "Seitliche Führung durch Eckzahnkontakte mit Entlastung der Seitenzähne."
  },
  {
    "id": 72,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Gruppenführung",
    "erklaerung": "Seitliche Führung durch mehrere Zähne der Arbeitsseite."
  },
  {
    "id": 73,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Disklusion",
    "erklaerung": "Aufhebung von Zahnkontakten bei einer Bewegung."
  },
  {
    "id": 74,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Frühkontakt",
    "erklaerung": "Zahnkontakt, der vor den vorgesehenen weiteren Kontakten eintritt."
  },
  {
    "id": 75,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Störkontakt",
    "erklaerung": "Zahnkontakt, der eine vorgesehene Kieferbewegung beeinträchtigt."
  },
  {
    "id": 76,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Overjet",
    "erklaerung": "Horizontaler Abstand zwischen oberen und unteren Schneidezähnen."
  },
  {
    "id": 77,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Overbite",
    "erklaerung": "Vertikale Überdeckung der unteren durch die oberen Schneidezähne."
  },
  {
    "id": 78,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Kreuzbiss",
    "erklaerung": "Umgekehrte transversale oder sagittale Zuordnung antagonistischer Zähne."
  },
  {
    "id": 79,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Offener Biss",
    "erklaerung": "Fehlender Zahnkontakt in einem Bereich bei geschlossenem Gebiss."
  },
  {
    "id": 80,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Tiefbiss",
    "erklaerung": "Übermäßig große vertikale Frontzahnüberdeckung."
  },
  {
    "id": 81,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Kopfbiss",
    "erklaerung": "Schneidekanten- oder Höckerkontakt ohne übliche Überdeckung."
  },
  {
    "id": 82,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Spee-Kurve",
    "erklaerung": "Sagittale Krümmung der Okklusionslinie."
  },
  {
    "id": 83,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Wilson-Kurve",
    "erklaerung": "Transversale Krümmung der Seitenzahnkauflächen."
  },
  {
    "id": 84,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Okklusionsebene",
    "erklaerung": "Gedachte Bezugsebene der Schneidekanten und Kauflächen."
  },
  {
    "id": 85,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Ruhelage",
    "erklaerung": "Physiologische Unterkieferhaltung bei entspannter Muskulatur."
  },
  {
    "id": 86,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Interokklusalabstand",
    "erklaerung": "Abstand zwischen Zahnreihen bei einer definierten Kieferposition."
  },
  {
    "id": 87,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Vertikaldimension",
    "erklaerung": "Vertikaler Abstand zwischen festgelegten Bezugspunkten."
  },
  {
    "id": 88,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Artikulator",
    "erklaerung": "Gerät zur Simulation von Kieferbeziehungen und Unterkieferbewegungen."
  },
  {
    "id": 89,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Gesichtsbogen",
    "erklaerung": "Hilfsmittel zur Übertragung der Oberkieferlage in einen Artikulator."
  },
  {
    "id": 90,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Bissregistrat",
    "erklaerung": "Aufzeichnung einer definierten Kieferrelation."
  },
  {
    "id": 91,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Inzisalstift",
    "erklaerung": "Artikulatorbauteil zur Einstellung und Kontrolle der vertikalen Lage."
  },
  {
    "id": 92,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Inzisalteller",
    "erklaerung": "Führungsfläche für den Inzisalstift."
  },
  {
    "id": 93,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Scharnierachse",
    "erklaerung": "Gedachte Achse einer rotatorischen Unterkieferbewegung."
  },
  {
    "id": 94,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Rotation",
    "erklaerung": "Drehbewegung des Unterkiefers um eine Achse."
  },
  {
    "id": 95,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Translation",
    "erklaerung": "Gleitende Verschiebung des Unterkiefers beziehungsweise Kondylus."
  },
  {
    "id": 96,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Masseter",
    "erklaerung": "Kaumuskel, der vor allem den Unterkiefer anhebt."
  },
  {
    "id": 97,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Temporalis",
    "erklaerung": "Kaumuskel, der den Unterkiefer anhebt und teilweise zurückzieht."
  },
  {
    "id": 98,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Bruxismus",
    "erklaerung": "Wiederholte Kaumuskelaktivität wie Pressen oder Knirschen."
  },
  {
    "id": 99,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Antagonist",
    "erklaerung": "Zahn des Gegenkiefers, der einem Zahn funktionell gegenübersteht."
  },
  {
    "id": 100,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Stützhöcker",
    "erklaerung": "Höcker, der wesentlich zur vertikalen Abstützung beiträgt."
  },
  {
    "id": 101,
    "kategorie": "Werkstoffkunde",
    "begriff": "Zirkonoxid",
    "erklaerung": "Oxidkeramik auf Basis von Zirkoniumdioxid für dentale Restaurationen."
  },
  {
    "id": 102,
    "kategorie": "Werkstoffkunde",
    "begriff": "Lithiumdisilikat",
    "erklaerung": "Glaskeramik mit Lithiumdisilikatkristallen."
  },
  {
    "id": 103,
    "kategorie": "Werkstoffkunde",
    "begriff": "Elastizitätsmodul",
    "erklaerung": "Kennwert für die Steifigkeit eines Werkstoffs bei elastischer Verformung."
  },
  {
    "id": 104,
    "kategorie": "Werkstoffkunde",
    "begriff": "Oxidkeramik",
    "erklaerung": "Keramik, deren wesentliche Bestandteile Metalloxide sind."
  },
  {
    "id": 105,
    "kategorie": "Werkstoffkunde",
    "begriff": "Glaskeramik",
    "erklaerung": "Werkstoff mit kristallinen Phasen in einer glasigen Matrix."
  },
  {
    "id": 106,
    "kategorie": "Werkstoffkunde",
    "begriff": "Feldspatkeramik",
    "erklaerung": "Dental verwendete silikatische Keramik auf Feldspatbasis."
  },
  {
    "id": 107,
    "kategorie": "Werkstoffkunde",
    "begriff": "Aluminiumoxid",
    "erklaerung": "Oxidkeramischer Werkstoff mit hoher Härte."
  },
  {
    "id": 108,
    "kategorie": "Werkstoffkunde",
    "begriff": "Yttriumoxid",
    "erklaerung": "Stabilisierender Zusatz in vielen dentalen Zirkonoxidkeramiken."
  },
  {
    "id": 109,
    "kategorie": "Werkstoffkunde",
    "begriff": "PMMA",
    "erklaerung": "Polymethylmethacrylat, ein Kunststoff etwa für Prothesenbasen."
  },
  {
    "id": 110,
    "kategorie": "Werkstoffkunde",
    "begriff": "Komposit",
    "erklaerung": "Verbundwerkstoff aus organischer Matrix und anorganischen Füllstoffen."
  },
  {
    "id": 111,
    "kategorie": "Werkstoffkunde",
    "begriff": "Polymer",
    "erklaerung": "Makromolekularer Werkstoff aus wiederkehrenden Bausteinen."
  },
  {
    "id": 112,
    "kategorie": "Werkstoffkunde",
    "begriff": "Monomer",
    "erklaerung": "Kleines Molekül, das an einer Polymerbildung teilnehmen kann."
  },
  {
    "id": 113,
    "kategorie": "Werkstoffkunde",
    "begriff": "Polymerisation",
    "erklaerung": "Chemische Verknüpfung von Monomeren zu Polymeren."
  },
  {
    "id": 114,
    "kategorie": "Werkstoffkunde",
    "begriff": "Vernetzung",
    "erklaerung": "Chemische Verbindung von Polymerketten zu einem Netzwerk."
  },
  {
    "id": 115,
    "kategorie": "Werkstoffkunde",
    "begriff": "Thermoplast",
    "erklaerung": "Kunststoff, der bei Erwärmung erweicht und wieder formbar wird."
  },
  {
    "id": 116,
    "kategorie": "Werkstoffkunde",
    "begriff": "Duroplast",
    "erklaerung": "Vernetzter Kunststoff, der nach dem Aushärten nicht schmelzbar umformbar ist."
  },
  {
    "id": 117,
    "kategorie": "Werkstoffkunde",
    "begriff": "Elastomer",
    "erklaerung": "Vernetzter Kunststoff mit ausgeprägter reversibler Dehnbarkeit."
  },
  {
    "id": 118,
    "kategorie": "Werkstoffkunde",
    "begriff": "Legierung",
    "erklaerung": "Metallischer Werkstoff aus mindestens zwei chemischen Elementen."
  },
  {
    "id": 119,
    "kategorie": "Werkstoffkunde",
    "begriff": "Kobalt-Chrom",
    "erklaerung": "Legierungssystem für zahlreiche metallische Dentalgerüste."
  },
  {
    "id": 120,
    "kategorie": "Werkstoffkunde",
    "begriff": "Titan",
    "erklaerung": "Metall mit geringer Dichte und guter Korrosionsbeständigkeit."
  },
  {
    "id": 121,
    "kategorie": "Werkstoffkunde",
    "begriff": "Edelmetall",
    "erklaerung": "Metall mit vergleichsweise geringer chemischer Reaktivität."
  },
  {
    "id": 122,
    "kategorie": "Werkstoffkunde",
    "begriff": "Korrosion",
    "erklaerung": "Werkstoffschädigung durch chemische oder elektrochemische Wechselwirkung."
  },
  {
    "id": 123,
    "kategorie": "Werkstoffkunde",
    "begriff": "Passivierung",
    "erklaerung": "Bildung einer schützenden Oberflächenschicht, die Korrosion hemmt."
  },
  {
    "id": 124,
    "kategorie": "Werkstoffkunde",
    "begriff": "Härte",
    "erklaerung": "Widerstand gegen das Eindringen eines anderen Körpers."
  },
  {
    "id": 125,
    "kategorie": "Werkstoffkunde",
    "begriff": "Biegefestigkeit",
    "erklaerung": "Maximale Biegespannung, die ein Werkstoff im definierten Versuch erträgt."
  },
  {
    "id": 126,
    "kategorie": "Werkstoffkunde",
    "begriff": "Zugfestigkeit",
    "erklaerung": "Maximale technische Zugspannung im Zugversuch."
  },
  {
    "id": 127,
    "kategorie": "Werkstoffkunde",
    "begriff": "Druckfestigkeit",
    "erklaerung": "Widerstand gegen Versagen unter Druckbeanspruchung."
  },
  {
    "id": 128,
    "kategorie": "Werkstoffkunde",
    "begriff": "Bruchzähigkeit",
    "erklaerung": "Widerstand gegen die Ausbreitung eines vorhandenen Risses."
  },
  {
    "id": 129,
    "kategorie": "Werkstoffkunde",
    "begriff": "Duktilität",
    "erklaerung": "Fähigkeit zur plastischen Verformung vor dem Bruch."
  },
  {
    "id": 130,
    "kategorie": "Werkstoffkunde",
    "begriff": "Sprödigkeit",
    "erklaerung": "Neigung zum Bruch bei geringer plastischer Verformung."
  },
  {
    "id": 131,
    "kategorie": "Werkstoffkunde",
    "begriff": "Elastizität",
    "erklaerung": "Fähigkeit zur reversiblen Verformung."
  },
  {
    "id": 132,
    "kategorie": "Werkstoffkunde",
    "begriff": "Plastizität",
    "erklaerung": "Fähigkeit zur bleibenden Verformung."
  },
  {
    "id": 133,
    "kategorie": "Werkstoffkunde",
    "begriff": "Ermüdung",
    "erklaerung": "Schädigung eines Werkstoffs durch wiederholte Beanspruchung."
  },
  {
    "id": 134,
    "kategorie": "Werkstoffkunde",
    "begriff": "Abrasion",
    "erklaerung": "Mechanischer Materialabtrag durch Reibung oder abrasive Partikel."
  },
  {
    "id": 135,
    "kategorie": "Werkstoffkunde",
    "begriff": "Dichte",
    "erklaerung": "Masse pro Volumeneinheit."
  },
  {
    "id": 136,
    "kategorie": "Werkstoffkunde",
    "begriff": "Porosität",
    "erklaerung": "Anteil von Hohlräumen am Werkstoffvolumen."
  },
  {
    "id": 137,
    "kategorie": "Werkstoffkunde",
    "begriff": "Wärmeausdehnungskoeffizient",
    "erklaerung": "Kennwert für die relative Längenänderung je Temperaturänderung."
  },
  {
    "id": 138,
    "kategorie": "Werkstoffkunde",
    "begriff": "Wärmeleitfähigkeit",
    "erklaerung": "Kennwert für den Wärmetransport durch einen Werkstoff."
  },
  {
    "id": 139,
    "kategorie": "Werkstoffkunde",
    "begriff": "Schmelzintervall",
    "erklaerung": "Temperaturbereich zwischen Beginn und Ende des Schmelzens einer Legierung."
  },
  {
    "id": 140,
    "kategorie": "Werkstoffkunde",
    "begriff": "Solidus",
    "erklaerung": "Temperaturgrenze, unterhalb derer eine Legierung vollständig fest ist."
  },
  {
    "id": 141,
    "kategorie": "Werkstoffkunde",
    "begriff": "Liquidus",
    "erklaerung": "Temperaturgrenze, oberhalb derer eine Legierung vollständig flüssig ist."
  },
  {
    "id": 142,
    "kategorie": "Werkstoffkunde",
    "begriff": "Biokompatibilität",
    "erklaerung": "Verträglichkeit eines Werkstoffs im vorgesehenen biologischen Anwendungskontext."
  },
  {
    "id": 143,
    "kategorie": "Werkstoffkunde",
    "begriff": "Hydrophilie",
    "erklaerung": "Neigung einer Oberfläche oder Substanz zur Wechselwirkung mit Wasser."
  },
  {
    "id": 144,
    "kategorie": "Werkstoffkunde",
    "begriff": "Hydrophobie",
    "erklaerung": "Geringe Affinität einer Oberfläche oder Substanz zu Wasser."
  },
  {
    "id": 145,
    "kategorie": "Werkstoffkunde",
    "begriff": "Benetzbarkeit",
    "erklaerung": "Fähigkeit einer Flüssigkeit, sich auf einer Oberfläche auszubreiten."
  },
  {
    "id": 146,
    "kategorie": "Werkstoffkunde",
    "begriff": "Viskosität",
    "erklaerung": "Maß für den Fließwiderstand eines Fluids."
  },
  {
    "id": 147,
    "kategorie": "Werkstoffkunde",
    "begriff": "Thixotropie",
    "erklaerung": "Zeitabhängige Abnahme der Viskosität unter Scherung mit Erholung in Ruhe."
  },
  {
    "id": 148,
    "kategorie": "Werkstoffkunde",
    "begriff": "Gips",
    "erklaerung": "Calciumsulfatbasierter Werkstoff zur Herstellung dentaler Modelle."
  },
  {
    "id": 149,
    "kategorie": "Werkstoffkunde",
    "begriff": "Alginat",
    "erklaerung": "Irreversibles Hydrokolloid für dentale Abformungen."
  },
  {
    "id": 150,
    "kategorie": "Werkstoffkunde",
    "begriff": "Silikon",
    "erklaerung": "Polymerwerkstoff auf Siloxanbasis, etwa für elastische Abformmaterialien."
  },
  {
    "id": 151,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Sintern",
    "erklaerung": "Thermische Verdichtung von Partikeln ohne vollständiges Aufschmelzen des Werkstücks."
  },
  {
    "id": 152,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Kristallisation",
    "erklaerung": "Bildung oder Weiterentwicklung kristalliner Strukturen."
  },
  {
    "id": 153,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Politur",
    "erklaerung": "Oberflächenbearbeitung zur Verringerung der Rauigkeit."
  },
  {
    "id": 154,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Modellation",
    "erklaerung": "Gestaltung der vorgesehenen Form eines Werkstücks."
  },
  {
    "id": 155,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Aufwachsen",
    "erklaerung": "Formgebung durch gezielten Auftrag von Wachs."
  },
  {
    "id": 156,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Einbetten",
    "erklaerung": "Umschließen eines Modells mit einer geeigneten Einbettmasse."
  },
  {
    "id": 157,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Auswachsen",
    "erklaerung": "Entfernung des Wachses aus einer Einbettform durch Erwärmung."
  },
  {
    "id": 158,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Vorwärmen",
    "erklaerung": "Kontrollierte Erwärmung einer Form oder eines Werkstücks vor dem nächsten Prozess."
  },
  {
    "id": 159,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Gießen",
    "erklaerung": "Formgebung durch Einbringen einer Schmelze in eine Form."
  },
  {
    "id": 160,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Pressen",
    "erklaerung": "Formgebung eines geeigneten Werkstoffs durch Druck."
  },
  {
    "id": 161,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Ausbetten",
    "erklaerung": "Entfernung der Einbettmasse vom gefertigten Werkstück."
  },
  {
    "id": 162,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Gusskanal",
    "erklaerung": "Kanal zur Zuführung der Schmelze in die Gussform."
  },
  {
    "id": 163,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Presskanal",
    "erklaerung": "Kanal zur Zuführung des Pressmaterials in die Form."
  },
  {
    "id": 164,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Muffel",
    "erklaerung": "Behälter beziehungsweise Formkörper für Einbettmasse beim Guss- oder Pressverfahren."
  },
  {
    "id": 165,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Einbettmasse",
    "erklaerung": "Hitzebeständiger Formwerkstoff für Guss- oder Pressverfahren."
  },
  {
    "id": 166,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Expansion",
    "erklaerung": "Volumenzunahme oder Längenzunahme eines Werkstoffs."
  },
  {
    "id": 167,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Schwindung",
    "erklaerung": "Abnahme von Abmessungen während eines Verarbeitungsprozesses."
  },
  {
    "id": 168,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Fräsen",
    "erklaerung": "Spanende Formgebung mit rotierendem Werkzeug."
  },
  {
    "id": 169,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Schleifen",
    "erklaerung": "Materialabtrag mit abrasiven Körnern."
  },
  {
    "id": 170,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Trennen",
    "erklaerung": "Durchteilen eines Werkstücks oder Abtrennen von Material."
  },
  {
    "id": 171,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Entgraten",
    "erklaerung": "Entfernen scharfkantiger Materialüberstände."
  },
  {
    "id": 172,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Sandstrahlen",
    "erklaerung": "Oberflächenbearbeitung durch beschleunigte Strahlpartikel."
  },
  {
    "id": 173,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Reinigung",
    "erklaerung": "Entfernung unerwünschter Verunreinigungen von Oberflächen."
  },
  {
    "id": 174,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Ätzen",
    "erklaerung": "Chemische Veränderung einer Oberfläche durch ein geeignetes Ätzmittel."
  },
  {
    "id": 175,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Silanisieren",
    "erklaerung": "Aufbringen eines Silanhaftvermittlers auf geeignete Oberflächen."
  },
  {
    "id": 176,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Konditionieren",
    "erklaerung": "Gezielte Vorbereitung einer Oberfläche für einen Folgeprozess."
  },
  {
    "id": 177,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Verblenden",
    "erklaerung": "Aufbringen einer ästhetischen Werkstoffschicht auf ein Gerüst."
  },
  {
    "id": 178,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Schichten",
    "erklaerung": "Aufbau einer Restauration durch aufeinanderfolgende Materiallagen."
  },
  {
    "id": 179,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Keramikbrand",
    "erklaerung": "Thermische Behandlung keramischer Massen nach einem Brennprogramm."
  },
  {
    "id": 180,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Glasurbrand",
    "erklaerung": "Brand zur Ausbildung einer geeigneten keramischen Oberflächenschicht."
  },
  {
    "id": 181,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Malfarbenbrand",
    "erklaerung": "Thermische Fixierung geeigneter keramischer Charakterisierungsfarben."
  },
  {
    "id": 182,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Washbrand",
    "erklaerung": "Erster dünner keramischer Auftrag mit anschließendem Brand gemäß Systemvorgabe."
  },
  {
    "id": 183,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Opakerbrand",
    "erklaerung": "Brand einer deckenden keramischen Schicht auf einem geeigneten Gerüst."
  },
  {
    "id": 184,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Brenntemperatur",
    "erklaerung": "Vorgesehene Temperatur eines keramischen Brennprozesses."
  },
  {
    "id": 185,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Haltezeit",
    "erklaerung": "Dauer, während der eine festgelegte Prozesstemperatur gehalten wird."
  },
  {
    "id": 186,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Aufheizrate",
    "erklaerung": "Temperaturanstieg pro Zeiteinheit."
  },
  {
    "id": 187,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Abkühlrate",
    "erklaerung": "Temperaturabnahme pro Zeiteinheit."
  },
  {
    "id": 188,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Vakuumbrand",
    "erklaerung": "Keramikbrand unter zeitweise reduziertem Umgebungsdruck."
  },
  {
    "id": 189,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Löten",
    "erklaerung": "Fügen metallischer Werkstücke mithilfe eines schmelzenden Zusatzwerkstoffs."
  },
  {
    "id": 190,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Schweißen",
    "erklaerung": "Fügen von Werkstoffen durch Wärme oder Druck mit oder ohne Zusatzwerkstoff."
  },
  {
    "id": 191,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Laserschweißen",
    "erklaerung": "Schweißverfahren mit konzentrierter Laserenergie."
  },
  {
    "id": 192,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Kleben",
    "erklaerung": "Fügen von Werkstücken mithilfe eines Klebstoffs."
  },
  {
    "id": 193,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Lichthärtung",
    "erklaerung": "Aushärtung eines geeigneten Materials durch Lichtinitiierung."
  },
  {
    "id": 194,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Drucktopf",
    "erklaerung": "Gerät zur Verarbeitung geeigneter Kunststoffe unter kontrolliertem Überdruck."
  },
  {
    "id": 195,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Duplieren",
    "erklaerung": "Herstellung einer Kopie eines vorhandenen Modells."
  },
  {
    "id": 196,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Sockeln",
    "erklaerung": "Herstellung einer stabilen Basis für ein Modell."
  },
  {
    "id": 197,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Sägemodell",
    "erklaerung": "Arbeitsmodell mit herausnehmbaren segmentierten Zahnstümpfen."
  },
  {
    "id": 198,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Stumpflack",
    "erklaerung": "Lack zur gezielten Erzeugung eines Abstandes auf einem Modellstumpf."
  },
  {
    "id": 199,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Wachsgerüst",
    "erklaerung": "Modellierte Wachsform als Vorstufe eines Guss- oder Presswerkstücks."
  },
  {
    "id": 200,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Endbearbeitung",
    "erklaerung": "Letzte formgebende und oberflächenbezogene Arbeitsschritte vor der Kontrolle."
  },
  {
    "id": 201,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Monolithisch",
    "erklaerung": "Restauration ohne separate Verblendschicht am anatomischen Körper."
  },
  {
    "id": 202,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Inlay",
    "erklaerung": "Indirekte Einlagefüllung innerhalb der Zahnhöcker."
  },
  {
    "id": 203,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Brückenglied",
    "erklaerung": "Teil einer Brücke, der einen fehlenden Zahn ersetzt."
  },
  {
    "id": 204,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Onlay",
    "erklaerung": "Indirekte Restauration, die mindestens einen Zahnhöcker überdeckt."
  },
  {
    "id": 205,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Overlay",
    "erklaerung": "Indirekte Restauration mit Überdeckung der gesamten Kaufläche."
  },
  {
    "id": 206,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Teilkrone",
    "erklaerung": "Restauration, die einen Teil der klinischen Zahnkrone umfasst."
  },
  {
    "id": 207,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Vollkrone",
    "erklaerung": "Restauration, die die präparierte klinische Zahnkrone vollständig umfasst."
  },
  {
    "id": 208,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Veneer",
    "erklaerung": "Dünne Verblendschale, meist für die sichtbare Frontzahnfläche."
  },
  {
    "id": 209,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Brücke",
    "erklaerung": "Zahnersatz, der eine Zahnlücke mithilfe von Verankerungen überspannt."
  },
  {
    "id": 210,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Brückenanker",
    "erklaerung": "Verankerungselement einer Brücke an einem Pfeiler."
  },
  {
    "id": 211,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Pfeilerzahn",
    "erklaerung": "Zahn, der einen Zahnersatz abstützt oder verankert."
  },
  {
    "id": 212,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Freiendbrücke",
    "erklaerung": "Brücke mit einem endständigen, nur einseitig abgestützten Brückenglied."
  },
  {
    "id": 213,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Adhäsivbrücke",
    "erklaerung": "Brücke mit überwiegend adhäsiv befestigten Verankerungselementen."
  },
  {
    "id": 214,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Gerüst",
    "erklaerung": "Tragende Struktur einer prothetischen Restauration."
  },
  {
    "id": 215,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Verblendung",
    "erklaerung": "Ästhetische Deckschicht eines Zahnersatzgerüsts."
  },
  {
    "id": 216,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Verbinder",
    "erklaerung": "Verbindung zwischen Bestandteilen einer Brückenkonstruktion."
  },
  {
    "id": 217,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Präparationsgrenze",
    "erklaerung": "Grenze zwischen präparierter und nicht präparierter Zahnsubstanz."
  },
  {
    "id": 218,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Hohlkehle",
    "erklaerung": "Konkav gerundete Präparationsstufe."
  },
  {
    "id": 219,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Stufenpräparation",
    "erklaerung": "Präparation mit ausgeprägter zervikaler Schulter."
  },
  {
    "id": 220,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Tangentialpräparation",
    "erklaerung": "Präparation ohne deutlich ausgeprägte horizontale Stufe."
  },
  {
    "id": 221,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Einschubrichtung",
    "erklaerung": "Vorgesehene Richtung zum Einsetzen eines Zahnersatzes."
  },
  {
    "id": 222,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Retention",
    "erklaerung": "Widerstand gegen das Lösen eines Zahnersatzes."
  },
  {
    "id": 223,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Zementspalt",
    "erklaerung": "Vorgesehener Raum für das Befestigungsmaterial zwischen Zahn und Restauration."
  },
  {
    "id": 224,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Provisorium",
    "erklaerung": "Vorübergehender Zahnersatz bis zur definitiven Versorgung."
  },
  {
    "id": 225,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Teilprothese",
    "erklaerung": "Herausnehmbarer Zahnersatz bei teilweise vorhandenem Gebiss."
  },
  {
    "id": 226,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Totalprothese",
    "erklaerung": "Herausnehmbarer Zahnersatz für einen vollständig zahnlosen Kiefer."
  },
  {
    "id": 227,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Modellgussprothese",
    "erklaerung": "Teilprothese mit gegossenem metallischem Gerüst."
  },
  {
    "id": 228,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Prothesenbasis",
    "erklaerung": "Teil einer Prothese, der Ersatzzähne trägt und auf dem Prothesenlager aufliegt."
  },
  {
    "id": 229,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Prothesensattel",
    "erklaerung": "Teil einer Teilprothese im Bereich einer Zahnlücke."
  },
  {
    "id": 230,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Klammer",
    "erklaerung": "Halteelement einer herausnehmbaren Teilprothese."
  },
  {
    "id": 231,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Auflage",
    "erklaerung": "Prothesenelement zur Abstützung auf einem Zahn."
  },
  {
    "id": 232,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Großer Verbinder",
    "erklaerung": "Gerüstteil zur Verbindung größerer Prothesenabschnitte."
  },
  {
    "id": 233,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Kleiner Verbinder",
    "erklaerung": "Gerüstteil zur Anbindung einzelner Funktionselemente."
  },
  {
    "id": 234,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Teleskopkrone",
    "erklaerung": "Doppelkronensystem mit ineinandergreifender Primär- und Sekundärkrone."
  },
  {
    "id": 235,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Primärkrone",
    "erklaerung": "Innerer, fest verankerter Teil einer Doppelkrone."
  },
  {
    "id": 236,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Sekundärkrone",
    "erklaerung": "Äußerer Teil einer Doppelkrone im herausnehmbaren Zahnersatz."
  },
  {
    "id": 237,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Konuskrone",
    "erklaerung": "Doppelkrone mit konischen Funktionsflächen."
  },
  {
    "id": 238,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Geschiebe",
    "erklaerung": "Präzisionsverbindung aus zusammenpassenden Teilen zur Verankerung von Zahnersatz."
  },
  {
    "id": 239,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Matrize",
    "erklaerung": "Aufnehmender Teil eines Verbindungselements."
  },
  {
    "id": 240,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Patrize",
    "erklaerung": "In die Matrize eingreifender Teil eines Verbindungselements."
  },
  {
    "id": 241,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Implantat",
    "erklaerung": "In den Knochen eingebrachtes Verankerungselement für Zahnersatz."
  },
  {
    "id": 242,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Abutment",
    "erklaerung": "Aufbauteil zwischen Implantat und prothetischer Versorgung."
  },
  {
    "id": 243,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Implantatanalog",
    "erklaerung": "Modellkomponente zur Nachbildung einer Implantatverbindung."
  },
  {
    "id": 244,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Scanbody",
    "erklaerung": "Komponente zur digitalen Erfassung der Implantatposition und Orientierung."
  },
  {
    "id": 245,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Steg",
    "erklaerung": "Verbindungselement zwischen Pfeilern zur Abstützung oder Verankerung von Zahnersatz."
  },
  {
    "id": 246,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Unterfütterung",
    "erklaerung": "Anpassung der Prothesenbasis an ein verändertes Prothesenlager."
  },
  {
    "id": 247,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Rebasierung",
    "erklaerung": "Erneuerung der Prothesenbasis unter weitgehendem Erhalt der Zahnaufstellung."
  },
  {
    "id": 248,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Funktionsabformung",
    "erklaerung": "Abformung unter Berücksichtigung funktioneller Bewegungen der Weichgewebe."
  },
  {
    "id": 249,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Individueller Löffel",
    "erklaerung": "Patientenbezogen gefertigter Abformlöffel."
  },
  {
    "id": 250,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Bissschablone",
    "erklaerung": "Hilfsmittel zur Bestimmung und Übertragung der Kieferrelation."
  },
  {
    "id": 251,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "CAD",
    "erklaerung": "Computer Aided Design: computergestützte Konstruktion."
  },
  {
    "id": 252,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "CAM",
    "erklaerung": "Computer Aided Manufacturing: computergestützte Fertigung."
  },
  {
    "id": 253,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "STL",
    "erklaerung": "Dateiformat zur Beschreibung dreidimensionaler Oberflächen durch Dreiecke."
  },
  {
    "id": 254,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Intraoralscan",
    "erklaerung": "Digitale Erfassung von Oberflächen im Mund."
  },
  {
    "id": 255,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Laborscan",
    "erklaerung": "Digitale Erfassung von Modellen oder anderen Laborobjekten."
  },
  {
    "id": 256,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Punktwolke",
    "erklaerung": "Menge räumlicher Messpunkte zur Beschreibung eines Objekts."
  },
  {
    "id": 257,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Polygonnetz",
    "erklaerung": "Oberflächenmodell aus miteinander verbundenen Polygonen."
  },
  {
    "id": 258,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Triangulation",
    "erklaerung": "Zerlegung einer Oberfläche in Dreiecke oder geometrisches Messprinzip."
  },
  {
    "id": 259,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "PLY",
    "erklaerung": "Dateiformat für 3D-Geometrie mit optionalen Zusatzdaten wie Farben."
  },
  {
    "id": 260,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "OBJ",
    "erklaerung": "Dateiformat zur Speicherung dreidimensionaler Geometrie."
  },
  {
    "id": 261,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "DICOM",
    "erklaerung": "Standard für Speicherung und Austausch medizinischer Bilddaten."
  },
  {
    "id": 262,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Voxel",
    "erklaerung": "Räumliches Volumenelement eines digitalen Datensatzes."
  },
  {
    "id": 263,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Pixel",
    "erklaerung": "Kleinstes adressierbares Bildelement eines Rasterbildes."
  },
  {
    "id": 264,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Auflösung",
    "erklaerung": "Fähigkeit eines Systems, feine Strukturen getrennt darzustellen."
  },
  {
    "id": 265,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Mesh-Reparatur",
    "erklaerung": "Korrektur fehlerhafter oder unvollständiger Polygonnetze."
  },
  {
    "id": 266,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Matching",
    "erklaerung": "Zuordnung und räumliche Ausrichtung zusammengehöriger Datensätze."
  },
  {
    "id": 267,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Registrierung",
    "erklaerung": "Räumliche Überführung mehrerer Datensätze in ein gemeinsames Koordinatensystem."
  },
  {
    "id": 268,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Segmentierung",
    "erklaerung": "Abgrenzung bestimmter Strukturen innerhalb eines digitalen Datensatzes."
  },
  {
    "id": 269,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Digitales Modell",
    "erklaerung": "Virtuelle geometrische Darstellung eines zahntechnischen Arbeitsmodells."
  },
  {
    "id": 270,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Virtueller Artikulator",
    "erklaerung": "Software zur Simulation von Kieferbewegungen und Zahnkontakten."
  },
  {
    "id": 271,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Zahnbibliothek",
    "erklaerung": "Sammlung digitaler Zahnformen für die Konstruktion."
  },
  {
    "id": 272,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Präparationslinienerkennung",
    "erklaerung": "Digitale Festlegung oder Erkennung der Präparationsgrenze."
  },
  {
    "id": 273,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Offset",
    "erklaerung": "Definierter geometrischer Abstand zu einer Referenzfläche."
  },
  {
    "id": 274,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Unterschnittanalyse",
    "erklaerung": "Digitale Ermittlung von Bereichen, die eine Einschubrichtung behindern."
  },
  {
    "id": 275,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Mindeststärkenanalyse",
    "erklaerung": "Softwaregestützte Kontrolle vorgegebener minimaler Materialstärken."
  },
  {
    "id": 276,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Kollisionsanalyse",
    "erklaerung": "Ermittlung geometrischer Überschneidungen zwischen digitalen Objekten."
  },
  {
    "id": 277,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Nesting",
    "erklaerung": "Platzierung digitaler Werkstücke innerhalb eines Fertigungsrohlings oder Bauraums."
  },
  {
    "id": 278,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Rohling",
    "erklaerung": "Vorgefertigtes Materialstück zur weiteren Formgebung."
  },
  {
    "id": 279,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Frässtrategie",
    "erklaerung": "Festgelegte Werkzeugbewegungen und Bearbeitungsparameter beim Fräsen."
  },
  {
    "id": 280,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Werkzeugbahn",
    "erklaerung": "Berechneter Bewegungsverlauf eines Fertigungswerkzeugs."
  },
  {
    "id": 281,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Schruppen",
    "erklaerung": "Grobzerspanung mit vergleichsweise hohem Materialabtrag."
  },
  {
    "id": 282,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Schlichten",
    "erklaerung": "Feinbearbeitung zur Erreichung der vorgesehenen Geometrie und Oberfläche."
  },
  {
    "id": 283,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Vorschub",
    "erklaerung": "Bewegung des Werkzeugs relativ zum Werkstück pro Zeit oder Umdrehung."
  },
  {
    "id": 284,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Spindeldrehzahl",
    "erklaerung": "Anzahl der Spindelumdrehungen pro Zeiteinheit."
  },
  {
    "id": 285,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Fünfachsfräsen",
    "erklaerung": "Fräsen mit fünf steuerbaren Bewegungsachsen."
  },
  {
    "id": 286,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Nassbearbeitung",
    "erklaerung": "Spanende Bearbeitung unter Einsatz einer geeigneten Kühlflüssigkeit."
  },
  {
    "id": 287,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Trockenbearbeitung",
    "erklaerung": "Spanende Bearbeitung ohne flüssiges Kühlmedium."
  },
  {
    "id": 288,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Additive Fertigung",
    "erklaerung": "Herstellung eines Werkstücks durch schichtweisen Materialaufbau."
  },
  {
    "id": 289,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Subtraktive Fertigung",
    "erklaerung": "Herstellung eines Werkstücks durch Materialabtrag."
  },
  {
    "id": 290,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "SLA",
    "erklaerung": "Stereolithografie: schichtweise Aushärtung eines flüssigen Photopolymers mittels Licht."
  },
  {
    "id": 291,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "DLP",
    "erklaerung": "Projektionsbasierte Belichtung ganzer Schichtbereiche eines Photopolymers."
  },
  {
    "id": 292,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "LCD-Druck",
    "erklaerung": "Photopolymerdruck mit einer LCD-Maske zur räumlichen Lichtsteuerung."
  },
  {
    "id": 293,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Slicing",
    "erklaerung": "Zerlegung eines digitalen Modells in Fertigungsschichten."
  },
  {
    "id": 294,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Schichtdicke",
    "erklaerung": "Höhe einer einzelnen additiv gefertigten Schicht."
  },
  {
    "id": 295,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Supportstruktur",
    "erklaerung": "Temporäre Stützstruktur während additiver Fertigung."
  },
  {
    "id": 296,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Bauplattform",
    "erklaerung": "Trägerfläche für Werkstücke während des Druckprozesses."
  },
  {
    "id": 297,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Nachhärtung",
    "erklaerung": "Zusätzliche Aushärtung eines gedruckten Werkstücks nach der Fertigung."
  },
  {
    "id": 298,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Kalibrierdatei",
    "erklaerung": "Datei mit Daten zur Einstellung oder Überprüfung eines Systems."
  },
  {
    "id": 299,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Digitaler Workflow",
    "erklaerung": "Abfolge digital unterstützter Arbeits- und Fertigungsschritte."
  },
  {
    "id": 300,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Datensicherung",
    "erklaerung": "Erstellung wiederherstellbarer Kopien digitaler Daten."
  },
  {
    "id": 301,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Transluzenz",
    "erklaerung": "Teilweise Lichtdurchlässigkeit ohne vollständig klare Durchsicht."
  },
  {
    "id": 302,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Opazität",
    "erklaerung": "Maß für Lichtundurchlässigkeit oder Abdeckvermögen."
  },
  {
    "id": 303,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Chroma",
    "erklaerung": "Buntheit einer Farbe relativ zu einer Referenzhelligkeit."
  },
  {
    "id": 304,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbton",
    "erklaerung": "Farbmerkmal, das etwa Rot, Gelb oder Blau unterscheidet."
  },
  {
    "id": 305,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Helligkeit",
    "erklaerung": "Wahrgenommene relative Lichtheit einer Farbe."
  },
  {
    "id": 306,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbsättigung",
    "erklaerung": "Buntheit einer Farbe im Verhältnis zu ihrer eigenen Helligkeit."
  },
  {
    "id": 307,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Fluoreszenz",
    "erklaerung": "Lichtemission während der Anregung durch geeignete Strahlung."
  },
  {
    "id": 308,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Opaleszenz",
    "erklaerung": "Unterschiedliche Farbwirkung in reflektiertem und durchgelassenem Licht durch Streuung."
  },
  {
    "id": 309,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Metamerie",
    "erklaerung": "Gleicher Farbeindruck unter einer Lichtart, aber unterschiedlicher unter einer anderen."
  },
  {
    "id": 310,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Reflexion",
    "erklaerung": "Zurückwerfen von Licht an einer Oberfläche."
  },
  {
    "id": 311,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Absorption",
    "erklaerung": "Aufnahme von Lichtenergie durch einen Stoff."
  },
  {
    "id": 312,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Transmission",
    "erklaerung": "Durchgang von Licht durch einen Stoff."
  },
  {
    "id": 313,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Lichtstreuung",
    "erklaerung": "Umlenkung von Licht in unterschiedliche Richtungen."
  },
  {
    "id": 314,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Brechung",
    "erklaerung": "Richtungsänderung von Licht beim Übergang zwischen Medien."
  },
  {
    "id": 315,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Brechungsindex",
    "erklaerung": "Kennzahl für die Lichtausbreitung in einem Medium."
  },
  {
    "id": 316,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbtemperatur",
    "erklaerung": "Beschreibung der Lichtfarbe anhand einer Temperatur in Kelvin."
  },
  {
    "id": 317,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Normlicht",
    "erklaerung": "Standardisierte Lichtart für vergleichbare Farbbeurteilungen."
  },
  {
    "id": 318,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbwiedergabeindex",
    "erklaerung": "Kennwert zur Beurteilung der Farbwiedergabe einer Lichtquelle."
  },
  {
    "id": 319,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbschlüssel",
    "erklaerung": "Sammlung standardisierter Farbmuster zur Zahnfarbbestimmung."
  },
  {
    "id": 320,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Spektralfotometer",
    "erklaerung": "Messgerät zur Erfassung spektraler Reflexions- oder Transmissionswerte."
  },
  {
    "id": 321,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Kolorimeter",
    "erklaerung": "Messgerät zur Bestimmung farbmetrischer Werte."
  },
  {
    "id": 322,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "CIELAB",
    "erklaerung": "Farbraum mit den Koordinaten L*, a* und b*."
  },
  {
    "id": 323,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "L*-Wert",
    "erklaerung": "Helligkeitskoordinate im CIELAB-Farbraum."
  },
  {
    "id": 324,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "a*-Wert",
    "erklaerung": "Rot-Grün-Koordinate im CIELAB-Farbraum."
  },
  {
    "id": 325,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "b*-Wert",
    "erklaerung": "Gelb-Blau-Koordinate im CIELAB-Farbraum."
  },
  {
    "id": 326,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Delta E",
    "erklaerung": "Kennwert für einen Farbunterschied nach einer festgelegten Berechnungsmethode."
  },
  {
    "id": 327,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbgradient",
    "erklaerung": "Allmählicher Übergang zwischen unterschiedlichen Farbwerten."
  },
  {
    "id": 328,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Charakterisierung",
    "erklaerung": "Gezielte Gestaltung individueller Farb- und Strukturmerkmale."
  },
  {
    "id": 329,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Malfarbe",
    "erklaerung": "Material zur farblichen Charakterisierung einer Restauration."
  },
  {
    "id": 330,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Glasur",
    "erklaerung": "Oberflächenschicht zur Gestaltung und Vergütung keramischer Oberflächen."
  },
  {
    "id": 331,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Dentinmasse",
    "erklaerung": "Keramische Schichtmasse zur Nachbildung der Dentinwirkung."
  },
  {
    "id": 332,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Schneidemasse",
    "erklaerung": "Keramische Schichtmasse zur Nachbildung der Schneidewirkung."
  },
  {
    "id": 333,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Effektmasse",
    "erklaerung": "Schichtmaterial zur Erzeugung spezieller optischer Merkmale."
  },
  {
    "id": 334,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Opakermasse",
    "erklaerung": "Deckende Masse zur Maskierung eines Untergrundes."
  },
  {
    "id": 335,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Halo-Effekt",
    "erklaerung": "Heller optischer Saum im Bereich einer Schneidekante."
  },
  {
    "id": 336,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Mamelonstruktur",
    "erklaerung": "Optische Nachbildung inzisaler Dentinfortsätze."
  },
  {
    "id": 337,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Inzisale Transluzenz",
    "erklaerung": "Lichtdurchlässige Wirkung im Schneidekantenbereich."
  },
  {
    "id": 338,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Zervikale Charakterisierung",
    "erklaerung": "Farbgestaltung im Zahnhalsbereich."
  },
  {
    "id": 339,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Oberflächentextur",
    "erklaerung": "Sichtbare und tastbare Struktur einer Oberfläche."
  },
  {
    "id": 340,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Makrotextur",
    "erklaerung": "Größere formgebende Oberflächenstrukturen."
  },
  {
    "id": 341,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Mikrotextur",
    "erklaerung": "Feine Oberflächenstrukturen, die die Lichtwirkung beeinflussen."
  },
  {
    "id": 342,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Glanzgrad",
    "erklaerung": "Ausmaß der gerichteten Lichtreflexion einer Oberfläche."
  },
  {
    "id": 343,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Emergenzprofil",
    "erklaerung": "Kontur einer Restauration beim Austritt aus dem Weichgewebe."
  },
  {
    "id": 344,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Zahnachsen",
    "erklaerung": "Gedachte Längsrichtungen der Zähne."
  },
  {
    "id": 345,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Mittellinie",
    "erklaerung": "Ästhetische Bezugslinie zwischen den zentralen Schneidezähnen."
  },
  {
    "id": 346,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Lachlinie",
    "erklaerung": "Verlauf der Lippenkontur beziehungsweise sichtbaren Zahnanteile beim Lächeln."
  },
  {
    "id": 347,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Inzisalkantenverlauf",
    "erklaerung": "Räumlicher Verlauf der Schneidekanten im Frontzahnbereich."
  },
  {
    "id": 348,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Bukkaler Korridor",
    "erklaerung": "Seitlicher sichtbarer Raum zwischen Zahnreihe und Mundwinkel beim Lächeln."
  },
  {
    "id": 349,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Symmetrie",
    "erklaerung": "Übereinstimmung entsprechender Formen oder Anordnungen beider Seiten."
  },
  {
    "id": 350,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Proportion",
    "erklaerung": "Größenverhältnis einzelner Gestaltungsmerkmale zueinander."
  },
  {
    "id": 351,
    "kategorie": "Qualitätssicherung",
    "begriff": "Randpassung",
    "erklaerung": "Übereinstimmung des Restaurationsrandes mit der Präparationsgrenze."
  },
  {
    "id": 352,
    "kategorie": "Qualitätssicherung",
    "begriff": "Toleranz",
    "erklaerung": "Zulässiger Abweichungsbereich eines Merkmals."
  },
  {
    "id": 353,
    "kategorie": "Qualitätssicherung",
    "begriff": "Endkontrolle",
    "erklaerung": "Abschließende Prüfung festgelegter Qualitätsanforderungen."
  },
  {
    "id": 354,
    "kategorie": "Qualitätssicherung",
    "begriff": "Sollwert",
    "erklaerung": "Vorgegebener Zielwert eines Merkmals."
  },
  {
    "id": 355,
    "kategorie": "Qualitätssicherung",
    "begriff": "Istwert",
    "erklaerung": "Tatsächlich ermittelter Wert eines Merkmals."
  },
  {
    "id": 356,
    "kategorie": "Qualitätssicherung",
    "begriff": "Abweichung",
    "erklaerung": "Differenz zwischen Istwert und Referenzwert."
  },
  {
    "id": 357,
    "kategorie": "Qualitätssicherung",
    "begriff": "Messunsicherheit",
    "erklaerung": "Kennwert für die Streuung der einem Messwert zugeordneten möglichen Werte."
  },
  {
    "id": 358,
    "kategorie": "Qualitätssicherung",
    "begriff": "Richtigkeit",
    "erklaerung": "Nähe des Mittelwerts vieler Messungen zu einem Referenzwert."
  },
  {
    "id": 359,
    "kategorie": "Qualitätssicherung",
    "begriff": "Präzision",
    "erklaerung": "Übereinstimmung wiederholter Messwerte unter festgelegten Bedingungen."
  },
  {
    "id": 360,
    "kategorie": "Qualitätssicherung",
    "begriff": "Wiederholbarkeit",
    "erklaerung": "Präzision unter gleichen Messbedingungen in kurzer Zeit."
  },
  {
    "id": 361,
    "kategorie": "Qualitätssicherung",
    "begriff": "Reproduzierbarkeit",
    "erklaerung": "Präzision unter definiert veränderten Messbedingungen."
  },
  {
    "id": 362,
    "kategorie": "Qualitätssicherung",
    "begriff": "Kalibrierung",
    "erklaerung": "Ermittlung des Zusammenhangs zwischen Anzeige und Referenzwert ohne zwingende Justierung."
  },
  {
    "id": 363,
    "kategorie": "Qualitätssicherung",
    "begriff": "Justierung",
    "erklaerung": "Einstellung eines Messsystems zur Verringerung systematischer Abweichungen."
  },
  {
    "id": 364,
    "kategorie": "Qualitätssicherung",
    "begriff": "Validierung",
    "erklaerung": "Nachweis der Eignung für einen vorgesehenen Verwendungszweck."
  },
  {
    "id": 365,
    "kategorie": "Qualitätssicherung",
    "begriff": "Verifizierung",
    "erklaerung": "Nachweis, dass festgelegte Anforderungen erfüllt sind."
  },
  {
    "id": 366,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prüfmittel",
    "erklaerung": "Hilfsmittel zur Durchführung einer Qualitätsprüfung."
  },
  {
    "id": 367,
    "kategorie": "Qualitätssicherung",
    "begriff": "Messschieber",
    "erklaerung": "Messgerät für Außen-, Innen- und Tiefenmaße."
  },
  {
    "id": 368,
    "kategorie": "Qualitätssicherung",
    "begriff": "Mikrometerschraube",
    "erklaerung": "Messgerät zur präzisen Bestimmung kleiner Längen oder Dicken."
  },
  {
    "id": 369,
    "kategorie": "Qualitätssicherung",
    "begriff": "Fühlerlehre",
    "erklaerung": "Hilfsmittel zur Prüfung definierter Spaltweiten."
  },
  {
    "id": 370,
    "kategorie": "Qualitätssicherung",
    "begriff": "Passungskontrolle",
    "erklaerung": "Überprüfung der vorgesehenen Lage und Anpassung eines Werkstücks."
  },
  {
    "id": 371,
    "kategorie": "Qualitätssicherung",
    "begriff": "Kontaktkontrolle",
    "erklaerung": "Überprüfung der vorgesehenen Kontaktbeziehungen einer Restauration."
  },
  {
    "id": 372,
    "kategorie": "Qualitätssicherung",
    "begriff": "Okklusionsfolie",
    "erklaerung": "Dünnes Markierungsmaterial zur Darstellung von Zahnkontakten."
  },
  {
    "id": 373,
    "kategorie": "Qualitätssicherung",
    "begriff": "Mindestmaterialstärke",
    "erklaerung": "Kleinste für eine konkrete Anwendung vorgeschriebene Werkstoffdicke."
  },
  {
    "id": 374,
    "kategorie": "Qualitätssicherung",
    "begriff": "Randspalt",
    "erklaerung": "Abstand zwischen Restaurationsrand und zugehöriger Zahnoberfläche im Randbereich."
  },
  {
    "id": 375,
    "kategorie": "Qualitätssicherung",
    "begriff": "Innenpassung",
    "erklaerung": "Geometrische Anpassung der Innenfläche einer Restauration an den präparierten Zahn."
  },
  {
    "id": 376,
    "kategorie": "Qualitätssicherung",
    "begriff": "Oberflächenrauigkeit",
    "erklaerung": "Feine geometrische Unebenheiten einer Oberfläche."
  },
  {
    "id": 377,
    "kategorie": "Qualitätssicherung",
    "begriff": "Riss",
    "erklaerung": "Trennung innerhalb eines Werkstoffs ohne zwingenden vollständigen Bruch."
  },
  {
    "id": 378,
    "kategorie": "Qualitätssicherung",
    "begriff": "Fraktur",
    "erklaerung": "Bruch eines Werkstücks oder einer Struktur."
  },
  {
    "id": 379,
    "kategorie": "Qualitätssicherung",
    "begriff": "Chipping",
    "erklaerung": "Lokales Abplatzen von Restaurationsmaterial."
  },
  {
    "id": 380,
    "kategorie": "Qualitätssicherung",
    "begriff": "Delamination",
    "erklaerung": "Ablösung zwischen Schichten eines Werkstoffverbunds."
  },
  {
    "id": 381,
    "kategorie": "Qualitätssicherung",
    "begriff": "Lunker",
    "erklaerung": "Hohlraum infolge von Erstarrungsschrumpfung."
  },
  {
    "id": 382,
    "kategorie": "Qualitätssicherung",
    "begriff": "Verzug",
    "erklaerung": "Unbeabsichtigte Änderung der Werkstückform."
  },
  {
    "id": 383,
    "kategorie": "Qualitätssicherung",
    "begriff": "Fehleranalyse",
    "erklaerung": "Systematische Untersuchung von Fehlern und ihren Ursachen."
  },
  {
    "id": 384,
    "kategorie": "Qualitätssicherung",
    "begriff": "Ursachenanalyse",
    "erklaerung": "Ermittlung der zugrunde liegenden Gründe einer Abweichung."
  },
  {
    "id": 385,
    "kategorie": "Qualitätssicherung",
    "begriff": "Korrektur",
    "erklaerung": "Maßnahme zur Beseitigung einer festgestellten Nichtkonformität."
  },
  {
    "id": 386,
    "kategorie": "Qualitätssicherung",
    "begriff": "Korrekturmaßnahme",
    "erklaerung": "Maßnahme zur Beseitigung der Ursache einer Nichtkonformität."
  },
  {
    "id": 387,
    "kategorie": "Qualitätssicherung",
    "begriff": "Präventivmaßnahme",
    "erklaerung": "Maßnahme zur Vermeidung einer möglichen Abweichung."
  },
  {
    "id": 388,
    "kategorie": "Qualitätssicherung",
    "begriff": "Nacharbeit",
    "erklaerung": "Bearbeitung eines fehlerhaften Werkstücks zur Erfüllung der Anforderungen."
  },
  {
    "id": 389,
    "kategorie": "Qualitätssicherung",
    "begriff": "Freigabe",
    "erklaerung": "Dokumentierte Erlaubnis zur Weitergabe nach erfüllten Anforderungen."
  },
  {
    "id": 390,
    "kategorie": "Qualitätssicherung",
    "begriff": "Rückverfolgbarkeit",
    "erklaerung": "Möglichkeit, Herkunft und Bearbeitung eines Produkts nachzuvollziehen."
  },
  {
    "id": 391,
    "kategorie": "Qualitätssicherung",
    "begriff": "Chargennummer",
    "erklaerung": "Kennzeichnung einer definierten Herstellungscharge."
  },
  {
    "id": 392,
    "kategorie": "Qualitätssicherung",
    "begriff": "Arbeitsanweisung",
    "erklaerung": "Dokumentierte Vorgabe zur Durchführung einer Tätigkeit."
  },
  {
    "id": 393,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prüfprotokoll",
    "erklaerung": "Dokumentation von Prüfschritten und Ergebnissen."
  },
  {
    "id": 394,
    "kategorie": "Qualitätssicherung",
    "begriff": "Qualitätsmanagement",
    "erklaerung": "Koordinierte Tätigkeiten zur Leitung und Lenkung hinsichtlich Qualität."
  },
  {
    "id": 395,
    "kategorie": "Qualitätssicherung",
    "begriff": "Audit",
    "erklaerung": "Systematische Prüfung anhand festgelegter Kriterien."
  },
  {
    "id": 396,
    "kategorie": "Qualitätssicherung",
    "begriff": "Risikobewertung",
    "erklaerung": "Beurteilung eines Risikos anhand festgelegter Kriterien."
  },
  {
    "id": 397,
    "kategorie": "Qualitätssicherung",
    "begriff": "Wareneingangskontrolle",
    "erklaerung": "Prüfung eingehender Materialien und Produkte."
  },
  {
    "id": 398,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prozesskontrolle",
    "erklaerung": "Überwachung relevanter Merkmale während der Herstellung."
  },
  {
    "id": 399,
    "kategorie": "Qualitätssicherung",
    "begriff": "Herstellerangaben",
    "erklaerung": "Produktspezifische Informationen und Vorgaben des Herstellers."
  },
  {
    "id": 400,
    "kategorie": "Qualitätssicherung",
    "begriff": "Konformität",
    "erklaerung": "Erfüllung festgelegter Anforderungen."
  },
  {
    "id": 401,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Desinfektion",
    "erklaerung": "Gezielte Inaktivierung oder Reduktion von Mikroorganismen auf ein für den Zweck sicheres Niveau."
  },
  {
    "id": 402,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "PSA",
    "erklaerung": "Persönliche Schutzausrüstung zum Schutz vor arbeitsbedingten Gefährdungen."
  },
  {
    "id": 403,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Kreuzkontamination",
    "erklaerung": "Unbeabsichtigte Übertragung von Verunreinigungen zwischen Personen oder Gegenständen."
  },
  {
    "id": 404,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Hygiene",
    "erklaerung": "Maßnahmen zur Erhaltung der Gesundheit und Vermeidung von Infektionen."
  },
  {
    "id": 405,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Kontamination",
    "erklaerung": "Verunreinigung durch unerwünschte Stoffe oder Mikroorganismen."
  },
  {
    "id": 406,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Dekontamination",
    "erklaerung": "Entfernung oder Reduktion gefährdender Verunreinigungen."
  },
  {
    "id": 407,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Sterilisation",
    "erklaerung": "Validierter Prozess zur Befreiung eines Produkts von lebensfähigen Mikroorganismen."
  },
  {
    "id": 408,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Asepsis",
    "erklaerung": "Maßnahmen zur Vermeidung mikrobieller Kontamination."
  },
  {
    "id": 409,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Antisepsis",
    "erklaerung": "Maßnahmen zur Reduktion oder Inaktivierung von Mikroorganismen auf lebendem Gewebe."
  },
  {
    "id": 410,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Händehygiene",
    "erklaerung": "Maßnahmen zur Reinigung, Desinfektion und Pflege der Hände."
  },
  {
    "id": 411,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Händedesinfektion",
    "erklaerung": "Anwendung eines geeigneten Desinfektionsmittels zur Keimreduktion an Händen."
  },
  {
    "id": 412,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Flächendesinfektion",
    "erklaerung": "Desinfektion geeigneter unbelebter Oberflächen."
  },
  {
    "id": 413,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Instrumentenaufbereitung",
    "erklaerung": "Abfolge geeigneter Schritte zur sicheren Wiederverwendung von Instrumenten."
  },
  {
    "id": 414,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Einwirkzeit",
    "erklaerung": "Vorgeschriebene Dauer des Kontakts eines Mittels mit der behandelten Oberfläche."
  },
  {
    "id": 415,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Gebrauchskonzentration",
    "erklaerung": "Für eine konkrete Anwendung vorgesehene Konzentration eines Mittels."
  },
  {
    "id": 416,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Hygieneplan",
    "erklaerung": "Dokumentierte Festlegung erforderlicher Hygienemaßnahmen."
  },
  {
    "id": 417,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Infektionskette",
    "erklaerung": "Abfolge von Übertragungswegen zwischen Erregerquelle und empfänglichem Organismus."
  },
  {
    "id": 418,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Kontaktübertragung",
    "erklaerung": "Übertragung von Erregern durch direkten oder indirekten Kontakt."
  },
  {
    "id": 419,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Aerosol",
    "erklaerung": "Gemisch aus Gas und darin schwebenden festen oder flüssigen Partikeln."
  },
  {
    "id": 420,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Feinstaub",
    "erklaerung": "Luftgetragene kleine Partikel mit definierten aerodynamischen Eigenschaften."
  },
  {
    "id": 421,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Absaugung",
    "erklaerung": "Erfassung und Abführung luftgetragener Verunreinigungen."
  },
  {
    "id": 422,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Quellenabsaugung",
    "erklaerung": "Erfassung von Emissionen möglichst nahe am Entstehungsort."
  },
  {
    "id": 423,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Lüftung",
    "erklaerung": "Austausch von Raumluft zur Verbesserung der Luftqualität."
  },
  {
    "id": 424,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Atemschutz",
    "erklaerung": "Schutz der Atemwege durch geeignete Atemschutzgeräte."
  },
  {
    "id": 425,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Partikelfilter",
    "erklaerung": "Filter zur Abscheidung luftgetragener Partikel."
  },
  {
    "id": 426,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Schutzbrille",
    "erklaerung": "Augenschutz gegen geeignete mechanische oder chemische Gefährdungen."
  },
  {
    "id": 427,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Gesichtsschutz",
    "erklaerung": "Schutzausrüstung zur Abdeckung des Gesichts gegen geeignete Gefährdungen."
  },
  {
    "id": 428,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Schutzhandschuhe",
    "erklaerung": "Handschutz, der passend zur jeweiligen Gefährdung ausgewählt wird."
  },
  {
    "id": 429,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Gehörschutz",
    "erklaerung": "Schutzausrüstung zur Verringerung der Lärmbelastung am Ohr."
  },
  {
    "id": 430,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Schutzkleidung",
    "erklaerung": "Kleidung zum Schutz vor bestimmten arbeitsbedingten Gefährdungen."
  },
  {
    "id": 431,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Gefährdungsbeurteilung",
    "erklaerung": "Systematische Ermittlung und Bewertung arbeitsbedingter Gefährdungen."
  },
  {
    "id": 432,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Gefahrstoff",
    "erklaerung": "Stoff oder Gemisch mit gefährlichen Eigenschaften im rechtlichen Sinn."
  },
  {
    "id": 433,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Sicherheitsdatenblatt",
    "erklaerung": "Dokument mit Informationen zur sicheren Verwendung eines Stoffs oder Gemischs."
  },
  {
    "id": 434,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Betriebsanweisung",
    "erklaerung": "Arbeitsplatzbezogene Vorgabe zum sicheren Umgang mit Gefährdungen."
  },
  {
    "id": 435,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Unterweisung",
    "erklaerung": "Vermittlung arbeitsplatzbezogener Sicherheitsinformationen und Verhaltensregeln."
  },
  {
    "id": 436,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "GHS",
    "erklaerung": "Global harmonisiertes System zur Einstufung und Kennzeichnung von Chemikalien."
  },
  {
    "id": 437,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Gefahrenpiktogramm",
    "erklaerung": "Grafisches Symbol zur Kennzeichnung einer Gefahr."
  },
  {
    "id": 438,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "H-Satz",
    "erklaerung": "Standardisierter Hinweis auf eine chemische Gefahr."
  },
  {
    "id": 439,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "P-Satz",
    "erklaerung": "Standardisierter Sicherheitshinweis für den Umgang mit Chemikalien."
  },
  {
    "id": 440,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Arbeitsplatzgrenzwert",
    "erklaerung": "Grenzwert für die zeitlich gewichtete Konzentration eines Stoffs in der Arbeitsplatzluft."
  },
  {
    "id": 441,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Substitution",
    "erklaerung": "Ersatz eines gefährdenden Stoffs oder Verfahrens durch eine weniger gefährdende Alternative."
  },
  {
    "id": 442,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "STOP-Prinzip",
    "erklaerung": "Rangfolge von Substitution, technischen, organisatorischen und persönlichen Schutzmaßnahmen."
  },
  {
    "id": 443,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Ergonomie",
    "erklaerung": "Anpassung von Arbeit und Arbeitsplatz an menschliche Fähigkeiten und Bedürfnisse."
  },
  {
    "id": 444,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Brandschutz",
    "erklaerung": "Maßnahmen zur Vermeidung und Begrenzung von Bränden."
  },
  {
    "id": 445,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Fluchtweg",
    "erklaerung": "Vorgesehener Weg zum Verlassen eines Gefahrenbereichs."
  },
  {
    "id": 446,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Erste Hilfe",
    "erklaerung": "Unmittelbare Hilfsmaßnahmen bei Verletzungen oder akuten Erkrankungen."
  },
  {
    "id": 447,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Arbeitsunfall",
    "erklaerung": "Unfall im Zusammenhang mit einer versicherten Tätigkeit nach gesetzlichen Voraussetzungen."
  },
  {
    "id": 448,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Abfalltrennung",
    "erklaerung": "Getrennte Erfassung von Abfällen entsprechend ihren Eigenschaften und Entsorgungswegen."
  },
  {
    "id": 449,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Sonderabfall",
    "erklaerung": "Umgangssprachliche Bezeichnung für Abfälle mit besonderen Entsorgungsanforderungen."
  },
  {
    "id": 450,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Hautschutzplan",
    "erklaerung": "Festlegung geeigneter Maßnahmen zum Schutz, zur Reinigung und Pflege der Haut."
  }
];
