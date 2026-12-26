/* Grammatik-Themen (Aufbau): werden an window.GRAMMAR angehängt. Quelle: tools/gram2_src.py (nicht von Hand ändern). IDs nie ändern. */
window.GRAMMAR = (window.GRAMMAR || []).concat([
 {
  "id": "pperf",
  "icon": "🧭",
  "title": "Present Perfect",
  "book": "Grammatik · Aufbau",
  "short": "etwas ist passiert und hat mit jetzt zu tun",
  "explain": {
   "lead": "Das <b>Present Perfect</b> verbindet Vergangenheit und Gegenwart: Etwas ist passiert, und es zählt <b>jetzt</b> (Ergebnis, Erfahrung, Dauer bis heute).",
   "points": [
    "Bildung: <b>have / has</b> + 3. Form des Verbs: I <b>have finished</b>. She <b>has eaten</b>.",
    "Verneinung: <b>haven't / hasn't</b> + 3. Form. He <b>hasn't seen</b> it yet.",
    "Frage: <b>Have / Has</b> + Person + 3. Form. <b>Have</b> you <b>ever been</b> to Spain?",
    "Signalwörter: <b>ever, never, just, already, yet, so far</b>. Dauer: <b>for</b> (Zeitspanne) und <b>since</b> (Startpunkt).",
    "Mit einer genauen Zeitangabe in der Vergangenheit (<b>yesterday, ago, last year</b>) nimmst du das <b>Simple Past</b>."
   ],
   "examples": [
    {
     "en": "I [[have lived]] here for five years.",
     "de": "Ich wohne hier seit fünf Jahren."
    },
    {
     "en": "She [[has never eaten]] sushi.",
     "de": "Sie hat noch nie Sushi gegessen."
    },
    {
     "en": "We [[visited]] Rome two years ago.",
     "de": "Wir waren vor zwei Jahren in Rom (genaue Zeit: Simple Past)."
    }
   ],
   "merk": "have / has + 3. Form. Mit ever, never, just, already, yet, for, since. Mit yesterday / ago / last … gilt Simple Past."
  },
  "items": [
   {
    "t": "choice",
    "q": "She has never ____ sushi.",
    "opts": [
     "eaten",
     "ate",
     "eat",
     "eating"
    ],
    "why": "Nach have/has kommt die 3. Form: eaten."
   },
   {
    "t": "choice",
    "q": "We ____ lived here since 2020.",
    "opts": [
     "have",
     "had",
     "are",
     "did"
    ],
    "why": "since + bis jetzt: have lived."
   },
   {
    "t": "choice",
    "q": "He ____ to London two years ago.",
    "opts": [
     "went",
     "has gone",
     "have gone",
     "goes"
    ],
    "why": "two years ago = genaue Zeit: Simple Past."
   },
   {
    "t": "choice",
    "q": "____ you ever been to Spain?",
    "opts": [
     "Have",
     "Did",
     "Are",
     "Do"
    ],
    "why": "Erfahrung bis jetzt: Have you ever …?"
   },
   {
    "t": "choice",
    "q": "I have known her ____ five years.",
    "opts": [
     "for",
     "since",
     "from",
     "during"
    ],
    "why": "for + Zeitspanne."
   },
   {
    "t": "choice",
    "q": "She has been ill ____ Monday.",
    "opts": [
     "since",
     "for",
     "from",
     "ago"
    ],
    "why": "since + Startpunkt."
   },
   {
    "t": "type",
    "q": "They ____ (visit) Paris three times.",
    "a": [
     "have visited"
    ],
    "full": "They have visited Paris three times.",
    "why": "Erfahrung: have + 3. Form."
   },
   {
    "t": "type",
    "q": "She ____ (not / see) that film yet.",
    "a": [
     "hasn't seen",
     "has not seen"
    ],
    "full": "She hasn't seen that film yet.",
    "why": "yet: Present Perfect, she → hasn't."
   },
   {
    "t": "type",
    "q": "I ____ (live) here since 2019.",
    "a": [
     "have lived",
     "'ve lived"
    ],
    "full": "I have lived here since 2019.",
    "why": "since: have lived."
   },
   {
    "t": "type",
    "q": "Has he ____ (finish) the book?",
    "a": [
     "finished"
    ],
    "full": "Has he finished the book?",
    "why": "Nach has: 3. Form."
   },
   {
    "t": "order",
    "w": [
     "I",
     "have",
     "never",
     "been",
     "to",
     "Japan."
    ],
    "why": "have + never + 3. Form."
   },
   {
    "t": "order",
    "w": [
     "Have",
     "you",
     "ever",
     "eaten",
     "snails?"
    ],
    "why": "Frage: Have you ever …?"
   },
   {
    "t": "order",
    "w": [
     "She",
     "has",
     "lived",
     "here",
     "since",
     "2018."
    ],
    "why": "has + 3. Form + since."
   },
   {
    "t": "error",
    "s": "I have saw that film twice.",
    "bad": 2,
    "fix": [
     "seen",
     "see",
     "seeing",
     "sawn"
    ],
    "why": "Nach have: 3. Form von see = seen."
   },
   {
    "t": "error",
    "s": "They has finished the game.",
    "bad": 1,
    "fix": [
     "have",
     "had",
     "are",
     "is"
    ],
    "why": "they → have, nicht has."
   }
  ],
  "unit": "H2-6a"
 },
 {
  "id": "passive",
  "icon": "🔧",
  "title": "Passiv",
  "book": "Grammatik · Aufbau",
  "short": "wenn es nicht darauf ankommt, wer etwas tut",
  "explain": {
   "lead": "Im <b>Passiv</b> steht das im Mittelpunkt, <b>mit dem</b> etwas geschieht – wer es tut, ist unwichtig oder unbekannt.",
   "points": [
    "Bildung: <b>am / is / are / was / were</b> + 3. Form des Verbs.",
    "Gegenwart: English <b>is spoken</b> here. The rooms <b>are cleaned</b> every day.",
    "Vergangenheit: The window <b>was broken</b>. The pictures <b>were painted</b> in 1890.",
    "Wer es tut, kannst du mit <b>by</b> anhängen: The song was written <b>by</b> a famous singer.",
    "Frage: <b>Is / Are / Was / Were</b> + Dinge + 3. Form? Where <b>are</b> these shoes <b>made</b>?"
   ],
   "examples": [
    {
     "en": "English [[is spoken]] all over the world.",
     "de": "Englisch wird auf der ganzen Welt gesprochen."
    },
    {
     "en": "The bike [[was stolen]] last night.",
     "de": "Das Fahrrad wurde letzte Nacht gestohlen."
    },
    {
     "en": "The rooms [[are cleaned]] every day.",
     "de": "Die Zimmer werden jeden Tag gereinigt."
    }
   ],
   "merk": "Passiv = is / are / was / were + 3. Form. Einzahl: is / was, Mehrzahl: are / were."
  },
  "items": [
   {
    "t": "choice",
    "q": "English ____ all over the world.",
    "opts": [
     "is spoken",
     "speaks",
     "is speaking",
     "are spoken"
    ],
    "why": "Passiv Gegenwart, Einzahl: is spoken."
   },
   {
    "t": "choice",
    "q": "The window ____ yesterday.",
    "opts": [
     "was broken",
     "is broken",
     "were broken",
     "broken"
    ],
    "why": "yesterday + Einzahl: was broken."
   },
   {
    "t": "choice",
    "q": "These cars ____ in Germany.",
    "opts": [
     "are made",
     "is made",
     "make",
     "are making"
    ],
    "why": "cars = Mehrzahl: are made."
   },
   {
    "t": "choice",
    "q": "The letter was ____ by my aunt.",
    "opts": [
     "written",
     "wrote",
     "write",
     "writing"
    ],
    "why": "Passiv braucht die 3. Form: written."
   },
   {
    "t": "choice",
    "q": "A lot of money ____ every year.",
    "opts": [
     "is spent",
     "are spent",
     "spends",
     "is spend"
    ],
    "why": "money ist Einzahl: is spent."
   },
   {
    "t": "choice",
    "q": "The cake ____ by Tom last night.",
    "opts": [
     "was eaten",
     "were eaten",
     "ate",
     "is eaten"
    ],
    "why": "last night, Einzahl: was eaten."
   },
   {
    "t": "type",
    "q": "The room ____ (clean) every day.",
    "a": [
     "is cleaned"
    ],
    "full": "The room is cleaned every day.",
    "why": "every day, Einzahl: is cleaned."
   },
   {
    "t": "type",
    "q": "The pictures ____ (paint) in 1890.",
    "a": [
     "were painted"
    ],
    "full": "The pictures were painted in 1890.",
    "why": "1890, Mehrzahl: were painted."
   },
   {
    "t": "type",
    "q": "This book ____ (write) by a famous author in 1950.",
    "a": [
     "was written"
    ],
    "full": "This book was written by a famous author in 1950.",
    "why": "1950, Einzahl: was written."
   },
   {
    "t": "type",
    "q": "Football ____ (play) all over the world.",
    "a": [
     "is played"
    ],
    "full": "Football is played all over the world.",
    "why": "Gegenwart, Einzahl: is played."
   },
   {
    "t": "order",
    "w": [
     "The",
     "bike",
     "was",
     "stolen",
     "last",
     "night."
    ],
    "why": "was + 3. Form."
   },
   {
    "t": "order",
    "w": [
     "Where",
     "are",
     "these",
     "shoes",
     "made?"
    ],
    "why": "Frage im Passiv: are vor den Dingen."
   },
   {
    "t": "order",
    "w": [
     "My",
     "car",
     "is",
     "washed",
     "every",
     "Saturday."
    ],
    "why": "is + 3. Form."
   },
   {
    "t": "error",
    "s": "The windows was cleaned yesterday.",
    "bad": 2,
    "fix": [
     "were",
     "is",
     "are",
     "be"
    ],
    "why": "windows = Mehrzahl, Vergangenheit: were."
   },
   {
    "t": "error",
    "s": "This house was build in 1900.",
    "bad": 3,
    "fix": [
     "built",
     "builded",
     "building",
     "builds"
    ],
    "why": "Passiv braucht die 3. Form: built."
   }
  ]
 },
 {
  "id": "if2",
  "icon": "🌈",
  "title": "If-Sätze Typ 2",
  "book": "Grammatik · Aufbau",
  "short": "was wäre, wenn … (unwirklich)",
  "explain": {
   "lead": "Mit <b>If-Sätzen Typ 2</b> sprichst du über Dinge, die <b>unwahrscheinlich</b> oder nur <b>ausgedacht</b> sind.",
   "points": [
    "Bildung: <b>If</b> + Simple Past, <b>would</b> + Grundform. If I <b>had</b> a car, I <b>would drive</b> to work.",
    "Bei <b>be</b> sagt man nach if meist <b>were</b>: If I <b>were</b> you, I would call him.",
    "Im If-Teil steht <b>kein would</b>: If she <b>studied</b> more, she would pass.",
    "Der Satz kann auch mit dem Hauptsatz beginnen: I <b>would help</b> you if I <b>knew</b> the answer.",
    "Verneint: <b>wouldn't</b> + Grundform. We <b>wouldn't be</b> late if we left earlier."
   ],
   "examples": [
    {
     "en": "If I [[were]] rich, I [[would buy]] a boat.",
     "de": "Wenn ich reich wäre, würde ich ein Boot kaufen."
    },
    {
     "en": "What [[would]] you do if you [[won]] a million?",
     "de": "Was würdest du tun, wenn du eine Million gewännest?"
    },
    {
     "en": "If I [[were]] you, I [[would call]] him.",
     "de": "An deiner Stelle würde ich ihn anrufen."
    }
   ],
   "merk": "If + Simple Past, would + Grundform. Nach if kein would. be → If I were …"
  },
  "items": [
   {
    "t": "choice",
    "q": "If I ____ rich, I would buy a boat.",
    "opts": [
     "were",
     "am",
     "will be",
     "would be"
    ],
    "why": "Typ 2: if + Simple Past, bei be: were."
   },
   {
    "t": "choice",
    "q": "If she ____ more, she would pass the test.",
    "opts": [
     "studied",
     "studies",
     "will study",
     "would study"
    ],
    "why": "if + Simple Past: studied."
   },
   {
    "t": "choice",
    "q": "I ____ help you if I knew the answer.",
    "opts": [
     "would",
     "will",
     "did",
     "am going to"
    ],
    "why": "Hauptsatz Typ 2: would + Grundform."
   },
   {
    "t": "choice",
    "q": "If we had a garden, we ____ a dog.",
    "opts": [
     "would get",
     "will get",
     "got",
     "get"
    ],
    "why": "Hauptsatz: would get."
   },
   {
    "t": "choice",
    "q": "What would you do if you ____ a million euros?",
    "opts": [
     "won",
     "win",
     "would win",
     "will win"
    ],
    "why": "if + Simple Past: won."
   },
   {
    "t": "choice",
    "q": "If he ____ here, he would help us.",
    "opts": [
     "were",
     "is",
     "would be",
     "will be"
    ],
    "why": "if + were (unwirklich)."
   },
   {
    "t": "type",
    "q": "If I ____ (have) a car, I would drive to work.",
    "a": [
     "had"
    ],
    "full": "If I had a car, I would drive to work.",
    "why": "if + Simple Past: had."
   },
   {
    "t": "type",
    "q": "She ____ (travel) the world if she had more time.",
    "a": [
     "would travel",
     "'d travel"
    ],
    "full": "She would travel the world if she had more time.",
    "why": "Hauptsatz: would + Grundform."
   },
   {
    "t": "type",
    "q": "If they ____ (know) the way, they wouldn't be lost.",
    "a": [
     "knew"
    ],
    "full": "If they knew the way, they wouldn't be lost.",
    "why": "if + Simple Past: knew."
   },
   {
    "t": "type",
    "q": "We ____ (not / be) late if we left earlier.",
    "a": [
     "wouldn't be",
     "would not be"
    ],
    "full": "We wouldn't be late if we left earlier.",
    "why": "Verneint: wouldn't be."
   },
   {
    "t": "order",
    "w": [
     "If",
     "I",
     "were",
     "you,",
     "I",
     "would",
     "call",
     "him."
    ],
    "why": "If + were …, would + Grundform."
   },
   {
    "t": "order",
    "w": [
     "She",
     "would",
     "buy",
     "it",
     "if",
     "she",
     "had",
     "money."
    ],
    "why": "Hauptsatz zuerst: would buy … if she had."
   },
   {
    "t": "order",
    "w": [
     "What",
     "would",
     "you",
     "do",
     "if",
     "you",
     "saw",
     "a",
     "ghost?"
    ],
    "why": "Frage: What would you do if + Simple Past?"
   },
   {
    "t": "error",
    "s": "If I have a lot of money, I would travel.",
    "bad": 2,
    "fix": [
     "had",
     "would have",
     "having",
     "has"
    ],
    "why": "Typ 2: if + Simple Past, also had."
   },
   {
    "t": "error",
    "s": "If she was taller, she will be a model.",
    "bad": 5,
    "fix": [
     "would",
     "can",
     "is",
     "has"
    ],
    "why": "Hauptsatz Typ 2: would, nicht will."
   }
  ]
 },
 {
  "id": "relat",
  "icon": "🔗",
  "title": "Relativsätze",
  "book": "Grammatik · Aufbau",
  "short": "who, which, whose, where",
  "explain": {
   "lead": "<b>Relativsätze</b> sagen genauer, <b>wer</b> oder <b>was</b> gemeint ist. Das Relativwort richtet sich danach, worauf es sich bezieht.",
   "points": [
    "<b>who</b> für Personen: The man <b>who</b> lives next door is a doctor.",
    "<b>which</b> für Dinge und Tiere: The film <b>which</b> we saw was boring.",
    "<b>that</b> geht für Personen und Dinge: The dog <b>that</b> barked all night is Mr Smith's.",
    "<b>whose</b> = dessen / deren: That's the girl <b>whose</b> bike was stolen.",
    "<b>where</b> für Orte: This is the town <b>where</b> I was born."
   ],
   "examples": [
    {
     "en": "The man [[who]] helped me was kind.",
     "de": "Der Mann, der mir half, war nett."
    },
    {
     "en": "This is the house [[where]] I grew up.",
     "de": "Das ist das Haus, in dem ich aufwuchs."
    },
    {
     "en": "She is the girl [[whose]] dog is lost.",
     "de": "Sie ist das Mädchen, dessen Hund verloren ist."
    }
   ],
   "merk": "Person → who, Ding → which, Besitz → whose, Ort → where. that geht für Personen und Dinge."
  },
  "items": [
   {
    "t": "choice",
    "q": "The man ____ lives next door is a doctor.",
    "opts": [
     "who",
     "which",
     "where",
     "whose"
    ],
    "why": "Person: who."
   },
   {
    "t": "choice",
    "q": "This is the book ____ I told you about.",
    "opts": [
     "which",
     "who",
     "where",
     "whose"
    ],
    "why": "Ding: which."
   },
   {
    "t": "choice",
    "q": "That's the girl ____ bike was stolen.",
    "opts": [
     "whose",
     "who",
     "which",
     "where"
    ],
    "why": "Besitz (ihr Fahrrad): whose."
   },
   {
    "t": "choice",
    "q": "This is the town ____ I was born.",
    "opts": [
     "where",
     "who",
     "which",
     "whose"
    ],
    "why": "Ort: where."
   },
   {
    "t": "choice",
    "q": "A pilot is a person ____ flies planes.",
    "opts": [
     "who",
     "which",
     "where",
     "whose"
    ],
    "why": "Person: who."
   },
   {
    "t": "choice",
    "q": "The film ____ we saw yesterday was boring.",
    "opts": [
     "which",
     "who",
     "whose",
     "where"
    ],
    "why": "Ding: which."
   },
   {
    "t": "type",
    "q": "I know a boy ____ father is a pilot.",
    "a": [
     "whose"
    ],
    "full": "I know a boy whose father is a pilot.",
    "why": "Besitz: whose."
   },
   {
    "t": "type",
    "q": "A kitchen is a room ____ you cook.",
    "a": [
     "where"
    ],
    "full": "A kitchen is a room where you cook.",
    "why": "Ort: where."
   },
   {
    "t": "type",
    "q": "The dog ____ barked all night belongs to Mr Smith.",
    "a": [
     "which",
     "that"
    ],
    "full": "The dog which barked all night belongs to Mr Smith.",
    "why": "Tier: which oder that."
   },
   {
    "t": "type",
    "q": "The students ____ passed the test were happy.",
    "a": [
     "who",
     "that"
    ],
    "full": "The students who passed the test were happy.",
    "why": "Personen: who oder that."
   },
   {
    "t": "order",
    "w": [
     "The",
     "man",
     "who",
     "helped",
     "me",
     "was",
     "very",
     "kind."
    ],
    "why": "who nach dem Wort, auf das es sich bezieht."
   },
   {
    "t": "order",
    "w": [
     "This",
     "is",
     "the",
     "house",
     "where",
     "I",
     "grew",
     "up."
    ],
    "why": "where für den Ort."
   },
   {
    "t": "order",
    "w": [
     "She",
     "is",
     "the",
     "girl",
     "whose",
     "dog",
     "is",
     "lost."
    ],
    "why": "whose + Nomen."
   },
   {
    "t": "error",
    "s": "The boy which lives here is my friend.",
    "bad": 2,
    "fix": [
     "who",
     "whose",
     "where",
     "what"
    ],
    "why": "Person: who (nicht which)."
   },
   {
    "t": "error",
    "s": "This is the shop who sells ice cream.",
    "bad": 4,
    "fix": [
     "which",
     "whose",
     "where",
     "what"
    ],
    "why": "Ort/Ding: which, nicht who."
   }
  ]
 },
 {
  "id": "tags",
  "icon": "🎯",
  "title": "Question Tags",
  "book": "Grammatik · Aufbau",
  "short": "„… oder?“, „… nicht wahr?“",
  "explain": {
   "lead": "<b>Question Tags</b> sind kurze Fragen am Satzende. Du bittest damit um Bestätigung: „… oder?“",
   "points": [
    "Bejahter Satz → <b>verneinter</b> Tag: You are tired, <b>aren't you</b>?",
    "Verneinter Satz → <b>bejahter</b> Tag: They didn't come, <b>did they</b>?",
    "Der Tag nimmt das Hilfsverb des Satzes auf: <b>can</b> → can't he, <b>has</b> → hasn't he, <b>will</b> → won't you.",
    "Ohne Hilfsverb: <b>do / does / did</b>. She likes pizza, <b>doesn't she</b>? Tom lives here, <b>doesn't he</b>?",
    "Am Ende steht ein Fürwort, nicht der Name: Tom is late, isn't <b>he</b>?"
   ],
   "examples": [
    {
     "en": "You are tired, [[aren't you]]?",
     "de": "Du bist müde, oder?"
    },
    {
     "en": "They didn't come, [[did they]]?",
     "de": "Sie sind nicht gekommen, oder?"
    },
    {
     "en": "She likes pizza, [[doesn't she]]?",
     "de": "Sie mag Pizza, nicht wahr?"
    }
   ],
   "merk": "Ja-Satz → Nein-Tag, Nein-Satz → Ja-Tag. Gleiches Hilfsverb; ohne Hilfsverb do / does / did."
  },
  "items": [
   {
    "t": "choice",
    "q": "You are tired, ____?",
    "opts": [
     "aren't you",
     "are you",
     "don't you",
     "isn't you"
    ],
    "why": "bejaht → verneint, Hilfsverb are."
   },
   {
    "t": "choice",
    "q": "She likes pizza, ____?",
    "opts": [
     "doesn't she",
     "does she",
     "isn't she",
     "don't she"
    ],
    "why": "likes → doesn't she."
   },
   {
    "t": "choice",
    "q": "They didn't come, ____?",
    "opts": [
     "did they",
     "didn't they",
     "do they",
     "were they"
    ],
    "why": "verneint → bejaht, didn't → did."
   },
   {
    "t": "choice",
    "q": "He can swim, ____?",
    "opts": [
     "can't he",
     "doesn't he",
     "can he",
     "isn't he"
    ],
    "why": "can → can't he."
   },
   {
    "t": "choice",
    "q": "We have finished, ____?",
    "opts": [
     "haven't we",
     "don't we",
     "have we",
     "aren't we"
    ],
    "why": "have → haven't we."
   },
   {
    "t": "choice",
    "q": "You won't tell anyone, ____?",
    "opts": [
     "will you",
     "won't you",
     "do you",
     "did you"
    ],
    "why": "won't → will you."
   },
   {
    "t": "type",
    "q": "It's cold today, ____ it?",
    "a": [
     "isn't"
    ],
    "full": "It's cold today, isn't it?",
    "why": "is → isn't."
   },
   {
    "t": "type",
    "q": "You don't know him, ____ you?",
    "a": [
     "do"
    ],
    "full": "You don't know him, do you?",
    "why": "verneint → do you."
   },
   {
    "t": "type",
    "q": "Tom lives here, ____ he?",
    "a": [
     "doesn't"
    ],
    "full": "Tom lives here, doesn't he?",
    "why": "lives → doesn't he."
   },
   {
    "t": "type",
    "q": "They were late, ____ they?",
    "a": [
     "weren't"
    ],
    "full": "They were late, weren't they?",
    "why": "were → weren't they."
   },
   {
    "t": "order",
    "w": [
     "You",
     "like",
     "music,",
     "don't",
     "you?"
    ],
    "why": "Ja-Satz, Nein-Tag."
   },
   {
    "t": "order",
    "w": [
     "She",
     "isn't",
     "at",
     "home,",
     "is",
     "she?"
    ],
    "why": "Nein-Satz, Ja-Tag."
   },
   {
    "t": "order",
    "w": [
     "He",
     "has",
     "got",
     "a",
     "dog,",
     "hasn't",
     "he?"
    ],
    "why": "has → hasn't he."
   },
   {
    "t": "error",
    "s": "You are happy, do you?",
    "bad": 3,
    "fix": [
     "aren't",
     "are",
     "don't",
     "isn't"
    ],
    "why": "are → aren't you."
   },
   {
    "t": "error",
    "s": "She can't swim, can't she?",
    "bad": 3,
    "fix": [
     "can",
     "could",
     "does",
     "is"
    ],
    "why": "verneint → bejahter Tag: can she."
   }
  ]
 },
 {
  "id": "artikel",
  "icon": "📰",
  "title": "Artikel: a / an / the",
  "book": "Grammatik · Aufbau",
  "short": "wann welcher Artikel",
  "explain": {
   "lead": "Der Artikel hängt davon ab, ob etwas <b>zum ersten Mal</b> vorkommt oder schon <b>bekannt</b> ist – und wie das nächste Wort klingt.",
   "points": [
    "<b>a</b> vor Konsonanten-<b>Laut</b>: a dog, a university. <b>an</b> vor Vokal-<b>Laut</b>: an apple, an hour, an engineer.",
    "<b>a / an</b> beim ersten Mal oder bei Berufen: I have a dog. She is a teacher.",
    "<b>the</b> bei Bekanntem und Einmaligem: The dog is black. <b>The</b> sun, <b>the</b> moon, <b>the</b> capital of France.",
    "Mit Instrumenten: She plays <b>the</b> piano. Ohne Artikel bei Allgemeinem: I like music. Dogs are loyal.",
    "Ohne Artikel auch bei den meisten Städten und Ländern: I live in Berlin."
   ],
   "examples": [
    {
     "en": "She is [[an]] engineer.",
     "de": "Sie ist Ingenieurin."
    },
    {
     "en": "I have a dog. [[The]] dog is black.",
     "de": "Ich habe einen Hund. Der Hund ist schwarz."
    },
    {
     "en": "I like [[–]] music.",
     "de": "Ich mag Musik (allgemein, ohne Artikel)."
    }
   ],
   "merk": "a / an beim ersten Mal, the bei Bekanntem und Einmaligem, kein Artikel bei Allgemeinem (music, dogs)."
  },
  "items": [
   {
    "t": "choice",
    "q": "I have ____ apple for lunch.",
    "opts": [
     "an",
     "a",
     "the",
     "(nichts)"
    ],
    "why": "apple beginnt mit Vokal-Laut: an."
   },
   {
    "t": "choice",
    "q": "She is ____ engineer.",
    "opts": [
     "an",
     "a",
     "the",
     "(nichts)"
    ],
    "why": "Beruf, Vokal-Laut: an engineer."
   },
   {
    "t": "choice",
    "q": "____ sun is very hot today.",
    "opts": [
     "The",
     "A",
     "An",
     "(nichts)"
    ],
    "why": "Einmalig: the sun."
   },
   {
    "t": "choice",
    "q": "I like ____ music.",
    "opts": [
     "(nichts)",
     "the",
     "a",
     "an"
    ],
    "why": "Allgemein, kein Artikel."
   },
   {
    "t": "choice",
    "q": "She plays ____ piano very well.",
    "opts": [
     "the",
     "a",
     "an",
     "(nichts)"
    ],
    "why": "Instrument: the piano."
   },
   {
    "t": "choice",
    "q": "Paris is ____ capital of France.",
    "opts": [
     "the",
     "a",
     "an",
     "(nichts)"
    ],
    "why": "Einmalig: the capital."
   },
   {
    "t": "type",
    "q": "I saw ____ elephant at the zoo. (a / an)",
    "a": [
     "an"
    ],
    "full": "I saw an elephant at the zoo.",
    "why": "elephant: Vokal-Laut → an."
   },
   {
    "t": "type",
    "q": "He wants to be ____ pilot. (a / an)",
    "a": [
     "a"
    ],
    "full": "He wants to be a pilot.",
    "why": "pilot: Konsonant-Laut → a."
   },
   {
    "t": "type",
    "q": "____ moon goes round the earth. (a / an / the)",
    "a": [
     "The",
     "the"
    ],
    "full": "The moon goes round the earth.",
    "why": "Einmalig: the moon."
   },
   {
    "t": "type",
    "q": "It's ____ hour from here. (a / an)",
    "a": [
     "an"
    ],
    "full": "It's an hour from here.",
    "why": "hour: h stumm → an."
   },
   {
    "t": "order",
    "w": [
     "She",
     "is",
     "an",
     "honest",
     "girl."
    ],
    "why": "honest: h stumm → an."
   },
   {
    "t": "order",
    "w": [
     "The",
     "Thames",
     "is",
     "a",
     "river",
     "in",
     "London."
    ],
    "why": "The Thames (Fluss), a river."
   },
   {
    "t": "order",
    "w": [
     "I",
     "have",
     "a",
     "dog",
     "and",
     "the",
     "dog",
     "is",
     "black."
    ],
    "why": "Erst a dog, dann the dog."
   },
   {
    "t": "error",
    "s": "He is a engineer.",
    "bad": 2,
    "fix": [
     "an",
     "the",
     "some",
     "one"
    ],
    "why": "engineer: Vokal-Laut → an."
   },
   {
    "t": "error",
    "s": "She has a idea.",
    "bad": 2,
    "fix": [
     "an",
     "the",
     "one",
     "some"
    ],
    "why": "idea: Vokal-Laut → an."
   }
  ]
 },
 {
  "id": "prep1",
  "icon": "📍",
  "title": "Präpositionen: Zeit und Ort",
  "book": "Grammatik · Aufbau",
  "short": "at, in, on",
  "explain": {
   "lead": "<b>at, in, on</b> sagen „wann“ und „wo“. Als Faustregel: <b>at</b> = Punkt, <b>on</b> = Fläche/Tag, <b>in</b> = Raum/Zeitraum.",
   "points": [
    "Zeit: <b>at</b> + Uhrzeit (at 8 o'clock, at night). <b>on</b> + Tag und Datum (on Monday, on 5th June). <b>in</b> + Monat, Jahr, Tageszeit (in May, in 2012, in the morning).",
    "Ort: <b>at</b> = an einem Punkt (at the bus stop, at the door). <b>on</b> = auf einer Fläche (on the wall, on the table). <b>in</b> = in einem Raum / einer Stadt (in the bag, in Berlin).",
    "Besonders: <b>at night</b>, aber <b>in the morning / afternoon / evening</b>.",
    "<b>in</b> + Stadt oder Land, <b>at</b> + genaue Stelle."
   ],
   "examples": [
    {
     "en": "The film starts [[at]] 8 o'clock.",
     "de": "Der Film beginnt um 8 Uhr."
    },
    {
     "en": "My birthday is [[in]] May.",
     "de": "Mein Geburtstag ist im Mai."
    },
    {
     "en": "We have a party [[on]] Saturday.",
     "de": "Wir haben am Samstag eine Party."
    }
   ],
   "merk": "Uhrzeit: at. Tag/Datum: on. Monat/Jahr/Tageszeit: in. Ort: at (Punkt), on (Fläche), in (Raum)."
  },
  "items": [
   {
    "t": "choice",
    "q": "The film starts ____ 8 o'clock.",
    "opts": [
     "at",
     "in",
     "on",
     "by"
    ],
    "why": "Uhrzeit: at."
   },
   {
    "t": "choice",
    "q": "My birthday is ____ May.",
    "opts": [
     "in",
     "on",
     "at",
     "of"
    ],
    "why": "Monat: in."
   },
   {
    "t": "choice",
    "q": "We have a party ____ Saturday.",
    "opts": [
     "on",
     "in",
     "at",
     "by"
    ],
    "why": "Wochentag: on."
   },
   {
    "t": "choice",
    "q": "The picture is ____ the wall.",
    "opts": [
     "on",
     "in",
     "at",
     "by"
    ],
    "why": "Fläche: on."
   },
   {
    "t": "choice",
    "q": "My brother is ____ the bus stop.",
    "opts": [
     "at",
     "in",
     "on",
     "to"
    ],
    "why": "Punkt: at."
   },
   {
    "t": "choice",
    "q": "I go to bed ____ night.",
    "opts": [
     "at",
     "in",
     "on",
     "by"
    ],
    "why": "at night."
   },
   {
    "t": "type",
    "q": "I get up ____ the morning. (at / in / on)",
    "a": [
     "in"
    ],
    "full": "I get up in the morning.",
    "why": "Tageszeit: in the morning."
   },
   {
    "t": "type",
    "q": "The shop opens ____ nine. (at / in / on)",
    "a": [
     "at"
    ],
    "full": "The shop opens at nine.",
    "why": "Uhrzeit: at."
   },
   {
    "t": "type",
    "q": "My party is ____ 5th June. (at / in / on)",
    "a": [
     "on"
    ],
    "full": "My party is on 5th June.",
    "why": "Datum: on."
   },
   {
    "t": "type",
    "q": "He lives ____ Berlin. (at / in / on)",
    "a": [
     "in"
    ],
    "full": "He lives in Berlin.",
    "why": "Stadt: in."
   },
   {
    "t": "order",
    "w": [
     "We",
     "are",
     "going",
     "to",
     "the",
     "cinema",
     "on",
     "Friday."
    ],
    "why": "on + Wochentag."
   },
   {
    "t": "order",
    "w": [
     "The",
     "keys",
     "are",
     "in",
     "my",
     "bag."
    ],
    "why": "in + Raum."
   },
   {
    "t": "order",
    "w": [
     "She",
     "was",
     "born",
     "in",
     "March",
     "2012."
    ],
    "why": "in + Monat / Jahr."
   },
   {
    "t": "error",
    "s": "I will see you in Monday.",
    "bad": 4,
    "fix": [
     "on",
     "at",
     "by",
     "to"
    ],
    "why": "Wochentag: on Monday."
   },
   {
    "t": "error",
    "s": "The meeting is on 3 o'clock.",
    "bad": 3,
    "fix": [
     "at",
     "in",
     "by",
     "to"
    ],
    "why": "Uhrzeit: at 3 o'clock."
   }
  ]
 },
 {
  "id": "indirect",
  "icon": "💬",
  "title": "Indirekte Rede",
  "book": "Grammatik · Aufbau",
  "short": "sagen, was jemand gesagt hat",
  "explain": {
   "lead": "In der <b>indirekten Rede</b> erzählst du weiter, was jemand gesagt hat. Das Verb rutscht dabei meist <b>eine Zeitstufe zurück</b>.",
   "points": [
    "Einleitung: He <b>said (that)</b> … / She <b>told me (that)</b> … Nach <b>told</b> folgt die Person: told <b>me</b>.",
    "<b>am / is → was</b>: „I am tired.“ → He said that he <b>was</b> tired.",
    "<b>Simple Present → Simple Past</b>: „I like pizza.“ → She said that she <b>liked</b> pizza.",
    "<b>can → could, will → would, have finished → had finished</b>.",
    "Fragen: Der Satz wird zur Aussage (ohne do): „Where do you live?“ → She asked me where I <b>lived</b>."
   ],
   "examples": [
    {
     "en": "„I am tired.“ → He said that he [[was]] tired.",
     "de": "Er sagte, er sei müde."
    },
    {
     "en": "„We will come.“ → They said that they [[would]] come.",
     "de": "Sie sagten, sie würden kommen."
    },
    {
     "en": "„Where do you live?“ → She asked me where I [[lived]].",
     "de": "Sie fragte mich, wo ich wohne."
    }
   ],
   "merk": "Eine Zeitstufe zurück: is → was, like → liked, can → could, will → would. Fragen ohne do."
  },
  "items": [
   {
    "t": "choice",
    "q": "He said, \"I am tired.\" → He said that he ____ tired.",
    "opts": [
     "was",
     "is",
     "am",
     "were"
    ],
    "why": "am → was."
   },
   {
    "t": "choice",
    "q": "She said, \"I like pizza.\" → She said that she ____ pizza.",
    "opts": [
     "liked",
     "likes",
     "like",
     "has liked"
    ],
    "why": "like → liked."
   },
   {
    "t": "choice",
    "q": "Tom said, \"I can swim.\" → Tom said that he ____ swim.",
    "opts": [
     "could",
     "can",
     "would",
     "will"
    ],
    "why": "can → could."
   },
   {
    "t": "choice",
    "q": "They said, \"We will come.\" → They said that they ____ come.",
    "opts": [
     "would",
     "will",
     "could",
     "did"
    ],
    "why": "will → would."
   },
   {
    "t": "choice",
    "q": "She asked, \"Where do you live?\" → She asked me where I ____.",
    "opts": [
     "lived",
     "live",
     "do live",
     "was living"
    ],
    "why": "Frage wird Aussage: lived."
   },
   {
    "t": "choice",
    "q": "He said, \"I have finished.\" → He said that he ____ finished.",
    "opts": [
     "had",
     "has",
     "have",
     "was"
    ],
    "why": "have finished → had finished."
   },
   {
    "t": "type",
    "q": "She said, \"I am happy.\" → She said that she ____ (be) happy.",
    "a": [
     "was"
    ],
    "full": "She said that she was happy.",
    "why": "am → was."
   },
   {
    "t": "type",
    "q": "He said, \"I like it.\" → He said that he ____ (like) it.",
    "a": [
     "liked"
    ],
    "full": "He said that he liked it.",
    "why": "like → liked."
   },
   {
    "t": "type",
    "q": "They said, \"We can help.\" → They said that they ____ help.",
    "a": [
     "could"
    ],
    "full": "They said that they could help.",
    "why": "can → could."
   },
   {
    "t": "type",
    "q": "Mum said, \"I will call you.\" → Mum said that she ____ call me.",
    "a": [
     "would"
    ],
    "full": "Mum said that she would call me.",
    "why": "will → would."
   },
   {
    "t": "order",
    "w": [
     "He",
     "said",
     "that",
     "he",
     "was",
     "very",
     "tired."
    ],
    "why": "said that + Aussage in der Vergangenheit."
   },
   {
    "t": "order",
    "w": [
     "She",
     "asked",
     "me",
     "where",
     "I",
     "lived."
    ],
    "why": "Frage als Aussage: where I lived."
   },
   {
    "t": "order",
    "w": [
     "They",
     "told",
     "us",
     "that",
     "they",
     "would",
     "come."
    ],
    "why": "told us that + would."
   },
   {
    "t": "error",
    "s": "He said that he will help us.",
    "bad": 4,
    "fix": [
     "would",
     "can",
     "does",
     "is"
    ],
    "why": "will → would."
   },
   {
    "t": "error",
    "s": "Tom told that he was tired.",
    "bad": 1,
    "fix": [
     "said",
     "say",
     "tell",
     "says"
    ],
    "why": "told braucht eine Person (told me); ohne Person: said."
   }
  ]
 },
 {
  "id": "gerund",
  "icon": "🔄",
  "title": "Gerundium oder Infinitiv",
  "book": "Grammatik · Aufbau",
  "short": "enjoy playing, want to play",
  "explain": {
   "lead": "Nach manchen Verben steht die <b>-ing-Form</b>, nach anderen <b>to + Grundform</b>. Das musst du mit den Verben mitlernen.",
   "points": [
    "Mit <b>-ing</b>: enjoy, finish, stop, mind, keep, practise. I enjoy <b>playing</b> football. They finished <b>painting</b>.",
    "Mit <b>to + Grundform</b>: want, hope, decide, promise, learn, need, afford. She wants <b>to be</b> a doctor. We decided <b>to go</b>.",
    "Nach <b>Präpositionen</b> steht immer die -ing-Form: good at <b>drawing</b>, afraid of <b>flying</b>, look forward to <b>seeing</b> you.",
    "<b>like, love, hate</b> gehen mit beiden: I like reading / to read."
   ],
   "examples": [
    {
     "en": "I enjoy [[playing]] football.",
     "de": "Ich spiele gern Fußball."
    },
    {
     "en": "She wants [[to be]] a doctor.",
     "de": "Sie will Ärztin werden."
    },
    {
     "en": "He is afraid of [[flying]].",
     "de": "Er hat Angst vorm Fliegen."
    }
   ],
   "merk": "enjoy, finish, stop + -ing. want, hope, decide, promise + to. Nach Präpositionen immer -ing."
  },
  "items": [
   {
    "t": "choice",
    "q": "I enjoy ____ football.",
    "opts": [
     "playing",
     "to play",
     "play",
     "played"
    ],
    "why": "enjoy + -ing."
   },
   {
    "t": "choice",
    "q": "She wants ____ a doctor.",
    "opts": [
     "to be",
     "being",
     "be",
     "been"
    ],
    "why": "want + to."
   },
   {
    "t": "choice",
    "q": "He is good at ____ pictures.",
    "opts": [
     "drawing",
     "to draw",
     "draw",
     "drew"
    ],
    "why": "Nach Präposition: -ing."
   },
   {
    "t": "choice",
    "q": "We decided ____ home.",
    "opts": [
     "to go",
     "going",
     "go",
     "went"
    ],
    "why": "decide + to."
   },
   {
    "t": "choice",
    "q": "They finished ____ the room.",
    "opts": [
     "painting",
     "to paint",
     "paint",
     "painted"
    ],
    "why": "finish + -ing."
   },
   {
    "t": "choice",
    "q": "I hope ____ you soon.",
    "opts": [
     "to see",
     "seeing",
     "see",
     "saw"
    ],
    "why": "hope + to."
   },
   {
    "t": "type",
    "q": "He enjoys ____ (swim) in the sea.",
    "a": [
     "swimming"
    ],
    "full": "He enjoys swimming in the sea.",
    "why": "enjoy + -ing."
   },
   {
    "t": "type",
    "q": "I want ____ (learn) French.",
    "a": [
     "to learn"
    ],
    "full": "I want to learn French.",
    "why": "want + to."
   },
   {
    "t": "type",
    "q": "Stop ____ (talk)! I'm trying to work.",
    "a": [
     "talking"
    ],
    "full": "Stop talking! I'm trying to work.",
    "why": "stop + -ing."
   },
   {
    "t": "type",
    "q": "We can't afford ____ (buy) a new car.",
    "a": [
     "to buy"
    ],
    "full": "We can't afford to buy a new car.",
    "why": "afford + to."
   },
   {
    "t": "order",
    "w": [
     "I",
     "enjoy",
     "reading",
     "detective",
     "stories."
    ],
    "why": "enjoy + -ing."
   },
   {
    "t": "order",
    "w": [
     "She",
     "promised",
     "to",
     "call",
     "me",
     "tonight."
    ],
    "why": "promise + to."
   },
   {
    "t": "order",
    "w": [
     "He",
     "is",
     "afraid",
     "of",
     "flying."
    ],
    "why": "Nach of: -ing."
   },
   {
    "t": "error",
    "s": "They decided buying a new car.",
    "bad": 2,
    "fix": [
     "to buy",
     "buy",
     "bought",
     "bye"
    ],
    "why": "decide + to + Grundform."
   },
   {
    "t": "error",
    "s": "I look forward to see you.",
    "bad": 4,
    "fix": [
     "seeing",
     "saw",
     "seen",
     "sees"
    ],
    "why": "look forward to + -ing."
   }
  ]
 },
 {
  "id": "pastprog",
  "icon": "🎬",
  "title": "Past Progressive",
  "book": "Grammatik · Aufbau",
  "short": "was / were + -ing: was gerade lief",
  "explain": {
   "lead": "Das <b>Past Progressive</b> beschreibt, was in der Vergangenheit <b>gerade im Gange</b> war – oft, als etwas anderes dazwischenkam.",
   "points": [
    "Bildung: <b>was / were</b> + Verb mit <b>-ing</b>. I <b>was watching</b> TV. They <b>were playing</b> football.",
    "Verneinung: <b>wasn't / weren't</b> + -ing. He <b>wasn't listening</b>.",
    "Frage: <b>Was / Were</b> + Person + -ing? <b>Were</b> you <b>sleeping</b> when I called?",
    "Mit <b>when</b> kommt das Kurze (Simple Past): I <b>was reading</b> when the phone <b>rang</b>.",
    "Mit <b>while</b> läuft das Lange (Past Progressive): <b>While</b> she <b>was walking</b>, it started to rain."
   ],
   "examples": [
    {
     "en": "I [[was watching]] TV when the phone rang.",
     "de": "Ich sah gerade fern, als das Telefon klingelte."
    },
    {
     "en": "They [[were playing]] football at five.",
     "de": "Um fünf spielten sie gerade Fußball."
    },
    {
     "en": "What [[were]] you [[doing]] at nine?",
     "de": "Was hast du um neun gerade gemacht?"
    }
   ],
   "merk": "was / were + -ing. while = das Lange läuft, when = das Kurze unterbricht."
  },
  "items": [
   {
    "t": "choice",
    "q": "I ____ TV when the phone rang.",
    "opts": [
     "was watching",
     "watched",
     "were watching",
     "am watching"
    ],
    "why": "Handlung im Gange: was watching."
   },
   {
    "t": "choice",
    "q": "They ____ football at five o'clock.",
    "opts": [
     "were playing",
     "was playing",
     "played",
     "are playing"
    ],
    "why": "they → were playing."
   },
   {
    "t": "choice",
    "q": "While she ____, it started to rain.",
    "opts": [
     "was walking",
     "walked",
     "were walking",
     "walks"
    ],
    "why": "while + Handlung im Gange: was walking."
   },
   {
    "t": "choice",
    "q": "What ____ you doing at 8 pm?",
    "opts": [
     "were",
     "was",
     "did",
     "are"
    ],
    "why": "you → were."
   },
   {
    "t": "choice",
    "q": "He ____ sleeping when I arrived.",
    "opts": [
     "wasn't",
     "weren't",
     "didn't",
     "isn't"
    ],
    "why": "he → wasn't."
   },
   {
    "t": "choice",
    "q": "We were having lunch ____ the doorbell rang.",
    "opts": [
     "when",
     "while",
     "during",
     "since"
    ],
    "why": "Das Kurze unterbricht: when.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "I ____ (study) at 7 o'clock last night.",
    "a": [
     "was studying"
    ],
    "full": "I was studying at 7 o'clock last night.",
    "why": "I → was studying."
   },
   {
    "t": "type",
    "q": "The kids ____ (play) in the garden.",
    "a": [
     "were playing"
    ],
    "full": "The kids were playing in the garden.",
    "why": "kids → were playing."
   },
   {
    "t": "type",
    "q": "He ____ (not / listen) to the teacher.",
    "a": [
     "wasn't listening",
     "was not listening"
    ],
    "full": "He wasn't listening to the teacher.",
    "why": "he → wasn't listening."
   },
   {
    "t": "type",
    "q": "____ you (sleep) when I called?",
    "a": [
     "Were"
    ],
    "full": "Were you sleeping when I called?",
    "why": "you → Were."
   },
   {
    "t": "order",
    "w": [
     "I",
     "was",
     "reading",
     "when",
     "you",
     "called."
    ],
    "why": "was reading … when + Simple Past."
   },
   {
    "t": "order",
    "w": [
     "They",
     "were",
     "swimming",
     "in",
     "the",
     "lake."
    ],
    "why": "were + -ing."
   },
   {
    "t": "order",
    "w": [
     "What",
     "were",
     "you",
     "doing",
     "at",
     "nine?"
    ],
    "why": "Frage: What were you doing?"
   },
   {
    "t": "error",
    "s": "We was playing cards.",
    "bad": 1,
    "fix": [
     "were",
     "are",
     "is",
     "be"
    ],
    "why": "we → were."
   },
   {
    "t": "error",
    "s": "She were reading a book.",
    "bad": 1,
    "fix": [
     "was",
     "is",
     "are",
     "be"
    ],
    "why": "she → was."
   }
  ],
  "unit": "H2-5b"
 },
 {
  "id": "pastperf",
  "icon": "⏮️",
  "title": "Past Perfect",
  "book": "Grammatik · Aufbau",
  "short": "was schon vorher passiert war",
  "explain": {
   "lead": "Das <b>Past Perfect</b> sagt: Etwas war <b>schon passiert</b>, bevor etwas anderes in der Vergangenheit geschah.",
   "points": [
    "Bildung: <b>had</b> + 3. Form (für alle Personen). I <b>had finished</b>. She <b>had left</b>.",
    "Verneinung: <b>hadn't</b> + 3. Form. He <b>hadn't eaten</b> anything.",
    "Frage: <b>Had</b> + Person + 3. Form? <b>Had</b> he <b>seen</b> the film before?",
    "Signalwörter: <b>before, after, already, by the time, never … before</b>.",
    "Zwei Ereignisse: das <b>frühere</b> im Past Perfect, das <b>spätere</b> im Simple Past: When I arrived, the film <b>had started</b>."
   ],
   "examples": [
    {
     "en": "When I arrived, the film [[had started]].",
     "de": "Als ich ankam, hatte der Film schon begonnen."
    },
    {
     "en": "She [[had finished]] before she went out.",
     "de": "Sie war fertig, bevor sie ausging."
    },
    {
     "en": "I [[had never seen]] snow before.",
     "de": "Ich hatte vorher noch nie Schnee gesehen."
    }
   ],
   "merk": "had + 3. Form: das, was zuerst passiert war. Das Spätere steht im Simple Past."
  },
  "items": [
   {
    "t": "choice",
    "q": "When I arrived, the film ____ already started.",
    "opts": [
     "had",
     "has",
     "have",
     "was"
    ],
    "why": "Früher passiert: had started."
   },
   {
    "t": "choice",
    "q": "She ____ finished her homework before she went out.",
    "opts": [
     "had",
     "has",
     "was",
     "did"
    ],
    "why": "had finished."
   },
   {
    "t": "choice",
    "q": "He was tired because he ____ all night.",
    "opts": [
     "had worked",
     "has worked",
     "works",
     "was work"
    ],
    "why": "Grund lag früher: had worked."
   },
   {
    "t": "choice",
    "q": "I realised that I ____ my keys at home.",
    "opts": [
     "had left",
     "have left",
     "leave",
     "was leaving"
    ],
    "why": "had left."
   },
   {
    "t": "choice",
    "q": "They ____ never seen snow before they moved to Canada.",
    "opts": [
     "had",
     "have",
     "did",
     "were"
    ],
    "why": "had never seen."
   },
   {
    "t": "choice",
    "q": "By the time we got there, the shop ____.",
    "opts": [
     "had closed",
     "closed",
     "has closed",
     "was closing"
    ],
    "why": "Schon geschlossen, bevor wir kamen: had closed.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "She had already ____ (leave) when I arrived.",
    "a": [
     "left"
    ],
    "full": "She had already left when I arrived.",
    "why": "had + 3. Form: left."
   },
   {
    "t": "type",
    "q": "I ____ (not / eat) anything before the test.",
    "a": [
     "hadn't eaten",
     "had not eaten"
    ],
    "full": "I hadn't eaten anything before the test.",
    "why": "hadn't + 3. Form."
   },
   {
    "t": "type",
    "q": "They ____ (win) the game before the rain started.",
    "a": [
     "had won"
    ],
    "full": "They had won the game before the rain started.",
    "why": "had + 3. Form."
   },
   {
    "t": "type",
    "q": "Had he ____ (see) the film before?",
    "a": [
     "seen"
    ],
    "full": "Had he seen the film before?",
    "why": "Had + 3. Form."
   },
   {
    "t": "order",
    "w": [
     "I",
     "had",
     "never",
     "been",
     "to",
     "London",
     "before."
    ],
    "why": "had never been."
   },
   {
    "t": "order",
    "w": [
     "She",
     "said",
     "that",
     "she",
     "had",
     "lost",
     "her",
     "bag."
    ],
    "why": "had + 3. Form nach said that."
   },
   {
    "t": "order",
    "w": [
     "When",
     "we",
     "arrived,",
     "the",
     "train",
     "had",
     "left."
    ],
    "why": "Spätere Handlung Simple Past, frühere had left."
   },
   {
    "t": "error",
    "s": "When I got home, my sister has already gone to bed.",
    "bad": 6,
    "fix": [
     "had",
     "have",
     "was",
     "is"
    ],
    "why": "Beides in der Vergangenheit, das Frühere: had gone."
   },
   {
    "t": "error",
    "s": "He had went home before ten.",
    "bad": 2,
    "fix": [
     "gone",
     "go",
     "going",
     "goed"
    ],
    "why": "had + 3. Form: gone."
   }
  ]
 },
 {
  "id": "pronouns",
  "icon": "👥",
  "title": "Fürwörter: I, me, my, mine",
  "book": "Grammatik · Aufbau",
  "short": "wer macht was mit wem?",
  "explain": {
   "lead": "Englische Fürwörter ändern ihre Form – je nachdem, ob sie <b>handeln</b>, <b>etwas bekommen</b> oder <b>etwas besitzen</b>.",
   "points": [
    "<b>Handelnde Person</b>: I, you, he, she, it, we, they. <b>She</b> is my friend.",
    "<b>Mich / mir / ihn …</b> nach Verb oder Präposition: me, you, him, her, it, us, them. Give <b>me</b> the book. Look at <b>them</b>.",
    "<b>Mein / dein …</b> vor einem Nomen: my, your, his, her, its, our, their. <b>My</b> bike is new.",
    "<b>Meiner / deiner …</b> allein, ohne Nomen: mine, yours, his, hers, ours, theirs. That bag is <b>mine</b>.",
    "<b>Mich selbst</b>: myself, yourself, himself, herself, itself, ourselves, themselves. She hurt <b>herself</b>."
   ],
   "examples": [
    {
     "en": "Give [[me]] the book, please.",
     "de": "Gib mir bitte das Buch."
    },
    {
     "en": "That bag is [[mine]], not yours.",
     "de": "Die Tasche gehört mir, nicht dir."
    },
    {
     "en": "She hurt [[herself]] when she fell.",
     "de": "Sie hat sich beim Sturz wehgetan."
    }
   ],
   "merk": "I / me / my / mine. Nomen dahinter: my. Allein: mine. Selbst: myself."
  },
  "items": [
   {
    "t": "choice",
    "q": "Give ____ the book, please.",
    "opts": [
     "me",
     "I",
     "my",
     "mine"
    ],
    "why": "Nach dem Verb: me."
   },
   {
    "t": "choice",
    "q": "This is Anna. ____ is my best friend.",
    "opts": [
     "She",
     "Her",
     "Hers",
     "Herself"
    ],
    "why": "Handelnde Person: She."
   },
   {
    "t": "choice",
    "q": "That bag is ____. It's not yours.",
    "opts": [
     "mine",
     "my",
     "me",
     "I"
    ],
    "why": "Allein ohne Nomen: mine."
   },
   {
    "t": "choice",
    "q": "Tom and ____ are brothers.",
    "opts": [
     "I",
     "me",
     "my",
     "mine"
    ],
    "why": "Handelnd: Tom and I."
   },
   {
    "t": "choice",
    "q": "I like Sam. I often play with ____.",
    "opts": [
     "him",
     "he",
     "his",
     "himself"
    ],
    "why": "Nach Präposition: him."
   },
   {
    "t": "choice",
    "q": "She hurt ____ when she fell.",
    "opts": [
     "herself",
     "her",
     "hers",
     "she"
    ],
    "why": "Sie verletzt sich selbst: herself.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "That's Tom's bike. It's ____. (he)",
    "a": [
     "his"
    ],
    "full": "That's Tom's bike. It's his.",
    "why": "Allein: his."
   },
   {
    "t": "type",
    "q": "We love ____ teacher. (we)",
    "a": [
     "our"
    ],
    "full": "We love our teacher.",
    "why": "Vor Nomen: our."
   },
   {
    "t": "type",
    "q": "Can you help ____? (we)",
    "a": [
     "us"
    ],
    "full": "Can you help us?",
    "why": "Nach dem Verb: us."
   },
   {
    "t": "type",
    "q": "Is this pen ____? (you)",
    "a": [
     "yours"
    ],
    "full": "Is this pen yours?",
    "why": "Allein: yours."
   },
   {
    "t": "order",
    "w": [
     "She",
     "gave",
     "me",
     "her",
     "phone",
     "number."
    ],
    "why": "gave me + her + Nomen."
   },
   {
    "t": "order",
    "w": [
     "Is",
     "this",
     "umbrella",
     "yours",
     "or",
     "mine?"
    ],
    "why": "yours or mine."
   },
   {
    "t": "order",
    "w": [
     "They",
     "are",
     "looking",
     "at",
     "us."
    ],
    "why": "Nach at: us."
   },
   {
    "t": "error",
    "s": "Me and Tom are late.",
    "bad": 0,
    "fix": [
     "I",
     "My",
     "Mine",
     "Myself"
    ],
    "why": "Als Handelnder: Tom and I."
   },
   {
    "t": "error",
    "s": "The book is her.",
    "bad": 3,
    "fix": [
     "hers",
     "she",
     "herself",
     "her's"
    ],
    "why": "Allein ohne Nomen: hers."
   }
  ],
  "unit": "H2-2c"
 },
 {
  "id": "questions",
  "icon": "❓",
  "title": "Fragewörter und Fragen",
  "book": "Grammatik · Aufbau",
  "short": "who, what, where, when, why, how",
  "explain": {
   "lead": "Mit <b>Fragewörtern</b> fragst du nach Genauem. Die Frage hat meist die Reihenfolge: <b>Fragewort + do/does/did + Person + Verb</b>.",
   "points": [
    "<b>who</b> (wer), <b>what</b> (was), <b>where</b> (wo), <b>when</b> (wann), <b>why</b> (warum), <b>which</b> (welche/r), <b>whose</b> (wessen).",
    "<b>How</b>: how old (wie alt), how long (wie lange), how often (wie oft), how much (wie viel, nicht zählbar), how many (wie viele, zählbar).",
    "Mit do / does / did: <b>Where do</b> you live? <b>What time does</b> the film start?",
    "Mit be: <b>Where is</b> the cat? <b>Who are</b> they?",
    "Fragt das Fragewort nach dem Handelnden, steht <b>kein do</b>: <b>Who</b> lives here? (nicht: Who does live here?)"
   ],
   "examples": [
    {
     "en": "[[Where]] do you live?",
     "de": "Wo wohnst du?"
    },
    {
     "en": "[[How much]] is this jacket?",
     "de": "Wie viel kostet diese Jacke?"
    },
    {
     "en": "[[Whose]] bag is this?",
     "de": "Wessen Tasche ist das?"
    }
   ],
   "merk": "Fragewort + do/does/did + Person + Verb. Zählbar: how many, nicht zählbar: how much."
  },
  "items": [
   {
    "t": "choice",
    "q": "____ is your birthday? — In June.",
    "opts": [
     "When",
     "Where",
     "Who",
     "Why"
    ],
    "why": "Zeit: When."
   },
   {
    "t": "choice",
    "q": "____ do you live? — In Hamburg.",
    "opts": [
     "Where",
     "When",
     "What",
     "Who"
    ],
    "why": "Ort: Where."
   },
   {
    "t": "choice",
    "q": "____ is that boy? — He's my cousin.",
    "opts": [
     "Who",
     "What",
     "Where",
     "Whose"
    ],
    "why": "Person: Who."
   },
   {
    "t": "choice",
    "q": "____ do you go to the cinema? — Twice a month.",
    "opts": [
     "How often",
     "How much",
     "How long",
     "How many"
    ],
    "why": "Häufigkeit: How often."
   },
   {
    "t": "choice",
    "q": "____ is this jacket? — It's 40 euros.",
    "opts": [
     "How much",
     "How many",
     "How long",
     "How old"
    ],
    "why": "Preis: How much."
   },
   {
    "t": "choice",
    "q": "____ bag is this? — It's Jenny's.",
    "opts": [
     "Whose",
     "Who",
     "Who's",
     "Which"
    ],
    "why": "Besitz: Whose.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "____ is your teacher? — Mr Brown. (who / what / where)",
    "a": [
     "Who"
    ],
    "full": "Who is your teacher?",
    "why": "Person: Who."
   },
   {
    "t": "type",
    "q": "____ old are you? — I'm twelve. (how / what)",
    "a": [
     "How"
    ],
    "full": "How old are you?",
    "why": "how old."
   },
   {
    "t": "type",
    "q": "____ do you get up? — At seven. (When / What time)",
    "a": [
     "What time",
     "When"
    ],
    "full": "What time do you get up?",
    "why": "Uhrzeit: What time / When."
   },
   {
    "t": "type",
    "q": "____ many brothers have you got? — Two. (how / what)",
    "a": [
     "How"
    ],
    "full": "How many brothers have you got?",
    "why": "zählbar: How many."
   },
   {
    "t": "order",
    "w": [
     "Where",
     "do",
     "you",
     "come",
     "from?"
    ],
    "why": "Fragewort + do + Person."
   },
   {
    "t": "order",
    "w": [
     "How",
     "long",
     "is",
     "the",
     "film?"
    ],
    "why": "How long + is."
   },
   {
    "t": "order",
    "w": [
     "Why",
     "didn't",
     "you",
     "call",
     "me?"
    ],
    "why": "Why + didn't + Person + Verb."
   },
   {
    "t": "error",
    "s": "Where does you live?",
    "bad": 1,
    "fix": [
     "do",
     "did",
     "are",
     "is"
    ],
    "why": "you → do."
   },
   {
    "t": "error",
    "s": "How much brothers have you got?",
    "bad": 1,
    "fix": [
     "many",
     "old",
     "long",
     "often"
    ],
    "why": "Brüder sind zählbar: how many."
   }
  ],
  "unit": "H2-3a"
 },
 {
  "id": "advadj",
  "icon": "🌟",
  "title": "Adjektiv oder Adverb",
  "book": "Grammatik · Aufbau",
  "short": "good / well, quick / quickly",
  "explain": {
   "lead": "<b>Adjektive</b> beschreiben Nomen (ein <i>schneller</i> Läufer), <b>Adverbien</b> beschreiben Verben (er läuft <i>schnell</i>).",
   "points": [
    "Adjektiv bei Nomen und nach <b>be, look, smell, taste, feel</b>: a careful driver, The soup smells <b>good</b>.",
    "Adverb meist mit <b>-ly</b>: slow → slowly, careful → carefully, quick → quickly.",
    "<b>good</b> ist das Adjektiv, <b>well</b> das Adverb: She is a good singer. She sings <b>well</b>.",
    "Gleiche Form: <b>fast, hard, late, early</b>. He runs <b>fast</b>. They worked <b>hard</b>.",
    "<b>hardly</b> heißt „kaum“: She <b>hardly</b> ever goes out."
   ],
   "examples": [
    {
     "en": "She sings very [[well]].",
     "de": "Sie singt sehr gut."
    },
    {
     "en": "He is a [[careful]] driver.",
     "de": "Er ist ein vorsichtiger Fahrer."
    },
    {
     "en": "Please speak [[slowly]].",
     "de": "Bitte sprich langsam."
    }
   ],
   "merk": "Nomen → Adjektiv. Verb → Adverb (-ly). good → well. fast / hard bleiben gleich."
  },
  "items": [
   {
    "t": "choice",
    "q": "She sings very ____.",
    "opts": [
     "well",
     "good",
     "goodly",
     "best"
    ],
    "why": "Verb → Adverb: well."
   },
   {
    "t": "choice",
    "q": "He is a ____ driver.",
    "opts": [
     "careful",
     "carefully",
     "carefuly",
     "care"
    ],
    "why": "Vor Nomen: Adjektiv."
   },
   {
    "t": "choice",
    "q": "Please speak ____.",
    "opts": [
     "slowly",
     "slow",
     "slowlier",
     "slowness"
    ],
    "why": "Zum Verb: slowly."
   },
   {
    "t": "choice",
    "q": "The soup smells ____.",
    "opts": [
     "good",
     "well",
     "goodly",
     "nicely"
    ],
    "why": "Nach smell: Adjektiv good."
   },
   {
    "t": "choice",
    "q": "They worked ____ and finished early.",
    "opts": [
     "hard",
     "hardly",
     "hardy",
     "harden"
    ],
    "why": "fleißig: hard."
   },
   {
    "t": "choice",
    "q": "She ____ ever goes out. She stays at home.",
    "opts": [
     "hardly",
     "hard",
     "hardy",
     "hardness"
    ],
    "why": "kaum jemals: hardly.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "He runs very ____. (fast)",
    "a": [
     "fast"
    ],
    "full": "He runs very fast.",
    "why": "fast bleibt fast."
   },
   {
    "t": "type",
    "q": "It was a ____ test. (easy)",
    "a": [
     "easy"
    ],
    "full": "It was an easy test.",
    "why": "Vor Nomen: easy."
   },
   {
    "t": "type",
    "q": "She answered ____. (quick)",
    "a": [
     "quickly"
    ],
    "full": "She answered quickly.",
    "why": "Zum Verb: quickly."
   },
   {
    "t": "type",
    "q": "He plays the guitar ____. (good)",
    "a": [
     "well"
    ],
    "full": "He plays the guitar well.",
    "why": "Zum Verb: well."
   },
   {
    "t": "order",
    "w": [
     "She",
     "speaks",
     "English",
     "very",
     "well."
    ],
    "why": "Adverb am Ende."
   },
   {
    "t": "order",
    "w": [
     "He",
     "is",
     "a",
     "slow",
     "walker."
    ],
    "why": "Adjektiv vor dem Nomen."
   },
   {
    "t": "order",
    "w": [
     "He",
     "drives",
     "very",
     "carefully."
    ],
    "why": "Adverb nach dem Verb."
   },
   {
    "t": "error",
    "s": "She dances beautiful.",
    "bad": 2,
    "fix": [
     "beautifully",
     "beautifuls",
     "beauty",
     "beautify"
    ],
    "why": "Zum Verb: beautifully."
   },
   {
    "t": "error",
    "s": "He plays tennis good.",
    "bad": 3,
    "fix": [
     "well",
     "best",
     "goodly",
     "better"
    ],
    "why": "Zum Verb: well."
   }
  ],
  "unit": "H2-3d"
 },
 {
  "id": "modal2",
  "icon": "🚦",
  "title": "must, mustn't, needn't, may, might",
  "book": "Grammatik · Aufbau",
  "short": "müssen, nicht dürfen, nicht brauchen, vielleicht",
  "explain": {
   "lead": "Diese Modalverben sagen, was <b>Pflicht</b>, <b>verboten</b>, <b>unnötig</b> oder nur <b>möglich</b> ist. Danach steht immer die <b>Grundform</b> ohne to.",
   "points": [
    "<b>must</b> = müssen: You <b>must</b> wear a helmet.",
    "<b>mustn't</b> = nicht dürfen (verboten!): You <b>mustn't</b> smoke here.",
    "<b>needn't</b> = nicht brauchen (unnötig): You <b>needn't</b> come. I can go alone.",
    "<b>may / might</b> = vielleicht, möglich: It <b>might</b> rain later. <b>May</b> I use your phone? ist die höfliche Bitte.",
    "Vermutung: <b>must be</b> = bestimmt, <b>can't be</b> = unmöglich: He <b>must</b> be at home. She <b>can't</b> be at school. It's Sunday."
   ],
   "examples": [
    {
     "en": "You [[mustn't]] smoke here.",
     "de": "Du darfst hier nicht rauchen."
    },
    {
     "en": "You [[needn't]] come with me.",
     "de": "Du musst nicht mitkommen."
    },
    {
     "en": "It [[might]] rain later.",
     "de": "Es regnet vielleicht später."
    }
   ],
   "merk": "mustn't = verboten. needn't = unnötig. might = vielleicht. must be = bestimmt, can't be = unmöglich."
  },
  "items": [
   {
    "t": "choice",
    "q": "You ____ smoke here. It's forbidden.",
    "opts": [
     "mustn't",
     "needn't",
     "may",
     "might"
    ],
    "why": "verboten: mustn't."
   },
   {
    "t": "choice",
    "q": "You ____ come with me. I can go alone.",
    "opts": [
     "needn't",
     "mustn't",
     "can't",
     "must"
    ],
    "why": "unnötig: needn't."
   },
   {
    "t": "choice",
    "q": "It ____ rain later, so take an umbrella.",
    "opts": [
     "might",
     "must",
     "need",
     "mustn't"
    ],
    "why": "möglich: might."
   },
   {
    "t": "choice",
    "q": "____ I use your phone, please?",
    "opts": [
     "May",
     "Must",
     "Need",
     "Might"
    ],
    "why": "höfliche Bitte: May I …?"
   },
   {
    "t": "choice",
    "q": "He ____ be at home. His car is outside.",
    "opts": [
     "must",
     "mustn't",
     "needn't",
     "may not"
    ],
    "why": "bestimmt: must be."
   },
   {
    "t": "choice",
    "q": "She ____ be at school. It's Sunday.",
    "opts": [
     "can't",
     "mustn't",
     "needn't",
     "may"
    ],
    "why": "unmöglich: can't be.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "We ____ (must / not) be late.",
    "a": [
     "mustn't",
     "must not"
    ],
    "full": "We mustn't be late.",
    "why": "verboten: mustn't."
   },
   {
    "t": "type",
    "q": "You ____ (need / not) bring food.",
    "a": [
     "needn't",
     "need not",
     "don't need to"
    ],
    "full": "You needn't bring food.",
    "why": "unnötig: needn't."
   },
   {
    "t": "type",
    "q": "It ____ be true. I don't believe it. (can / not)",
    "a": [
     "can't"
    ],
    "full": "It can't be true.",
    "why": "unmöglich: can't."
   },
   {
    "t": "type",
    "q": "It's so late. They ____ be sleeping now. (must)",
    "a": [
     "must"
    ],
    "full": "They must be sleeping now.",
    "why": "bestimmt: must."
   },
   {
    "t": "order",
    "w": [
     "You",
     "mustn't",
     "tell",
     "anyone."
    ],
    "why": "mustn't + Grundform."
   },
   {
    "t": "order",
    "w": [
     "It",
     "might",
     "snow",
     "tonight."
    ],
    "why": "might + Grundform."
   },
   {
    "t": "order",
    "w": [
     "You",
     "needn't",
     "wait",
     "for",
     "me."
    ],
    "why": "needn't + Grundform."
   },
   {
    "t": "error",
    "s": "It maybe rain tomorrow.",
    "bad": 1,
    "fix": [
     "might",
     "must",
     "need",
     "should"
    ],
    "why": "maybe ist kein Verb: It might rain."
   },
   {
    "t": "error",
    "s": "You mustn't bring a present. It's not necessary.",
    "bad": 1,
    "fix": [
     "needn't",
     "must",
     "can",
     "may"
    ],
    "why": "unnötig, nicht verboten: needn't."
   }
  ],
  "unit": "H2-4c"
 },
 {
  "id": "linking",
  "icon": "🧱",
  "title": "Satzverbinder",
  "book": "Grammatik · Aufbau",
  "short": "because, so, but, although, however",
  "explain": {
   "lead": "<b>Satzverbinder</b> zeigen, wie zwei Aussagen zusammenhängen: Grund, Folge, Gegensatz.",
   "points": [
    "<b>because</b> = weil (Grund): I stayed home <b>because</b> I was ill.",
    "<b>so</b> = also, deshalb (Folge): It was raining, <b>so</b> we took an umbrella.",
    "<b>but</b> = aber (Gegensatz): He is rich <b>but</b> he isn't happy.",
    "<b>although</b> = obwohl (Gegensatz im Nebensatz): <b>Although</b> it was cold, we went swimming.",
    "<b>however</b> = jedoch (am Satzanfang, mit Komma): She was tired. <b>However</b>, she did her homework. <b>Despite</b> + Nomen: Despite the rain, we played."
   ],
   "examples": [
    {
     "en": "I stayed at home [[because]] I was ill.",
     "de": "Ich blieb zu Hause, weil ich krank war."
    },
    {
     "en": "[[Although]] it was cold, we went swimming.",
     "de": "Obwohl es kalt war, gingen wir schwimmen."
    },
    {
     "en": "It was raining, [[so]] we took an umbrella.",
     "de": "Es regnete, also nahmen wir einen Schirm mit."
    }
   ],
   "merk": "because = Grund, so = Folge, but = Gegensatz, although = obwohl, however = jedoch."
  },
  "items": [
   {
    "t": "choice",
    "q": "I stayed at home ____ I was ill.",
    "opts": [
     "because",
     "so",
     "but",
     "although"
    ],
    "why": "Grund: because."
   },
   {
    "t": "choice",
    "q": "It was raining, ____ we took an umbrella.",
    "opts": [
     "so",
     "because",
     "but",
     "although"
    ],
    "why": "Folge: so."
   },
   {
    "t": "choice",
    "q": "He is rich ____ he isn't happy.",
    "opts": [
     "but",
     "so",
     "because",
     "or"
    ],
    "why": "Gegensatz: but."
   },
   {
    "t": "choice",
    "q": "____ it was cold, we went swimming.",
    "opts": [
     "Although",
     "Because",
     "So",
     "But"
    ],
    "why": "Gegensatz: Although."
   },
   {
    "t": "choice",
    "q": "She was tired. ____, she did her homework.",
    "opts": [
     "However",
     "Because",
     "Although",
     "So that"
    ],
    "why": "Satzanfang: However,"
   },
   {
    "t": "choice",
    "q": "We went out ____ the rain.",
    "opts": [
     "despite",
     "although",
     "because",
     "but"
    ],
    "why": "vor Nomen: despite.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "I like tea ____ I don't like coffee. (but / so)",
    "a": [
     "but"
    ],
    "full": "I like tea but I don't like coffee.",
    "why": "Gegensatz: but."
   },
   {
    "t": "type",
    "q": "She was late ____ the bus broke down. (because / so)",
    "a": [
     "because"
    ],
    "full": "She was late because the bus broke down.",
    "why": "Grund: because."
   },
   {
    "t": "type",
    "q": "____ he was tired, he kept working. (Although / Because)",
    "a": [
     "Although"
    ],
    "full": "Although he was tired, he kept working.",
    "why": "Gegensatz: Although."
   },
   {
    "t": "type",
    "q": "He was ill, ____ he went to the doctor. (but / so)",
    "a": [
     "so"
    ],
    "full": "He was ill, so he went to the doctor.",
    "why": "Folge: so."
   },
   {
    "t": "order",
    "w": [
     "I",
     "stayed",
     "at",
     "home",
     "because",
     "I",
     "was",
     "ill."
    ],
    "why": "Grund mit because."
   },
   {
    "t": "order",
    "w": [
     "Although",
     "it",
     "was",
     "cold,",
     "we",
     "played",
     "outside."
    ],
    "why": "Although + Nebensatz, Hauptsatz."
   },
   {
    "t": "order",
    "w": [
     "She",
     "was",
     "tired,",
     "but",
     "she",
     "kept",
     "working."
    ],
    "why": "Gegensatz mit but."
   },
   {
    "t": "error",
    "s": "I was hungry, because I ate a sandwich.",
    "bad": 3,
    "fix": [
     "so",
     "but",
     "although",
     "or"
    ],
    "why": "Folge, nicht Grund: so."
   },
   {
    "t": "error",
    "s": "Despite he was ill, he came.",
    "bad": 0,
    "fix": [
     "Although",
     "Because",
     "So",
     "But"
    ],
    "why": "Vor einem Satz: Although (despite braucht ein Nomen)."
   }
  ],
  "unit": "H2-5a"
 },
 {
  "id": "deerr",
  "icon": "🇩🇪",
  "title": "Typische Fehler im Deutschen",
  "book": "Grammatik · Aufbau",
  "short": "das passiert fast allen",
  "explain": {
   "lead": "Manche Fehler entstehen, weil man <b>Deutsch Wort für Wort übersetzt</b>. Hier trainierst du die häufigsten Stolperfallen.",
   "points": [
    "Alter: <b>I am</b> twelve (nicht „I have twelve years“).",
    "<b>bekommen</b> heißt <b>get</b>, nicht become: I <b>got</b> a bike. <b>become</b> heißt „werden“.",
    "<b>lend</b> = verleihen, <b>borrow</b> = ausleihen. <b>make</b> (herstellen), <b>do</b> (tun), <b>take</b> a photo.",
    "Nur Einzahl: <b>advice, information, news</b> (kein -s): good advice, The news is good.",
    "Feste Verbindungen: interested <b>in</b>, afraid <b>of</b>, good <b>at</b>, look forward <b>to</b>."
   ],
   "examples": [
    {
     "en": "I [[am]] twelve years old.",
     "de": "Ich bin zwölf Jahre alt."
    },
    {
     "en": "I [[got]] a new phone for my birthday.",
     "de": "Ich habe ein neues Handy zum Geburtstag bekommen."
    },
    {
     "en": "She gave me good [[advice]].",
     "de": "Sie gab mir einen guten Rat."
    }
   ],
   "merk": "am statt have, get statt become, advice / information ohne -s, feste Präpositionen lernen."
  },
  "items": [
   {
    "t": "choice",
    "q": "I ____ 13 years old.",
    "opts": [
     "am",
     "have",
     "make",
     "get"
    ],
    "why": "Alter mit be: I am."
   },
   {
    "t": "choice",
    "q": "Can you ____ me your pen?",
    "opts": [
     "lend",
     "borrow",
     "leave",
     "bring"
    ],
    "why": "Du gibst es her: lend."
   },
   {
    "t": "choice",
    "q": "Let's ____ a photo of the dog.",
    "opts": [
     "take",
     "make",
     "do",
     "have"
    ],
    "why": "a photo: take."
   },
   {
    "t": "choice",
    "q": "He gave me good ____.",
    "opts": [
     "advice",
     "advices",
     "an advice",
     "advise"
    ],
    "why": "advice ist nicht zählbar."
   },
   {
    "t": "choice",
    "q": "The news ____ very bad today.",
    "opts": [
     "is",
     "are",
     "were",
     "be"
    ],
    "why": "news ist Einzahl: is."
   },
   {
    "t": "type",
    "q": "I'm interested ____ music. (preposition)",
    "a": [
     "in"
    ],
    "full": "I'm interested in music.",
    "why": "interested in."
   },
   {
    "t": "type",
    "q": "He is good ____ maths. (preposition)",
    "a": [
     "at"
    ],
    "full": "He is good at maths.",
    "why": "good at."
   },
   {
    "t": "type",
    "q": "Please, ____ me your book. (borrow / lend)",
    "a": [
     "lend"
    ],
    "full": "Please, lend me your book.",
    "why": "Du gibst es her: lend."
   },
   {
    "t": "order",
    "w": [
     "Can",
     "you",
     "lend",
     "me",
     "five",
     "euros?"
    ],
    "why": "lend me."
   },
   {
    "t": "order",
    "w": [
     "She",
     "is",
     "afraid",
     "of",
     "dogs."
    ],
    "why": "afraid of."
   },
   {
    "t": "error",
    "s": "I have 12 years.",
    "bad": 1,
    "fix": [
     "am",
     "is",
     "are",
     "make"
    ],
    "why": "Alter mit be: I am 12."
   },
   {
    "t": "error",
    "s": "He has become a present from his aunt.",
    "bad": 2,
    "fix": [
     "got",
     "make",
     "made",
     "take"
    ],
    "why": "bekommen = get: got."
   },
   {
    "t": "error",
    "s": "I do a photo of the dog.",
    "bad": 1,
    "fix": [
     "take",
     "make",
     "have",
     "get"
    ],
    "why": "a photo: take."
   },
   {
    "t": "error",
    "s": "She gave me many advices.",
    "bad": 4,
    "fix": [
     "advice",
     "advises",
     "advise",
     "adviced"
    ],
    "why": "advice hat keine Mehrzahl."
   },
   {
    "t": "error",
    "s": "I'm interested for music.",
    "bad": 2,
    "fix": [
     "in",
     "on",
     "at",
     "of"
    ],
    "why": "interested in."
   }
  ]
 },
 {
  "id": "perfpast",
  "icon": "⚖️",
  "title": "Present Perfect oder Simple Past",
  "book": "Grammatik · Aufbau",
  "short": "wann welche Zeit?",
  "explain": {
   "lead": "Beide Zeiten reden über Vergangenes. Der Unterschied: Das <b>Simple Past</b> erzählt etwas <b>Abgeschlossenes</b> mit genauer Zeit, das <b>Present Perfect</b> schaut <b>von heute</b> darauf.",
   "points": [
    "<b>Simple Past</b>: genaue Zeit oder klar vorbei – <b>yesterday, last week, in 2019, two years ago, when</b>. I <b>lost</b> my phone yesterday.",
    "<b>Present Perfect</b>: Zeit nicht genannt oder bis jetzt – <b>ever, never, just, already, yet, so far, for, since</b>. I <b>have lost</b> my phone. (Ich habe es noch nicht.)",
    "Mit <b>When …?</b> fragst du nach der Zeit, also Simple Past: <b>When did</b> you see him? Ohne Zeit: <b>Have you seen</b> him?",
    "Dauer bis jetzt: Present Perfect mit <b>for / since</b>: I <b>have lived</b> here for ten years. Dauer in der Vergangenheit: I <b>lived</b> in Paris for two years (jetzt nicht mehr)."
   ],
   "examples": [
    {
     "en": "I [[lost]] my phone yesterday.",
     "de": "Ich habe gestern mein Handy verloren."
    },
    {
     "en": "She [[has lived]] here since 2015.",
     "de": "Sie wohnt hier seit 2015."
    },
    {
     "en": "[[Have]] you ever ridden a horse?",
     "de": "Bist du schon mal geritten?"
    }
   ],
   "merk": "Genaue Zeit in der Vergangenheit → Simple Past. Bis jetzt / Erfahrung → Present Perfect."
  },
  "items": [
   {
    "t": "choice",
    "q": "I ____ my phone yesterday.",
    "opts": [
     "lost",
     "have lost",
     "has lost",
     "was losing"
    ],
    "why": "yesterday: Simple Past."
   },
   {
    "t": "choice",
    "q": "She ____ here since 2015.",
    "opts": [
     "has lived",
     "lived",
     "lives",
     "did live"
    ],
    "why": "since 2015 bis jetzt: Present Perfect."
   },
   {
    "t": "choice",
    "q": "When ____ you last see him?",
    "opts": [
     "did",
     "have",
     "do",
     "were"
    ],
    "why": "When → Simple Past: did."
   },
   {
    "t": "choice",
    "q": "We ____ to Rome in 2019.",
    "opts": [
     "went",
     "have been",
     "go",
     "were going"
    ],
    "why": "in 2019: Simple Past."
   },
   {
    "t": "choice",
    "q": "____ you ever ridden a horse?",
    "opts": [
     "Have",
     "Did",
     "Do",
     "Were"
    ],
    "why": "Erfahrung bis jetzt: Have you ever …?"
   },
   {
    "t": "choice",
    "q": "I've lived here for ten years, but I ____ in Paris before that.",
    "opts": [
     "lived",
     "have lived",
     "live",
     "was lived"
    ],
    "why": "Vorher, abgeschlossen: Simple Past.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "I ____ (see) that film three times so far.",
    "a": [
     "have seen",
     "'ve seen"
    ],
    "full": "I have seen that film three times so far.",
    "why": "so far: Present Perfect."
   },
   {
    "t": "type",
    "q": "We ____ (move) here in 2020.",
    "a": [
     "moved"
    ],
    "full": "We moved here in 2020.",
    "why": "in 2020: Simple Past."
   },
   {
    "t": "type",
    "q": "She ____ (not / finish) her homework yet.",
    "a": [
     "hasn't finished",
     "has not finished"
    ],
    "full": "She hasn't finished her homework yet.",
    "why": "yet: Present Perfect."
   },
   {
    "t": "type",
    "q": "What time ____ you get up this morning?",
    "a": [
     "did"
    ],
    "full": "What time did you get up this morning?",
    "why": "Zeitfrage: did."
   },
   {
    "t": "order",
    "w": [
     "I",
     "have",
     "known",
     "him",
     "since",
     "2010."
    ],
    "why": "since: Present Perfect."
   },
   {
    "t": "order",
    "w": [
     "She",
     "visited",
     "London",
     "in",
     "May."
    ],
    "why": "in May: Simple Past."
   },
   {
    "t": "order",
    "w": [
     "Have",
     "you",
     "finished",
     "your",
     "homework",
     "yet?"
    ],
    "why": "yet: Present Perfect."
   },
   {
    "t": "error",
    "s": "We has lived here for years.",
    "bad": 1,
    "fix": [
     "have",
     "had",
     "are",
     "were"
    ],
    "why": "we → have."
   },
   {
    "t": "error",
    "s": "He have never seen snow.",
    "bad": 1,
    "fix": [
     "has",
     "had",
     "is",
     "are"
    ],
    "why": "he → has."
   }
  ],
  "unit": "H2-6b"
 },
 {
  "id": "quant2",
  "icon": "📦",
  "title": "much, many, a lot of, few, little",
  "book": "Grammatik · Aufbau",
  "short": "wie viel, wie viele?",
  "explain": {
   "lead": "Ob du <b>much</b> oder <b>many</b> sagst, hängt davon ab, ob man etwas <b>zählen</b> kann.",
   "points": [
    "<b>many</b> + zählbar (Mehrzahl): How <b>many</b> apples? <b>much</b> + unzählbar: How <b>much</b> milk?",
    "In Aussagesätzen nimmt man meist <b>a lot of</b>: We have <b>a lot of</b> homework. much / many passen vor allem in Fragen und Verneinung.",
    "<b>a few</b> + zählbar = ein paar (genug): a few friends. <b>a little</b> + unzählbar = ein bisschen: a little sugar.",
    "<b>few / little</b> ohne a = kaum (zu wenig): He has <b>few</b> friends. We have <b>little</b> time.",
    "<b>too many / too much</b> = zu viele / zu viel."
   ],
   "examples": [
    {
     "en": "How [[many]] books have you got?",
     "de": "Wie viele Bücher hast du?"
    },
    {
     "en": "There isn't [[much]] time left.",
     "de": "Es ist nicht mehr viel Zeit."
    },
    {
     "en": "We have [[a lot of]] homework.",
     "de": "Wir haben viele Hausaufgaben."
    }
   ],
   "merk": "zählbar: many, a few. unzählbar: much, a little. Aussage: a lot of. Ohne a: kaum."
  },
  "items": [
   {
    "t": "choice",
    "q": "How ____ apples do you want?",
    "opts": [
     "many",
     "much",
     "a lot",
     "little"
    ],
    "why": "apples zählbar: many."
   },
   {
    "t": "choice",
    "q": "There isn't ____ milk.",
    "opts": [
     "much",
     "many",
     "few",
     "a few"
    ],
    "why": "milk unzählbar: much."
   },
   {
    "t": "choice",
    "q": "We have ____ time. Hurry up!",
    "opts": [
     "little",
     "few",
     "a few",
     "many"
    ],
    "why": "time unzählbar, zu wenig: little."
   },
   {
    "t": "choice",
    "q": "She has ____ friends. She is never alone.",
    "opts": [
     "a lot of",
     "much",
     "little",
     "a little"
    ],
    "why": "Aussage, viele: a lot of."
   },
   {
    "t": "choice",
    "q": "I have ____ money left, just two euros.",
    "opts": [
     "little",
     "few",
     "many",
     "a few"
    ],
    "why": "money unzählbar, kaum: little."
   },
   {
    "t": "choice",
    "q": "Would you like ____ more soup?",
    "opts": [
     "a little",
     "a few",
     "many",
     "few"
    ],
    "why": "Soup unzählbar, ein bisschen: a little.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "There are too ____ cars in the city. (many / much)",
    "a": [
     "many"
    ],
    "full": "There are too many cars in the city.",
    "why": "cars zählbar: many."
   },
   {
    "t": "type",
    "q": "How ____ water do you drink? (much / many)",
    "a": [
     "much"
    ],
    "full": "How much water do you drink?",
    "why": "water unzählbar: much."
   },
   {
    "t": "type",
    "q": "I have only ____ coins. (a few / a little)",
    "a": [
     "a few"
    ],
    "full": "I have only a few coins.",
    "why": "coins zählbar: a few."
   },
   {
    "t": "type",
    "q": "Can I have ____ sugar, please? (a few / a little)",
    "a": [
     "a little"
    ],
    "full": "Can I have a little sugar, please?",
    "why": "sugar unzählbar: a little."
   },
   {
    "t": "order",
    "w": [
     "How",
     "many",
     "books",
     "have",
     "you",
     "got?"
    ],
    "why": "How many + zählbar."
   },
   {
    "t": "order",
    "w": [
     "There",
     "isn't",
     "much",
     "time",
     "left."
    ],
    "why": "isn't much + unzählbar."
   },
   {
    "t": "order",
    "w": [
     "We",
     "have",
     "a",
     "lot",
     "of",
     "homework."
    ],
    "why": "a lot of in der Aussage."
   },
   {
    "t": "error",
    "s": "How much people are there?",
    "bad": 1,
    "fix": [
     "many",
     "few",
     "little",
     "lot"
    ],
    "why": "people zählbar: how many."
   },
   {
    "t": "error",
    "s": "I have a few money.",
    "bad": 3,
    "fix": [
     "little",
     "many",
     "much",
     "lot"
    ],
    "why": "money unzählbar: a little."
   }
  ],
  "unit": "H2-3b"
 },
 {
  "id": "wish",
  "icon": "🌠",
  "title": "wish und If only",
  "book": "Grammatik · Aufbau",
  "short": "Wünsche, die nicht wahr sind",
  "explain": {
   "lead": "Mit <b>wish</b> und <b>If only</b> sagst du, was du dir <b>wünschst</b>, obwohl es gerade <b>nicht so ist</b>.",
   "points": [
    "Wunsch für <b>jetzt</b>: <b>wish + Simple Past</b>. I wish I <b>had</b> a dog. (Ich habe keinen.)",
    "Bei <b>be</b> sagt man meist <b>were</b>: I wish it <b>were</b> summer.",
    "<b>could</b> für Fähigkeiten: I wish I <b>could</b> fly.",
    "Ärger über andere: <b>wish + would</b>: I wish he <b>would</b> stop shouting.",
    "<b>If only</b> klingt stärker, gleiche Zeit: If only I <b>had</b> more time!"
   ],
   "examples": [
    {
     "en": "I wish I [[had]] a dog.",
     "de": "Ich wünschte, ich hätte einen Hund."
    },
    {
     "en": "I wish it [[were]] summer.",
     "de": "Wenn es doch Sommer wäre."
    },
    {
     "en": "If only I [[could]] fly!",
     "de": "Könnte ich doch fliegen!"
    }
   ],
   "merk": "wish / If only + Simple Past (be: were). Ärger: wish + would."
  },
  "items": [
   {
    "t": "choice",
    "q": "I wish I ____ a dog.",
    "opts": [
     "had",
     "have",
     "would have",
     "will have"
    ],
    "why": "wish + Simple Past: had."
   },
   {
    "t": "choice",
    "q": "I wish it ____ sunny today.",
    "opts": [
     "were",
     "is",
     "will be",
     "would be"
    ],
    "why": "wish + were."
   },
   {
    "t": "choice",
    "q": "I wish I ____ speak French.",
    "opts": [
     "could",
     "can",
     "will",
     "must"
    ],
    "why": "wish + could."
   },
   {
    "t": "choice",
    "q": "If only I ____ more time!",
    "opts": [
     "had",
     "have",
     "would have",
     "will have"
    ],
    "why": "If only + Simple Past: had."
   },
   {
    "t": "choice",
    "q": "I wish he ____ stop shouting.",
    "opts": [
     "would",
     "will",
     "did",
     "does"
    ],
    "why": "Ärger: wish + would."
   },
   {
    "t": "choice",
    "q": "I wish I ____ the answer. Then I would tell you.",
    "opts": [
     "knew",
     "know",
     "would know",
     "will know"
    ],
    "why": "wish + Simple Past: knew.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "I wish I ____ (have) a bigger room.",
    "a": [
     "had"
    ],
    "full": "I wish I had a bigger room.",
    "why": "wish + had."
   },
   {
    "t": "type",
    "q": "I wish it ____ (be) summer.",
    "a": [
     "were",
     "was"
    ],
    "full": "I wish it were summer.",
    "why": "wish + were."
   },
   {
    "t": "type",
    "q": "If only she ____ (call) me!",
    "a": [
     "would call"
    ],
    "full": "If only she would call me!",
    "why": "Ärger / Hoffnung: would."
   },
   {
    "t": "type",
    "q": "I wish I ____ (can) fly.",
    "a": [
     "could"
    ],
    "full": "I wish I could fly.",
    "why": "can → could."
   },
   {
    "t": "order",
    "w": [
     "I",
     "wish",
     "I",
     "had",
     "a",
     "bike."
    ],
    "why": "wish + had."
   },
   {
    "t": "order",
    "w": [
     "If",
     "only",
     "I",
     "were",
     "taller!"
    ],
    "why": "If only + were."
   },
   {
    "t": "order",
    "w": [
     "I",
     "wish",
     "I",
     "could",
     "play",
     "the",
     "guitar."
    ],
    "why": "wish + could."
   },
   {
    "t": "error",
    "s": "I wish I have more money.",
    "bad": 3,
    "fix": [
     "had",
     "would have",
     "having",
     "has"
    ],
    "why": "wish + Simple Past: had."
   },
   {
    "t": "error",
    "s": "I wish it will stop raining.",
    "bad": 3,
    "fix": [
     "would",
     "can",
     "does",
     "is"
    ],
    "why": "wish + would."
   }
  ]
 },
 {
  "id": "if3",
  "icon": "🕰️",
  "title": "If-Sätze Typ 3 und gemischt",
  "book": "Grammatik · Aufbau",
  "short": "was wäre gewesen, wenn …",
  "explain": {
   "lead": "<b>Typ 3</b> redet über Vergangenes, das <b>nicht passiert ist</b> – es lässt sich nicht mehr ändern.",
   "points": [
    "Bildung: <b>If</b> + <b>Past Perfect</b>, <b>would have</b> + 3. Form. If I <b>had studied</b>, I <b>would have passed</b>.",
    "Im If-Teil steht <b>kein would</b>: If we <b>had left</b> earlier, we would have caught the train.",
    "Verneint: <b>hadn't</b> + 3. Form. If it <b>hadn't rained</b>, we would have played.",
    "<b>Gemischt</b>: Ursache in der Vergangenheit, Folge <b>jetzt</b>: If I <b>had slept</b> more, I <b>wouldn't be</b> so tired now.",
    "Frage: What <b>would have happened</b> if you hadn't called?"
   ],
   "examples": [
    {
     "en": "If I [[had studied]], I [[would have passed]].",
     "de": "Hätte ich gelernt, hätte ich bestanden."
    },
    {
     "en": "If it [[hadn't rained]], we [[would have played]].",
     "de": "Hätte es nicht geregnet, hätten wir gespielt."
    },
    {
     "en": "If I [[had slept]] more, I [[wouldn't be]] so tired now.",
     "de": "Hätte ich mehr geschlafen, wäre ich jetzt nicht so müde."
    }
   ],
   "merk": "Typ 3: If + had + 3. Form, would have + 3. Form. Gemischt: if had …, would + Grundform (jetzt)."
  },
  "items": [
   {
    "t": "choice",
    "q": "If I ____ harder, I would have passed.",
    "opts": [
     "had studied",
     "studied",
     "would study",
     "have studied"
    ],
    "why": "Typ 3: If + Past Perfect."
   },
   {
    "t": "choice",
    "q": "She would have come if she ____ about the party.",
    "opts": [
     "had known",
     "knew",
     "has known",
     "would know"
    ],
    "why": "If + had known."
   },
   {
    "t": "choice",
    "q": "If we had left earlier, we ____ the train.",
    "opts": [
     "would have caught",
     "would catch",
     "caught",
     "had caught"
    ],
    "why": "would have + 3. Form."
   },
   {
    "t": "choice",
    "q": "If it hadn't rained, we ____ a picnic.",
    "opts": [
     "would have had",
     "would have",
     "had had",
     "would had"
    ],
    "why": "would have had."
   },
   {
    "t": "choice",
    "q": "What ____ if you hadn't called?",
    "opts": [
     "would have happened",
     "would happen",
     "had happened",
     "happened"
    ],
    "why": "Typ 3: would have happened."
   },
   {
    "t": "choice",
    "q": "If I had slept more last night, I ____ so tired now.",
    "opts": [
     "wouldn't be",
     "wouldn't have been",
     "won't be",
     "hadn't been"
    ],
    "why": "Folge gilt jetzt: wouldn't be.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "If he ____ (study), he would have passed.",
    "a": [
     "had studied"
    ],
    "full": "If he had studied, he would have passed.",
    "why": "If + had + 3. Form."
   },
   {
    "t": "type",
    "q": "I ____ (help) you if you had asked.",
    "a": [
     "would have helped"
    ],
    "full": "I would have helped you if you had asked.",
    "why": "would have + 3. Form."
   },
   {
    "t": "type",
    "q": "If they ____ (not / miss) the bus, they would have been on time.",
    "a": [
     "hadn't missed",
     "had not missed"
    ],
    "full": "If they hadn't missed the bus, they would have been on time.",
    "why": "hadn't + 3. Form."
   },
   {
    "t": "type",
    "q": "We ____ (win) if we had played better.",
    "a": [
     "would have won"
    ],
    "full": "We would have won if we had played better.",
    "why": "would have won."
   },
   {
    "t": "order",
    "w": [
     "If",
     "I",
     "had",
     "known,",
     "I",
     "would",
     "have",
     "helped."
    ],
    "why": "If + had known, would have helped."
   },
   {
    "t": "order",
    "w": [
     "She",
     "would",
     "have",
     "come",
     "if",
     "you",
     "had",
     "invited",
     "her."
    ],
    "why": "would have come … if + had invited."
   },
   {
    "t": "order",
    "w": [
     "If",
     "it",
     "hadn't",
     "rained,",
     "we",
     "would",
     "have",
     "played."
    ],
    "why": "hadn't rained, would have played."
   },
   {
    "t": "error",
    "s": "If I had knew, I would have come.",
    "bad": 3,
    "fix": [
     "known",
     "know",
     "knowing",
     "knows"
    ],
    "why": "had + 3. Form: known."
   },
   {
    "t": "error",
    "s": "If she had asked, I will have helped.",
    "bad": 5,
    "fix": [
     "would",
     "can",
     "do",
     "am"
    ],
    "why": "Typ 3: would have."
   }
  ]
 },
 {
  "id": "inversion",
  "icon": "🔃",
  "title": "Inversion",
  "book": "Grammatik · Aufbau",
  "short": "Hilfsverb vor das Subjekt",
  "explain": {
   "lead": "Nach bestimmten Wörtern am Satzanfang dreht sich die Reihenfolge um: das <b>Hilfsverb</b> steht <b>vor</b> dem Subjekt – wie in einer Frage. Das klingt betont und gehoben.",
   "points": [
    "Nach <b>Never, Rarely, Seldom, Hardly, Not only, Only then</b>: Never <b>have I</b> seen such a mess. Rarely <b>do we</b> go out.",
    "Ohne Hilfsverb im Satz braucht es <b>do / does / did</b>: Only then <b>did she</b> realise the truth.",
    "<b>Not only … but also</b>: Not only <b>was he</b> late, but he also forgot the tickets.",
    "<b>Hardly … when</b>: Hardly <b>had we</b> arrived when it started to rain.",
    "Verkürzter If-Satz statt <b>if</b>: <b>Had I known</b>, I would have helped. (= If I had known)  <b>Should</b> you need help, call me."
   ],
   "examples": [
    {
     "en": "Never [[have I]] seen such a mess.",
     "de": "So ein Chaos habe ich noch nie gesehen."
    },
    {
     "en": "Only then [[did she]] realise the truth.",
     "de": "Erst dann begriff sie die Wahrheit."
    },
    {
     "en": "[[Had I]] known, I would have come.",
     "de": "Hätte ich es gewusst, wäre ich gekommen."
    }
   ],
   "merk": "Never / Rarely / Not only / Hardly / Only then + Hilfsverb + Subjekt. Had I known = If I had known."
  },
  "items": [
   {
    "t": "choice",
    "q": "Never before ____ such a beautiful sunset.",
    "opts": [
     "have I seen",
     "I have seen",
     "I saw",
     "did I seen"
    ],
    "why": "Never + have + Subjekt."
   },
   {
    "t": "choice",
    "q": "Rarely ____ out on weekdays.",
    "opts": [
     "do we go",
     "we go",
     "go we",
     "we do go"
    ],
    "why": "Rarely + do + Subjekt."
   },
   {
    "t": "choice",
    "q": "Not only ____ late, but he also forgot the tickets.",
    "opts": [
     "was he",
     "he was",
     "he is",
     "did he be"
    ],
    "why": "Not only + was + Subjekt."
   },
   {
    "t": "choice",
    "q": "Only then ____ the truth.",
    "opts": [
     "did she realise",
     "she realised",
     "she did realise",
     "realised she"
    ],
    "why": "Only then + did + Subjekt."
   },
   {
    "t": "choice",
    "q": "____ I known, I would have helped.",
    "opts": [
     "Had",
     "If had",
     "Have",
     "Did"
    ],
    "why": "Had I known = If I had known."
   },
   {
    "t": "choice",
    "q": "Hardly ____ arrived when it started to rain.",
    "opts": [
     "had we",
     "we had",
     "have we",
     "did we"
    ],
    "why": "Hardly + had + Subjekt.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "Never have I ____ (see) such a big dog.",
    "a": [
     "seen"
    ],
    "full": "Never have I seen such a big dog.",
    "why": "have + 3. Form."
   },
   {
    "t": "type",
    "q": "Not only did he win, but he also ____ (break) the record.",
    "a": [
     "broke"
    ],
    "full": "Not only did he win, but he also broke the record.",
    "why": "Simple Past: broke."
   },
   {
    "t": "type",
    "q": "Rarely ____ (do) we eat out.",
    "a": [
     "do"
    ],
    "full": "Rarely do we eat out.",
    "why": "Rarely + do."
   },
   {
    "t": "type",
    "q": "____ you need help, call me. (Should / Would)",
    "a": [
     "Should"
    ],
    "full": "Should you need help, call me.",
    "why": "Should = falls."
   },
   {
    "t": "order",
    "w": [
     "Never",
     "have",
     "I",
     "felt",
     "so",
     "happy."
    ],
    "why": "Never + have + I."
   },
   {
    "t": "order",
    "w": [
     "Only",
     "then",
     "did",
     "I",
     "understand."
    ],
    "why": "Only then + did + I."
   },
   {
    "t": "order",
    "w": [
     "Had",
     "I",
     "known,",
     "I",
     "would",
     "have",
     "come."
    ],
    "why": "Had + Subjekt."
   },
   {
    "t": "error",
    "s": "Rarely does she goes out on weekdays.",
    "bad": 3,
    "fix": [
     "go",
     "went",
     "going",
     "gone"
    ],
    "why": "Nach does: Grundform."
   },
   {
    "t": "error",
    "s": "Never have I saw such a mess.",
    "bad": 3,
    "fix": [
     "seen",
     "see",
     "seeing",
     "sees"
    ],
    "why": "have + 3. Form: seen."
   }
  ]
 },
 {
  "id": "partizip",
  "icon": "🧩",
  "title": "Partizip: -ing und -ed",
  "book": "Grammatik · Aufbau",
  "short": "boring / bored, Walking home, …",
  "explain": {
   "lead": "Die <b>-ing-</b> und <b>-ed-Form</b> eines Verbs kann ein <b>Adjektiv</b> sein oder einen <b>Nebensatz</b> verkürzen.",
   "points": [
    "<b>-ing</b> beschreibt, was etwas <b>auslöst</b>: The film was <b>boring</b>. <b>-ed</b> beschreibt das <b>Gefühl</b> der Person: I was <b>bored</b>.",
    "Verkürzter Nebensatz mit <b>-ing</b> (aktiv, gleichzeitig): <b>Walking</b> home, I met a friend. (= While I was walking home …)",
    "Nach einem Nomen: The girl <b>sitting</b> next to me is Anna. (= who is sitting)",
    "<b>-ed / 3. Form</b> (passiv): <b>Built</b> in 1900, the house is very old. The cup <b>broken</b> yesterday is in the bin.",
    "Etwas ist schon fertig: <b>Having finished</b> his homework, he went out."
   ],
   "examples": [
    {
     "en": "The film was [[boring]]. I was [[bored]].",
     "de": "Der Film war langweilig. Ich war gelangweilt."
    },
    {
     "en": "[[Walking]] home, I met a friend.",
     "de": "Als ich nach Hause ging, traf ich einen Freund."
    },
    {
     "en": "[[Built]] in 1900, the house is very old.",
     "de": "1900 gebaut, ist das Haus sehr alt."
    }
   ],
   "merk": "-ing = macht etwas (boring), -ed = fühlt etwas (bored). Verkürzter Satz: Walking home, … / Built in 1900, …"
  },
  "items": [
   {
    "t": "choice",
    "q": "The film was ____. I fell asleep.",
    "opts": [
     "boring",
     "bored",
     "bore",
     "borning"
    ],
    "why": "Der Film löst das aus: boring."
   },
   {
    "t": "choice",
    "q": "I was really ____ in the story.",
    "opts": [
     "interested",
     "interesting",
     "interest",
     "interests"
    ],
    "why": "Mein Gefühl: interested."
   },
   {
    "t": "choice",
    "q": "____ home, I met an old friend.",
    "opts": [
     "Walking",
     "Walked",
     "Walk",
     "To walk"
    ],
    "why": "gleichzeitig, aktiv: Walking."
   },
   {
    "t": "choice",
    "q": "The man ____ at the door is my uncle.",
    "opts": [
     "standing",
     "stands",
     "is stood",
     "stood"
    ],
    "why": "Nach dem Nomen: standing."
   },
   {
    "t": "choice",
    "q": "____ in 1900, the house is very old.",
    "opts": [
     "Built",
     "Building",
     "Build",
     "Having building"
    ],
    "why": "passiv: Built."
   },
   {
    "t": "choice",
    "q": "____ his homework, he went out to play.",
    "opts": [
     "Having finished",
     "Finished",
     "Finish",
     "Finishing"
    ],
    "why": "schon fertig: Having finished.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "She was ____ (excite) about the trip.",
    "a": [
     "excited"
    ],
    "full": "She was excited about the trip.",
    "why": "Gefühl: excited."
   },
   {
    "t": "type",
    "q": "It was an ____ (excite) game.",
    "a": [
     "exciting"
    ],
    "full": "It was an exciting game.",
    "why": "Das Spiel löst es aus: exciting."
   },
   {
    "t": "type",
    "q": "____ (Look) out of the window, she saw a fox.",
    "a": [
     "Looking"
    ],
    "full": "Looking out of the window, she saw a fox.",
    "why": "gleichzeitig: Looking."
   },
   {
    "t": "type",
    "q": "The cup ____ (break) yesterday is in the bin.",
    "a": [
     "broken"
    ],
    "full": "The cup broken yesterday is in the bin.",
    "why": "passiv: broken."
   },
   {
    "t": "order",
    "w": [
     "Walking",
     "home,",
     "I",
     "met",
     "a",
     "friend."
    ],
    "why": "Walking home, + Hauptsatz."
   },
   {
    "t": "order",
    "w": [
     "The",
     "film",
     "was",
     "really",
     "boring."
    ],
    "why": "boring = langweilig."
   },
   {
    "t": "order",
    "w": [
     "The",
     "girl",
     "sitting",
     "next",
     "to",
     "me",
     "is",
     "Anna."
    ],
    "why": "sitting nach dem Nomen."
   },
   {
    "t": "error",
    "s": "I am boring in maths today.",
    "bad": 2,
    "fix": [
     "bored",
     "bore",
     "borning",
     "boredom"
    ],
    "why": "Mein Gefühl: bored."
   },
   {
    "t": "error",
    "s": "The news was shocked.",
    "bad": 3,
    "fix": [
     "shocking",
     "shock",
     "shocks",
     "shocker"
    ],
    "why": "Die Nachricht löst es aus: shocking."
   }
  ]
 },
 {
  "id": "pastperfprog",
  "icon": "⏳",
  "title": "Past Perfect Progressive",
  "book": "Grammatik · Aufbau",
  "short": "had been + -ing: was schon eine Weile lief",
  "explain": {
   "lead": "Das <b>Past Perfect Progressive</b> betont die <b>Dauer</b> einer Handlung, die <b>vor</b> einem Zeitpunkt in der Vergangenheit schon eine Weile lief.",
   "points": [
    "Bildung: <b>had been</b> + Verb mit <b>-ing</b>: She <b>had been waiting</b> for an hour.",
    "Verneinung: <b>hadn't been</b> + -ing. Frage: <b>Had</b> + Person + <b>been</b> + -ing?",
    "Oft mit <b>for</b> (Zeitspanne) oder <b>since</b> (Startpunkt): He <b>had been working</b> since morning.",
    "Der spätere Moment steht im Simple Past: When the bus arrived, we <b>had been waiting</b> for 30 minutes.",
    "Unterschied zum Past Perfect: <b>had waited</b> = Ergebnis, <b>had been waiting</b> = die Dauer, der Vorgang."
   ],
   "examples": [
    {
     "en": "She [[had been waiting]] for an hour when the bus came.",
     "de": "Sie hatte schon eine Stunde gewartet, als der Bus kam."
    },
    {
     "en": "His eyes were red. He [[had been crying]].",
     "de": "Seine Augen waren rot. Er hatte geweint."
    },
    {
     "en": "[[Had]] you [[been sleeping]] when I called?",
     "de": "Hattest du geschlafen, als ich anrief?"
    }
   ],
   "merk": "had been + -ing: eine Handlung lief schon eine Weile, bevor etwas anderes in der Vergangenheit geschah."
  },
  "items": [
   {
    "t": "choice",
    "q": "She ____ for an hour when the bus finally came.",
    "opts": [
     "had been waiting",
     "has been waiting",
     "was wait",
     "had waiting"
    ],
    "why": "Dauer vor einem Zeitpunkt in der Vergangenheit: had been waiting."
   },
   {
    "t": "choice",
    "q": "His eyes were red. He ____.",
    "opts": [
     "had been crying",
     "has been crying",
     "was cry",
     "had cried been"
    ],
    "why": "Vorgang davor: had been crying."
   },
   {
    "t": "choice",
    "q": "They ____ for two hours before they found the hotel.",
    "opts": [
     "had been walking",
     "have been walking",
     "were walk",
     "had walk"
    ],
    "why": "had been walking."
   },
   {
    "t": "choice",
    "q": "____ you been sleeping when I called?",
    "opts": [
     "Had",
     "Have",
     "Did",
     "Were"
    ],
    "why": "Frage: Had you been …?"
   },
   {
    "t": "choice",
    "q": "It ____ all night, so the streets were wet.",
    "opts": [
     "had been raining",
     "has been raining",
     "was been raining",
     "had rain"
    ],
    "why": "had been raining."
   },
   {
    "t": "choice",
    "q": "I was tired because I ____ since six o'clock.",
    "opts": [
     "had been working",
     "have been working",
     "was working",
     "had worked been"
    ],
    "why": "Dauer bis zu dem Moment: had been working.",
    "lv": "k"
   },
   {
    "t": "type",
    "q": "He ____ (study) for hours when I arrived.",
    "a": [
     "had been studying"
    ],
    "full": "He had been studying for hours when I arrived.",
    "why": "had been + -ing."
   },
   {
    "t": "type",
    "q": "We ____ (not / wait) long when the bus came.",
    "a": [
     "hadn't been waiting",
     "had not been waiting"
    ],
    "full": "We hadn't been waiting long when the bus came.",
    "why": "hadn't been + -ing."
   },
   {
    "t": "type",
    "q": "How long ____ you been living there before you moved?",
    "a": [
     "had"
    ],
    "full": "How long had you been living there before you moved?",
    "why": "Frage: had."
   },
   {
    "t": "type",
    "q": "She had been ____ (cook) since noon.",
    "a": [
     "cooking"
    ],
    "full": "She had been cooking since noon.",
    "why": "had been + -ing."
   },
   {
    "t": "order",
    "w": [
     "I",
     "had",
     "been",
     "waiting",
     "for",
     "an",
     "hour."
    ],
    "why": "had been + -ing."
   },
   {
    "t": "order",
    "w": [
     "They",
     "had",
     "been",
     "playing",
     "since",
     "noon."
    ],
    "why": "had been playing since."
   },
   {
    "t": "order",
    "w": [
     "Had",
     "you",
     "been",
     "sleeping",
     "before",
     "I",
     "called?"
    ],
    "why": "Had + Person + been + -ing."
   },
   {
    "t": "error",
    "s": "She had been wait for an hour.",
    "bad": 3,
    "fix": [
     "waiting",
     "waited",
     "waits",
     "waitings"
    ],
    "why": "had been + -ing: waiting."
   },
   {
    "t": "error",
    "s": "He has been working since morning when I arrived.",
    "bad": 1,
    "fix": [
     "had",
     "have",
     "was",
     "is"
    ],
    "why": "Beides vergangen: had been working."
   }
  ]
 }
]);
/* Zusätzliche Aufgaben für die ersten Themen (angehängt, Aufgaben-Nummern bleiben stabil) */
(function(){var X={
 "be1": [
  {
   "t": "choice",
   "q": "I ____ twelve years old.",
   "opts": [
    "am",
    "is",
    "are",
    "be"
   ],
   "why": "Bei ich: am."
  },
  {
   "t": "choice",
   "q": "My parents ____ at work.",
   "opts": [
    "are",
    "is",
    "am",
    "be"
   ],
   "why": "parents = Mehrzahl: are."
  },
  {
   "t": "choice",
   "q": "____ your sister a teacher?",
   "opts": [
    "Is",
    "Are",
    "Am",
    "Do"
   ],
   "why": "sister = Einzahl: Is …?"
  },
  {
   "t": "choice",
   "q": "We ____ not in the garden.",
   "opts": [
    "are",
    "is",
    "am",
    "be"
   ],
   "why": "we → are."
  },
  {
   "t": "choice",
   "q": "There ____ two bikes in the garage.",
   "opts": [
    "are",
    "is",
    "am",
    "be"
   ],
   "why": "two bikes = Mehrzahl: There are."
  },
  {
   "t": "choice",
   "q": "Tom and I ____ best friends.",
   "opts": [
    "are",
    "is",
    "am",
    "be"
   ],
   "why": "Tom and I = wir: are.",
   "lv": "k"
  },
  {
   "t": "type",
   "q": "She ____ (be) my cousin.",
   "a": [
    "is"
   ],
   "full": "She is my cousin.",
   "why": "she → is."
  },
  {
   "t": "type",
   "q": "I ____ (be not) hungry.",
   "a": [
    "am not",
    "'m not"
   ],
   "full": "I am not hungry.",
   "why": "ich → am not."
  },
  {
   "t": "type",
   "q": "____ you in my class? (be)",
   "a": [
    "Are",
    "are"
   ],
   "full": "Are you in my class?",
   "why": "Frage: Are you …?"
  },
  {
   "t": "type",
   "q": "The children ____ (be not) tired.",
   "a": [
    "aren't",
    "are not"
   ],
   "full": "The children aren't tired.",
   "why": "children = Mehrzahl: aren't."
  },
  {
   "t": "order",
   "w": [
    "I",
    "am",
    "not",
    "afraid",
    "of",
    "dogs."
   ],
   "why": "I am not."
  },
  {
   "t": "order",
   "w": [
    "Are",
    "your",
    "friends",
    "here?"
   ],
   "why": "Frage: Are vorn."
  },
  {
   "t": "order",
   "w": [
    "There",
    "are",
    "five",
    "apples",
    "in",
    "the",
    "bag."
   ],
   "why": "There are + Mehrzahl."
  },
  {
   "t": "error",
   "s": "I is thirteen years old.",
   "bad": 1,
   "fix": [
    "am",
    "are",
    "be",
    "been"
   ],
   "why": "ich → am."
  },
  {
   "t": "error",
   "s": "There is three cats in the garden.",
   "bad": 1,
   "fix": [
    "are",
    "be",
    "am",
    "been"
   ],
   "why": "three cats = Mehrzahl: are."
  }
 ],
 "pres1": [
  {
   "t": "choice",
   "q": "He usually ____ to school by bike.",
   "opts": [
    "goes",
    "go",
    "is going",
    "going"
   ],
   "why": "Gewohnheit, he: goes."
  },
  {
   "t": "choice",
   "q": "Listen! Someone ____ at the door.",
   "opts": [
    "is knocking",
    "knocks",
    "knock",
    "are knocking"
   ],
   "why": "Jetzt gerade: is knocking."
  },
  {
   "t": "choice",
   "q": "My mum ____ coffee every morning.",
   "opts": [
    "drinks",
    "drink",
    "is drinking",
    "drinking"
   ],
   "why": "every morning, she: drinks."
  },
  {
   "t": "choice",
   "q": "I ____ my homework right now.",
   "opts": [
    "am doing",
    "do",
    "does",
    "doing"
   ],
   "why": "right now: am doing."
  },
  {
   "t": "choice",
   "q": "They ____ football every Saturday.",
   "opts": [
    "play",
    "plays",
    "are playing",
    "playing"
   ],
   "why": "Gewohnheit, they: play."
  },
  {
   "t": "choice",
   "q": "She ____ to the radio at the moment.",
   "opts": [
    "is listening",
    "listens",
    "listen",
    "are listening"
   ],
   "why": "at the moment: is listening.",
   "lv": "k"
  },
  {
   "t": "type",
   "q": "They ____ (play) football every Saturday.",
   "a": [
    "play"
   ],
   "full": "They play football every Saturday.",
   "why": "Gewohnheit: play."
  },
  {
   "t": "type",
   "q": "Look! It ____ (rain).",
   "a": [
    "is raining",
    "'s raining"
   ],
   "full": "Look! It is raining.",
   "why": "Jetzt gerade: is raining."
  },
  {
   "t": "type",
   "q": "He ____ (not / like) fish.",
   "a": [
    "doesn't like",
    "does not like"
   ],
   "full": "He doesn't like fish.",
   "why": "he: doesn't like."
  },
  {
   "t": "type",
   "q": "We ____ (watch) TV now.",
   "a": [
    "are watching",
    "'re watching"
   ],
   "full": "We are watching TV now.",
   "why": "now: are watching."
  },
  {
   "t": "order",
   "w": [
    "She",
    "doesn't",
    "play",
    "the",
    "piano",
    "on",
    "Sundays."
   ],
   "why": "doesn't + Grundform."
  },
  {
   "t": "order",
   "w": [
    "Are",
    "you",
    "listening",
    "to",
    "me?"
   ],
   "why": "Frage Progressive."
  },
  {
   "t": "order",
   "w": [
    "My",
    "brother",
    "is",
    "reading",
    "a",
    "book",
    "now."
   ],
   "why": "is + -ing."
  },
  {
   "t": "error",
   "s": "He go to school every day.",
   "bad": 1,
   "fix": [
    "goes",
    "going",
    "gone",
    "is"
   ],
   "why": "he → goes."
  },
  {
   "t": "error",
   "s": "They is playing in the garden.",
   "bad": 1,
   "fix": [
    "are",
    "am",
    "be",
    "does"
   ],
   "why": "they → are playing."
  }
 ],
 "past1": [
  {
   "t": "choice",
   "q": "We ____ a great film yesterday.",
   "opts": [
    "saw",
    "see",
    "seen",
    "have seen"
   ],
   "why": "yesterday: Simple Past saw."
  },
  {
   "t": "choice",
   "q": "She ____ her keys last week.",
   "opts": [
    "lost",
    "loosed",
    "lose",
    "losed"
   ],
   "why": "lose → lost."
  },
  {
   "t": "choice",
   "q": "I ____ up at six this morning.",
   "opts": [
    "got",
    "get",
    "gotten",
    "getted"
   ],
   "why": "get → got."
  },
  {
   "t": "choice",
   "q": "They ____ to Italy last summer.",
   "opts": [
    "went",
    "go",
    "gone",
    "goed"
   ],
   "why": "go → went."
  },
  {
   "t": "choice",
   "q": "He ____ a letter to his friend.",
   "opts": [
    "wrote",
    "write",
    "written",
    "writed"
   ],
   "why": "write → wrote."
  },
  {
   "t": "choice",
   "q": "The film ____ at nine and ended at eleven.",
   "opts": [
    "started",
    "start",
    "starts",
    "were starting"
   ],
   "why": "Regelmäßig: started.",
   "lv": "k"
  },
  {
   "t": "type",
   "q": "I ____ (buy) a new bike yesterday.",
   "a": [
    "bought"
   ],
   "full": "I bought a new bike yesterday.",
   "why": "buy → bought."
  },
  {
   "t": "type",
   "q": "She ____ (come) home late.",
   "a": [
    "came"
   ],
   "full": "She came home late.",
   "why": "come → came."
  },
  {
   "t": "type",
   "q": "We ____ (play) tennis last week.",
   "a": [
    "played"
   ],
   "full": "We played tennis last week.",
   "why": "play → played."
  },
  {
   "t": "type",
   "q": "He ____ (take) a photo of the lake.",
   "a": [
    "took"
   ],
   "full": "He took a photo of the lake.",
   "why": "take → took."
  },
  {
   "t": "order",
   "w": [
    "We",
    "visited",
    "our",
    "grandma",
    "last",
    "weekend."
   ],
   "why": "Simple Past + last weekend."
  },
  {
   "t": "order",
   "w": [
    "He",
    "drank",
    "a",
    "glass",
    "of",
    "milk."
   ],
   "why": "drink → drank."
  },
  {
   "t": "order",
   "w": [
    "They",
    "left",
    "the",
    "party",
    "at",
    "ten."
   ],
   "why": "leave → left."
  },
  {
   "t": "error",
   "s": "I buyed a new phone.",
   "bad": 1,
   "fix": [
    "bought",
    "buy",
    "buys",
    "buying"
   ],
   "why": "buy ist unregelmäßig: bought."
  },
  {
   "t": "error",
   "s": "She teached us English.",
   "bad": 1,
   "fix": [
    "taught",
    "teach",
    "teaches",
    "teaching"
   ],
   "why": "teach → taught."
  }
 ],
 "past2": [
  {
   "t": "choice",
   "q": "Did you ____ the film?",
   "opts": [
    "like",
    "liked",
    "likes",
    "liking"
   ],
   "why": "Nach did: Grundform."
  },
  {
   "t": "choice",
   "q": "She didn't ____ to the party.",
   "opts": [
    "come",
    "came",
    "comes",
    "coming"
   ],
   "why": "Nach didn't: Grundform."
  },
  {
   "t": "choice",
   "q": "____ they win the game?",
   "opts": [
    "Did",
    "Do",
    "Were",
    "Does"
   ],
   "why": "Simple Past Frage: Did."
  },
  {
   "t": "choice",
   "q": "What ____ you do last night?",
   "opts": [
    "did",
    "do",
    "does",
    "were"
   ],
   "why": "last night: did."
  },
  {
   "t": "choice",
   "q": "He didn't ____ his homework.",
   "opts": [
    "do",
    "did",
    "does",
    "done"
   ],
   "why": "Nach didn't: Grundform."
  },
  {
   "t": "choice",
   "q": "Where ____ you go on holiday last year?",
   "opts": [
    "did",
    "do",
    "were",
    "have"
   ],
   "why": "last year: did.",
   "lv": "k"
  },
  {
   "t": "type",
   "q": "I ____ (not / watch) TV yesterday.",
   "a": [
    "didn't watch",
    "did not watch"
   ],
   "full": "I didn't watch TV yesterday.",
   "why": "didn't + Grundform."
  },
  {
   "t": "type",
   "q": "____ you see Tom yesterday?",
   "a": [
    "Did"
   ],
   "full": "Did you see Tom yesterday?",
   "why": "Frage: Did."
  },
  {
   "t": "type",
   "q": "He ____ (not / go) to school.",
   "a": [
    "didn't go",
    "did not go"
   ],
   "full": "He didn't go to school.",
   "why": "didn't + go."
  },
  {
   "t": "type",
   "q": "What ____ they eat for dinner?",
   "a": [
    "did"
   ],
   "full": "What did they eat for dinner?",
   "why": "did."
  },
  {
   "t": "order",
   "w": [
    "Did",
    "you",
    "visit",
    "your",
    "aunt",
    "yesterday?"
   ],
   "why": "Did + Person + Grundform."
  },
  {
   "t": "order",
   "w": [
    "She",
    "didn't",
    "answer",
    "the",
    "phone."
   ],
   "why": "didn't + Grundform."
  },
  {
   "t": "order",
   "w": [
    "Where",
    "did",
    "they",
    "go",
    "last",
    "summer?"
   ],
   "why": "Fragewort + did."
  },
  {
   "t": "error",
   "s": "Did you went to the party?",
   "bad": 2,
   "fix": [
    "go",
    "goes",
    "gone",
    "going"
   ],
   "why": "Nach did: Grundform go."
  },
  {
   "t": "error",
   "s": "She didn't called me.",
   "bad": 2,
   "fix": [
    "call",
    "calls",
    "calling",
    "to call"
   ],
   "why": "Nach didn't: Grundform call."
  }
 ],
 "modal1": [
  {
   "t": "choice",
   "q": "You ____ wear a helmet. It's the law.",
   "opts": [
    "have to",
    "should to",
    "can to",
    "are"
   ],
   "why": "Pflicht: have to."
  },
  {
   "t": "choice",
   "q": "I ____ swim when I was five.",
   "opts": [
    "could",
    "can",
    "should",
    "must"
   ],
   "why": "Vergangenheit: could."
  },
  {
   "t": "choice",
   "q": "You ____ eat so many sweets. It's not healthy.",
   "opts": [
    "shouldn't",
    "can",
    "have to",
    "will"
   ],
   "why": "Rat: shouldn't."
  },
  {
   "t": "choice",
   "q": "____ I open the window?",
   "opts": [
    "Can",
    "Do",
    "Am",
    "Are"
   ],
   "why": "Frage: Can I …?"
  },
  {
   "t": "choice",
   "q": "She doesn't ____ get up early on Sundays.",
   "opts": [
    "have to",
    "has to",
    "must to",
    "had to"
   ],
   "why": "doesn't + have to."
  },
  {
   "t": "choice",
   "q": "Yesterday we ____ wait for an hour.",
   "opts": [
    "had to",
    "have to",
    "must",
    "should"
   ],
   "why": "gestern: had to.",
   "lv": "k"
  },
  {
   "t": "type",
   "q": "He ____ (have to) clean his room.",
   "a": [
    "has to"
   ],
   "full": "He has to clean his room.",
   "why": "he → has to."
  },
  {
   "t": "type",
   "q": "You ____ (should / not) shout.",
   "a": [
    "shouldn't",
    "should not"
   ],
   "full": "You shouldn't shout.",
   "why": "Rat: shouldn't."
  },
  {
   "t": "type",
   "q": "I ____ (can / not) find my keys.",
   "a": [
    "can't",
    "cannot",
    "can not"
   ],
   "full": "I can't find my keys.",
   "why": "can't."
  },
  {
   "t": "type",
   "q": "____ you help me? (can)",
   "a": [
    "Can",
    "Could"
   ],
   "full": "Can you help me?",
   "why": "Frage: Can."
  },
  {
   "t": "order",
   "w": [
    "You",
    "should",
    "drink",
    "more",
    "water."
   ],
   "why": "should + Grundform."
  },
  {
   "t": "order",
   "w": [
    "I",
    "can't",
    "come",
    "to",
    "the",
    "party."
   ],
   "why": "can't + Grundform."
  },
  {
   "t": "order",
   "w": [
    "Do",
    "we",
    "have",
    "to",
    "wear",
    "uniforms?"
   ],
   "why": "Frage mit have to: Do we have to …?"
  },
  {
   "t": "error",
   "s": "He can swims very well.",
   "bad": 2,
   "fix": [
    "swim",
    "swam",
    "swum",
    "to swim"
   ],
   "why": "Nach can: Grundform."
  },
  {
   "t": "error",
   "s": "She have to work today.",
   "bad": 1,
   "fix": [
    "has",
    "had",
    "having",
    "is"
   ],
   "why": "she → has to."
  }
 ],
 "will1": [
  {
   "t": "choice",
   "q": "Wait! I ____ help you with the bag.",
   "opts": [
    "will",
    "am going to",
    "do",
    "would"
   ],
   "why": "spontan: will."
  },
  {
   "t": "choice",
   "q": "We ____ visit Grandma on Sunday. We've got the tickets.",
   "opts": [
    "are going to",
    "will",
    "are",
    "do"
   ],
   "why": "geplant: going to."
  },
  {
   "t": "choice",
   "q": "The phone is ringing. — I ____ get it.",
   "opts": [
    "'ll",
    "'m going to",
    "do",
    "have"
   ],
   "why": "spontan: I'll."
  },
  {
   "t": "choice",
   "q": "I promise I ____ tell anyone.",
   "opts": [
    "won't",
    "don't",
    "am not",
    "isn't"
   ],
   "why": "Versprechen: won't."
  },
  {
   "t": "choice",
   "q": "Look at the dark clouds! It ____ rain.",
   "opts": [
    "is going to",
    "will",
    "is",
    "does"
   ],
   "why": "Anzeichen: going to."
  },
  {
   "t": "choice",
   "q": "Tom has bought paint. He ____ paint his room.",
   "opts": [
    "is going to",
    "will",
    "does",
    "is"
   ],
   "why": "Plan: is going to.",
   "lv": "k"
  },
  {
   "t": "type",
   "q": "I ____ (not / forget) your birthday.",
   "a": [
    "won't forget",
    "will not forget"
   ],
   "full": "I won't forget your birthday.",
   "why": "Versprechen: won't."
  },
  {
   "t": "type",
   "q": "They ____ (be going to) buy a house.",
   "a": [
    "are going to"
   ],
   "full": "They are going to buy a house.",
   "why": "they: are going to."
  },
  {
   "t": "type",
   "q": "It's cold. I ____ (close) the window.",
   "a": [
    "will close",
    "'ll close"
   ],
   "full": "It's cold. I will close the window.",
   "why": "spontan: will."
  },
  {
   "t": "type",
   "q": "He ____ (not / be) late, I promise.",
   "a": [
    "won't be",
    "will not be"
   ],
   "full": "He won't be late, I promise.",
   "why": "won't be."
  },
  {
   "t": "order",
   "w": [
    "I",
    "will",
    "call",
    "you",
    "tomorrow."
   ],
   "why": "will + Grundform."
  },
  {
   "t": "order",
   "w": [
    "She",
    "is",
    "going",
    "to",
    "study",
    "medicine."
   ],
   "why": "is going to + Grundform."
  },
  {
   "t": "order",
   "w": [
    "Are",
    "you",
    "going",
    "to",
    "watch",
    "the",
    "match?"
   ],
   "why": "Frage: Are you going to …?"
  },
  {
   "t": "error",
   "s": "He are going to buy a car.",
   "bad": 1,
   "fix": [
    "is",
    "am",
    "be",
    "will"
   ],
   "why": "he → is going to."
  },
  {
   "t": "error",
   "s": "We will goes to the cinema.",
   "bad": 3,
   "fix": [
    "go",
    "went",
    "going",
    "gone"
   ],
   "why": "Nach will: Grundform."
  }
 ],
 "comp1": [
  {
   "t": "choice",
   "q": "My sister is ____ than me.",
   "opts": [
    "taller",
    "more tall",
    "tallest",
    "the taller"
   ],
   "why": "kurzes Adjektiv: taller."
  },
  {
   "t": "choice",
   "q": "This is the ____ film I've ever seen.",
   "opts": [
    "best",
    "better",
    "most good",
    "goodest"
   ],
   "why": "good → best."
  },
  {
   "t": "choice",
   "q": "A car is ____ than a bike.",
   "opts": [
    "faster",
    "more fast",
    "fastest",
    "fastly"
   ],
   "why": "fast → faster."
  },
  {
   "t": "choice",
   "q": "Maths is ____ than English for me.",
   "opts": [
    "more difficult",
    "difficulter",
    "most difficult",
    "more difficulter"
   ],
   "why": "langes Adjektiv: more difficult."
  },
  {
   "t": "choice",
   "q": "She is the ____ girl in our class.",
   "opts": [
    "most intelligent",
    "more intelligent",
    "intelligentest",
    "intelligenter"
   ],
   "why": "langes Adjektiv: the most intelligent."
  },
  {
   "t": "choice",
   "q": "Today is not as ____ as yesterday.",
   "opts": [
    "cold",
    "colder",
    "coldest",
    "more cold"
   ],
   "why": "as … as + Grundform.",
   "lv": "k"
  },
  {
   "t": "type",
   "q": "My bag is ____ (heavy) than yours.",
   "a": [
    "heavier"
   ],
   "full": "My bag is heavier than yours.",
   "why": "heavy → heavier."
  },
  {
   "t": "type",
   "q": "He is the ____ (tall) boy in the team.",
   "a": [
    "tallest"
   ],
   "full": "He is the tallest boy in the team.",
   "why": "the + tallest."
  },
  {
   "t": "type",
   "q": "This book is ____ (interesting) than that one.",
   "a": [
    "more interesting"
   ],
   "full": "This book is more interesting than that one.",
   "why": "langes Adjektiv: more."
  },
  {
   "t": "type",
   "q": "Who is ____ (good) at chess, you or Tom?",
   "a": [
    "better"
   ],
   "full": "Who is better at chess, you or Tom?",
   "why": "good → better."
  },
  {
   "t": "order",
   "w": [
    "Tom",
    "is",
    "older",
    "than",
    "his",
    "sister."
   ],
   "why": "older than."
  },
  {
   "t": "order",
   "w": [
    "This",
    "is",
    "the",
    "most",
    "beautiful",
    "beach",
    "in",
    "Spain."
   ],
   "why": "the most beautiful."
  },
  {
   "t": "order",
   "w": [
    "My",
    "bike",
    "is",
    "not",
    "as",
    "fast",
    "as",
    "yours."
   ],
   "why": "not as … as."
  },
  {
   "t": "error",
   "s": "He is taller as me.",
   "bad": 3,
   "fix": [
    "than",
    "then",
    "that",
    "like"
   ],
   "why": "Vergleich: taller than."
  },
  {
   "t": "error",
   "s": "It was the baddest day ever.",
   "bad": 3,
   "fix": [
    "worst",
    "worse",
    "most bad",
    "badder"
   ],
   "why": "bad → worst."
  }
 ],
 "quant1": [
  {
   "t": "choice",
   "q": "There aren't ____ apples left.",
   "opts": [
    "any",
    "some",
    "a",
    "an"
   ],
   "why": "Verneinung: any."
  },
  {
   "t": "choice",
   "q": "Would you like ____ tea?",
   "opts": [
    "some",
    "any",
    "a",
    "an"
   ],
   "why": "Angebot: some."
  },
  {
   "t": "choice",
   "q": "Do we have ____ milk?",
   "opts": [
    "any",
    "some",
    "a",
    "an"
   ],
   "why": "Frage: any."
  },
  {
   "t": "choice",
   "q": "There is ____ water in the bottle.",
   "opts": [
    "some",
    "an",
    "many",
    "two"
   ],
   "why": "unzählbar: some."
  },
  {
   "t": "choice",
   "q": "I'd like ____ sugar, please.",
   "opts": [
    "some",
    "any",
    "a",
    "many"
   ],
   "why": "Wunsch: some."
  },
  {
   "t": "choice",
   "q": "How ____ money do you have?",
   "opts": [
    "much",
    "many",
    "some",
    "any"
   ],
   "why": "unzählbar: how much.",
   "lv": "k"
  },
  {
   "t": "type",
   "q": "There isn't ____ juice in the fridge. (some / any)",
   "a": [
    "any"
   ],
   "full": "There isn't any juice in the fridge.",
   "why": "Verneinung: any."
  },
  {
   "t": "type",
   "q": "There ____ (be) some books on the shelf.",
   "a": [
    "are"
   ],
   "full": "There are some books on the shelf.",
   "why": "books: There are."
  },
  {
   "t": "type",
   "q": "Is there ____ bread? (some / any)",
   "a": [
    "any"
   ],
   "full": "Is there any bread?",
   "why": "Frage: any."
  },
  {
   "t": "type",
   "q": "She has ____ friends here. (some / any)",
   "a": [
    "some"
   ],
   "full": "She has some friends here.",
   "why": "Aussage: some."
  },
  {
   "t": "order",
   "w": [
    "There",
    "aren't",
    "any",
    "pens",
    "on",
    "the",
    "desk."
   ],
   "why": "aren't any."
  },
  {
   "t": "order",
   "w": [
    "Is",
    "there",
    "a",
    "bank",
    "near",
    "here?"
   ],
   "why": "Is there a …?"
  },
  {
   "t": "order",
   "w": [
    "We",
    "have",
    "some",
    "cheese",
    "and",
    "bread."
   ],
   "why": "Aussage: some."
  },
  {
   "t": "error",
   "s": "There is some apples on the table.",
   "bad": 1,
   "fix": [
    "are",
    "be",
    "am",
    "been"
   ],
   "why": "apples = Mehrzahl: are."
  },
  {
   "t": "error",
   "s": "I haven't got some money.",
   "bad": 3,
   "fix": [
    "any",
    "a",
    "an",
    "many"
   ],
   "why": "Verneinung: any."
  }
 ],
 "if1": [
  {
   "t": "choice",
   "q": "If it rains, we ____ at home.",
   "opts": [
    "will stay",
    "stayed",
    "would stay",
    "are staying"
   ],
   "why": "Typ 1: will + Grundform."
  },
  {
   "t": "choice",
   "q": "If you ____ hard, you will pass.",
   "opts": [
    "study",
    "will study",
    "studied",
    "would study"
   ],
   "why": "if + Simple Present."
  },
  {
   "t": "choice",
   "q": "She will be angry if you ____ late.",
   "opts": [
    "are",
    "will be",
    "were",
    "would be"
   ],
   "why": "if + Simple Present: are."
  },
  {
   "t": "choice",
   "q": "If I see him, I ____ him.",
   "opts": [
    "will tell",
    "tell",
    "told",
    "would tell"
   ],
   "why": "Hauptsatz: will tell."
  },
  {
   "t": "choice",
   "q": "We will go for a walk if the weather ____ nice.",
   "opts": [
    "is",
    "will be",
    "was",
    "would be"
   ],
   "why": "if + is."
  },
  {
   "t": "choice",
   "q": "What will happen if I ____ the red button?",
   "opts": [
    "press",
    "will press",
    "pressed",
    "would press"
   ],
   "why": "if + Simple Present: press.",
   "lv": "k"
  },
  {
   "t": "type",
   "q": "If he ____ (come), we will start.",
   "a": [
    "comes"
   ],
   "full": "If he comes, we will start.",
   "why": "if + he comes."
  },
  {
   "t": "type",
   "q": "I ____ (call) you if I have time.",
   "a": [
    "will call",
    "'ll call"
   ],
   "full": "I will call you if I have time.",
   "why": "Hauptsatz: will."
  },
  {
   "t": "type",
   "q": "If they ____ (not / hurry), they will miss the bus.",
   "a": [
    "don't hurry",
    "do not hurry"
   ],
   "full": "If they don't hurry, they will miss the bus.",
   "why": "if + don't hurry."
  },
  {
   "t": "type",
   "q": "She ____ (be) happy if you give her a present.",
   "a": [
    "will be",
    "'ll be"
   ],
   "full": "She will be happy if you give her a present.",
   "why": "will be."
  },
  {
   "t": "order",
   "w": [
    "If",
    "you",
    "help",
    "me,",
    "I",
    "will",
    "help",
    "you."
   ],
   "why": "If + Present, will + Grundform."
  },
  {
   "t": "order",
   "w": [
    "I",
    "will",
    "be",
    "angry",
    "if",
    "you",
    "are",
    "late."
   ],
   "why": "Hauptsatz zuerst."
  },
  {
   "t": "order",
   "w": [
    "If",
    "it",
    "snows,",
    "we",
    "will",
    "build",
    "a",
    "snowman."
   ],
   "why": "If-Satz zuerst."
  },
  {
   "t": "error",
   "s": "If it will rain, we will stay home.",
   "bad": 2,
   "fix": [
    "rains",
    "rained",
    "rain",
    "raining"
   ],
   "why": "Nach if kein will: rains."
  },
  {
   "t": "error",
   "s": "If she pass the test, she will celebrate.",
   "bad": 2,
   "fix": [
    "passes",
    "passed",
    "passing",
    "to pass"
   ],
   "why": "she → passes."
  }
 ]
};(window.GRAMMAR||[]).forEach(function(t){if(X[t.id])t.items=t.items.concat(X[t.id]);});})();
