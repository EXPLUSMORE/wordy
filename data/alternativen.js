/* Weitere richtige Antworten beim Tippen (Englisch). Schlüssel = englisches Wort genau wie im Wortschatz (kleingeschrieben), Wert = zusätzlich gültige Schreibweisen/Wörter.
   Wirkt in allen Einheiten mit diesem Wort; IDs und Wort-Einträge bleiben unverändert. Die Auflösung „to“ am Anfang, Artikel und Satzzeichen ignoriert der Vergleich ohnehin.
   Nur Alternativen, die zur deutschen Bedeutung des Eintrags passen. Erweitern = Zeile ergänzen. */
window.ALTS = {
  /* Verzögerung: delay oder lag (Betreiber, v2.183) */
  "lag": ["delay"],
  /* Neue Profi-Sets (v2.198): Alternativen nur beim Tippen und auf der Ergebnisseite; in Auswahl-Aufgaben stehen sie nie als falsche Antwort (siehe confusable()) */
  "spanner": ["wrench"], "chest of drawers": ["dresser"], "lawnmower": ["lawn mower"], "fertilizer": ["fertiliser"], "seedling": ["sapling"], "frying pan": ["pan", "skillet"],
  "saucepan": ["pot"], "mince": ["minced meat", "ground meat"], "wardrobe": ["closet"], "dishcloth": ["dish towel", "dishrag"], "bucket": ["pail"], "hose": ["hosepipe", "garden hose"],   "clothes peg": ["clothespin", "clothes pin"], "clothesline": ["washing line", "clothes line"], "tumble dryer": ["dryer", "clothes dryer"], "sprinkler": ["lawn sprinkler"], "shrub": ["bush"],
  "armchair": ["easy chair"], "bunk bed": ["bunk beds"], "coat rack": ["coat stand", "hat stand"],
  /* sicher: secure und safe (v2.195.1) */
  "secure": ["safe"], "safe": ["secure"],
  /* britisch / amerikanisch */
  "autumn": ["fall"], "flat": ["apartment"], "lift": ["elevator"], "lorry": ["truck"], "rubbish": ["trash", "garbage"], "bin": ["trash can", "garbage can", "dustbin"],
  "queue": ["line"], "holiday": ["vacation"], "football": ["soccer"], "film": ["movie"], "cinema": ["movie theater", "movie theatre", "movies"],
  "trousers": ["pants"], "rubber": ["eraser"], "mobile phone": ["cell phone", "cellphone", "mobile", "cell"], "motorway": ["highway"], "car park": ["parking lot"],
  "ground floor": ["first floor"], "fortnight": ["two weeks"], "cooker": ["stove"], "garden": ["yard"], "school yard": ["schoolyard"], "post": ["mail"], "to post": ["to mail"],
  "letter box": ["mailbox", "postbox"], "underground": ["subway", "tube"], "plane": ["airplane", "aeroplane"], "rucksack": ["backpack"], "hoover": ["vacuum"],
  "exercise book": ["notebook"], "timetable": ["schedule"], "mark": ["grade"], "pupil": ["student"], "shop": ["store"], "shopping centre": ["shopping center", "mall"],
  /* Schreibweise */
  "neighbour": ["neighbor"], "neighbourhood": ["neighborhood"], "metre": ["meter"], "kilometre": ["kilometer"], "tyre": ["tire"], "licence": ["license"],
  "driving licence": ["driver's license", "driving license"], "cost centre": ["cost center"], "cheque": ["check"], "to practise": ["to practice"], "to realise": ["to realize"],
  "lunch box": ["lunchbox"], "hairdryer": ["hair dryer"], "take photos": ["take pictures"],
  /* Kurzformen */
  "fridge": ["refrigerator"], "bicycle": ["bike"], "grandmother": ["grandma", "granny"], "grandfather": ["grandpa", "granddad"],
  /* Synonyme gleicher Bedeutung */
  "big": ["large"], "small": ["little"], "ill": ["sick"], "sick": ["ill"], "sad": ["unhappy"], "angry": ["mad"], "clever": ["smart"], "difficult": ["hard"], "easy": ["simple"],
  "beautiful": ["pretty", "lovely"], "terrible": ["awful", "horrible"], "begin": ["start"], "shout": ["yell"], "street": ["road"], "sofa": ["couch"],
  "choose": ["pick"], "pick": ["choose"], "to choose": ["to pick"], "to fix": ["to repair"], "to repair": ["to fix"], "to speak": ["to talk"], "shop assistant": ["salesperson", "salesclerk", "clerk"],
  /* Neue Wortsets b-105 bis b-128 (v2.205): Synonyme aus Wiktionary, gleiche Bedeutung */
  "plaintiff": ["claimant", "complainant"], "fraud": ["scam", "swindle"], "tycoon": ["magnate", "mogul"], "pay rise": ["raise", "pay raise"], "scholarship": ["grant", "stipend"], "internship": ["work experience"], "excavator": ["digger"], "storey": ["floor"], "bulldozer": ["dozer"], "lintel": ["header"], "captain": ["skipper"], "global warming": ["global heating"], "toxic": ["poisonous"], "rainforest": ["tropical forest"], "fabric": ["textile", "cloth"], "giveaway": ["freebie"], "showcase": ["display case"], "fire extinguisher": ["extinguisher"], "smoke detector": ["smoke alarm"], "fire brigade": ["fire department", "fire service"], "flammable": ["combustible", "inflammable"], "text message": ["text"], "area code": ["dialling code"], "capacitor": ["condenser"], "short circuit": ["short"], "extension cord": ["extension lead"], "light bulb": ["bulb"], "burglar": ["housebreaker"], "crude oil": ["crude", "petroleum"], "miner": ["mineworker"], "nail polish": ["nail varnish"], "sunscreen": ["sunblock"], "perfume": ["fragrance", "scent"], "braces": ["dental braces"], "denture": ["false teeth"], "veterinarian": ["vet", "veterinary surgeon"], "leash": ["lead"], "kennel": ["doghouse"], "fodder": ["forage"], "beak": ["bill"], "carton": ["cardboard box"], "registered mail": ["registered post"], "recipient": ["addressee"], "letterbox": ["post box"], "hole punch": ["hole puncher"], "eraser": ["rubber"], "pencil sharpener": ["sharpener"], "tape dispenser": ["tape holder"], "cocktail": ["mixed drink"], "sommelier": ["wine steward", "wine waiter"], "barrel": ["cask"]
};
