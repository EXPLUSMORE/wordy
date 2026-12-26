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
  ]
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
 }
]);
