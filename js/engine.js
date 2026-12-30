/* Vokabeltrainer v2 – Lernmotor: Speicherung, Spaced Repetition, Fehlerkartei,
   Sessionplanung, Level, Missionen, Statistik. Keine UI in dieser Datei. */
(function (global) {
  "use strict";

  var KEY = "vokabeltrainer.v2";
  var SEC_PER_ITEM = 11;           // Schätzwert für die Zeitplanung, solange noch keine eigenen Runden vorliegen
  /* Sekunden pro geplantem Wort aus den eigenen, fertig gespielten Runden (ab 50 Wörtern), sonst der Schätzwert */
  function secPerItem() {
    var pc = state && state.pace;
    if (!pc || pc.n < 50 || !pc.sec) return SEC_PER_ITEM;
    return clamp(Math.round(pc.sec / pc.n), 6, 40);
  }
  function itemsFor(minutes) { return Math.max(5, Math.round(minutes * 60 / secPerItem())); }
  function recordPace(sec, planned) {
    if (!(sec >= 20 && planned >= 5)) return;
    if (!state.pace) state.pace = { sec: 0, n: 0 };
    state.pace.sec += sec; state.pace.n += planned;
    if (state.pace.n > 400) { state.pace.sec = Math.round(state.pace.sec * 0.5); state.pace.n = Math.round(state.pace.n * 0.5); }   // neuere Runden zählen mehr
  }
  var HEART_REGEN_MS = 8 * 60000;  // ein Herz alle 8 Minuten

  var LEVELS = [
    { n: "Neu",         short: "neu",  hint: "noch nie geübt" },
    { n: "Angefangen",  short: "1",    hint: "einmal gesehen" },
    { n: "Geübt",       short: "2",    hint: "kommt bald wieder" },
    { n: "Sitzt",       short: "3",    hint: "sitzt ziemlich sicher" },
    { n: "Gemeistert",  short: "★",    hint: "langfristig gespeichert" }
  ];

  /* Ränge nach dem Vorbild von Fortnite Ranked, darüber die eigene Spitze (Unreal bis The real Unreal). Elite I beginnt bei 35.000 XP;
     jede weitere Stufe braucht 5.000 XP mehr, dann 6.000, 7.000 usw. (Abstand wächst je Stufe um 1.000). Der Rang folgt immer aus den XP. */
  var RANKS = [
    { xp: 0,     n: "Bronze I",     t: "bronze" },   { xp: 150,   n: "Bronze II",    t: "bronze" },
    { xp: 400,   n: "Bronze III",   t: "bronze" },   { xp: 800,   n: "Silber I",     t: "silber" },
    { xp: 1400,  n: "Silber II",    t: "silber" },   { xp: 2200,  n: "Silber III",   t: "silber" },
    { xp: 3200,  n: "Gold I",       t: "gold" },     { xp: 4600,  n: "Gold II",      t: "gold" },
    { xp: 6400,  n: "Gold III",     t: "gold" },     { xp: 9000,  n: "Platin I",     t: "platin" },
    { xp: 12000, n: "Platin II",    t: "platin" },   { xp: 15500, n: "Platin III",   t: "platin" },
    { xp: 19500, n: "Diamant I",    t: "diamant" },  { xp: 24000, n: "Diamant II",   t: "diamant" },
    { xp: 29000, n: "Diamant III",  t: "diamant" }
  ];
  (function () {
    var xp = 35000, step = 5000;
    [["Elite", "elite"], ["Champion", "champion"], ["Unreal", "unreal"], ["Unreal Gold", "unreal-gold"], ["Unreal Platin", "unreal-platin"], ["Unreal Diamant", "unreal-diamant"]].forEach(function (g) {
      ["I", "II", "III"].forEach(function (rm) { RANKS.push({ xp: xp, n: g[0] + " " + rm, t: g[1] }); xp += step; step += 500; });
    });
    RANKS.push({ xp: xp, n: "The real Unreal", t: "real-unreal" });
  })();

  var AVATARS = ["🦊","🐼","🦉","🐙","🦕","🐝","🦁","🐧","🦄","🐢","🦈","🐨"];
  /* Shop: kind = avatar | frame | title | bg | fx | snd | theme. cost 0 = gehört immer dazu.
     rank = Mindestrang (Name aus RANKS), davor ist der Eintrag gesperrt. Gezeichnet wird in cosmetics.js. */
  var SHOP = [
    { id: "av:🦊", kind: "avatar", label: "Fuchs",    cost: 0,   val: "🦊" },
    { id: "av:🐼", kind: "avatar", label: "Panda",    cost: 60,  val: "🐼" },
    { id: "av:🐢", kind: "avatar", label: "Schildkröte", cost: 60, val: "🐢" },
    { id: "av:🦉", kind: "avatar", label: "Eule",     cost: 60,  val: "🦉" },
    { id: "av:🐙", kind: "avatar", label: "Krake",    cost: 90,  val: "🐙" },
    { id: "av:🦕", kind: "avatar", label: "Dino",     cost: 120, val: "🦕" },
    { id: "av:🦈", kind: "avatar", label: "Hai",      cost: 200, val: "🦈" },
    { id: "av:🦄", kind: "avatar", label: "Einhorn",  cost: 200, val: "🦄" },
    { id: "av:eisbaer",   kind: "avatar", label: "Eisbär",        cost: 650, val: "svg:eisbaer", rank: "Silber II", bundle: "eis", rar: "epic" },
    { id: "av:eispingu",  kind: "avatar", label: "Eis-Pinguin",   cost: 350, val: "svg:eispingu",  pass: "Eiswelt", rar: "epic" },
    { id: "av:eisrobbe",  kind: "avatar", label: "Eis-Robbe",     cost: 350, val: "svg:eisrobbe",  pass: "Eiswelt", rar: "epic" },
    { id: "av:eiskoenig", kind: "avatar", label: "Eiskönig",      cost: 2000, val: "svg:eiskoenig", pass: "Eiswelt", rar: "legend" },
    { id: "av:pbaer",    kind: "avatar", label: "Pummelbär",     cost: 120, val: "svg:pbaer" },
    { id: "av:phase",    kind: "avatar", label: "Pummelhase",    cost: 200, val: "svg:phase" },
    { id: "av:pkatze",   kind: "avatar", label: "Pummelkatze",   cost: 200, val: "svg:pkatze" },
    { id: "av:pummel",   kind: "avatar", label: "Pummeleinhorn", cost: 250, val: "svg:pummel" },
    { id: "av:pdrache",  kind: "avatar", label: "Pummeldrache",  cost: 350, val: "svg:pdrache" },
    { id: "av:clombo",    kind: "avatar", label: "Clombo",        cost: 350, val: "svg:clombo", rank: "Gold I" },
    { id: "av:pphoenix", kind: "avatar", label: "Pummelphönix",  cost: 650,  val: "svg:pphoenix", rank: "Gold I" },
    { id: "av:pgold",    kind: "avatar", label: "Goldpummel",    cost: 800,  val: "svg:pgold", rank: "Platin I" },
    { id: "av:pregen",   kind: "avatar", label: "Regenbogenpummel", cost: 1500, val: "svg:pregen", rank: "Diamant I" },
    { id: "av:pgalaxie", kind: "avatar", label: "Galaxiepummel", cost: 2000, val: "svg:pgalaxie", rank: "Elite I" },
    { id: "av:blitzwolf", kind: "avatar", label: "Blitzwolf", cost: 1800, val: "svg:blitzwolf", rank: "Diamant I", rar: "legend" },
    { id: "av:ninja", kind: "avatar", label: "Nachtschatten", cost: 1800, val: "svg:ninja", rank: "Diamant II", rar: "legend" },
    { id: "av:flamingo", kind: "avatar", label: "Disco-Flamingo", cost: 2000, val: "svg:flamingo", rank: "Diamant III", rar: "legend" },
    { id: "av:faultier", kind: "avatar", label: "Donut-Faultier", cost: 2000, val: "svg:faultier", rank: "Diamant III", rar: "legend" },
    { id: "av:sdrache", kind: "avatar", label: "Sternendrache", cost: 1800, val: "svg:sdrache", rank: "Diamant II", rar: "legend" },
    /* Kitty-Reihe (Start-Sortiment, je Stufe eine Figur) */
    { id: "av:kitty1", kind: "avatar", label: "Kitty Schleife",      cost: 50,  val: "svg:kitty1", rar: "common" },
    { id: "av:kitty2", kind: "avatar", label: "Kitty Regenbogen",    cost: 150, val: "svg:kitty2", rar: "rare" },
    { id: "av:kitty3", kind: "avatar", label: "Kitty Prinzessin",    cost: 250, val: "svg:kitty3", rar: "epic" },
    { id: "av:kitty4", kind: "avatar", label: "Kitty Sternenzauber", cost: 2500, val: "svg:kitty4", rar: "unreal" },

    /* Fortnite-Sammlung (eigene Zeichnungen): Tiere ab Gold II, Rang-Kristalle ab ihrem Rang, Unreal-Stücke erst ab Unreal */
    { id: "av:fnhuhn",     kind: "avatar", set: "fn", label: "Huhn",           cost: 120,  val: "svg:fnhuhn",     rank: "Gold II" },
    { id: "av:fnschwein",  kind: "avatar", set: "fn", label: "Wildschwein",    cost: 200,  val: "svg:fnschwein",  rank: "Gold II" },
    { id: "av:fnfrosch",   kind: "avatar", set: "fn", label: "Frosch",         cost: 200,  val: "svg:fnfrosch",   rank: "Gold II" },
    { id: "av:fnwolf",     kind: "avatar", set: "fn", label: "Wolf",           cost: 250,  val: "svg:fnwolf",     rank: "Gold II" },
    { id: "av:fnraptor",   kind: "avatar", set: "fn", label: "Raptor",         cost: 350,  val: "svg:fnraptor",   rank: "Gold II" },
    { id: "av:fnllama",    kind: "avatar", set: "fn", label: "Beute-Lama",     cost: 350,  val: "svg:fnllama",    rank: "Gold II" },
    { id: "av:fnelite",    kind: "avatar", set: "fn", label: "Elite-Kristall", cost: 800,  val: "svg:fnelite",    rank: "Elite I", rar: "legend" },
    { id: "av:fnchamp",    kind: "avatar", set: "fn", label: "Champion-Kristall", cost: 1500, val: "svg:fnchamp", rank: "Champion I", rar: "legend" },
    { id: "av:fnkristall", kind: "avatar", set: "fn", label: "Kristall-Lama",  cost: 1500, val: "svg:fnkristall", rank: "Champion II", rar: "legend" },
    { id: "av:gepard",      kind: "avatar", label: "Turbo-Gepard",   cost: 700,  val: "svg:gepard",     rank: "Platin II", rar: "epic" },
    { id: "av:prisma",       kind: "avatar", label: "Prisma-Drache",      cost: 3500,  val: "svg:prisma",       rank: "Unreal I", rar: "unreal" },
    { id: "av:nebelwal",     kind: "avatar", label: "Nebel-Wal",          cost: 3800,  val: "svg:nebelwal",     rank: "Unreal II", rar: "unreal" },
    { id: "av:donnervogel",  kind: "avatar", label: "Donnervogel",        cost: 4100,  val: "svg:donnervogel",  rank: "Unreal III", rar: "unreal" },
    { id: "av:sonnenloewe",  kind: "avatar", label: "Sonnenlöwe",         cost: 4500,  val: "svg:sonnenloewe",  rank: "Unreal Gold I", rar: "unreal" },
    { id: "av:athene",       kind: "avatar", label: "Gold-Athene",        cost: 4900,  val: "svg:athene",       rank: "Unreal Gold II", rar: "unreal" },
    { id: "av:goldkrake",    kind: "avatar", label: "Gold-Kraken",        cost: 5300,  val: "svg:goldkrake",    rank: "Unreal Gold III", rar: "unreal" },
    { id: "av:fenrir",       kind: "avatar", label: "Platin-Fenrir",      cost: 5800,  val: "svg:fenrir",       rank: "Unreal Platin I", rar: "unreal" },
    { id: "av:mondhase",     kind: "avatar", label: "Mond-Hase",          cost: 6300,  val: "svg:mondhase",     rank: "Unreal Platin II", rar: "unreal" },
    { id: "av:zeitschildi",  kind: "avatar", label: "Zeit-Schildkröte",   cost: 6800,  val: "svg:zeitschildi",  rank: "Unreal Platin III", rar: "unreal" },
    { id: "av:kristallhirsch", kind: "avatar", label: "Kristall-Hirsch",  cost: 7500,  val: "svg:kristallhirsch", rank: "Unreal Diamant I", rar: "unreal" },
    { id: "av:nebelpanther", kind: "avatar", label: "Galaxie-Panther",    cost: 8200,  val: "svg:nebelpanther", rank: "Unreal Diamant II", rar: "unreal" },
    { id: "av:qilin",        kind: "avatar", label: "Orakel-Qilin",       cost: 9000,  val: "svg:qilin",        rank: "Unreal Diamant III", rar: "unreal" },
    { id: "av:unreallama",   kind: "avatar", label: "Das echte Unreal",   cost: 12000, val: "svg:unreallama",   rank: "The real Unreal", rar: "unreal" },
    { id: "av:greif",       kind: "avatar", label: "Goldgreif",       cost: 2200, val: "svg:greif",    rank: "Elite II", rar: "legend" },
    { id: "av:kitsune",     kind: "avatar", label: "Geisterfuchs",    cost: 2400, val: "svg:kitsune",  rank: "Elite III", rar: "legend" },
    { id: "av:pegasus",     kind: "avatar", label: "Sternen-Pegasus", cost: 2600, val: "svg:pegasus",  rank: "Champion I", rar: "legend" },
    { id: "av:zyklop",      kind: "avatar", label: "Zyklop Zack",     cost: 2800, val: "svg:zyklop",   rank: "Champion II", rar: "legend" },
    { id: "av:sphinx",      kind: "avatar", label: "Sonnen-Sphinx",   cost: 3000, val: "svg:sphinx",   rank: "Champion III", rar: "legend" },
    { id: "av:golem",       kind: "avatar", label: "Lava-Golem",      cost: 3000, val: "svg:golem",    rank: "Champion III", rar: "legend" },
    { id: "av:fnrakete",   kind: "avatar", set: "fn", label: "Raketen-Lama",   cost: 700,  val: "svg:fnrakete",   rank: "Platin II", rar: "epic" },
    { id: "av:fngold",     kind: "avatar", set: "fn", label: "Goldkristall-Lama", cost: 2200, val: "svg:fngold",  rank: "Unreal Gold I", rar: "unreal" },
    { id: "av:fnunreal",   kind: "avatar", set: "fn", label: "Unreal-Kristall", cost: 2500, val: "svg:fnunreal",  rank: "Unreal I", rar: "unreal" },

    { id: "fr:eis",     kind: "frame", label: "Eiskristall-Rahmen", cost: 1500, val: "eis", reward: "eis" },
    { id: "fr:none",    kind: "frame", label: "Kein Rahmen", cost: 0,   val: "none" },
    { id: "fr:lichter",  kind: "frame", label: "Lichterketten-Rahmen", cost: 400, val: "lichter", pass: "Advent", rar: "legend" },
    { id: "fr:laub",     kind: "frame", label: "Herbstlaub-Rahmen", cost: 300, val: "laub", pass: "Herbst", rar: "legend" },
    { id: "fr:gitter",   kind: "frame", label: "Neon-Gitter-Rahmen", cost: 400, val: "gitter", pass: "Arcade", rar: "legend" },
    { id: "fr:gold",    kind: "frame", label: "Goldrahmen",  cost: 120, val: "gold" },
    { id: "fr:rainbow", kind: "frame", label: "Regenbogenrahmen", cost: 200, val: "rainbow" },
    { id: "fr:fire",    kind: "frame", label: "Flammenrahmen", cost: 350, val: "fire" },

    { id: "ti:none",    kind: "title", label: "Kein Titel",   cost: 0,   val: "" },
    { id: "ti:wort",    kind: "title", label: "Wortjäger",    cost: 90,  val: "Wortjäger" },
    { id: "ti:streber", kind: "title", label: "Streber",      cost: 90, val: "Streber" },
    { id: "ti:freund",  kind: "title", label: "Pummelfreund", cost: 120, val: "Pummelfreund" },
    { id: "ti:profi",   kind: "title", label: "Vokabelprofi", cost: 120, val: "Vokabelprofi" },
    { id: "ti:genie",   kind: "title", label: "Sprachgenie",  cost: 350, val: "Sprachgenie" },
    { id: "ti:champ",   kind: "title", label: "Champion der Wörter", cost: 500, val: "Champion der Wörter", rank: "Champion I" },
    /* Titel (Begrüßung auf der Startseite, v2.119) */
    { id: "ti:vninja",   kind: "title", label: "Vokabel-Ninja",        cost: 80,   val: "Vokabel-Ninja",        rar: "common" },
    { id: "ti:quassel",  kind: "title", label: "Quasselstrippe",       cost: 80,   val: "Quasselstrippe",       rar: "common" },
    { id: "ti:klug",     kind: "title", label: "Klugscheißer",         cost: 150,  val: "Klugscheißer",         rar: "rare" },
    { id: "ti:gladiator",kind: "title", label: "Grammatik-Gladiator",  cost: 220,  val: "Grammatik-Gladiator",  rar: "rare" },
    { id: "ti:blitz",    kind: "title", label: "Blitz-Brain",          cost: 200,  val: "Blitz-Brain",          rar: "rare" },
    { id: "ti:wolf",     kind: "title", label: "Wortwolf",             cost: 250,  val: "Wortwolf",             rar: "rare" },
    { id: "ti:sheriff",  kind: "title", label: "Satz-Sheriff",         cost: 220,  val: "Satz-Sheriff",         rar: "rare" },
    { id: "ti:boss",     kind: "title", label: "Boss-Bezwinger",       cost: 450,  val: "Boss-Bezwinger",       rar: "epic", rank: "Gold III" },
    { id: "ti:virtuose", kind: "title", label: "Vokabel-Virtuose",     cost: 450,  val: "Vokabel-Virtuose",     rar: "epic", rank: "Platin I" },
    { id: "ti:samurai",  kind: "title", label: "Sprach-Samurai",       cost: 500,  val: "Sprach-Samurai",       rar: "epic", rank: "Platin II" },
    { id: "ti:eroberer", kind: "title", label: "Englisch-Eroberer",    cost: 500,  val: "Englisch-Eroberer",    rar: "epic", rank: "Platin III" },
    { id: "ti:titan",    kind: "title", label: "Wörter-Titan",         cost: 1200, val: "Wörter-Titan",         rar: "legend", rank: "Diamant I" },
    { id: "ti:unbesiegbar", kind: "title", label: "Unbesiegbar",       cost: 1000, val: "Unbesiegbar",          rar: "legend", rank: "Diamant III" },
    { id: "ti:herrscher",kind: "title", label: "Herrscher der Vokabeln", cost: 1500, val: "Herrscher der Vokabeln", rar: "legend", rank: "Elite I" },
    { id: "ti:legende",  kind: "title", label: "Legende der Wörter",   cost: 1500, val: "Legende der Wörter",   rar: "unreal", rank: "Unreal I" },

    { id: "bg:none",   kind: "bg", label: "Schlicht", cost: 0,   val: "none" },
    { id: "bg:stars",  kind: "bg", label: "Sterne",   cost: 120, val: "stars" },
    { id: "bg:clouds", kind: "bg", label: "Wolken",   cost: 120, val: "clouds" },
    { id: "bg:space",  kind: "bg", label: "Weltall",  cost: 250, val: "space" },

    { id: "fx:none",     kind: "fx", label: "Keine Effekte", cost: 0,   val: "none" },
    { id: "fx:confetti", kind: "fx", label: "Konfetti",      cost: 90, val: "confetti" },
    { id: "fx:stars",    kind: "fx", label: "Sternenregen",  cost: 120, val: "stars" },
    { id: "fx:sparks",   kind: "fx", label: "Funken",        cost: 200, val: "sparks" },
    { id: "fx:schnee",  kind: "fx", label: "Schneefall",    cost: 200, val: "snow", bundle: "eis" },
    { id: "fx:firework", kind: "fx", label: "Feuerwerk",     cost: 350, val: "firework" },

    { id: "dn:wackler", kind: "dance", label: "Wackler",       cost: 0,   val: "wackler" },
    { id: "dn:huepfer", kind: "dance", label: "Hüpfer",        cost: 120, val: "huepfer" },
    { id: "dn:drehung", kind: "dance", label: "Drehung",       cost: 120, val: "drehung" },
    { id: "dn:roboter", kind: "dance", label: "Roboter",       cost: 200, val: "roboter" },
    { id: "dn:moonwalk", kind: "dance", label: "Moonwalk",     cost: 250, val: "moonwalk" },
    { id: "dn:eislauf", kind: "dance", label: "Eislauf",       cost: 350, val: "eislauf", bundle: "eis" },
    { id: "dn:sieg",    kind: "dance", label: "Epischer Sieg", cost: 500, val: "sieg", rank: "Silber I" },

    { id: "kt:muenchen",  kind: "kit", label: "München · Rot-Weiß",          cost: 50, val: "k-muenchen" },
    { id: "kt:barcelona", kind: "kit", label: "Barcelona · Blaugrana",       cost: 50, val: "k-barcelona" },
    { id: "kt:turin",     kind: "kit", label: "Turin · Schwarz-Weiß",        cost: 50, val: "k-turin" },
    { id: "kt:deutschland", kind: "kit", label: "Deutschland · Weiß",        cost: 50, val: "k-deutschland" },
    { id: "kt:argentinien", kind: "kit", label: "Argentinien · Himmelblau-Weiß", cost: 50, val: "k-argentinien" },
    { id: "kt:portugal",  kind: "kit", label: "Portugal · Rot-Grün",         cost: 50, val: "k-portugal" },
    { id: "of:natur",  kind: "outfit", label: "Natur pur",       cost: 0,   val: "natur" },
    { id: "of:shirt",  kind: "outfit", label: "T-Shirt",         cost: 60,  val: "shirt" },
    { id: "of:hoodie", kind: "outfit", label: "Hoodie",          cost: 90,  val: "hoodie" },
    { id: "of:trikot", kind: "outfit", label: "Fußball-Trikot",  cost: 120, val: "trikot" },
    { id: "of:held",   kind: "outfit", label: "Superheld mit Umhang", cost: 200, val: "held" },
    { id: "of:raum",   kind: "outfit", label: "Raumanzug",       cost: 200, val: "raum" },
    { id: "of:polar",   kind: "outfit", label: "Polarjacke",      cost: 350, val: "polar", bundle: "eis" },
    { id: "of:rock",   kind: "outfit", label: "Rockstar",        cost: 250, val: "rock" },
    { id: "of:kitty1", kind: "outfit", label: "Kitty-Schleife",      cost: 80,   val: "kitty1", rar: "common" },
    { id: "of:kitty2", kind: "outfit", label: "Kitty-Regenbogen",    cost: 200,  val: "kitty2", rar: "rare" },
    { id: "of:kitty3", kind: "outfit", label: "Kitty-Prinzessin",    cost: 400,  val: "kitty3", rar: "epic" },
    { id: "of:kitty4", kind: "outfit", label: "Kitty-Sternenzauber", cost: 1000, val: "kitty4", rar: "legend" },

    /* Verkleidungen (Drop 5, ab v2.118) */
    { id: "of:skater",   kind: "outfit", label: "Skater-Beanie",  cost: 100,  val: "skater",   rar: "common" },
    { id: "of:cowboy",   kind: "outfit", label: "Cowboy",         cost: 120,  val: "cowboy",   rar: "common" },
    { id: "of:ninja",    kind: "outfit", label: "Ninja",          cost: 250,  val: "ninja",    rar: "rare" },
    { id: "of:chef",     kind: "outfit", label: "Chefkoch",       cost: 250,  val: "chef",     rar: "rare" },
    { id: "of:pirat",    kind: "outfit", label: "Pirat",          cost: 450,  val: "pirat",    rar: "epic" },
    { id: "of:ritter",   kind: "outfit", label: "Ritter",         cost: 500,  val: "ritter",   rar: "epic" },
    { id: "of:zauberer", kind: "outfit", label: "Zauberer",       cost: 1000, val: "zauberer", rar: "legend" },
    { id: "of:koenig",   kind: "outfit", label: "Königsgewand",   cost: 1200, val: "koenig",   rar: "legend" },
    { id: "of:dj",       kind: "outfit", label: "Disco-DJ",       cost: 500,  val: "dj",       rar: "epic" },

    { id: "sn:none",  kind: "snd", label: "Stumm",     cost: 0,   val: "none" },
    { id: "sn:bell",  kind: "snd", label: "Glöckchen", cost: 90,  val: "bell" },
    { id: "sn:arcade", kind: "snd", label: "Arcade",   cost: 120, val: "arcade" },
    { id: "sn:harp",  kind: "snd", label: "Harfe",     cost: 200, val: "harp" },

    { id: "th:paper", kind: "theme", label: "Papier", cost: 0,  val: "paper" },
    { id: "th:mint",  kind: "theme", label: "Minze",  cost: 90,  val: "mint" },
    { id: "th:plum",  kind: "theme", label: "Pflaume",cost: 90,  val: "plum" },
    { id: "th:amber", kind: "theme", label: "Amber",  cost: 120, val: "amber" },

    /* ---- Drops (neue Artikel mit Wochenplan in SHOP_WEEK, ab v2.116) ---- */
    /* Drop 1 · Cyber (Woche 0) */
    { id: "av:cyberfuchs", kind: "avatar", label: "Cyber-Fuchs",  cost: 800, val: "svg:cyberfuchs", rank: "Platin II", rar: "epic" },
    { id: "fr:neon",       kind: "frame",  label: "Neon-Rahmen",  cost: 450, val: "neon",  rar: "epic" },
    { id: "fx:pixel",      kind: "fx",     label: "Pixelregen",   cost: 250, val: "pixel", rar: "rare" },
    { id: "ti:pixel",      kind: "title",  label: "Pixelprofi",   cost: 250, val: "Pixelprofi", rar: "rare" },
    /* Drop 2 · Ahoi (Woche 1) */
    { id: "av:pirat",      kind: "avatar", label: "Piraten-Papagei", cost: 350, val: "svg:pirat", rank: "Gold III", rar: "rare" },
    { id: "fr:pirat",      kind: "frame",  label: "Piratenrahmen",   cost: 250, val: "pirat", rar: "rare" },
    { id: "fx:gold",       kind: "fx",     label: "Goldregen",       cost: 400, val: "gold",  rar: "epic" },
    { id: "ti:schatz",     kind: "title",  label: "Schatzjäger",     cost: 200, val: "Schatzjäger", rar: "rare" },
    /* Drop 3 · Zauber (Woche 2) */
    { id: "av:zauber",     kind: "avatar", label: "Zauber-Eule",     cost: 2000, val: "svg:zauber", rank: "Diamant II", rar: "legend" },
    { id: "fr:sterne",     kind: "frame",  label: "Sternenstaub-Rahmen", cost: 900, val: "sterne", rar: "legend" },
    { id: "fx:magie",      kind: "fx",     label: "Zauberfunken",    cost: 400, val: "magie", rar: "epic" },
    { id: "ti:zauber",     kind: "title",  label: "Wortzauberer",    cost: 500, val: "Wortzauberer", rar: "epic" },
    /* Drop 4 · Eis-Gipfel (Woche 3) */
    { id: "av:yeti",       kind: "avatar", label: "Yeti",            cost: 850, val: "svg:yeti", rank: "Platin III", rar: "epic" },
    { id: "fr:kristall",   kind: "frame",  label: "Eiskristall-Rahmen", cost: 500, val: "kristall", rar: "epic" },
    { id: "ti:eis",        kind: "title",  label: "Eisbrecher",      cost: 250, val: "Eisbrecher", rar: "rare" },
    /* Drachenhort-Pass (v2.199): alles nur über den Pass; Aurex und sein Sticker bleiben für immer Pass-exklusiv (excl) */
    { id: "av:funkendrache", kind: "avatar", label: "Funken-Drache",       cost: 600,  val: "svg:funkendrache", pass: "Drachenhort", rar: "rare" },
    { id: "av:hortdrache",   kind: "avatar", label: "Hortwächter-Drache",  cost: 1200, val: "svg:hortdrache",   pass: "Drachenhort", rar: "epic" },
    { id: "av:aurex",        kind: "avatar", label: "Aurex, der Weltendrache", cost: 4000, val: "svg:aurex",    pass: "Drachenhort", rar: "legend", excl: true },
    { id: "fr:glut",         kind: "frame",  label: "Glut-Rahmen",         cost: 200,  val: "glut",  pass: "Drachenhort", rar: "common" },
    { id: "fr:drachenschuppen", kind: "frame", label: "Drachenschuppen-Rahmen", cost: 900, val: "drachenschuppen", pass: "Drachenhort", rar: "legend" },
    { id: "fx:funkenregen",  kind: "fx",     label: "Funkenregen",         cost: 800,  val: "funken", pass: "Drachenhort", rar: "legend" },
    { id: "dn:feuerwirbel",  kind: "dance",  label: "Feuerwirbel",         cost: 700,  val: "feuerwirbel", pass: "Drachenhort", rar: "epic" }
  ];
  /* Sticker: jede Figur gibt es zusätzlich als Aufkleber (fester Preis je Stufe, nicht mehr gratis zur Figur), die man auf Startseite und Profil klebt */
  var STICKER_PRICE = { common: 120, rare: 300, epic: 700, legend: 1600, unreal: 3500 };
  SHOP = SHOP.concat(SHOP.filter(function (a) { return a.kind === "avatar"; }).map(function (a) {
    var ra = rarityOf(a);
    return { id: "st:" + a.id.slice(3), kind: "sticker", set: a.set, label: a.label + "-Sticker", cost: a.cost ? STICKER_PRICE[ra] : 0, val: a.val, rank: a.rank, rar: ra, pass: a.excl ? a.pass : undefined };
  }));

  /* ---------- Preise, Sets, Belohnungen ---------- */
  /* Preise bis Version 2.29 (für die einmalige Gutschrift, wenn etwas günstiger wurde) */
  var OLD_PRICES = {"av:🦊": 0, "av:🐼": 40, "av:🐢": 50, "av:🦉": 60, "av:🐙": 80, "av:🦕": 120, "av:🦈": 160, "av:🦄": 220, "av:pbaer": 150, "av:phase": 180, "av:pkatze": 200, "av:pummel": 250, "av:pdrache": 300, "av:clombo": 300, "av:pphoenix": 600, "av:pgold": 800, "av:pregen": 1200, "av:pgalaxie": 2000, "av:fnhuhn": 150, "av:fnschwein": 200, "av:fnfrosch": 200, "av:fnwolf": 250, "av:fnraptor": 300, "av:fnllama": 350, "av:fnelite": 800, "av:fnchamp": 1200, "av:fnkristall": 1500, "av:fnunreal": 2500, "fr:none": 0, "fr:gold": 120, "fr:rainbow": 220, "fr:fire": 300, "ti:none": 0, "ti:wort": 80, "ti:streber": 100, "ti:freund": 120, "ti:profi": 150, "ti:genie": 300, "ti:champ": 500, "bg:none": 0, "bg:stars": 150, "bg:clouds": 150, "bg:space": 250, "fx:none": 0, "fx:confetti": 100, "fx:stars": 150, "fx:sparks": 200, "fx:firework": 300, "dn:wackler": 0, "dn:huepfer": 120, "dn:drehung": 150, "dn:roboter": 200, "dn:moonwalk": 250, "dn:sieg": 400, "of:natur": 0, "of:shirt": 60, "of:hoodie": 90, "of:trikot": 110, "of:held": 160, "of:raum": 220, "of:rock": 260, "sn:none": 0, "sn:bell": 80, "sn:arcade": 120, "sn:harp": 160, "th:paper": 0, "th:mint": 90, "th:plum": 90, "th:amber": 140};
  /* Sets: Wer alle Teile hat, bekommt die Belohnung geschenkt */
  var SETS = [{ id: "eis", name: "Eis-Set", icon: "❄️", fig: "svg:eisbaer", items: ["av:eisbaer", "of:polar", "dn:eislauf", "fx:schnee"], reward: "fr:eis" }];
  SHOP.forEach(function (x) { if (x.id === "st:clombo") x.cost = 300; });
  /* Ungetüme (v2.211): 30 Tiere in 6 Elementen (je 5) + das Ur-Ungetüm. [id, Name, Emoji, Element]; Reihenfolge = Reihenfolge im Tages-Raid (nur anhängen!). Sticker nur kaufbar, wenn das Tier besiegt ist (`den`). */
  var ELEMENTS = [{ k: "feuer", n: "Feuer", ic: "🔥", area: "Vulkankamm", c: "#c2410c" }, { k: "wasser", n: "Wasser", ic: "🌊", area: "Tiefsee", c: "#1d6fb8" }, { k: "erde", n: "Erde", ic: "🌿", area: "Sumpf & Fels", c: "#3f7d2e" },
    { k: "luft", n: "Luft", ic: "💨", area: "Felsgipfel", c: "#7a8cc0" }, { k: "schatten", n: "Schatten", ic: "🌑", area: "Schattenwald", c: "#5b3a8c" }, { k: "eis", n: "Eis", ic: "❄️", area: "Eishöhle", c: "#3aa9c9" }];
  var MONSTERS = [["weltenschlange", "Weltenschlange", "🐍", "erde"], ["nebelhydra", "Nebelhydra", "🐙", "wasser"], ["aschewyrm", "Aschewyrm", "🪱", "feuer"], ["sturmleviathan", "Sturmleviathan", "🐋", "luft"], ["kristalldrache", "Kristalldrache", "🐲", "eis"], ["schattenbasilisk", "Schattenbasilisk", "🦎", "schatten"],
    ["magmarex", "Magmarex", "🦖", "feuer"], ["tiefenhai", "Tiefenhai", "🦈", "wasser"], ["sumpfkoloss", "Sumpfkoloss", "🦕", "erde"], ["sturmadler", "Sturmadler", "🦅", "luft"], ["schattenspinne", "Schattenspinne", "🕷️", "schatten"], ["frostbaer", "Frostbär", "🐻‍❄️", "eis"],
    ["glutskorpion", "Glutskorpion", "🦂", "feuer"], ["kraken", "Kraken", "🦑", "wasser"], ["eberkoenig", "Eberkönig", "🐗", "erde"], ["donnereule", "Donnereule", "🦉", "luft"], ["nachtschwinge", "Nachtschwinge", "🦇", "schatten"], ["eismammut", "Eismammut", "🦣", "eis"],
    ["hoellenoni", "Höllenoni", "👹", "feuer"], ["flusskaiman", "Flusskaiman", "🐊", "wasser"], ["felshorn", "Felshorn", "🦏", "erde"], ["wirbelmuecke", "Wirbelmücke", "🦟", "luft"], ["mondwolf", "Mondwolf", "🐺", "schatten"], ["gletschertroll", "Gletschertroll", "🧌", "eis"],
    ["hoellenhund", "Höllenhund", "🐕", "feuer"], ["brandungskrabbe", "Brandungskrabbe", "🦀", "wasser"], ["titanaffe", "Titanaffe", "🦍", "erde"], ["windfalter", "Windfalter", "🦋", "luft"], ["voidalien", "Void-Alien", "👾", "schatten"], ["packeisrobbe", "Packeisrobbe", "🦭", "eis"],
    ["urungetuem", "Ur-Ungetüm", "🐉", ""]];
  MONSTERS.forEach(function (m) { SHOP.push({ id: "st:" + m[0], kind: "sticker", label: m[1] + "-Sticker", cost: m[0] === "urungetuem" ? 6000 : 3000, val: "emo:" + m[2], rar: "legend", den: m[1] }); });
  /* Rang-Figuren (v2.108): 12 Stufen mit je 1 Figur zur Wahl (gewöhnlich 3, selten 3, episch 3, legendär 3). Die gewählte Figur (ohne Sticker, der wird gekauft) wird
     geschenkt, die andere der Stufe ist ab diesem Rang im Shop kaufbar. Pass-Figuren bleiben nur über den Pass erlernbar. */
  var RANK_SLOTS = {
    "Bronze II": ["av:🐼", "av:🐢"],        "Silber I": ["av:🦉", "av:🐙"],         "Silber III": ["av:🦕", "av:pbaer"],
    "Gold I": ["av:🦈", "av:🦄"],           "Gold II": ["av:phase", "av:pkatze"],   "Gold III": ["av:pummel", "av:fnllama"],
    "Platin I": ["av:pphoenix", "av:kitty3"], "Platin II": ["av:fnrakete", "av:gepard"], "Platin III": ["av:pgold"],
    /* ab Diamant I: alles legendär, nichts wird geschenkt, der Rang schaltet die Figuren nur im Shop frei (Kauf) */
    "Diamant I": ["av:blitzwolf", "av:pregen"], "Diamant II": ["av:sdrache", "av:ninja"], "Diamant III": ["av:flamingo", "av:faultier"],
    "Elite I": ["av:fnelite", "av:pgalaxie"], "Elite II": ["av:greif"], "Elite III": ["av:kitsune"], "Champion I": ["av:fnchamp", "av:pegasus"], "Champion II": ["av:zyklop", "av:fnkristall"], "Champion III": ["av:sphinx", "av:golem"], "Unreal I": ["av:kitty4", "av:prisma", "av:fnunreal"], "Unreal II": ["av:nebelwal"], "Unreal III": ["av:donnervogel"], "Unreal Gold I": ["av:fngold", "av:sonnenloewe"], "Unreal Gold II": ["av:athene"], "Unreal Gold III": ["av:goldkrake"], "Unreal Platin I": ["av:fenrir"], "Unreal Platin II": ["av:mondhase"], "Unreal Platin III": ["av:zeitschildi"], "Unreal Diamant I": ["av:kristallhirsch"], "Unreal Diamant II": ["av:nebelpanther"], "Unreal Diamant III": ["av:qilin"], "The real Unreal": ["av:unreallama"]
  };
  var SHOP_ONLY_FROM = "Diamant I";   // ab diesem Rang keine Figurenwahl mehr
  function rankPickable(rn) {
    var ids = RANK_SLOTS[rn]; if (!ids || ids.length < 2) return false;
    var a = -1, b = -1; RANKS.forEach(function (r, k) { if (r.n === rn) a = k; if (r.n === SHOP_ONLY_FROM) b = k; });
    return a >= 0 && a < b;
  }

  (function () {
    var at = {};
    Object.keys(RANK_SLOTS).forEach(function (rn) { RANK_SLOTS[rn].forEach(function (id) { at[id] = rn; }); });
    SHOP.forEach(function (x) {
      if (x.kind !== "avatar" && x.kind !== "sticker") return;
      var rn = at["av:" + x.id.slice(3)]; if (rn) x.rank = rn;
    });
  })();
  /* Was zu einem Outfit gehört (v2.183): steht im Laden, in der Umkleide und in der Sammlung; die Zeichnungen dazu liegen in stilb.js (A.outfit) */
  var OUTFIT_PARTS = { natur: "ohne Kleidung, nur deine Figur", shirt: "T-Shirt mit Blitz-Aufdruck", hoodie: "Hoodie mit Kapuze, Kordeln und Bauchtasche", trikot: "Trikot mit Nummer 7 und Stirnband",
    held: "Heldenanzug, roter Umhang, Kragen und Stern-Emblem", raum: "Raumanzug, Helm mit Visier, Rucksack mit Antenne und Bedienfeld", polar: "Polarjacke mit Fellkapuze, Fellkragen und Schneeflocke", rock: "Rockstar-Jacke, Irokese, Gurt und E-Gitarre",
    kitty1: "Jacke und rote Schleife", kitty2: "Jacke, Sternen-Haarband, Regenbogen-Pony und Schleife", kitty3: "Jacke, Regenbogen-Haarband mit Kristall, Schleife, Sterne und Feenflügel", kitty4: "Goldjacke, Sternen-Diadem, Schleife, Sterne und goldene Flügel",
    skater: "Jacke und Beanie mit Bommel", cowboy: "Weste und Cowboyhut mit Stern", ninja: "Ninja-Anzug und Stirnband mit Metallplatte", chef: "Kochjacke und Kochmütze", pirat: "Piratenjacke und Piratenhut mit Totenkopf", ritter: "Rüstung und Helm mit Federbusch",
    dj: "DJ-Jacke und Kopfhörer", zauberer: "Robe, Zauberhut mit Sternen und Umhang", koenig: "Königsgewand, Krone und Hermelin-Umhang" };
  SHOP.forEach(function (x) { if (x.kind === "outfit") x.parts = OUTFIT_PARTS[x.val] || ""; else if (x.kind === "kit") x.parts = "Trikot in Vereins- oder Landesfarben, Nummer 7 und Stirnband"; });
  /* Zubehör (acc.js): einmal kaufen, jeder Figur einzeln anziehen. [Wert, Platz, Name, Preis]; Platz: head | face | ears | neck | legs (Beine, über Beinen und Schuhen der ganzen Figur) | gear (steht hinter der Figur) */
  var ACC_SLOTS = [["head", "Kopf"], ["face", "Gesicht"], ["ears", "Ohren"], ["neck", "Hals"], ["legs", "Beine"], ["gear", "Dabei"]];
  var ACC = [["beanie", "head", "Wintermütze", 60], ["party", "head", "Partyhut", 50], ["zylinder", "head", "Zylinder", 120], ["prop", "head", "Propeller-Kappe", 90], ["cap", "head", "Basecap", 50], ["stroh", "head", "Strohhut", 45], ["blumen", "head", "Blumenkranz", 45], ["heiligen", "head", "Heiligenschein", 80], ["hasen", "head", "Hasenohren", 70], ["teufel", "head", "Teufelshörner", 60], ["eishut", "head", "Eis-Hut", 90], ["pizza", "head", "Pizza-Hut", 80], ["krone", "head", "Goldkrone", 150],
    ["sonne", "face", "Sonnenbrille", 40], ["nerd", "face", "Nerd-Brille", 40], ["mono", "face", "Monokel", 70], ["brille3d", "face", "3D-Brille", 50], ["herz", "face", "Herzbrille", 60], ["schnurr", "face", "Schnurrbart", 30], ["clown", "face", "Clown-Nase", 25], ["ski", "face", "Skibrille", 70],
    ["kopf", "ears", "Kopfhörer", 80], ["waerme", "ears", "Ohrenwärmer", 45], ["ohrring", "ears", "Ohrringe", 35],
    ["schal", "neck", "Schal", 50], ["fliege", "neck", "Fliege", 35], ["kette", "neck", "Goldkette", 90], ["tuch", "neck", "Halstuch", 35], ["medaille", "neck", "Medaille", 60], ["bosskette", "neck", "Boss-Kette ($)", 150], ["mkette", "neck", "Fette Goldkette mit M", 150],
    ["skate", "gear", "Skateboard", 70], ["surf", "gear", "Surfbrett", 100], ["gitarre", "gear", "Gitarre", 150],
    ["nikolaus", "head", "Nikolaus-Mütze", 70], ["xschal", "neck", "Weihnachts-Schal", 50], ["geweih", "ears", "Rentier-Geweih", 100], ["schlitten", "gear", "Schlitten", 150], ["socken", "legs", "Weihnachtssocken", 60],
    ["gummistiefel", "legs", "Gummistiefel", 60], ["schirm", "gear", "Regenschirm", 70], ["herbstschal", "neck", "Herbstschal", 50], ["strickmuetze", "head", "Strickmütze", 70], ["laterne", "gear", "Laterne", 80],
    ["pixelbrille", "face", "Pixel-Brille", 90], ["joystick", "gear", "Joystick", 120]];
  /* v2.210: 40 weitere Zubehör-Teile (je 10 pro Stufe, Zeichnungen in acc2.js) */
  ACC = ACC.concat([
    ["tarn", "face", "Banditenmaske", 40],
    ["pflaster", "face", "Pflaster", 30],
    ["stirnband", "head", "Stirnband", 35],
    ["kaugummi", "face", "Kaugummiblase", 35],
    ["buds", "ears", "Ohrstöpsel", 40],
    ["lolli", "face", "Lolli", 35],
    ["lanyard", "neck", "Schlüsselband", 40],
    ["flipflop", "legs", "Flip-Flops", 35],
    ["piratentuch", "head", "Piratenkopftuch", 40],
    ["glitzer", "face", "Glitzersterne", 30],
    ["taucher", "face", "Taucherbrille", 60],
    ["cowboy", "head", "Cowboyhut", 65],
    ["koch", "head", "Kochmütze", 55],
    ["mikro", "ears", "Headset", 70],
    ["kamera", "neck", "Fotokamera", 65],
    ["rucksack", "gear", "Rucksack", 60],
    ["sneaker", "legs", "Neon-Sneaker", 55],
    ["taschenlampe", "gear", "Taschenlampe", 50],
    ["ballon", "gear", "Luftballons", 70],
    ["augenklappe", "face", "Augenklappe", 45],
    ["vr", "face", "VR-Brille", 95],
    ["ritter", "head", "Ritterhelm", 100],
    ["zauberhut", "head", "Zauberhut", 90],
    ["dj", "ears", "DJ-Kopfhörer", 95],
    ["jetpack", "gear", "Jetpack", 100],
    ["drohne", "gear", "Drohne", 90],
    ["cape", "neck", "Heldencape", 85],
    ["raketenschuh", "legs", "Raketenschuhe", 95],
    ["raumhelm", "head", "Raumhelm", 100],
    ["ninja", "face", "Ninja-Maske", 80],
    ["eiskrone", "head", "Eiskrone", 160],
    ["drachenflug", "gear", "Drachenflügel", 180],
    ["cyberauge", "face", "Cyber-Visier", 120],
    ["flammenhaar", "head", "Flammenhaar", 130],
    ["hoverboard", "gear", "Hoverboard", 150],
    ["diamant", "neck", "Diamant-Kette", 200],
    ["engel", "gear", "Engelsflügel", 140],
    ["laser", "face", "Laseraugen", 110],
    ["schwebeschuh", "legs", "Schwebeschuhe", 120],
    ["diadem", "head", "Diadem", 125]
  ]);
  SHOP = SHOP.concat(ACC.map(function (a) { return { id: "ac:" + a[0], kind: "acc", slot: a[1], label: a[2], cost: a[3], val: a[0], rar: a[3] <= 40 ? "common" : a[3] <= 70 ? "rare" : a[3] <= 100 ? "epic" : "legend" }; }));
  SHOP.forEach(function (x) { if (x.id === "ac:nikolaus" || x.id === "ac:xschal" || x.id === "ac:geweih" || x.id === "ac:schlitten") x.pass = "Advent"; if (x.id === "ac:strickmuetze" || x.id === "ac:laterne") x.pass = "Herbst"; if (x.id === "ac:pixelbrille" || x.id === "ac:joystick") x.pass = "Arcade"; });   // nur im Wichtel-Kalender (v2.160)
  /* v2.154: Unreal-Preise halbiert (alter Preis in `was`, für die einmalige Gutschrift in priceMigrate) */
  SHOP.forEach(function (x) { if (x.rar === "unreal" && x.cost > 0 && !x.reward && !x.pass) { x.was = x.cost; x.cost = Math.max(5, Math.round(x.cost / 2 / 5) * 5); } });
  /* Englische Namen aller Gegenstände (Gadget: nebenbei Vokabeln lernen). Sticker = Name der Figur + " sticker". */
  var EN = {
    "av:🦊": "Fox", "av:🐼": "Panda", "av:🐢": "Turtle", "av:🦉": "Owl", "av:🐙": "Octopus", "av:🦕": "Dino", "av:🦈": "Shark", "av:🦄": "Unicorn", "av:eisbaer": "Polar bear", "av:eispingu": "Ice penguin", "av:eisrobbe": "Ice seal", "av:eiskoenig": "Ice king",
    "av:pbaer": "Chubby bear", "av:phase": "Chubby bunny", "av:pkatze": "Chubby cat", "av:pummel": "Chubby unicorn", "av:pdrache": "Chubby dragon", "av:clombo": "Clombo", "av:pphoenix": "Chubby phoenix", "av:pgold": "Golden chubby", "av:pregen": "Rainbow chubby", "av:pgalaxie": "Galaxy chubby",
    "av:blitzwolf": "Lightning wolf", "av:ninja": "Night shadow", "av:flamingo": "Disco flamingo", "av:faultier": "Donut sloth", "av:sdrache": "Star dragon", "av:kitty1": "Kitty Bow", "av:kitty2": "Kitty Rainbow", "av:kitty3": "Kitty Princess", "av:kitty4": "Kitty Star Magic",
    "av:fnhuhn": "Chicken", "av:fnschwein": "Wild boar", "av:fnfrosch": "Frog", "av:fnwolf": "Wolf", "av:fnraptor": "Raptor", "av:fnllama": "Loot llama", "av:fnelite": "Elite crystal", "av:fnchamp": "Champion crystal", "av:fnkristall": "Crystal llama", "av:fnrakete": "Rocket llama", "av:fngold": "Gold crystal llama", "av:fnunreal": "Unreal crystal",
    "av:gepard": "Turbo cheetah", "av:cyberfuchs": "Cyber fox", "av:pirat": "Pirate parrot", "av:zauber": "Magic owl", "av:yeti": "Yeti", "av:greif": "Golden griffin", "av:kitsune": "Spirit fox", "av:pegasus": "Star Pegasus", "av:zyklop": "Cyclops Zack", "av:sphinx": "Sun sphinx", "av:golem": "Lava golem",
    "av:prisma": "Prism dragon", "av:nebelwal": "Mist whale", "av:donnervogel": "Thunderbird", "av:sonnenloewe": "Sun lion", "av:athene": "Golden Athena", "av:goldkrake": "Golden kraken", "av:fenrir": "Platinum Fenrir", "av:mondhase": "Moon rabbit", "av:zeitschildi": "Time turtle", "av:kristallhirsch": "Crystal stag", "av:nebelpanther": "Galaxy panther", "av:qilin": "Oracle qilin", "av:unreallama": "The real Unreal",
    "fr:eis": "Ice crystal frame", "fr:none": "No frame", "fr:gold": "Gold frame", "fr:rainbow": "Rainbow frame", "fr:fire": "Flame frame", "fr:neon": "Neon frame", "fr:pirat": "Pirate frame", "fr:sterne": "Stardust frame", "fr:kristall": "Ice crystal frame",
    "ti:none": "No title", "ti:wort": "Word hunter", "ti:streber": "Straight-A student", "ti:freund": "Chubby friend", "ti:profi": "Vocab pro", "ti:genie": "Language genius", "ti:champ": "Word champion", "ti:vninja": "Vocab ninja", "ti:quassel": "Chatterbox", "ti:klug": "Smarty-pants", "ti:gladiator": "Grammar gladiator", "ti:blitz": "Lightning brain", "ti:wolf": "Word wolf", "ti:sheriff": "Sentence sheriff", "ti:boss": "Boss beater", "ti:virtuose": "Vocab virtuoso", "ti:samurai": "Language samurai", "ti:eroberer": "English conqueror", "ti:titan": "Word titan", "ti:unbesiegbar": "Unbeatable", "ti:herrscher": "Ruler of vocabulary", "ti:legende": "Legend of words", "ti:pixel": "Pixel pro", "ti:schatz": "Treasure hunter", "ti:zauber": "Word wizard", "ti:eis": "Icebreaker",
    "bg:none": "Plain", "bg:stars": "Stars", "bg:clouds": "Clouds", "bg:space": "Outer space",
    "av:funkendrache": "Spark dragon", "av:hortdrache": "Hoard guardian dragon", "av:aurex": "Aurex, the world dragon", "ac:tarn": "Bandit mask", "ac:pflaster": "Plaster", "ac:stirnband": "Headband", "ac:kaugummi": "Bubble gum", "ac:buds": "Earbuds", "ac:lolli": "Lollipop", "ac:lanyard": "Lanyard", "ac:flipflop": "Flip-flops", "ac:piratentuch": "Pirate bandana", "ac:glitzer": "Glitter stars", "ac:taucher": "Diving mask", "ac:cowboy": "Cowboy hat", "ac:koch": "Chef hat", "ac:mikro": "Headset", "ac:kamera": "Camera", "ac:rucksack": "Backpack", "ac:sneaker": "Neon sneakers", "ac:taschenlampe": "Flashlight", "ac:ballon": "Balloons", "ac:augenklappe": "Eye patch", "ac:vr": "VR headset", "ac:ritter": "Knight helmet", "ac:zauberhut": "Wizard hat", "ac:dj": "DJ headphones", "ac:jetpack": "Jetpack", "ac:drohne": "Drone", "ac:cape": "Hero cape", "ac:raketenschuh": "Rocket shoes", "ac:raumhelm": "Space helmet", "ac:ninja": "Ninja mask", "ac:eiskrone": "Ice crown", "ac:drachenflug": "Dragon wings", "ac:cyberauge": "Cyber visor", "ac:flammenhaar": "Flame hair", "ac:hoverboard": "Hoverboard", "ac:diamant": "Diamond necklace", "ac:engel": "Angel wings", "ac:laser": "Laser eyes", "ac:schwebeschuh": "Hover shoes", "ac:diadem": "Tiara", "fr:glut": "Ember frame", "fr:drachenschuppen": "Dragon scale frame", "fx:funkenregen": "Spark rain", "dn:feuerwirbel": "Fire whirl",
    "fx:none": "No effects", "fx:confetti": "Confetti", "fx:stars": "Star rain", "fx:sparks": "Sparks", "fx:schnee": "Snowfall", "fx:firework": "Fireworks", "fx:pixel": "Pixel rain", "fx:gold": "Gold rain", "fx:magie": "Magic sparks",
    "dn:wackler": "Wiggler", "dn:huepfer": "Hopper", "dn:drehung": "Spin", "dn:roboter": "Robot", "dn:moonwalk": "Moonwalk", "dn:eislauf": "Ice skating", "dn:sieg": "Epic victory",
    "kt:muenchen": "Munich · red and white", "kt:barcelona": "Barcelona · blue and red", "kt:turin": "Turin · black and white", "kt:deutschland": "Germany · white", "kt:argentinien": "Argentina · sky blue and white", "kt:portugal": "Portugal · red and green",
    "of:natur": "Natural", "of:shirt": "T-shirt", "of:hoodie": "Hoodie", "of:trikot": "Football jersey", "of:held": "Superhero with cape", "of:raum": "Space suit", "of:polar": "Polar jacket", "of:rock": "Rock star", "of:kitty1": "Kitty bow", "of:kitty2": "Kitty rainbow", "of:kitty3": "Kitty princess", "of:kitty4": "Kitty star magic", "of:skater": "Skater beanie", "of:cowboy": "Cowboy", "of:ninja": "Ninja", "of:chef": "Chef", "of:pirat": "Pirate", "of:ritter": "Knight", "of:zauberer": "Wizard", "of:koenig": "Royal robe", "of:dj": "Disco DJ",
    "sn:none": "Mute", "sn:bell": "Little bell", "sn:arcade": "Arcade", "sn:harp": "Harp", "th:paper": "Paper", "th:mint": "Mint", "th:plum": "Plum", "th:amber": "Amber",
    "ac:beanie": "Winter hat", "ac:party": "Party hat", "ac:zylinder": "Top hat", "ac:prop": "Propeller cap", "ac:cap": "Baseball cap", "ac:stroh": "Straw hat", "ac:blumen": "Flower crown", "ac:heiligen": "Halo", "ac:hasen": "Bunny ears", "ac:teufel": "Devil horns", "ac:eishut": "Ice-cream hat", "ac:pizza": "Pizza hat", "ac:krone": "Gold crown",
    "ac:sonne": "Sunglasses", "ac:nerd": "Nerd glasses", "ac:mono": "Monocle", "ac:brille3d": "3D glasses", "ac:herz": "Heart glasses", "ac:schnurr": "Moustache", "ac:clown": "Clown nose", "ac:ski": "Ski goggles",
    "ac:kopf": "Headphones", "ac:gummistiefel": "Rubber boots", "ac:schirm": "Umbrella", "ac:herbstschal": "Autumn scarf", "ac:strickmuetze": "Knitted hat", "ac:laterne": "Lantern", "fr:laub": "Autumn leaves frame", "ac:pixelbrille": "Pixel glasses", "ac:joystick": "Joystick", "fr:gitter": "Neon grid frame", "ac:waerme": "Earmuffs", "ac:ohrring": "Earrings", "ac:schal": "Scarf", "ac:fliege": "Bow tie", "ac:kette": "Gold chain", "ac:tuch": "Neckerchief", "ac:medaille": "Medal", "ac:bosskette": "Boss chain ($)", "ac:mkette": "Fat gold chain with M", "ac:skate": "Skateboard", "ac:surf": "Surfboard", "ac:gitarre": "Guitar", "ac:socken": "Christmas socks"
  };
  function enName(it) { if (!it) return ""; if (it.kind === "sticker") { var b = EN["av:" + it.id.slice(3)]; return b ? b + " sticker" : ""; } return EN[it.id] || ""; }
  var MAX_STICKERS = 10;
  /* Sticker-Plätze auf dem Profil: der erste ist gratis, die weiteren werden nacheinander freigeschaltet */
  var STICKER_SLOT_COST = [0, 150, 150, 300, 300, 300, 750, 750, 750, 1000];   // Preis für Platz n+1 (Platz 1 ist gratis)
  var PROFILE_KEY = { avatar: "avatar", frame: "frame", title: "title", bg: "bg", fx: "fx", snd: "snd", theme: "theme", dance: "dance", outfit: "outfit", kit: "outfit" };

  var BADGES = [
    { id: "start",   n: "Erster Schritt",  d: "Die erste Übung abgeschlossen." },
    { id: "w50",     n: "50 Wörter",       d: "50 Vokabeln schon einmal geübt." },
    { id: "w150",    n: "150 Wörter",      d: "150 Vokabeln schon einmal geübt." },
    { id: "m25",     n: "25 gemeistert",   d: "25 Wörter sitzen langfristig." },
    { id: "m100",    n: "100 gemeistert",  d: "100 Wörter sitzen langfristig." },
    { id: "streak7", n: "Eine Woche",      d: "7 Tage hintereinander geübt." },
    { id: "streak30",n: "Ein Monat",       d: "30 Tage hintereinander geübt." },
    { id: "clean",   n: "Fehlerfrei",      d: "Eine Runde ohne einen Fehler." },
    { id: "chain15", n: "15er-Serie",      d: "15 richtige Antworten in Folge." },
    { id: "box0",    n: "Kartei leer",     d: "Die Fehlerkartei einmal leer geräumt." },
    { id: "unit1",   n: "Einheit fertig",  d: "Alle Wörter einer Einheit gemeistert." },
    { id: "early",   n: "Dranbleiber",     d: "An 5 verschiedenen Tagen geübt." },
    { id: "sent20",  n: "Satzbauer",       d: "20 Sätze richtig zusammengesetzt." },
    { id: "sent75",  n: "Satzprofi",       d: "75 Sätze richtig zusammengesetzt." },
    { id: "arena1",  n: "Arena betreten",  d: "Eine Runde in der Arena gespielt." },
    { id: "combo15", n: "Serientäter",     d: "15 Treffer am Stück in der Arena." },
    { id: "wichtel", n: "Wichtel-Meister", d: "Alle 24 Türchen im Wichtel-Kalender geöffnet." }
  ];

  /* ---------- Hilfsfunktionen ---------- */
  /* Kalendertag in der Ortszeit des Geräts: Missionen, Tagesziel und Serie wechseln um Mitternacht, nicht um 1 oder 2 Uhr nachts */
  function today(d) {
    d = d || new Date();
    var m = d.getMonth() + 1, t = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (t < 10 ? "0" : "") + t;
  }
  function dayDiff(a, b) { return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86400000); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- Wortkatalog ---------- */
  var units = [], words = [], byId = {}, sentences = [];
  function trackOf(u) { return u.track || (u.k === 0 ? "eigen" : "schule"); }
  function buildCatalogue(state) {
    units = (global.VOCAB_UNITS || []).slice();
    var cfg = state && state.settings;   // einmalig: Schulstoff (Headlight 2) ist die Voreinstellung, die Klassen kommen optional dazu
    if (cfg && !cfg.musicOff) { cfg.musicOff = 1; cfg.seasonSound = false; }   // einmalig (2.170): Hintergrundmusik ist Standard aus, auch bei Profilen, die sie früher einmal eingeschaltet hatten
    if (cfg && (cfg.hl2 || 0) < 2) { cfg.hl2 = 2; cfg.klassen = ["Headlight 2"]; }
    /* Einmalig mit dem neuen Sticker-System (Version 2.17): alle aufgeklebten Sticker abnehmen, ein Platz frei. Gekaufte Sticker bleiben im Besitz. */
    if (state && state.profile && !state.profile.stickerReset) { state.profile.stickers = []; state.profile.stickerSlots = 1; state.profile.stickerReset = 1; }
    if (state && state.custom) units = units.concat(state.custom);
    words = []; byId = {};
    units.forEach(function (u) {
      u.track = trackOf(u);
      u.words.forEach(function (w, i) {
        var item = {
          id: u.id + "#" + i, en: w[0], de: w[1], diff: w[2] || 1, ex: w[3] || "",
          unit: u.id, unitTitle: u.title, k: u.k, icon: u.icon || "📘", track: u.track
        };
        item.gap = gapToken(item);
        words.push(item); byId[item.id] = item;
      });
    });
    sentences = (global.SENTENCES || []).map(function (a, i) {
      return { id: "s" + i, track: a[0], k: a[1], en: a[2], de: a[3], rule: a[4] };
    });
    return words;
  }
  function gapToken(item) {
    if (!item.ex) return null;
    var base = item.en.replace(/^to\s+/i, "");
    var i = item.ex.toLowerCase().indexOf(base.toLowerCase());
    return i < 0 ? null : item.ex.substr(i, base.length);
  }

  /* ---------- Zustand ---------- */
  function freshState() {
    return {
      v: 2, created: Date.now(),
      profile: { name: "", avatar: "🦊", theme: "paper", owned: ["av:🦊", "th:paper"] },
      settings: { track: "schule", klassen: ["Headlight 2"], hl2: 2, bizGroups: ["Basis"], units: [], goalMin: 10, audio: true, hearts: true, newPerDay: 12 },
      xp: 0, coins: 0, hearts: 5, heartTs: Date.now(),
      streak: { count: 0, best: 0, last: null, freezes: 2, usedToday: false },
      daily: null, history: {}, w: {}, s: {}, arena: {}, custom: [], badges: [],
      totals: { items: 0, correct: 0, sec: 0, sentOk: 0 }
    };
  }
  /* ---------- Spieler (Profile): jeder Spieler hat einen eigenen Speicherplatz ---------- */
  var PKEY = "wordy.profiles";
  function keyFor(id) { return id === "p1" ? KEY : KEY + "." + id; }
  function profiles() {
    var d = null;
    try { d = JSON.parse(global.localStorage.getItem(PKEY)); } catch (e) {}
    if (!d || !d.list || !d.list.length) d = { active: "p1", list: [{ id: "p1", name: "Spieler 1" }] };
    if (!d.list.some(function (x) { return x.id === d.active; })) d.active = d.list[0].id;
    return d;
  }
  function saveProfiles(d) { try { global.localStorage.setItem(PKEY, JSON.stringify(d)); } catch (e) {} }
  function addProfile(name) {
    var d = profiles(), id = "p" + Date.now().toString(36);
    d.list.push({ id: id, name: (name || "").trim().slice(0, 20) || "Spieler " + (d.list.length + 1) });
    d.active = id; saveProfiles(d); return id;
  }
  function switchProfile(id) { var d = profiles(); if (d.list.some(function (x) { return x.id === id; })) { d.active = id; saveProfiles(d); } }
  function renameProfile(id, name) {
    var d = profiles(); d.list.forEach(function (x) { if (x.id === id) x.name = (name || "").trim().slice(0, 20) || x.name; }); saveProfiles(d);
  }
  function deleteProfile(id) {
    var d = profiles(); if (d.list.length < 2) return false;
    d.list = d.list.filter(function (x) { return x.id !== id; });
    try { ['', '.auto', '.pre'].forEach(function (x) { global.localStorage.removeItem(keyFor(id) + x); }); } catch (e) {}
    if (d.active === id) d.active = d.list[0].id;
    saveProfiles(d); return true;
  }

  var state = freshState();

  function load() {
    var raw = null;
    try { raw = global.localStorage.getItem(keyFor(profiles().active)); } catch (e) { raw = null; }
    var ok = false;
    if (raw) { try { var p = JSON.parse(raw); if (p && p.v === 2) { state = Object.assign(freshState(), p); ok = true; } } catch (e) {} }
    if (!ok && readBackup("auto")) { state = Object.assign(freshState(), readBackup("auto").s); restored = true; }
    buildCatalogue(state);
    priceMigrate();
    ivMigrate();
    wordFix1(); wordFix2(); wordFix3(); wordFix4();
    rankPickSkip();
    rollDay();
    regenHearts();
    return state;
  }
  var saveTimer = null, lastBak = 0, restored = false;
  var BAK_EVERY = 5 * 60 * 1000;
  /* Sicherungskopien liegen neben dem Hauptstand: "auto" wird alle paar Minuten
     erneuert, "pre" entsteht vor Zurücksetzen, Einspielen und Wiederherstellen. */
  function bakKey(slot) { return keyFor(profiles().active) + "." + slot; }
  function writeBackup(slot, json) {
    try { global.localStorage.setItem(bakKey(slot), JSON.stringify({ t: Date.now(), s: JSON.parse(json) })); } catch (e) {}
  }
  function readBackup(slot) {
    try {
      var b = JSON.parse(global.localStorage.getItem(bakKey(slot)));
      return b && b.s && b.s.v === 2 ? b : null;
    } catch (e) { return null; }
  }
  function backupInfo() {
    var a = readBackup("auto"), p = readBackup("pre");
    return { auto: a ? a.t : null, pre: p ? p.t : null, restored: restored };
  }
  function restoreBackup(slot) {
    var b = readBackup(slot); if (!b) return { error: "Keine Sicherung vorhanden." };
    writeBackup("pre", JSON.stringify(state));
    state = Object.assign(freshState(), b.s); buildCatalogue(state); rollDay(); save(true);
    return { ok: true };
  }
  /* Lernstand aus einer Sicherung (vom Server) einspielen; der bisherige Stand bleibt als "pre"-Kopie erhalten */
  function restoreState(obj) {
    if (!obj || obj.v !== 2 || !obj.w || !obj.settings) return { error: "Das ist kein gültiger Lernstand." };
    writeBackup("pre", JSON.stringify(state));
    state = Object.assign(freshState(), obj); buildCatalogue(state); rollDay(); save(true);
    return { ok: true };
  }
  function isFresh() { return !Object.keys(state.w).length && !(state.totals && state.totals.items); }
  function save(now) {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    if (!now) { saveTimer = setTimeout(function () { save(true); }, 900); return; }   // Beim Schließen/Wechseln wird sofort gespeichert (flush)
    try {
      var json = JSON.stringify(state);
      global.localStorage.setItem(keyFor(profiles().active), json);
      if (Date.now() - lastBak > BAK_EVERY) { lastBak = Date.now(); writeBackup("auto", json); }
    } catch (e) {}
  }
  /* Beim Schließen, Wechseln der App oder Sperren des Handys sofort speichern. */
  function flush() { if (state && state.v === 2) save(true); }
  try {
    global.addEventListener("pagehide", flush);
    global.document.addEventListener("visibilitychange", function () { if (global.document.hidden) flush(); });
  } catch (e) {}
  /* Dauerhaften Speicher anfordern, damit der Browser den Lernstand bei Platzmangel nicht räumt. */
  var persisted = null;
  function keepStorage(cb) {
    try {
      if (!global.navigator.storage || !global.navigator.storage.persist) { if (cb) cb(null); return; }
      global.navigator.storage.persisted().then(function (p) { return p || global.navigator.storage.persist(); })
        .then(function (p) { persisted = !!p; if (cb) cb(persisted); }, function () { if (cb) cb(null); });
    } catch (e) { if (cb) cb(null); }
  }

  /* ---------- Wochenzeitplan (Eltern legen pro Wochentag Minuten fest; gilt jede Woche gleich) ---------- */
  function weekPlan() {
    var r = global.WordySync && global.WordySync.remote ? (global.WordySync.remote() || {}).weekPlan : null;
    return r && Array.isArray(r.min) && r.min.length === 7 ? r : null;
  }
  function wdIndex(dateStr) { var a = dateStr.split("-").map(Number); return (new Date(Date.UTC(a[0], a[1] - 1, a[2])).getUTCDay() + 6) % 7; }   // Montag = 0
  function planMin(dateStr) { var wp = weekPlan(); return wp ? (+wp.min[wdIndex(dateStr || today())] || 0) : null; }   // null = kein Plan
  function freeDay(dateStr) { return planMin(dateStr) === 0; }
  function goalMin(dateStr) { var m = planMin(dateStr); return m > 0 ? m : state.settings.goalMin; }   // freier Tag: wer übt, hat das normale Ziel

  /* ---------- Tageswechsel, Streak, Herzen ---------- */
  /* Streakretter: Schilde, die einen verpassten Tag überbrücken. Start 2, höchstens 3, alle 5 Serientage +1 (v2.184: sichtbar in der Kopfzeile) */
  var STREAK_FREEZE_MAX = 3;
  /* Serie setzen vom Dashboard (v2.195): einmal je Auftrag (id), Retter bleiben unverändert */
  function streakFixApply() {
    var r = global.WordySync && global.WordySync.remote ? global.WordySync.remote() : null, f = r && r.math && r.math.streakFix;
    if (!f || !f.id || state.streakFixId === f.id || !state.streak || !state.daily) return;
    var t = today(); state.streakFixId = f.id;
    state.streak.count = f.count; state.streak.best = Math.max(state.streak.best || 0, f.count);
    state.streak.last = state.daily.done ? t : today(new Date(Date.parse(t + "T12:00:00") - 86400000)); state.streak.usedToday = false;
    state.streak.fzAt = Math.floor(f.count / 5) * 5; if ((state.streak.freezes || 0) < 1) state.streak.freezes = 1;   // nach „Serie setzen“ mindestens ein Retter
    ev("streakfix", { count: f.count }); save(true);
  }
  function streakInfo() {
    streakFixApply();
    var s = state.streak, n = typeof s.freezes === "number" ? s.freezes : 0, c = s.count || 0, next = 5 - (c % 5);
    return { count: c, best: s.best || 0, freezes: n, max: STREAK_FREEZE_MAX, full: n >= STREAK_FREEZE_MAX, nextIn: next, nextAt: c + next, savedN: s.savedN || 0, savedNote: !!s.savedNote };
  }
  function streakNoteTake() { var s = state.streak, v = s.savedNote ? s.savedN || 1 : 0; if (s.savedNote) { s.savedNote = 0; save(true); } return v; }
  function rollDay() {
    var t = today();
    var sk = state.streak;   // 2.203.4: einmaliger Nachholer – wer eine lange Serie hat, aber (wegen des alten Fehlers) kaum Retter, bekommt das Maximum
    if (sk && !sk.fzFix) { sk.fzFix = 1; if ((sk.count || 0) >= 15 && (sk.freezes || 0) < STREAK_FREEZE_MAX) { sk.freezes = STREAK_FREEZE_MAX; sk.fzAt = Math.floor(sk.count / 5) * 5; ev("streakfreeze", { got: 3, left: sk.freezes }); save(true); } }
    if (!state.daily || state.daily.date !== t) {
      if (state.daily && (state.daily.items > 0 || state.daily.mathSec > 0 || state.daily.wissSec > 0)) state.history[state.daily.date] = {
        items: state.daily.items, correct: state.daily.correct, sec: state.daily.sec, mathSec: state.daily.mathSec || 0, wissSec: state.daily.wissSec || 0, xp: state.daily.xp, newSeen: state.daily.newSeen || 0, deep: state.daily.deep || 0
      };
      state.daily = { date: t, items: 0, correct: 0, sec: 0, xp: 0, newSeen: 0, missions: makeMissions(), done: false };
      state.streak.usedToday = false;
      var last = state.streak.last;
      if (last) {
        var gap = dayDiff(last, t);
        if (gap > 1) {
          var missed = gap - 1;
          for (var fd = 1; fd <= gap - 1; fd++) { if (freeDay(today(new Date(Date.parse(t + "T12:00:00") - fd * 86400000)))) missed--; }   // freie Tage im Wochenplan unterbrechen die Serie nicht
          if (missed <= 0) { /* nur freie Tage dazwischen */ }
          else if (state.streak.freezes >= missed) { state.streak.freezes -= missed; state.streak.usedToday = true; state.streak.savedN = missed; state.streak.savedNote = 1; ev("streakfreeze", { used: missed, left: state.streak.freezes }); }
          else { state.streak.best = Math.max(state.streak.best, state.streak.count); state.streak.count = 0; state.streak.fzAt = 0; }
        }
      }
      save(true);
    }
    fixMissions();
  }
  var MISSION_POOL = [
    { id: "m20", n: "15 verschiedene Wörter üben", goal: 15, type: "items", coins: 15 },
    { id: "m30", n: "25 verschiedene Wörter üben", goal: 25, type: "items", coins: 20 },
    { id: "mgoal", n: "Tagesziel erreichen", goal: 1, type: "goal", coins: 22 },
    { id: "mbox", n: "5 Fehlerkartei-Wörter richtig beantworten", goal: 5, type: "box", coins: 18 },
    { id: "mchain", n: "10 richtige in Folge", goal: 10, type: "chain", coins: 18 },
    { id: "mnew", n: "6 Wörter von früher wiedererkennen", goal: 6, type: "new", coins: 15 },
    { id: "mmaster", n: "2 Wörter meistern", goal: 2, type: "master", coins: 27 },
    { id: "msent", n: "4 Sätze richtig bauen", goal: 4, type: "sent", coins: 20 },
    { id: "marena", n: "Eine Arena-Runde spielen", goal: 1, type: "arena", coins: 15 }
  ];
  var ARENA_NAMES = { match: "Match-Rausch", blitz: "Blitzrunde", survival: "Letztes Herz", hunt: "Fehlerjagd" };
  /* Aus einer Vorlage wird die Tagesmission; die Arena-Mission bekommt einen Spielmodus */
  function instMission(def) {
    var m = { id: def.id, n: def.n, goal: def.goal, type: def.type, coins: boost(def.coins), p: 0, done: false };
    if (def.type === "arena") {
      var ids = ["match", "blitz", "survival"]; if (pools().box.length >= 5) ids.push("hunt");
      m.mode = ids[Math.floor(Math.random() * ids.length)]; m.n = "Eine Runde " + ARENA_NAMES[m.mode] + " spielen";
    }
    return m;
  }
  /* Wörter, die dem Meistern am nächsten sind: erst Stufe „Sitzt“ (fällige zuerst), dann Stufe „Geübt“ */
  /* Würde eine richtige Antwort das Wort jetzt „gemeistert“ machen (Stufe 4: Abstand ab 21 Tagen und mindestens 4 richtige in Folge)?
     Seit v2.154.9 wächst der Abstand nur noch bei fälligen Wörtern, also zählen nur fällige Wörter. */
  function canMasterNow(id) {
    var r = state.w[id]; if (!r || levelOf(id) !== 3 || (r.due || 0) > Date.now()) return false;
    var iv = r.reps === 0 ? 1 : r.reps === 1 ? 3 : Math.min(400, Math.round((r.iv || 1) * clamp((r.ef || 2.3) + 0.08, 1.3, 2.8)));
    return iv >= 21 && (r.chain || 0) + 1 >= 4;
  }
  function masterList(n) {
    var now = Date.now();
    var cand = pools().all.filter(function (w) { var l = levelOf(w.id); return l === 3 || l === 2; });
    cand.sort(function (a, b) {
      var ma = canMasterNow(a.id) ? 0 : 1, mb = canMasterNow(b.id) ? 0 : 1; if (ma !== mb) return ma - mb;   // zuerst Wörter, die jetzt wirklich gemeistert werden können
      var la = levelOf(a.id), lb = levelOf(b.id); if (la !== lb) return lb - la;
      var ra = state.w[a.id], rb = state.w[b.id], da = ra.due <= now ? 0 : 1, db = rb.due <= now ? 0 : 1;
      return (da - db) || ((rb.iv || 0) - (ra.iv || 0));
    });
    return cand.slice(0, n);
  }
  /* Nur Missionen, die heute überhaupt machbar sind: leere Fehlerkartei, keine neuen Wörter mehr, keine Sätze usw. fallen heraus */
  function missionFeasible(m) {
    var p = pools();
    switch (m.type) {
      case "box": return p.box.length >= m.goal;
      case "new":
        return p.due.filter(function (w) { return levelOf(w.id) === 1; }).length >= m.goal;
      case "master": return p.all.filter(function (w) { return canMasterNow(w.id); }).length >= m.goal;   // nur wenn heute wirklich Wörter gemeistert werden können
      case "sent": return activeSentences().length >= m.goal;
      case "arena": return state.settings.arenaMissions !== false && p.all.length >= 8;
      default: return true;
    }
  }
  function makeMissions() {
    var pool = MISSION_POOL.filter(missionFeasible).filter(function (m) { return m.type !== "arena" || Math.random() < 0.3; });   // „ab und zu“ eine Arena-Runde
    if (pool.length < 3) pool = MISSION_POOL.filter(function (m) { return /^(items|goal|chain)$/.test(m.type); });
    var picked = shuffle(pool.slice()).slice(0, 3);
    return picked.map(instMission);
  }
  /* Eine schon gezogene, unerfüllbare und noch nicht begonnene Mission wird durch eine machbare ersetzt */
  function fixMissions() {
    var d = state.daily; if (!d || !d.missions) return;
    var changed = false;
    d.missions = d.missions.map(function (m) {
      var def = MISSION_POOL.filter(function (x) { return x.id === m.id; })[0];
      if (m.done || m.p > 0 || !def || missionFeasible(def)) return m;
      var have = d.missions.map(function (x) { return x.id; });
      var alt = shuffle(MISSION_POOL.filter(function (x) { return have.indexOf(x.id) < 0 && missionFeasible(x); }))[0];
      if (!alt) return m;
      changed = true;
      return instMission(alt);
    });
    if (changed) save();
  }
  function regenHearts() {
    if (!state.settings.hearts) { state.hearts = 5; return; }
    var gained = Math.floor((Date.now() - (state.heartTs || Date.now())) / HEART_REGEN_MS);
    if (gained > 0 && state.hearts < 5) {
      state.hearts = Math.min(5, state.hearts + gained);
      state.heartTs = Date.now();
      if (state.hearts >= 5) state.heartTs = Date.now();
    }
  }
  function heartsIn() {
    if (state.hearts >= 5) return 0;
    return Math.max(0, HEART_REGEN_MS - (Date.now() - state.heartTs));
  }

  /* ---------- Wortfortschritt ---------- */
  function rec(id) {
    var r = state.w[id];
    if (!r) { r = state.w[id] = { reps: 0, ef: 2.3, iv: 0, due: 0, lapses: 0, chain: 0, ok: 0, no: 0, last: 0 }; }
    return r;
  }
  function levelOf(id) {
    var r = state.w[id]; if (!r || !r.reps) return 0;
    if (r.iv >= 21 && r.chain >= 4) return 4;
    if (r.iv >= 7 || r.reps >= 4) return 3;
    if (r.reps >= 2) return 2;
    return 1;
  }
  // grade: 2 = sicher richtig, 1 = richtig mit Hilfe/langsam, 0 = falsch
  function ev(kind, d) { var f = global.WordySync; if (f) { try { f.log(kind, d); } catch (e) {} } }
  /* o.hint: mit Hinweis gelöst. Das Wort gilt als „gesehen“, aber nicht als sicher: kurzer Abstand und keine Serie (Münzen für echten Fortschritt gibt es weiter, XP nicht). */
  function grade(id, g, o) {
    o = o || {};
    var r = rec(id), before = levelOf(id);
    var wasDue = !r.reps || r.due <= Date.now(), wasBox = inErrorBox(id);   // Münzen nur für fällige Wörter: Wiederholen ohne Abstand bringt nichts
    r.last = Date.now();
    touchToday(id);
    if (g === 0) {
      r.no++; r.lapses++; r.chain = 0; r.reps = 0; r.iv = 0;
      r.ef = clamp(r.ef - 0.2, 1.3, 2.8);
      r.due = Date.now() + 60000;
    } else if (!wasDue) {
      /* v2.154.9: Zusatzübung (Wort war noch gar nicht fällig, z. B. als Füllwort einer Runde oder im Spiel): zählt als richtig, ändert aber den Wiederholungsplan nicht.
         Vorher wuchs der Abstand bei jeder richtigen Antwort (nach 7 Antworten an einem Tag „in 400 Tagen“), obwohl das Wort schon nächste Woche wieder gebraucht wurde. */
      r.ok++; r.chain = o.hint ? 0 : r.chain + 1;
    } else {
      r.ok++; r.chain = o.hint ? 0 : r.chain + 1;
      if (o.hint) {
        r.ef = clamp(r.ef - 0.06, 1.3, 2.8);
        r.iv = Math.max(1, Math.min(r.iv || 1, 3)); r.reps = Math.max(1, r.reps);
      } else {
        r.ef = clamp(r.ef + (g === 2 ? 0.08 : -0.06), 1.3, 2.8);
        r.iv = r.reps === 0 ? 1 : r.reps === 1 ? 3 : Math.min(400, Math.round(r.iv * r.ef));
        r.reps++;
      }
      r.due = Date.now() + r.iv * 86400000;
    }
    var after = levelOf(id);
    if (after === 4 && before < 4) r.m = Date.now();   // wann das Wort gemeistert wurde (für „diese Woche gemeistert“)
    if (g > 0) awardProgress(id, before, after, wasDue, wasBox && !inErrorBox(id));
    var it = byId[id], vi = !it && id.indexOf("v#") === 0 ? verbs[+id.slice(2)] : null;   // unregelmäßige Verben haben keinen Wort-Eintrag
    if (vi) it = { en: vi.en, de: vi.de, unit: "verbs" };
    ev("a", { id: id, g: g, h: o.hint ? 1 : 0, b: before, a: after, en: it ? it.en : "", de: it ? it.de : "", u: it ? it.unit : "" });
    return { before: before, after: after, rec: r, early: g > 0 && !wasDue };
  }

  /* ---------- Fortschrittsmünzen ----------
     Münzen gibt es für echten Fortschritt, nicht für Antworten: ein neues Wort, eine höhere Stufe, ein gelöstes Wort
     aus der Fehlerkartei, eine entdeckte oder abgeschlossene Einheit. Jedes Wort zahlt höchstens einmal pro Tag,
     und nur, wenn es fällig war. Dasselbe Wort immer wieder zu üben bringt also nichts. */
  var progressLog = { neu: 0, stufe: 0, gemeistert: 0, kartei: 0, einheit: 0, serie: 0, parts: [], n: {} };
  var PART_TEXT = { neu: "neue Wörter", stufe: "Stufen aufgestiegen", gemeistert: "Wörter gemeistert", kartei: "aus der Fehlerkartei" };
  function addCl(cat, c) { var d = state.daily; if (!d || c <= 0) return; if (!d.cl) d.cl = {}; d.cl[cat] = (d.cl[cat] || 0) + c; }
  function logCoins(kind, c, label) {
    c = boost(c);
    if (c <= 0) return; addCoins(c); addCl(kind === "serie" ? "serie" : "fortschritt", c); progressLog[kind] = (progressLog[kind] || 0) + c;
    progressLog.n = progressLog.n || {}; progressLog.n[kind] = (progressLog.n[kind] || 0) + 1;
    if (label) progressLog.parts.push({ c: c, t: label });
  }
  function foldParts() {   // Einzelfortschritte zu je einer Zeile zusammenfassen
    var out = [];
    ["neu", "stufe", "gemeistert", "kartei"].forEach(function (k) {
      if (progressLog[k]) out.push({ c: progressLog[k], t: (progressLog.n[k] || 0) + " " + PART_TEXT[k] });
    });
    return out.concat(progressLog.parts);
  }
  function touchToday(id) {   // verschiedene Wörter heute, für die Missionen "x verschiedene Wörter üben"
    var d = state.daily; if (!d) return;
    if (!d.touched) d.touched = {};
    if (!d.touched[id]) { d.touched[id] = 1; d.distinct = (d.distinct || 0) + 1; }
  }
  function awardProgress(id, before, after, wasDue, boxSolved) {
    var d = state.daily; if (!d || (!wasDue && !boxSolved)) return;   // Zusatzübungen zahlen nichts, außer ein Wort verlässt die Fehlerkartei
    if (!d.paid) d.paid = {};
    if (d.paid[id]) return;
    var c = 0, kind = null;
    if (after > before) {
      /* Erstes Ansehen zahlt nichts (sonst genügt Durchklicken). Die Münze fürs neue Wort gibt es erst, wenn es später,
         nach dem Abstand, wirklich wieder erkannt wird (Stufe 1 → 2). */
      for (var lv = before + 1; lv <= after; lv++) c += lv === 4 ? 4 : lv === 1 ? 0 : lv === 2 ? 2 : 1;
      kind = before === 0 ? "neu" : after === 4 ? "gemeistert" : "stufe";
      if (c > 0) logCoins(kind, c);
    }
    if (boxSolved) logCoins("kartei", 2);
    if (c > 0 || boxSolved) d.paid[id] = 1;
    if (after >= 2) unitBonus(id);
  }
  function unitIds(uid) {
    if (uid === "verbs") return verbs.map(function (v) { return v.id; });
    var u = units.filter(function (x) { return x.id === uid; })[0];
    return u ? u.words.map(function (w, i) { return u.id + "#" + i; }) : [];
  }
  /* Entdecker-Bonus (ab 5 Wörtern einer Einheit angefangen) und Abschluss-Bonus (alle mindestens "Geübt"); je einmal pro Einheit */
  function unitBonus(id) {
    var uid = id.indexOf("v#") === 0 ? "verbs" : (byId[id] && byId[id].unit); if (!uid) return;
    var u = uid === "verbs" ? { title: "Unregelmäßige Verben", track: "schule" } : units.filter(function (x) { return x.id === uid; })[0];
    if (!u || u.track === "eigen") return;
    var ids = unitIds(uid); if (ids.length < 8) return;
    var ub = state.unitBonus || (state.unitBonus = {}), r = ub[uid] || (ub[uid] = {});
    if (!r.s && ids.filter(function (x) { return levelOf(x) >= 2; }).length >= 5) { r.s = 1; logCoins("einheit", 8, "Neue Einheit entdeckt: " + u.title); }
    if (!r.d && ids.every(function (x) { return levelOf(x) >= 2; })) { r.d = 1; logCoins("einheit", uid === "verbs" ? 60 : 30, "Einheit geschafft: " + u.title); }
  }
  var STREAK_BONUS = { 3: 15, 7: 40, 14: 80, 30: 200, 60: 300, 100: 500 };
  /* Fehlerkartei: ein Wort, das schon einmal falsch war, bleibt drin, bis es Stufe 3 erreicht oder 3 Mal in Folge richtig beantwortet wurde (v2.157.2; vorher nur über den Abstand,
     der seit 2.154.9 bei Wiederholungen am selben Tag nicht mehr wächst). Ein Fehler oder ein Hinweis setzt die Serie zurück. */
  function inErrorBox(id) { var r = state.w[id]; return !!r && r.lapses > 0 && levelOf(id) < 3 && (r.chain || 0) < 3; }

  /* ---------- Auswahl & Sessionplanung ---------- */
  function groupsOf() {
    var s = state.settings, biz = s.track === "business", key = biz ? "bizGroups" : "klassen";
    if (Array.isArray(s[key]) && s[key].indexOf("Herbst") >= 0) s[key] = s[key].filter(function (k) { return k !== "Herbst"; });   // seit 2.186 nicht mehr unter Lernen wählbar (die Wörter bleiben für den Herbst-Look)
    if (!Array.isArray(s[key]) || !s[key].length) s[key] = biz ? ["Basis"] : ["Headlight 2"];   // immer mindestens eine Auswahl
    return s[key];
  }
  /* Gesteuert lernen: Schule + mit dem Server verbunden + Eltern haben „Kind wählt selbst“ nicht freigegeben.
     Dann kommen alle Übungen aus den Einheiten des Lernpfads (Dashboard-Auswahl, sonst Headlight 2). Das Kind merkt davon nichts. */
  function steered() {
    var W = global.WordySync;
    return state.settings.track !== "business" && !!(W && W.connected && W.connected() && !((W.remote() || {}).selfChoose));
  }
  function activeWords() {
    var s = state.settings, sel = groupsOf();
    if (steered() && !(s.units && s.units.length)) {
      var ids = {}, ul = pathUnitList(); ul.forEach(function (u) { ids[u.id] = 1; });
      if (ul.length) return words.filter(function (w) { return ids[w.unit] || w.track === "eigen"; });
    }
    return words.filter(function (w) {
      if (s.units && s.units.length) return s.units.indexOf(w.unit) >= 0;
      if (w.track === "eigen") return true;            // eigene Listen immer aktiv
      if (w.track !== s.track) return false;
      return sel.indexOf(w.k) >= 0;
    });
  }
  /* ---------- Sätze ---------- */
  function srec(id) {
    var r = state.s[id];
    if (!r) r = state.s[id] = { reps: 0, ef: 2.3, iv: 0, due: 0, ok: 0, no: 0, last: 0 };
    return r;
  }
  /* Schulbücher mit eigenen Sätzen (Headlight 2) nutzen diese; ohne eigene Sätze greift die Klasse (Rückfall) */
  var BOOK_CLASS = { "Headlight 2": 6 };
  function activeSentences() {
    var s = state.settings, sel = groupsOf().map(function (k) {
      return BOOK_CLASS[k] && !sentences.some(function (x) { return x.k === k; }) ? BOOK_CLASS[k] : k; });
    return sentences.filter(function (x) { return x.track === s.track && sel.indexOf(x.k) >= 0; });
  }
  function planSentences(n) {
    if (n <= 0) return [];
    var now = Date.now(), act = activeSentences(), due = [], fresh = [];
    act.forEach(function (x) {
      var r = state.s[x.id];
      if (!r || !r.reps) fresh.push(x); else if (r.due <= now) due.push(x);
    });
    due.sort(function (a, b) { return state.s[a.id].due - state.s[b.id].due; });
    return shuffle(due.slice(0, n).concat(shuffle(fresh).slice(0, Math.max(0, n - due.length))));
  }
  function gradeSentence(id, g) {
    var r = srec(id); r.last = Date.now();
    if (g === 0) { r.no++; r.reps = 0; r.iv = 0; r.ef = clamp(r.ef - 0.2, 1.3, 2.8); r.due = Date.now() + 120000; }
    else {
      r.ok++; state.totals.sentOk++;
      r.ef = clamp(r.ef + (g === 2 ? 0.08 : -0.06), 1.3, 2.8);
      r.iv = r.reps === 0 ? 2 : r.reps === 1 ? 5 : Math.min(400, Math.round(r.iv * r.ef));
      r.reps++; r.due = Date.now() + r.iv * 86400000;
    }
    var sx = /^s\d+$/.test(id) ? sentences[+id.slice(1)] : null;
    ev("s", { id: id, g: g, en: sx ? sx.en : "", de: sx ? sx.de : "" });
    return r;
  }
  function sentenceStats() {
    var act = activeSentences(), seen = 0, mastered = 0;
    act.forEach(function (x) { var r = state.s[x.id]; if (r && r.reps) { seen++; if (r.iv >= 21) mastered++; } });
    return { total: act.length, seen: seen, mastered: mastered, ok: state.totals.sentOk };
  }
  /* Duell abgerechnet (einmal je Duell): zählt Spiele und Siege, ein Sieg gibt 20 Münzen (v2.154.5, höchstens 3 am Tag) */
  function duelDone(id, win) {
    var d = state.duels || (state.duels = { p: 0, w: 0, seen: {} });
    if (!d.seen) d.seen = {};
    if (d.seen[id]) return { coins: 0, fresh: false };
    d.seen[id] = 1; Object.keys(d.seen).slice(0, -80).forEach(function (k) { delete d.seen[k]; });
    d.p++; var c = 0;
    if (win) { d.w++; var day = state.daily; day.duelWins = (day.duelWins || 0) + 1; if (day.duelWins <= 3) { c = boost(20); addCoins(c); addCl("ziel", c); } }
    save(true); return { coins: c, fresh: true, win: !!win };
  }
  /* Crew-Belohnung abgeholt (der Server hat Ziel und Beitrag geprüft): Münzen mit Booster, Zähler für Medaillen */
  function crewReward(coins, tier) {
    var c = boost(coins); addCoins(c); addCl("ziel", c);
    var cr = state.crew || (state.crew = { joined: 0, gold: 0 }); cr.joined = 1; if (!cr.days) cr.days = []; if (cr.days.indexOf(today()) < 0) cr.days.push(today()); cr.days = cr.days.slice(-40); if (tier === "Gold") cr.gold = (cr.gold || 0) + 1;
    save(true); return c;
  }
  function crewJoined() { var cr = state.crew || (state.crew = { joined: 0, gold: 0 }); if (!cr.joined) { cr.joined = 1; save(true); } }
  var CHAL_BONUS = { 3: 10, 7: 30, 14: 60, 30: 150 };
  /* Challenge-Serie für die Anzeige: Streak (zählt nur, wenn gestern oder heute geschafft), letzte 7 Tage */
  var XTRA_MAX = 3, XTRA_COINS = 8, CHAL_COINS = 15, GOAL_COINS = 30;   // v2.154: Tagesaufgaben +50 %
  /* Zeit-Münzen (einmal je Schwelle und Tag, Minuten → Münzen) und Wochen-Münzen (Tage mit erreichtem Tagesziel) */
  var TIME_STEPS = [[10, 5], [20, 10], [30, 15], [45, 20], [60, 25], [90, 5], [120, 5]], WEEK_STEPS = [[3, 20], [5, 40], [7, 60]];
  function weekMon(ds) { var x = new Date(ds + "T12:00:00"); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2); }
  function chalInfo() {
    var ch = state.chal || { last: "", streak: 0, best: 0, days: {} }, t = today(), days = [], i;
    for (i = 6; i >= 0; i--) { var dd = new Date(t + "T12:00:00"); dd.setDate(dd.getDate() - i); var k = dd.getFullYear() + "-" + ("0" + (dd.getMonth() + 1)).slice(-2) + "-" + ("0" + dd.getDate()).slice(-2); days.push({ date: k, ok: !!ch.days[k], today: i === 0, wd: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"][dd.getDay()] }); }
    var yd = new Date(t + "T12:00:00"); yd.setDate(yd.getDate() - 1); var ys = yd.getFullYear() + "-" + ("0" + (yd.getMonth() + 1)).slice(-2) + "-" + ("0" + yd.getDate()).slice(-2);
    var alive = ch.last === t || ch.last === ys, streak = alive ? ch.streak : 0, next = [3, 7, 14, 30].filter(function (x) { return x > streak; })[0];
    var dd0 = state.daily && state.daily.date === t ? state.daily : {}, xl = Math.max(0, XTRA_MAX - (dd0.xtra || 0));
    return { extraLeft: xl, extraCoins: XTRA_COINS, streak: streak, best: ch.best || 0, days: days, doneToday: ch.last === t, next: next || null, nextCoins: next ? CHAL_BONUS[next] : 0 };
  }
  /* Zu viel Fälliges: erst wiederholen, bevor neue Wörter dazukommen (sonst wächst nur der Berg) */
  function newBlocked() { var p = pools(); return p.due.length + p.box.length >= 30 ? p.due.length + p.box.length : 0; }
  function pools(scope) {
    var now = Date.now(), act = scope ? words.filter(function (w) { return scope.indexOf(w.unit) >= 0; }) : activeWords();
    var due = [], box = [], fresh = [], learning = [];
    act.forEach(function (w) {
      var r = state.w[w.id];
      if (!r || !r.reps && !r.no) { fresh.push(w); return; }
      if (inErrorBox(w.id)) { box.push(w); return; }
      if (r.due <= now) due.push(w); else learning.push(w);
    });
    due.sort(function (a, b) { return state.w[a.id].due - state.w[b.id].due; });
    learning.sort(function (a, b) { return state.w[a.id].due - state.w[b.id].due; });   // zum Auffüllen zuerst die, die bald fällig werden (nicht die mit 400 Tagen)
    box.sort(function (a, b) { return (state.w[b.id].lapses - state.w[a.id].lapses) || (state.w[a.id].last - state.w[b.id].last); });
    return { due: due, box: box, fresh: fresh, learning: learning, all: act };
  }
  /* mode: "mix" | "box" | "new" | "unit" */
  function planSession(opts) {
    opts = opts || {};
    var minutes = opts.minutes || 5;
    var n = itemsFor(minutes);
    var p = pools(opts.scope), out = [];
    if (opts.unit) {
      var list = words.filter(function (w) { return w.unit === opts.unit; });
      out = shuffle(list).slice(0, Math.max(n, 10));
      return out;
    }
    if (opts.mode === "box") { out = p.box.slice(0, n); if (out.length < 5) out = out.concat(p.due.slice(0, n - out.length)); return shuffle(out); }
    if (opts.mode === "new") {
      var left = Math.max(0, state.settings.newPerDay - state.daily.newSeen);
      out = p.fresh.slice(0, Math.min(n, left || n));
      return out;
    }
    var wantBox = Math.round(n * 0.25), wantNew = Math.round(n * 0.25);
    var newLeft = Math.max(0, (opts.newMax != null ? opts.newMax : state.settings.newPerDay) - state.daily.newSeen);
    wantNew = Math.min(wantNew, newLeft, p.fresh.length);
    var takeBox = p.box.slice(0, Math.min(wantBox, p.box.length));
    var takeNew = p.fresh.slice(0, wantNew);
    var rest = n - takeBox.length - takeNew.length;
    var takeDue = p.due.slice(0, rest);
    if (takeDue.length < rest) takeDue = takeDue.concat(p.learning.slice(0, rest - takeDue.length));
    if (takeDue.length + takeBox.length + takeNew.length < Math.min(n, p.all.length))
      takeNew = takeNew.concat(p.fresh.slice(wantNew, wantNew + (n - takeDue.length - takeBox.length - takeNew.length)));
    out = shuffle(takeBox.concat(takeDue));
    // neue Wörter gleichmäßig einstreuen, nie zwei direkt hintereinander
    takeNew.forEach(function (w, i) {
      var pos = Math.min(out.length, Math.round((i + 0.5) * (out.length + takeNew.length) / Math.max(1, takeNew.length)));
      out.splice(pos, 0, w);
    });
    return out.slice(0, n);
  }

  /* ---------- Unregelmäßige Verben ----------
     Eigene Liste (data/verben.js), aber derselbe Lernspeicher wie die Wörter: state.w["v#<n>"]. */
  var verbs = (global.VERBS || []).map(function (v, i) {
    var first = function (x) { return String(x).split("/")[0]; };
    var sents = (v[5] || []).map(function (x) { return { en: x[0], de: x[1], form: x[2], time: x[3] }; });
    return { id: "v#" + i, inf: v[0], past: v[1], pp: v[2], de: v[3], lvl: v[4] || 1, s: sents,
      ex: sents[1] ? sents[1].en : "", en: v[0] + ", " + first(v[1]) + ", " + first(v[2]), alt: /\//.test(v[1] + v[2]) };
  });
  function verbPools() {
    var now = Date.now(), due = [], box = [], fresh = [], learning = [];
    verbs.forEach(function (v) {
      var r = state.w[v.id];
      if (!r || !r.reps && !r.no) { fresh.push(v); return; }
      if (inErrorBox(v.id)) { box.push(v); return; }
      if (r.due <= now) due.push(v); else learning.push(v);
    });
    due.sort(function (a, b) { return state.w[a.id].due - state.w[b.id].due; });
    learning.sort(function (a, b) { return state.w[a.id].due - state.w[b.id].due; });
    fresh.sort(function (a, b) { return a.lvl - b.lvl; });   // häufige Verben zuerst
    return { due: due, box: box, fresh: fresh, learning: learning, all: verbs };
  }
  /* n Verben für eine Übung: Fehlerkartei und Fälliges zuerst, dann höchstens newMax neue, dann der Rest.
     opts.mix = zum Einstreuen in normale Runden: nur so viele neue, wie das Tageslimit erlaubt. */
  function planVerbs(n, opts) {
    opts = opts || {};
    var p = verbPools(), out = [];
    var newMax = opts.mix ? Math.max(0, Math.min(1, (state.settings.newVerbsPerDay || 3) - (state.daily.newVerbs || 0))) : (opts.newMax == null ? 5 : opts.newMax);
    out = p.box.slice(0, n);
    out = out.concat(p.due.slice(0, n - out.length));
    var fresh = p.fresh.slice(0, Math.min(newMax, n - out.length));
    out = out.concat(fresh);
    if (!opts.mix && out.length < n) out = out.concat(p.learning.slice(0, n - out.length));
    if (!opts.mix && out.length < n) out = out.concat(shuffle(p.fresh.slice(fresh.length)).slice(0, n - out.length));
    if (fresh.length) state.daily.newVerbs = (state.daily.newVerbs || 0) + fresh.length;
    return out;
  }
  function verbStats() {
    var dist = [0, 0, 0, 0, 0];
    verbs.forEach(function (v) { dist[levelOf(v.id)]++; });
    return { total: verbs.length, seen: verbs.length - dist[0], mastered: dist[4], dist: dist };
  }

  /* ---------- Fortschritt, Level, Belohnungen ---------- */
  function rankOf(xp) {
    var r = RANKS[0], next = null;
    for (var i = 0; i < RANKS.length; i++) { if (xp >= RANKS[i].xp) { r = RANKS[i]; next = RANKS[i + 1] || null; } }
    return { rank: r, next: next, into: xp - r.xp, span: next ? next.xp - r.xp : 0 };
  }
  function rankIdx(xp) { var k = 0; RANKS.forEach(function (r, i) { if (xp >= r.xp) k = i; }); return k; }
  function addXp(v) {
    state.xpRaw = (state.xpRaw || 0) + v;   // normale XP (ohne Booster), für die Anzeige „normal / mit Booster“
    if (boostActive()) { var bb = state.path.boost; bb.extra = (bb.extra || 0) + v; state.xpBoostExtra = (state.xpBoostExtra || 0) + v; v *= 2; }   // Booster-Mehr-XP mitzählen (Dashboard)
    var r0 = rankIdx(state.xp); state.xp += v; state.daily.xp += v;
    for (var i = r0 + 1, r1 = rankIdx(state.xp); i <= r1; i++) rankGift(i);
    return v;   // tatsächlich gutgeschriebene XP (mit Booster), damit Runden sie melden können
  }
  /* Rangaufstieg (ab v2.112): Ränge schenken nichts mehr, weder Münzen noch Stücke. Es gibt nur die Figurenwahl (rankPicks, nur die Figur, Sticker werden gekauft);
     alles andere muss gekauft oder erlernt werden. Rangstufen schalten Artikel im Shop frei (Mindestrang `rank`). */
  /* Münzen je Rangaufstieg (v2.154.5): 10 % der XP-Strecke zum vorigen Rang, auf 5 gerundet, mindestens 25, nie weniger als beim Rang davor (Bronze II 25 … Elite 600 … The real Unreal 1.350); ohne Münzfaktor */
  var RANK_COIN_TAB = null;
  function rankCoins(i) {
    if (!RANK_COIN_TAB) { RANK_COIN_TAB = [0]; var prev = 0; for (var k = 1; k < RANKS.length; k++) { prev = Math.max(prev, 25, Math.round((RANKS[k].xp - RANKS[k - 1].xp) / 50) * 5); RANK_COIN_TAB.push(prev); } }
    return RANK_COIN_TAB[i] || 0;
  }
  function rankGift(i) {
    checkSets();
    var rc = rankCoins(i);
    if (i > 0 && rc > 0 && state.daily) { addCoins(rc); addCl("rang", rc); ev("bonus", { k: "rang", c: rc, rank: RANKS[i] && RANKS[i].n }); }
  }
  /* Rang-Figur zur Wahl: offen ist jede erreichte Stufe, die noch nicht abgeholt wurde (gilt rückwirkend). Wer alle Figuren der Stufe schon hat, bekommt Münzen. */
  /* Neue Figur in einer Stufe (v2.123): Wer die Stufe schon erreicht hatte, bekommt nachträglich keine Wahl angeboten (Platin II hatte vorher nur das Raketen-Lama) */
  function rankPickSkip() {
    if (!state || state.rankPickSkip) return;
    state.rankPickSkip = 1; var done = state.rankPick || (state.rankPick = {});
    RANKS.forEach(function (r) { if (r.n === "Platin II" && state.xp >= r.xp && !done[r.n]) done[r.n] = 1; });
  }
  function rankPicks() {
    var done = (state.rankPick || (state.rankPick = {})), out = [];
    RANKS.forEach(function (r) {
      var ids = RANK_SLOTS[r.n]; if (!rankPickable(r.n) || state.xp < r.xp || done[r.n]) return;   // nur Stufen mit echter Wahl (mindestens zwei Figuren, unterhalb von Diamant I)
      var open = ids.filter(function (id) { var it = itemById(id); return it && !owns(it); });
      if (!open.length) { done[r.n] = 1; return; }
      out.push({ rank: r.n, ids: open });
    });
    return out;
  }
  function giveFigure(id) {
    var it = itemById(id);
    if (it && !owns(it)) state.profile.owned.push(it.id);
  }
  function rankPickClaim(rn, id) {
    var p = rankPicks().filter(function (x) { return x.rank === rn; })[0];
    if (!p || p.ids.indexOf(id) < 0) return { error: "Das geht nicht." };
    giveFigure(id); state.rankPick[rn] = id; ev("rankpick", { rank: rn, id: id });
    checkSets(); save(true); return { ok: true, item: itemById(id) };
  }
  function checkSets() {
    SETS.forEach(function (s) {
      var rw = itemById(s.reward);
      if (rw && !owns(rw) && s.items.every(function (id) { var x = itemById(id); return x && owns(x); })) {
        state.profile.owned.push(rw.id);
        (state.news || (state.news = { ranks: [], sets: [] })).sets.push({ set: s.name, reward: rw.label });
      }
    });
  }
  function takeNews() { var n = state.news; state.news = null; if (n && !n.cups) n.cups = []; return n && (n.ranks.length || n.sets.length || n.cups.length) ? n : null; }
  /* Münzfaktor: erste Woche ×1,5, dazu der Regler der Eltern (Dashboard) */
  function coinFactor() {
    var f = 1;
    if (state && state.created && Date.now() - state.created < 7 * 86400000) f *= 1.5;
    var r = global.WordySync && global.WordySync.remote ? (global.WordySync.remote() || {}).coinFactor : 1;
    if (typeof r === "number" && r > 0) f *= r;
    if (coinBoostOn()) f *= REAL_COIN_X;
    f *= cbX();
    return f;
  }
  /* Münzbooster (v2.196): wer „The real Unreal“ ist, bekommt dauerhaft ×3 Münzen (gilt überall, wo boost() greift); der XP-Booster entfällt für diesen Rang */
  var REAL_COIN_X = 3;
  /* Münz-Booster aus dem Pass (v2.199): Vorrat aus Einträgen {left Sekunden, x Faktor}; läuft nur während echter Übungszeit (wie der XP-Booster) und startet von selbst */
  function cbState() { if (!state.cb) state.cb = { stock: [], on: null }; if (!state.cb.stock) state.cb.stock = []; return state.cb; }
  function cbX() { var c = state && state.cb; if (!c) return 1; if (c.on && c.on.left > 0) return c.on.x || 1; return c.stock && c.stock.length ? c.stock[0].x || 1 : 1; }
  function cbInfo() { var c = state && state.cb || { stock: [] }, left = (c.on && c.on.left > 0 ? c.on.left : 0) + (c.stock || []).reduce(function (a, b) { return a + b.left; }, 0); return { x: cbX(), left: left, on: !!(c.on && c.on.left > 0), n: (c.stock || []).length + (c.on && c.on.left > 0 ? 1 : 0) }; }
  function cbTick(sec) {
    var c = state && state.cb; if (!c) return;
    while (sec > 0) {
      if (!(c.on && c.on.left > 0)) { if (c.stock && c.stock.length) c.on = c.stock.shift(); else { c.on = null; break; } }
      var use = Math.min(sec, c.on.left); c.on.left -= use; sec -= use; if (c.on.left <= 0) c.on = null;
    }
  }
  function coinBoostOn() { var m = global.WordySync && global.WordySync.remote ? (global.WordySync.remote() || {}).realBooster : "auto"; return m === "on" ? true : m === "off" ? false : realUnreal(); }

  /* ===== Endgame für Vokabelprofis (v2.201): Sterne, Drachenhort-Schatzkammer, Weltenschlange (Raid), Flawless – je Spieler im Dashboard wählbar (auto = ab „The real Unreal“) ===== */
  var EG_KEYS = ["stars", "hoard", "raid", "flawless", "pen"];
  function egMode(k) { var r = global.WordySync && global.WordySync.remote ? (global.WordySync.remote() || {}).endgame : null, m = r && r[k]; return m === "on" || m === "off" ? m : "auto"; }
  function egOn(k) { var m = egMode(k); return m === "on" ? true : m === "off" ? false : realUnreal(); }
  function egAny() { return EG_KEYS.some(egOn); }
  function eg() {
    var e = state.eg || (state.eg = {});
    if (!e.stars) e.stars = { base: null, paid: 0 };
    if (!e.hoard) e.hoard = { rooms: {}, spent: 0 };
    if (!e.raid) e.raid = { wk: "", won: 0, best: 0, tries: 0, wins: 0 };
    if (!e.flawless) e.flawless = { best: 0, wins: 0, tries: 0 };
    if (!e.pen) {   // Drachengehege: je Boss Siege (wins) und Futter (fed); bisherige Siege werden einmal nachgetragen
      e.pen = { b: {}, last: today(), done: 0 };
      for (var k = 0; k < (e.raid.wins || 0); k++) { var nm = RAID_BOSSES[k % RAID_BOSSES.length]; (e.pen.b[nm] = e.pen.b[nm] || { wins: 0, fed: 0 }).wins++; }
    }
    return e;
  }
  /* 1. Sterne: nach dem letzten Rang zählt jede weitere Strecke XP als Stern */
  var ASC_STEP = 10000;
  function ascCoins(n) { return 10000; }
  function ascInfo() {
    var e = eg().stars, xp = state.xp || 0, top = RANKS[RANKS.length - 1].xp, on = egOn("stars");
    if (!on) return { on: false, n: 0, into: 0, step: ASC_STEP, paid: e.paid, next: ascCoins(e.paid + 1) };
    if (e.base == null) e.base = xp >= top ? top : xp;   // bei „Immer an“ unterhalb des Top-Rangs zählt ab jetzt
    var d = Math.max(0, xp - e.base), n = Math.floor(d / ASC_STEP);
    return { on: true, n: n, into: d - n * ASC_STEP, step: ASC_STEP, paid: e.paid, next: ascCoins(n + 1) };
  }
  function ascCheck() {
    var i = ascInfo(); if (!i.on || i.n <= i.paid) return null;
    var e = eg().stars, sum = 0, k;
    for (k = e.paid + 1; k <= i.n; k++) sum += ascCoins(k);
    var from = e.paid; e.paid = i.n; addCoins(sum); ev("eg", { k: "star", n: i.n, coins: sum }); save(true);
    return { n: i.n, from: from, coins: sum, big: i.n % 5 === 0 };
  }
  /* 2. Drachenhort-Schatzkammer: Münzen in sechs Räume stecken (je 5 Ausbaustufen) */
  var HOARD_ROOMS = [
    { id: "berg", icon: "🪙", n: "Münzberg", d: "Ein Berg aus Gold – darauf schläft es sich gut.", deco: ["🪙", "💰", "🏆", "💎", "👑"] },
    { id: "nest", icon: "🥚", n: "Drachenei-Nest", d: "Warm und glühend. Hier schlüpfen Legenden.", deco: ["🥚", "🪺", "🐣", "🐲", "🐉"] },
    { id: "thron", icon: "👑", n: "Thronsaal", d: "Der Platz für den Herrn des Horts.", deco: ["🪑", "🕯️", "🏰", "⚜️", "👑"] },
    { id: "waffen", icon: "⚔️", n: "Waffenkammer", d: "Schwerter, Schilde und Drachentöter-Trophäen.", deco: ["🗡️", "🛡️", "⚔️", "🏹", "🔱"] },
    { id: "stern", icon: "🔭", n: "Sternwarte", d: "Von hier siehst du alle Welten.", deco: ["⭐", "🌙", "🔭", "🪐", "🌌"] },
    { id: "lava", icon: "🌋", n: "Lavasee", d: "Das heiße Herz des Horts.", deco: ["🔥", "♨️", "🌋", "☄️", "🌟"] }
  ];
  var HOARD_PRICES = [1000, 2500, 6000, 12000, 25000];
  function hoardInfo() {
    var h = eg().hoard, tot = 0, rooms = HOARD_ROOMS.map(function (r) {
      var l = h.rooms[r.id] || 0; tot += l;
      return { id: r.id, icon: r.icon, n: r.n, d: r.d, deco: r.deco, lvl: l, max: 5, price: l < 5 ? HOARD_PRICES[l] : 0, can: l < 5 && state.coins >= HOARD_PRICES[l] };
    });
    return { on: egOn("hoard"), rooms: rooms, total: tot, max: HOARD_ROOMS.length * 5, spent: h.spent, master: tot >= HOARD_ROOMS.length * 5 };
  }
  function hoardBuy(id) {
    if (!egOn("hoard")) return { ok: false, why: "off" };
    var h = eg().hoard, l = h.rooms[id] || 0;
    if (!HOARD_ROOMS.some(function (r) { return r.id === id; }) || l >= 5) return { ok: false, why: "max" };
    var pr = HOARD_PRICES[l]; if (state.coins < pr) return { ok: false, why: "coins", need: pr };
    state.coins -= pr; h.rooms[id] = l + 1; h.spent += pr; ev("eg", { k: "hoard", room: id, lvl: l + 1, price: pr }); save(true);
    return { ok: true, lvl: l + 1, price: pr, master: hoardInfo().master };
  }
  /* 3. Raid „Weltenschlange“: ein Boss pro Tag, 3 Herzen (Feld wk speichert den Tag) */
  var RAID_BOSSES = MONSTERS.filter(function (m) { return m[3]; }).map(function (m) { return m[1]; }), UR = "Ur-Ungetüm";   // Ur-Ungetüm kommt nicht in die Reihe, sondern erst nach 30 ausgewachsenen Tieren
  /* Reihenfolge der Tages-Bosse (v2.213): Element für Element (Feuer → Wasser → Erde → Luft → Schatten → Eis), innerhalb eines Elements wie in MONSTERS; nächster Boss = erstes noch nicht besiegtes Tier, danach reihum */
  var RAID_ORDER = ELEMENTS.reduce(function (a, el) { return a.concat(MONSTERS.filter(function (m) { return m[3] === el.k; }).map(function (m) { return m[1]; })); }, []);
  /* Tages-Boss (v2.229): jeden Tag ein anderes Element (nie zwei Tage hintereinander dasselbe); im Element das erste noch unbesiegte Tier, sind alle besiegt, reihum */
  function dayNum(off) { var t = today(); return Math.floor(Date.UTC(+t.slice(0, 4), +t.slice(5, 7) - 1, +t.slice(8, 10)) / 864e5) + (off || 0); }
  function nextBoss(skip, off) {
    var pb = eg().pen.b, dn = dayNum(off), nE = ELEMENTS.length;
    for (var k = 0; k < nE; k++) {
      var el = ELEMENTS[(dn + k) % nE].k, ms = MONSTERS.filter(function (m) { return m[3] === el; }).map(function (m) { return m[1]; });
      for (var i = 0; i < ms.length; i++) if (ms[i] !== skip && !(pb[ms[i]] && pb[ms[i]].wins)) return ms[i];
    }
    var el2 = ELEMENTS[dn % nE].k, ms2 = MONSTERS.filter(function (m) { return m[3] === el2; }).map(function (m) { return m[1]; }), c = ms2[Math.floor(dn / nE) % ms2.length];
    if (c === skip && ms2.length > 1) c = ms2[(ms2.indexOf(c) + 1) % ms2.length];
    return c;
  }
  /* Element im Gehege sichtbar, sobald dort ein Tier besiegt wurde oder es heute dran ist */
  function elOpen(k) { var pb = eg().pen.b, r = eg().raid, today1 = r && r.won && r.boss ? r.boss : nextBoss(), tm = monOf(today1); return (tm && tm[3] === k) || MONSTERS.some(function (m) { return m[3] === k && pb[m[1]] && pb[m[1]].wins; }); }
  function monOf(name) { for (var i = 0; i < MONSTERS.length; i++) if (MONSTERS[i][1] === name) return MONSTERS[i]; return null; }
  function urReady() { var p = eg().pen; return RAID_BOSSES.every(function (n) { return penStage(p.b[n]) >= 3; }); }
  /* Schwierigkeit je bisherigem Sieg (v2.213): 9 s: 50→120 Treffer, 8 s: 70→120, 7 s: 90→120, 6 s: 110→120, danach 120 Treffer / 6 s */
  function raidTune(w) {
    var st = [[9000, 50], [8000, 70], [7000, 90], [6000, 110]];
    for (var i = 0; i < st.length; i++) { var n = (120 - st[i][1]) / 10 + 1; if (w < n) return { qms: st[i][0], target: st[i][1] + 10 * w }; w -= n; }
    return { qms: 6000, target: 120 };
  }
  /* Boss-Besonderheiten je Element (v2.213) */
  var BOSS_MODS = {
    feuer: { ic: "🔥", n: "Flammenschaden", d: "Jeder Fehler brennt die Hälfte deiner aktuellen Serie weg." },
    wasser: { ic: "🌊", n: "Flut", d: "Jeder Fehler hebt den Wasserpegel. Bei 3 kommt die Sturmflut und kostet ein weiteres Herz. Je 5 richtige in Folge senken ihn um 1." },
    erde: { ic: "🛡️", n: "Steinschild", d: "Der erste Fehler kostet kein Herz: das Schild fängt ihn ab." },
    luft: { ic: "💨", n: "Sturmböen", d: "Die Zeit je Wort ist jedes Mal anders, mal kurz, mal lang." },
    schatten: { ic: "🌑", n: "Dunkelheit", d: "Das Wort verschwindet nach anderthalb Sekunden." },
    eis: { ic: "❄️", n: "Eisfessel", d: "Jede zehnte Aufgabe musst du eintippen." }
  };
  function modsOf(name) { if (name === UR) return ["feuer", "eis"]; var m = monOf(name); return m && m[3] ? [m[3]] : []; }
  /* Wochenboss (v2.213): einmal pro Woche, 150 Treffer, 6 s, 3 Herzen; das Element wechselt mit der Woche */
  function weekInfo() {
    var w = eg().week, mon = weekMon(today()); if (!w) w = eg().week = { wk: "", won: 0, tries: 0, wins: 0 };
    if (w.wk !== mon) { w.wk = mon; w.won = 0; w.tries = 0; }
    var idx = Math.floor(dayDiff("2026-01-05", mon) / 7), el = ELEMENTS[((idx % 6) + 6) % 6];
    return { on: egOn("raid"), won: !!w.won, tries: w.tries, wins: w.wins || 0, el: el.k, ic: el.ic, name: "Titan des Elements " + el.n, target: 150, lives: 3, qms: 6000, coins: 7500, mods: [el.k] };
  }
  function weekDone(res) {
    var w = eg().week, i = weekInfo(), out = { coins: 0, first: false }; w.tries++;
    if (res.won && !w.won) { w.won = 1; w.wins = (w.wins || 0) + 1; out.first = true; out.coins = i.coins; addCoins(i.coins); }
    ev("eg", { k: "raid", won: res.won ? 1 : 0, correct: res.correct || 0, target: 150, coins: out.coins, week: 1 }); save(true);
    return out;
  }
  function raidInfo() {
    var r = eg().raid, wk = today();
    if (r.wk !== wk) { r.wk = wk; r.won = 0; r.tries = 0; }
    var lvl = Math.min(20, r.wins || 0), pb = eg().pen.b, boss = r.won && r.boss ? r.boss : nextBoss(), nxt = nextBoss(boss, 1);
    if (urReady() && !(pb[UR] && pb[UR].wins)) { if (!r.won) boss = UR; else nxt = UR; }   // Ur-Ungetüm: erster Kampf, sobald alle 30 ausgewachsen sind
    return { on: egOn("raid"), wk: wk, won: !!r.won, wins: r.wins || 0, tries: r.tries, best: r.best || 0, lvl: lvl, boss: boss, next: nxt,
      mods: modsOf(boss), target: raidTune(r.wins || 0).target, lives: 3, qms: raidTune(r.wins || 0).qms, coins: 2500 };
  }
  function raidDone(res) {
    var r = eg().raid, i = raidInfo(), out = { first: false, coins: 0 };
    r.tries++; r.best = Math.max(r.best || 0, res.correct || 0);
    if (res.won && !r.won) { eg(); var pb = eg().pen.b; (pb[i.boss] = pb[i.boss] || { wins: 0, fed: 0 }).wins++; r.won = 1; r.boss = i.boss; r.wins = (r.wins || 0) + 1; out.first = true; out.coins = i.coins; addCoins(i.coins); var mb = penMaster(); if (mb) { out.master = true; out.bonus = mb; } }
    ev("eg", { k: "raid", won: res.won ? 1 : 0, correct: res.correct || 0, target: i.target, coins: out.coins }); save(true);
    return out;
  }
  /* 4. Flawless: 100 Wörter am Stück ohne Fehler, ein Leben */
  function flawlessInfo() {
    var f = eg().flawless;
    return { on: egOn("flawless"), best: f.best || 0, wins: f.wins || 0, tries: f.tries || 0, target: 100, qms: 8000, coins: 5000 };
  }
  function flawlessDone(res) {
    var f = eg().flawless, out = { coins: 0, first: false };
    f.tries = (f.tries || 0) + 1; f.best = Math.max(f.best || 0, res.correct || 0);
    if (res.won) { out.coins = 5000; out.first = !f.wins; f.wins = (f.wins || 0) + 1; addCoins(out.coins); }
    ev("eg", { k: "flawless", won: res.won ? 1 : 0, correct: res.correct || 0, coins: out.coins }); save(true);
    return out;
  }

  /* 5. Drachengehege: jeder besiegte Boss zieht ein und wächst (Ei, Baby, Jung, Alt). Wachstum = Siege + Futter (500 🪙), Gehege-Gold fällt täglich an (höchstens 3 Tage Vorrat) */
  var PEN_FEED = 500, PEN_GOLD = [0, 10, 20, 30], PEN_STAGE = ["Ei", "Baby", "Jung", "Alt"], PEN_CAP = 3, PEN_DONE = 25000;
  function penStage(b) { if (!b || !b.wins) return 0; var sc = b.wins + (b.fed || 0); return sc >= 9 ? 3 : sc >= 4 ? 2 : 1; }
  function awayNames() { var o = {}, r = eg().exp && eg().exp.run || {}; Object.keys(r).forEach(function (k) { (r[k].team || []).forEach(function (n) { o[n] = k; }); }); return o; }
  function penInfo() {
    var p = eg().pen, away = awayNames(), ur = urReady(), rows = MONSTERS.map(function (m) {
      var n = m[1], b = p.b[n] || { wins: 0, fed: 0 }, st = penStage(b), sc = b.wins + (b.fed || 0), lo = st === 0 ? 0 : st === 1 ? 1 : st === 2 ? 4 : 9, hi = st === 0 ? 1 : st === 1 ? 4 : st === 2 ? 9 : 9;
      return { id: m[0], name: n, emo: m[2], el: m[3], wins: b.wins, fed: b.fed || 0, stage: st, stageName: PEN_STAGE[st], gold: away[n] ? Math.floor(PEN_GOLD[st] / 2) : PEN_GOLD[st], away: away[n] || "", pct: st === 3 ? 100 : Math.round(Math.max(0, sc - lo) * 100 / (hi - lo)), max: st === 3, hatched: st > 0, locked: m[0] === "urungetuem" && !ur && st === 0, elLocked: !!m[3] && !b.wins && !elOpen(m[3]) };
    });
    var perDay = rows.reduce(function (a, r) { return a + r.gold; }, 0), days = Math.max(0, Math.min(PEN_CAP, dayDiff(p.last || today(), today())));
    var inn = rows.filter(function (r) { return r.hatched; }).length, alt = rows.filter(function (r) { return r.max; }).length;
    return { on: egOn("pen"), rows: rows, perDay: perDay, wait: perDay * days, days: days, inn: inn, alt: alt, all: alt === rows.length, done: !!p.done31, doneCoins: PEN_DONE, feed: PEN_FEED, ur: ur };
  }
  /* Abschluss: alle 31 ausgewachsen = einmalig 25.000 🪙 (egal ob durch Siege oder Futter) */
  function penMaster() { var p = eg().pen; if (p.done31 || !penInfo().all) return 0; p.done31 = 1; addCoins(PEN_DONE); ev("eg", { k: "pen", a: "master", bonus: PEN_DONE }); return PEN_DONE; }
  function penCollect() {
    var i = penInfo(); if (!i.on) return { ok: false, why: "off" };
    var p = eg().pen; p.last = today();
    if (i.wait <= 0) { save(true); return { ok: false, why: "empty" }; }
    addCoins(i.wait); ev("eg", { k: "pen", a: "gold", coins: i.wait }); save(true);
    return { ok: true, coins: i.wait };
  }
  function penFeed(name) {
    if (!egOn("pen")) return { ok: false, why: "off" };
    var p = eg().pen, b = p.b[name]; if (!b || !b.wins) return { ok: false, why: "egg" };
    if (penStage(b) >= 3) return { ok: false, why: "max" };
    var free = (p.free || 0) > 0;
    if (!free && state.coins < PEN_FEED) return { ok: false, why: "coins", need: PEN_FEED };
    var before = penStage(b), pre = penInfo().wait;
    p.last = p.last || today();
    if (free) p.free--; else state.coins -= PEN_FEED; b.fed = (b.fed || 0) + 1;
    var after = penStage(b), out = { ok: true, grew: after > before, stage: PEN_STAGE[after], name: name, master: false, bonus: 0 };
    var mb2 = after === 3 ? penMaster() : 0; if (mb2) { out.master = true; out.bonus = mb2; }
    ev("eg", { k: "pen", a: "feed", boss: name, stage: after, price: free ? 0 : PEN_FEED }); save(true);
    return out;
  }
  /* 6. Expeditionen (v2.212): ein Gebiet je Element; 1–3 ausgewachsene oder geschlüpfte Tiere losschicken. Dauer in echten Lernminuten (30/45/60) → 50/100/150 🪙,
     +50 % wenn ALLE Tiere zum Element des Gebiets gehören; bei 60 Min. gibt es eine feste Zusatzbeute je Element. Höchstens 2 Starts am Tag, Tiere unterwegs bringen kein Gehege-Gold. */
  /* Spezialbeute je Element (v2.215): wächst mit Dauer und Teamgröße; alle passend = ×1,5 */
  var EXP_FEUER = { 30: 5, 45: 10, 60: 15 }, EXP_SCHATTEN = { 30: 3, 45: 6, 60: 9 }, EXP_SCHPCT = { 30: 0.2, 45: 0.4, 60: 0.6 }, EXP_FRAC = { 30: 1 / 3, 45: 2 / 3, 60: 1 }, EXP_CAP = { wasser: 4, erde: 3 }, EXP_DAYS_MAX = 2, EXP_RETTER_COINS = 150;
  function expCalc(el, min, n, all) {
    n = Math.max(1, n | 0); var m = all ? 1.5 : 1, f = EXP_FRAC[min] || 0, o = { coins: Math.round(EXP_COINS[min] * n * m), xp: 0, cbMin: 0, cbX: 0, items: 0, days: 0, retter: false, text: "" };
    if (el === "feuer") { o.cbMin = Math.round(EXP_FEUER[min] * n * m); o.cbX = 2; o.text = "🪙 Münz-Booster ×2 · " + o.cbMin + " Min."; }
    else if (el === "schatten") { o.cbMin = Math.round(EXP_SCHATTEN[min] * n * m); o.cbX = 3; o.coins = Math.round(o.coins * (1 + EXP_SCHPCT[min])); o.retter = min === 60; o.text = "🪙 Münz-Booster ×3 · " + o.cbMin + " Min. · Münzen +" + Math.round(EXP_SCHPCT[min] * 100) + " %" + (o.retter ? " · 🛡️ Streakretter" : ""); }
    else if (el === "wasser") { o.items = Math.min(EXP_CAP.wasser, Math.max(min >= 45 ? 1 : 0, Math.floor(n * f * m + 1e-9))); o.text = o.items ? "⚡ " + o.items + " XP-Booster" : "⚡ noch kein Booster (mehr Tiere oder länger)"; }
    else if (el === "erde") { o.items = Math.min(EXP_CAP.erde, Math.max(min >= 45 ? 1 : 0, Math.floor(n * f * m + 1e-9))); o.text = o.items ? "🍖 " + o.items + "× Gratis-Futter" : "🍖 noch kein Futter (mehr Tiere oder länger)"; }
    else if (el === "luft") { o.days = Math.min(EXP_DAYS_MAX, Math.round(n * f * m * 2) / 2); o.text = "🌬️ " + String(o.days).replace(".", ",") + (o.days === 1 ? " Tag" : " Tage") + " Gehege-Gold"; }
    else if (el === "eis") { o.xp = Math.round(EXP_XP[min] * n * m); o.text = "⭐ " + o.xp.toLocaleString("de-DE") + " XP"; }
    return o;
  }
  var EXP_MIN = [30, 45, 60], EXP_COINS = { 30: 30, 45: 60, 60: 90 }, EXP_XP = { 30: 250, 45: 500, 60: 900 }, EXP_DAY = 2;   // EXP_XP: nur Eis (Wissens-Gebiet), je Tier
  var EXP_EXTRA = { feuer: "🪙 Münz-Booster ×2 (5 / 10 / 15 Min. je Tier)", wasser: "⚡ XP-Booster (⅓ / ⅔ / 1 je Tier, höchstens 4)", erde: "🍖 Gratis-Futter (⅓ / ⅔ / 1 je Tier, höchstens 3)", luft: "🌬️ Gehege-Gold (⅓ / ⅔ / 1 Tag je Tier, höchstens 2)", schatten: "🪙 Münz-Booster ×3 (3 / 6 / 9 Min. je Tier), Münzen +20 / 40 / 60 %, bei 60 Min. 🛡️ Retter", eis: "⭐ Viel XP: 250 / 500 / 900 je Tier" };
  function expState() { var p = eg(); if (!p.exp) p.exp = { run: {}, day: "", n: 0, done: 0 }; if (p.exp.day !== today()) { p.exp.day = today(); p.exp.n = 0; } return p.exp; }
  function expInfo() {
    var x = expState(), pi = penInfo(), areas = ELEMENTS.map(function (el) {
      var rows = pi.rows.filter(function (r) { return r.el === el.k; }), r = x.run[el.k], open = rows.some(function (q) { return q.max; });
      return { k: el.k, n: el.n, ic: el.ic, area: el.area, c: el.c, open: open, extra: EXP_EXTRA[el.k], run: r ? { team: r.team.slice(), min: r.min, left: Math.max(0, Math.round(r.left)), ready: r.left <= 0, pct: Math.round(100 * (1 - Math.max(0, r.left) / (r.min * 60))), coins: r.coins, xp: r.xp || 0, text: r.text || "", all: r.all } : null };
    });
    return { on: egOn("pen"), areas: areas, startsLeft: Math.max(0, EXP_DAY - x.n), mins: EXP_MIN, coinsBy: EXP_COINS, xpBy: EXP_XP, rows: pi.rows };
  }
  function expStart(el, team, min) {
    if (!egOn("pen")) return { ok: false, why: "off" };
    var x = expState(), info = expInfo(), a = info.areas.filter(function (q) { return q.k === el; })[0];
    if (!a || !a.open) return { ok: false, why: "closed" };
    if (x.run[el]) return { ok: false, why: "busy" };
    if (x.n >= EXP_DAY) return { ok: false, why: "limit" };
    if (EXP_MIN.indexOf(min) < 0) return { ok: false, why: "min" };
    team = (team || []).filter(function (n, i, l) { return l.indexOf(n) === i; });
    if (team.length < 1 || team.length > 3) return { ok: false, why: "team" };
    var away = awayNames(), ok = team.every(function (n) { var r = info.rows.filter(function (q) { return q.name === n; })[0]; return r && r.hatched && !away[n]; });
    if (!ok) return { ok: false, why: "team" };
    var all = team.every(function (n) { var m = monOf(n); return m && m[3] === el; }), cc = expCalc(el, min, team.length, all), coins = cc.coins, xp = cc.xp;
    x.run[el] = { team: team, min: min, left: min * 60, all: all, coins: coins, xp: xp, cbMin: cc.cbMin, cbX: cc.cbX, items: cc.items, days: cc.days, retter: cc.retter, text: cc.text }; x.n++;
    ev("eg", { k: "exp", a: "start", el: el, n: team.length, min: min, all: all ? 1 : 0 }); save(true);
    return { ok: true, coins: coins, xp: xp, all: all, text: cc.text };
  }
  function expTick(sec) { var x = state && state.eg && state.eg.exp; if (!x || !sec) return; Object.keys(x.run).forEach(function (k) { if (x.run[k].left > 0) x.run[k].left = Math.max(0, x.run[k].left - sec); }); }
  function expCollect(el) {
    var x = expState(), r = x.run[el]; if (!r || r.left > 0) return { ok: false, why: "wait" };
    var out = { ok: true, coins: r.coins, xp: 0, extra: "", all: r.all, min: r.min }; addCoins(r.coins);
    if (r.xp) out.xp = addXp(r.xp);
    if (r.text && el !== "eis") out.extra = r.text;
    if (r.cbMin) cbState().stock.push({ left: r.cbMin * 60, x: r.cbX });
    if (el === "wasser" && r.items) pathState().boost.stock += r.items;
    if (el === "erde" && r.items) { var p = eg().pen; p.free = (p.free || 0) + r.items; }
    if (el === "luft" && r.days) { var pd = penInfo().perDay, g = Math.round(pd * r.days); if (g) { out.coins += g; addCoins(g); } }
    if (r.retter) { var sk = state.streak || (state.streak = {}); if ((sk.freezes || 0) >= STREAK_FREEZE_MAX) { out.coins += EXP_RETTER_COINS; addCoins(EXP_RETTER_COINS); } else sk.freezes = (sk.freezes || 0) + 1; }
    if (!r.text && r.min === 60 && el !== "eis" && !r.cbMin && !r.items && !r.days) {   // alte laufende Expedition (vor 2.215): bisheriges Zusatzgeschenk
      out.extra = EXP_EXTRA[el];
      if (el === "feuer") cbState().stock.push({ left: 900, x: 2 }); else if (el === "wasser") pathState().boost.stock++; else if (el === "erde") { var p0 = eg().pen; p0.free = (p0.free || 0) + 1; }
      else if (el === "luft") { var pd0 = penInfo().perDay; if (pd0) { out.coins += pd0; addCoins(pd0); } }
      else if (el === "schatten") { var sk0 = state.streak || (state.streak = {}); sk0.freezes = Math.min(STREAK_FREEZE_MAX, (sk0.freezes || 0) + 1); }
    }
    delete x.run[el]; ev("eg", { k: "exp", a: "collect", el: el, coins: out.coins, xp: r.xp || 0, min: r.min, all: r.all ? 1 : 0 }); save(true);
    return out;
  }
  /* 7. Maskottchen (v2.213): ein ausgewachsenes Tier wählen; Stufe 3 glücklich, 2 hungrig, 1 traurig, 0 winzig. Jeder Tag ohne Futter = eine Stufe weniger, Füttern (500 🪙, einmal am Tag) = eine Stufe mehr. Wechseln ist gratis. Nur Zierde. */
  var MASCOT_FEED = 500, MASCOT_NAME = ["Winziges Schläfchen", "Traurig", "Hungrig", "Glücklich"];
  function mascotSettle() {
    var m = eg().mascot; if (!m) return null;
    var t = today(); if (!m.ref) m.ref = t;
    if (m.ref < t) { var decay = dayDiff(m.ref, t) - (m.fed && m.fed > m.ref && m.fed <= t ? 1 : 0); if (decay > 0) m.lvl = Math.max(0, m.lvl - decay); m.ref = t; }
    return m;
  }
  function mascotInfo() {
    var on = egOn("pen"), m = on ? mascotSettle() : null, ok = penInfo().rows.filter(function (r) { return r.max; });
    var r = m ? monOf(m.name) : null;
    return { on: on, has: !!m, name: m && m.name, emo: r ? r[2] : "", el: r ? r[3] : "", lvl: m ? m.lvl : 0, stateName: m ? MASCOT_NAME[m.lvl] : "", fedToday: !!(m && m.fed === today()), canFeed: !!(m && m.lvl < 3 && m.fed !== today()), price: MASCOT_FEED, choices: ok.map(function (q) { return { name: q.name, emo: q.emo }; }) };
  }
  function mascotPick(name) {
    if (!egOn("pen")) return { ok: false, why: "off" };
    var r = penInfo().rows.filter(function (q) { return q.name === name && q.max; })[0]; if (!r) return { ok: false, why: "alt" };
    var old = eg().mascot, t = today();
    if (old && old.name === name) return { ok: true, same: true };
    eg().mascot = { name: name, lvl: old ? old.lvl : 3, fed: old ? old.fed : "", ref: t }; if (old) mascotSettleSafe(); save(true);
    return { ok: true };
  }
  function mascotSettleSafe() { }
  function mascotFeed() {
    var m = eg().mascot; if (!m || !egOn("pen")) return { ok: false, why: "none" };
    mascotSettle();
    if (m.lvl >= 3) return { ok: false, why: "full" };
    if (m.fed === today()) return { ok: false, why: "done" };
    if (state.coins < MASCOT_FEED) return { ok: false, why: "coins", need: MASCOT_FEED };
    state.coins -= MASCOT_FEED; m.lvl++; m.fed = today(); m.ref = today();
    ev("eg", { k: "mascot", a: "feed", boss: m.name, price: MASCOT_FEED }); save(true);
    return { ok: true, lvl: m.lvl, stateName: MASCOT_NAME[m.lvl] };
  }
  function realUnreal() { return !!(state && rankOf(state.xp || 0).rank.t === "real-unreal"); }
  /* Verwechslungsgefahr (v2.198): zwei Wörter dürfen nie zusammen in einer Auswahl-Aufgabe stehen, wenn eines als Alternativantwort des anderen gilt (data/alternativen.js)
     oder beide ein deutsches Wort (ab 4 Buchstaben) gemeinsam haben, z. B. „der Teppich“ bei rug und carpet. Wirkt nur auf die falschen Antworten. */
  var DE_STOP = { "der": 1, "die": 1, "das": 1, "ein": 1, "eine": 1, "sich": 1, "etwas": 1, "jemanden": 1, "jemandem": 1, "auch": 1, "oder": 1, "nicht": 1 };
  function plainEnKey(x) { return String(x || "").toLowerCase().replace(/^to\s+/, "").trim(); }
  function deToks(x) { return String(x || "").toLowerCase().replace(/\([^)]*\)/g, " ").split(/[^a-zäöüß]+/).filter(function (t) { return t.length >= 4 && !DE_STOP[t]; }); }
  function confusable(a, b) {
    if (!a || !b) return false;
    var A = global.ALTS || {}, ka = String(a.en).toLowerCase().trim(), kb = String(b.en).toLowerCase().trim(), pa = plainEnKey(a.en), pb = plainEnKey(b.en);
    function has(key, other) { var l = A[key]; return Array.isArray(l) && l.some(function (t) { var q = String(t).toLowerCase().trim(); return q === other || plainEnKey(q) === plainEnKey(other); }); }
    if (has(ka, kb) || has(kb, ka) || has("to " + pa, kb) || has(pa, kb) || has("to " + pb, ka) || has(pb, ka)) return true;
    var ta = deToks(a.de), tb = deToks(b.de);
    return ta.some(function (t) { return tb.indexOf(t) >= 0; });
  }
  function boost(c) { return c > 0 ? Math.max(1, Math.round(c * coinFactor())) : c; }
  /* Einmaleins-Training (js/einmaleins.js): XP und Münzen für Spaß und Abwechslung, mit eigenen Tageslimits (150 XP, 150 Münzen); zählt nicht als Übungszeit, Tagesziel oder Mission.
     r = { kind: "blitz" | "stimmts" | "match", score, errors, record, complete } */
  var MAL_XP_DAY = 150, MAL_COINS_DAY = 150;
  function malInfo() {   // für das Eltern-Dashboard: Rekorde und Aufgaben, bei denen es noch hakt
    var m = state.mal; if (!m) return null;
    var weak = Object.keys(m.f || {}).map(function (k) { return { k: k, no: m.f[k].no || 0, ok: m.f[k].ok || 0 }; }).filter(function (x) { return x.no > 0; })
      .sort(function (a, b) { return (b.no - b.ok * 0.5) - (a.no - a.ok * 0.5); }).slice(0, 8);
    return { best: m.best || {}, weak: weak, on: state.settings.einmaleins === true };
  }
  /* Medienvertrag: Serie + Tagesbonus zählen erst, wenn Englisch-Ziel UND (bei aktivem Mathe) das Mathe-Ziel geschafft sind */
  function mathContract() { return mathMode() === "on"; }
  function mathGoalMin() { var c = mathCfg(); return mathContract() ? Math.max(1, Math.min(60, +(c && c.min) || 5)) : 0; }
  function mathDoneToday() { var g = mathGoalMin(); return g === 0 || ((state.daily && state.daily.mathSec) || 0) >= g * 60; }
  function streakTick(rewards) {
    var d = state.daily; rewards = rewards || {};
    if (!d || !d.done || !mathDoneToday() || state.streak.last === d.date) return false;
    state.streak.count += 1; state.streak.last = d.date;
    state.streak.best = Math.max(state.streak.best, state.streak.count);
    rewards.streakUp = true;
    var fzM = Math.floor(state.streak.count / 5) * 5;   // 2.203.3: Meilenstein gilt als erreicht, auch wenn die Serie (z. B. durch „Serie setzen“) darüber hinweggesprungen ist
    if (fzM > (state.streak.fzAt || 0)) { state.streak.fzAt = fzM; if ((state.streak.freezes || 0) < STREAK_FREEZE_MAX) { state.streak.freezes = (state.streak.freezes || 0) + 1; rewards.freezeUp = true; ev("streakfreeze", { got: 1, left: state.streak.freezes }); } }
    var sb = STREAK_BONUS[state.streak.count];
    if (sb) logCoins("serie", sb, state.streak.count + " Tage am Stück!");
    return true;
  }
  /* Mathe-Pfad (v2.191): Woche Mo–So, jeder Tag = Tagesstation, Samstag Mathe-Boss mit Truhe; Sterne je Tag nach Fehlerquote. state.mpath = {days:{datum:{stars}}, boss:{montag:1}} */
  var MATH_BOSS_MIN = 6, MATH_BOSS_COINS = 30;
  function mpath() { if (!state.mpath) state.mpath = { days: {}, boss: {} }; return state.mpath; }
  function mathStarsSave() {
    var d = state.daily, g = mathGoalMin(); if (!d || !g || (d.mathSec || 0) < g * 60) return;
    var right = d.mathRight || 0, wrong = d.mathWrong || 0, tot = Math.max(1, right + wrong), e = wrong / tot;
    mpath().days[d.date] = { stars: e <= 0.1 ? 3 : e <= 0.25 ? 2 : 1 };
  }
  function mathBossWin() {
    var m = mpath(), mon = weekMon(today()); if (m.boss[mon]) return;
    m.boss[mon] = 1; var c = boost(MATH_BOSS_COINS); addCoins(c); state.daily.mathBossCoins = c;
  }
  function mathPathInfo() {
    var m = mpath(), t = today(), mon = weekMon(t), days = [], i, k, cur = mathInfo();
    for (i = 0; i < 7; i++) {
      k = dayAdd(mon, i); var rec = m.days[k], isT = k === t;
      days.push({ date: k, wd: i, today: isT, future: k > t, done: !!rec || (isT && !!cur && cur.done), stars: rec ? rec.stars : 0, boss: i === 5 });
    }
    return { mon: mon, days: days, bossDone: !!m.boss[mon], bossCoins: boost(MATH_BOSS_COINS), bossMin: MATH_BOSS_MIN, saturday: wdIndex(t) === 5, on: mathContract() };
  }
  var MATH_STEPS = ["blitz", "weg", "match"];   // Tagesstation: 1 Grundrechenarten-Blitz, 2 Trick/Rechenweg, 3 Gedächtnis (Match)
  function mathInfo() {
    if (!mathContract()) return null;
    rollDay(); var d = state.daily, g = mathGoalMin(), sec = d.mathSec || 0, kinds = d.mathKinds || [];
    var next = MATH_STEPS.filter(function (k) { return kinds.indexOf(k) < 0; })[0] || "blitz";
    if (wdIndex(today()) === 5 && !(state.mpath && state.mpath.boss && state.mpath.boss[weekMon(today())])) next = "boss";
    return { min: g, sec: sec, pct: Math.min(100, Math.round(sec * 100 / (g * 60))), done: sec >= g * 60, next: next, kinds: kinds, steps: MATH_STEPS };
  }
  function malReward(r) {
    var xp = 0, coins = 0, capped = false;
    if (r && r.sec > 0) { rollDay(); state.daily.mathSec = (state.daily.mathSec || 0) + Math.min(1800, Math.round(r.sec)); state.daily.mathRight = (state.daily.mathRight || 0) + (r.score || 0); state.daily.mathWrong = (state.daily.mathWrong || 0) + (r.errors || 0);
      if (r.complete) { var mk = state.daily.mathKinds = state.daily.mathKinds || []; if (mk.indexOf(r.kind) < 0) mk.push(r.kind); } if (r.boss && r.complete && r.score >= MATH_BOSS_MIN) mathBossWin();
      mathStarsSave(); if (streakTick()) save(true); }   // Mathe-Zeit getrennt von der Englisch-Lernzeit (Medienvertrag)
    if (r && r.complete && r.score > 0) {
      rollDay(); var d = state.daily;
      if (r.kind === "match") { xp = r.errors === 0 ? 25 : 15; coins = r.errors === 0 ? 8 : 4; }
      else { xp = Math.min(30, r.score); coins = Math.min(10, Math.floor(r.score / 5)); }
      if (r.timed === false) { xp = Math.ceil(xp / 2); coins = Math.floor(coins / 2); r.record = false; }   // ohne Zeit: halbe Belohnung, kein Rekordbonus
      if (r.record) coins += 5;
      var xl = Math.max(0, MAL_XP_DAY - (d.malXp || 0)), cl = Math.max(0, MAL_COINS_DAY - (d.malCoins || 0));
      capped = xp > xl || coins > cl; xp = Math.min(xp, xl); coins = Math.min(coins, cl);
      d.malXp = (d.malXp || 0) + xp; d.malCoins = (d.malCoins || 0) + coins;
      if (xp) xp = addXp(xp);
      coins = boost(coins); if (coins) addCoins(coins);
      save(true);
    }
    var md = checkMedals(); if (md.length) save(true);
    return { xp: xp, coins: coins, capped: capped, medals: md };
  }
  /* Wissens-Häppchen (v2.225, js/wissen.js, data/wissen.js): Lesezeit zählt zur Lernzeit (daily.sec, Tagesziel, Serie), höchstens WISS_SEC_DAY je Tag, damit Englisch nicht ersetzt wird; getrennt erfasst in daily.wissSec und im Ereignis "wiss" (Dashboard).
     state.wiss = {read:{id:{ts, q:0|1|undefined}}}. r = {id, sec, quiz: true|false|undefined (Quizfrage beantwortet: richtig?)} */
  var WISS_SEC_DAY = 600, WISS_XP_DAY = 60, WISS_COINS_DAY = 25;
  function wissState() { if (!state.wiss) state.wiss = { read: {} }; return state.wiss; }
  function wissInfo() {
    var w = wissState(), ids = Object.keys(w.read), right = ids.filter(function (k) { return w.read[k].q === 1; }).length;
    rollDay(); var d = state.daily;
    return { read: w.read, n: ids.length, right: right, secToday: d.wissSec || 0, secMax: WISS_SEC_DAY, xpToday: d.wissXp || 0, readToday: d.wissN || 0 };
  }
  function wissReward(r) {
    rollDay(); var d = state.daily, w = wissState(), rec = w.read[r.id], first = !rec, xp = 0, coins = 0, rewards = { coins: 0, goalReached: false };
    if (first && (r.sec || 0) < 10) return { skip: true, xp: 0, coins: 0, counted: 0 };   // zu schnell durchgeklickt: zählt nicht
    if (first) { rec = w.read[r.id] = { ts: Date.now() }; d.wissN = (d.wissN || 0) + 1; xp += 10; coins += 5; }
    var sec = Math.max(0, Math.min(600, Math.round(r.sec || 0))), counted = Math.max(0, Math.min(sec, WISS_SEC_DAY - (d.wissSec || 0)));
    if (counted > 0) { d.sec += counted; state.totals.sec += counted; d.wissSec = (d.wissSec || 0) + counted; state.totals.wissSec = (state.totals.wissSec || 0) + counted; }
    var qs = -1;
    if (r.quiz === true || r.quiz === false) { qs = r.quiz ? 1 : 0; if (r.quiz && rec.q !== 1) { xp += 5; coins += 3; rec.q = 1; } else if (!r.quiz && rec.q === undefined) rec.q = 0; }
    var xl = Math.max(0, WISS_XP_DAY - (d.wissXp || 0)), cl = Math.max(0, WISS_COINS_DAY - (d.wissCoins || 0));
    xp = Math.min(xp, xl); coins = Math.min(coins, cl); d.wissXp = (d.wissXp || 0) + xp; d.wissCoins = (d.wissCoins || 0) + coins;
    if (xp) xp = addXp(xp);
    coins = coins ? boost(coins) : 0; if (coins) { addCoins(coins); addCl("wiss", coins); }
    if (d.sec >= goalMin() * 60 && !d.done) {
      d.done = true; rewards.goalReached = true; rewards.stamp = passStamp(); var zc = boost(GOAL_COINS); addCoins(zc); addCl("ziel", zc); rewards.coins += zc;
      bumpMission("goal", 1); streakTick(rewards);
    }
    var md = checkMedals(); save(true);
    return { medals: md, xp: xp, coins: coins + rewards.coins, counted: counted, first: first, q: qs, goalReached: rewards.goalReached, capped: counted < sec };
  }
  function avgCoins() {
    var h = (state && state.coinHist) || {}, ks = Object.keys(h).sort().slice(-14), sum = 0;
    ks.forEach(function (k) { sum += h[k]; });
    return ks.length >= 2 ? Math.max(20, Math.round(sum / ks.length)) : 50;
  }
  /* Tagesangebot: ein Stück täglich 20 % günstiger */
  function dealItem() {
    var t = today();
    if (!state.deal || state.deal.day !== t) {
      var c = SHOP.filter(function (x) { return x.kind !== "sticker" && !x.reward && !x.pass && x.cost >= 90 && !owns(x) && state.xp >= minXp(x) && shopVisible(x); }), h = 0;
      for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0;
      state.deal = { day: t, id: c.length ? c[h % c.length].id : null };
    }
    var it = state.deal.id ? itemById(state.deal.id) : null;
    return it && !owns(it) ? it : null;
  }
  function priceOf(it) {
    var d = dealItem(), p = d && d.id === it.id ? Math.round(it.cost * 0.8 / 5) * 5 : it.cost, sd = setDealFor(it);
    return sd ? Math.min(p, sd.price) : p;
  }
  /* Set-Angebote: nur an einem bestimmten Tag, jedes Teil des Sets zum Aktionspreis */
  var SET_DEALS = [{ set: "eis", day: "2026-10-07", price: 50 }];
  function setDealFor(it) {
    if (!it.bundle || owns(it)) return null;
    var t = today();
    return SET_DEALS.filter(function (d) { return d.set === it.bundle && d.day === t; })[0] || null;
  }
  function activeSetDeal() {
    var t = today(), d = SET_DEALS.filter(function (x) { return x.day === t; })[0];
    if (!d) return null;
    var s = SETS.filter(function (x) { return x.id === d.set; })[0];
    if (!s) return null;
    var parts = s.items.map(itemById).filter(function (x) { return x && !owns(x); });
    return parts.length ? { set: s, price: d.price, parts: parts, total: parts.reduce(function (a, x) { return a + d.price; }, 0) } : null;
  }
  /* Komplettes Set zum Aktionspreis: nur wenn alle fehlenden Teile freigeschaltet sind und die Münzen reichen */
  function buySet() {
    var d = activeSetDeal(); if (!d) return { error: "Das Angebot gibt es heute nicht mehr." };
    var open = d.parts.filter(function (x) { return state.xp >= minXp(x); }), locked = d.parts.filter(function (x) { return state.xp < minXp(x); }), sum = open.length * d.price;
    if (!open.length) return { error: locked[0].label + " gibt es erst ab Rang " + locked[0].rank + "." };
    if (state.coins < sum) return { error: "Dafür fehlen noch " + (sum - state.coins) + " Münzen." };
    var got = []; open.forEach(function (x) { var r = buy(x.id); if (r.ok) got.push(x.label); });
    return { ok: true, items: got, total: sum, locked: locked.map(function (x) { return x.label + " (ab " + x.rank + ")"; }) };
  }

  /* ---------- Pass: ein Monat aus Wochen-Sets ---------- */
  var PASS_DEFAULT = { id: "eiswelt1", title: "Eiswelt", theme: "ice", weeks: [
    { title: "Der Eisbär", need: 5, items: ["av:eisbaer", "dn:eislauf"], slot: 1, coins: 50 },
    { title: "Pinguin-Party", need: 5, items: ["av:eispingu", "dn:moonwalk"], slot: 0, boost: 1, coins: 50 },
    { title: "Robben-Rutsche", need: 5, items: ["av:eisrobbe", "dn:drehung"], slot: 0, coins: 50 },
    { title: "Der Eiskönig", need: 6, items: ["av:eiskoenig", "dn:sieg"], slot: 0, coins: 100 }],
    finale: { title: "Eiskönigs Schatz", items: ["fr:eis", "of:polar", "fx:schnee"], slot: 0, boost: 1, coins: 200 } };
  function passSeason() {
    var r = global.WordySync && global.WordySync.remote ? (global.WordySync.remote() || {}).season : null;
    return r && Array.isArray(r.weeks) && r.weeks.length ? r : PASS_DEFAULT;
  }
  function passState() {
    var s = passSeason(), p = state.pass;
    if (!p || p.sid !== s.id) {   // Pass-Wechsel: alten Stand ablegen, früheren Stand desselben Passes zurückholen (sonst gingen beim Neuladen, solange der Server-Pass noch nicht da ist, die Abholungen verloren)
      if (!state.passArch) state.passArch = {};
      if (p && p.sid) state.passArch[p.sid] = p;
      p = state.pass = state.passArch[s.id] || { sid: s.id, start: s.start || today(), claimed: {}, fin: 0 };
    }
    if (!p.fix1 && s !== PASS_DEFAULT) {   // einmalige Reparatur (2.203.2): Wochen, deren Pass-Gegenstände schon da sind, gelten als abgeholt (Abholstand ging früher beim Neuladen verloren)
      p.fix1 = 1; if (!p.tiers) p.tiers = {};
      var pidx = Math.floor(dayDiff(p.start, today()) / 7);
      s.weeks.forEach(function (w, n) {
        var its = (w.items || []).map(itemById).filter(Boolean);
        if (its.length && its.every(function (x) { return owns(x); })) { p.claimed[n + 1] = 1; if (n < pidx) PASS_TIERS.forEach(function (t) { p.tiers[(n + 1) + t.k] = 1; }); }
      });
      var fit = ((s.finale && s.finale.items) || []).map(itemById).filter(Boolean);
      if (fit.length && fit.every(function (x) { return owns(x); })) p.fin = 1;
    }
    if (s.start && p.start !== s.start && !Object.keys(p.claimed).length) p.start = s.start;   // Startdatum der Eltern übernehmen, solange noch nichts abgeholt ist
    return p;
  }
  function dayAdd(k, n) { var d = new Date(k + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function mathSecOf(k) { return k === today() ? ((state.daily && state.daily.mathSec) || 0) : ((state.history[k] && state.history[k].mathSec) || 0); }
  function daySecOf(k) { return k === today() ? ((state.daily && state.daily.sec) || 0) : ((state.history[k] && state.history[k].sec) || 0); }
  function dayDone(k) { var c = mathCfg(); return k <= today() && (planMin(k) === 0 || daySecOf(k) >= goalMin(k) * 60) && (!mathContract() || !c || !c.since || k < c.since || mathSecOf(k) >= mathGoalMin() * 60); }
  var PASS_CREW = 10;   // Crew-Bonus: mit der Crew ein Wochenziel geholt
  var PASS_MOTTO = ["Wochenthema: Auf die Plätze, los!", "Wochenthema: Dranbleiben zahlt sich aus", "Wochenthema: Halbzeit, jetzt Vollgas", "Wochenthema: Das große Finale naht"];
  var PASS_TIERS = [{ k: "bronze", d: 3, c: 5 }, { k: "silber", d: 5, c: 10 }, { k: "gold", d: 7, c: 20 }];   // Wochenstufen: kleine Münzen, damit auch 3 bis 4 Tage etwas bringen
  function passInfo() {
    var s = passSeason(), p = passState(), t = today(), idx = Math.floor(dayDiff(p.start, t) / 7), weeks = [];
    s.weeks.forEach(function (w, n) {
      var ws = dayAdd(p.start, n * 7), days = [], cnt = 0;
      for (var i = 0; i < 7; i++) { var k = dayAdd(ws, i), ok = dayDone(k); if (ok) cnt++; days.push({ k: k, ok: ok, today: k === t, future: k > t, joker: false }); }
      var joker = false;   // Joker-Tag: ein verpasster, schon vergangener Tag pro Woche zählt trotzdem mit (wenn mindestens ein Tag geschafft ist)
      if (cnt >= 1) for (var jx = 0; jx < 7; jx++) { var dj = days[jx]; if (!dj.ok && !dj.today && !dj.future) { dj.joker = true; joker = true; cnt++; break; } }
      var makeup = false, dsT = daySecOf(t);   // Nachholen: wer heute das doppelte Tagesziel schafft, holt einen weiteren verpassten Tag der Woche nach
      if (cnt >= 1 && n === idx && goalMin(t) > 0 && dsT >= goalMin(t) * 120) for (var mx = 0; mx < 7; mx++) { var dm = days[mx]; if (!dm.ok && !dm.joker && !dm.today && !dm.future) { dm.makeup = true; makeup = true; cnt++; break; } }
      var cdays = (state.crew && state.crew.days) || [], crewOk = days.some(function (d) { return cdays.indexOf(d.k) >= 0; });
      var claimed = !!p.claimed[n + 1], ready = cnt >= w.need, tg = p.tiers || {};
      var tiers = PASS_TIERS.map(function (t) { return { k: t.k, d: t.d, c: t.c, ok: cnt >= t.d, got: !!tg[(n + 1) + t.k] }; });
      weeks.push({ tiers: tiers, makeup: makeup, crew: { ok: crewOk, got: !!tg[(n + 1) + 'crew'], c: PASS_CREW }, motto: PASS_MOTTO[n % PASS_MOTTO.length], n: n + 1, title: w.title, need: w.need, cnt: cnt, joker: joker, days: days, items: w.items || [], slot: w.slot || 0, boost: w.boost || 0, cmin: w.cmin || 0, cx: w.cx || 2, coins: w.coins || 0, claimed: claimed, ready: ready && !claimed,
        state: claimed ? "claimed" : ready ? "ready" : n === idx ? "cur" : n < idx ? "missed" : "future", left: n === idx ? 7 - dayDiff(ws, t) : null });
    });
    var all = weeks.every(function (w) { return w.claimed; });
    var mains = s.weeks.map(function (w) { var its = (w.items || []).map(itemById).filter(Boolean); return (its.filter(function (x) { return x.kind === "avatar"; })[0] || its[0] || {}).id; }).filter(Boolean);
    var coll = { have: mains.filter(function (id) { return owns(itemById(id)); }).length, total: mains.length };
    return { coll: coll, season: s, start: p.start, idx: idx, started: idx >= 0, over: idx >= s.weeks.length, weeks: weeks, fin: { ready: all && !p.fin && !!s.finale, claimed: !!p.fin, def: s.finale || null } };
  }
  function passGrant(rw) {
    var got = [], slot = 0, extra = 0;
    (rw.items || []).forEach(function (id) {
      var it = itemById(id); if (!it || owns(it)) return;
      state.profile.owned.push(id); got.push({ id: id, label: it.label, kind: it.kind, val: it.val, rar: rarityOf(it) });
    });
    if (rw.slot) { var n = stickerSlots(); if (n < MAX_STICKERS) { state.profile.stickerSlots = n + 1; slot = 1; } else extra = 25; }
    var c = Math.max(0, Math.round(+rw.coins || 0)) + extra; if (c) parentCoins(c);
    var bo = Math.max(0, Math.min(3, Math.round(+rw.boost || 0))); if (bo) pathState().boost.stock += bo;   // XP-Booster als Pass-Geschenk
    var cm = Math.max(0, Math.min(480, Math.round(+rw.cmin || 0))), cx = +rw.cx >= 3 ? 3 : 2; if (cm) { cbState().stock.push({ left: cm * 60, x: cx }); ev("cboost", { k: "got", min: cm, x: cx }); }   // Münz-Booster als Pass-Geschenk (läuft ab dem nächsten Üben)
    checkSets();
    return { items: got, slot: slot, coins: c, boost: bo, cmin: cm, cx: cx };
  }
  /* Stempel: einmal pro Tag animieren, wenn das Tagesziel geschafft ist */
  function stampNew(k) { var p = passState(); if (!p.stamped) p.stamped = {}; if (p.stamped[k]) return false; p.stamped[k] = 1; save(true); return true; }
  function passStamp() {   // für die Ergebnisseite: Stand der aktuellen Pass-Woche
    var info = passInfo(); if (!info.started || info.over) return null;
    var w = info.weeks[Math.min(info.idx, info.weeks.length - 1)]; return w ? { n: w.n, cnt: w.cnt, need: w.need, joker: w.joker, title: info.season.title } : null;
  }
  function claimPassWeek(n) {
    var info = passInfo(), w = info.weeks[n - 1];
    if (!w || w.claimed) return { error: "Schon abgeholt." };
    if (w.cnt < w.need) return { error: "Noch " + (w.need - w.cnt) + " Tage fehlen." };
    passState().claimed[n] = 1;
    var r = passGrant(w); r.ok = true; r.week = w; save(true); return r;
  }
  function claimPassTier(n, k) {
    var w = passInfo().weeks[n - 1], t = w && w.tiers.filter(function (x) { return x.k === k; })[0];
    if (!t || t.got) return { error: "Schon abgeholt." };
    if (!t.ok) return { error: "Noch " + (t.d - w.cnt) + " Tage fehlen." };
    var p = passState(); if (!p.tiers) p.tiers = {}; p.tiers[n + k] = 1;
    parentCoins(t.c); save(true); return { ok: true, coins: t.c, k: k };
  }
  function claimPassCrew(n) {
    var w = passInfo().weeks[n - 1]; if (!w || w.crew.got) return { error: "Schon abgeholt." };
    if (!w.crew.ok) return { error: "Hol zuerst ein Crew-Wochenziel." };
    var p = passState(); if (!p.tiers) p.tiers = {}; p.tiers[n + "crew"] = 1; parentCoins(PASS_CREW); save(true); return { ok: true, coins: PASS_CREW };
  }
  function claimPassFinale() {
    var info = passInfo(); if (!info.fin.ready) return { error: "Erst alle Wochen abholen." };
    passState().fin = 1;
    var r = passGrant(info.fin.def); r.ok = true; save(true); return r;
  }
  function passMeta() {
    var i = passInfo();
    return { id: i.season.id, title: i.season.title, start: i.start, idx: i.idx, weeks: i.weeks.map(function (w) { return { n: w.n, cnt: w.cnt, need: w.need, c: w.claimed ? 1 : 0 }; }), fin: i.fin.claimed ? 1 : 0 };
  }
  var RAR_ORDER = { common: 0, rare: 1, epic: 2, legend: 3, unreal: 4 };   // „Unreal“ = Stufe über legendär, ab Rang Unreal
  function rarityOf(it) { return it.rar || (it.cost <= 120 ? "common" : it.cost <= 350 ? "rare" : it.cost <= 800 ? "epic" : "legend"); }
  function shopCatalog() { return SHOP.filter(function (x) { return x.kind !== "sticker" && !x.reward && x.cost > 0 && SHOP_WEEK[x.id] != null; }).map(function (x) { return [x.id, x.label, x.kind, SHOP_WEEK[x.id] || 0]; }); }
  function shopWeeks() { var o = {}; SHOP.forEach(function (x) { if (x.kind !== "sticker" && !x.reward) o[x.id] = SHOP_WEEK[x.id] || 0; }); return o; }
  function shopList() { return SHOP.filter(function (x) { return ["avatar", "dance", "outfit", "kit", "fx", "frame", "title", "bg"].indexOf(x.kind) >= 0 && x.cost > 0 || x.kind === "dance"; }).map(function (x) { return [x.id, x.label, x.kind]; }); }

  /* ---------- Showroom: alles Gesammelte, Medaillen, Sammler-Pokale, Favoriten ---------- */
  function favs() { var f = state.profile.favs; if (!Array.isArray(f)) f = state.profile.favs = []; return f; }
  function toggleFav(id) { var f = favs(), i = f.indexOf(id); if (i >= 0) f.splice(i, 1); else { f.push(id); while (f.length > 3) f.shift(); } save(true); return i < 0; }
  /* ---------- Abzeichen: Kategorien mit Stufenleitern (1, 5, 10, 25, 50, 100 …) ----------
     Jede Leiter liest einen Zählerstand (aus Lernstand, state.totals usw.) und vergibt je Stufe ein Abzeichen (Seltenheit steigt mit der Stufe, die höchste lange Stufe ist „Unreal“).
     IDs: md:<Kürzel><Schwelle>; alte IDs (boss1, serie7, w25, duel5, chal7 …) bleiben gültig. Zählerstände ab v2.138: state.totals.perfect/rounds/games. */
  function kfmt(n) { return n >= 1000 ? (n % 1000 ? (n / 1000).toString().replace(".", ",") : n / 1000) + "K" : String(n); }
  function nfmt(n) { return n.toLocaleString("de-DE"); }
  function ladderRar(i, n) { return n >= 7 && i === n - 1 ? "unreal" : (i / Math.max(1, n - 1)) < 0.25 ? "common" : (i / Math.max(1, n - 1)) < 0.5 ? "rare" : (i / Math.max(1, n - 1)) < 0.78 ? "epic" : "legend"; }
  function medalGroups() {
    var ps = pathState(), st = stats(), t = state.totals || {}, groups = [];
    var bosses = pathStations().filter(function (x) { return x.last && ps.stars[x.id]; }).length, stations = Object.keys(ps.stars || {}).length;
    /* Wörter-Abzeichen zählen über ALLE geübten Wörter (nicht nur die gerade gewählten Gruppen) und nie unter den bisherigen Höchststand (v2.173.7) */
    var all = [0, 0, 0, 0, 0]; Object.keys(state.w || {}).forEach(function (id) { if (byId[id]) all[levelOf(id)]++; });
    var hw = state.hw || (state.hw = { seen: 0, mast: 0 });
    var mast = Math.max(st.dist[4], all[4], hw.mast || 0), seen = Math.max(st.dist[1] + st.dist[2] + st.dist[3] + st.dist[4], all[1] + all[2] + all[3] + all[4], hw.seen || 0);
    var best = (state.streak && state.streak.best) || 0, days = Object.keys(state.history || {}).length + (state.daily && state.daily.items ? 1 : 0);
    var du = state.duels || { p: 0, w: 0 }, chBest = (state.chal && state.chal.best) || 0, crw = state.crew || { joined: 0, gold: 0 };
    var perfect = Math.max(t.perfect || 0, state.badges.indexOf("clean") >= 0 ? 1 : 0), games = Math.max(t.games || 0, state.badges.indexOf("arena1") >= 0 ? 1 : 0);
    var gram = 0; Object.keys(state.gram || {}).forEach(function (k) { gram += (state.gram[k] && state.gram[k].lessons) || 0; });
    var owned = (state.profile && state.profile.owned) || [], figs = owned.filter(function (id) { return id.indexOf("av:") === 0; }).length, buys = owned.length;
    var stk = ((state.profile && state.profile.stickers) || []).length;
    function G(id, title, icon) { var g = { id: id, title: title, icon: icon, items: [] }; groups.push(g); return g; }
    function M(g, id, label, rar, done, how, val, prog, need, lad, cur) { g.items.push({ id: "md:" + id, label: label, kind: "medal", rar: rar, owned: !!done || !!(state.medalsGot && state.medalsGot["md:" + id]), how: how, val: val, prog: prog, need: need, lad: lad, cur: cur }); }
    /* Leiter: steps = Schwellen, cur = Zählerstand, name(n) = Titel, how(n) = Bedingung; ids = optionale alte IDs je Schwelle */
    function ladder(g, key, steps, cur, name, how, rars) {
      steps.forEach(function (n, i) { M(g, key + n, name(n), (rars && rars[n]) || ladderRar(i, steps.length), cur >= n, how(n) + (cur >= n ? "" : " (" + nfmt(Math.min(cur, n)) + "/" + nfmt(n) + ")"), kfmt(n), Math.min(cur, n), n, key, cur); });
    }
    var g0 = G("start", "Meilensteine", "⭐");
    var ML = { start: "⭐", chain15: "🔗", box0: "🧹", unit1: "📘", early: "📅", arena1: "🎮", combo15: "💥" };
    BADGES.filter(function (b) { return ML[b.id]; }).forEach(function (b) { M(g0, "ms-" + b.id, b.n, "common", state.badges.indexOf(b.id) >= 0, b.d, ML[b.id]); });
    var g1 = G("clean", "Fehlerfrei", "🎯");
    ladder(g1, "pf", [1, 3, 5, 10, 15, 25, 35, 50, 75, 100, 150, 250, 350, 500], perfect, function (n) { return n === 1 ? "Fehlerfrei" : n + "× fehlerfrei"; }, function (n) { return n === 1 ? "Eine Runde (mindestens 8 Aufgaben) ohne einen Fehler abschließen" : n + " Runden ohne einen Fehler abschließen"; });
    var g2 = G("woerter", "Wörter", "📚");
    ladder(g2, "wk", [10, 25, 50, 100, 150, 225, 300, 400, 500, 750, 1000, 1500, 2000], seen, function (n) { return n + " Wörter geübt"; }, function (n) { return n + " Vokabeln schon einmal geübt"; });
    ladder(g2, "w", [10, 25, 50, 75, 100, 150, 250, 350, 500, 750, 1000, 1500, 2000], mast, function (n) { return n === 25 ? "25 Meister" : n === 100 ? "100 Meister" : n + " gemeistert"; }, function (n) { return n + " Wörter langfristig meistern"; }, { 25: "rare", 100: "epic" });
    var g3 = G("fleiss", "Fleiß & Zeit", "⏱️");
    ladder(g3, "ok", [100, 250, 500, 1000, 1750, 2500, 3500, 5000, 7500, 10000, 15000, 25000], t.correct || 0, function (n) { return nfmt(n) + " richtig"; }, function (n) { return nfmt(n) + " Aufgaben richtig beantworten"; });
    ladder(g3, "hr", [1, 3, 5, 10, 15, 25, 35, 50, 75, 100], Math.floor((t.sec || 0) / 3600), function (n) { return n + (n === 1 ? " Stunde" : " Stunden") + " geübt"; }, function (n) { return n + (n === 1 ? " Stunde" : " Stunden") + " echte Übungszeit"; });
    ladder(g3, "tag", [7, 14, 21, 30, 45, 60, 80, 100, 150, 200, 275, 365], days, function (n) { return n + " Übungstage"; }, function (n) { return "An " + n + " verschiedenen Tagen geübt"; });
    var g4 = G("serien", "Serien", "🔥");
    ladder(g4, "serie", [3, 7, 10, 14, 21, 30, 40, 50, 75, 100, 150, 200, 365], best, function (n) { return "Serie " + n; }, function (n) { return n + " Tage am Stück das Tagesziel schaffen (Bestwert " + best + ")"; });
    ladder(g4, "chal", [1, 3, 5, 7, 10, 14, 21, 30, 45, 60, 100], chBest, function (n) { return n === 1 ? "Challenge-Start" : "Challenge " + n; }, function (n) { return "Die Daily Challenge " + n + (n === 1 ? " Tag" : " Tage") + " am Stück schaffen (Bestwert " + chBest + ")"; });
    var g5 = G("pfad", "Lernpfad", "🗺️");
    ladder(g5, "st", [5, 10, 15, 25, 35, 50, 75, 100, 150, 200], stations, function (n) { return n + " Stationen"; }, function (n) { return n + " Stationen im Lernpfad schaffen"; });
    ladder(g5, "boss", [1, 3, 5, 7, 10, 15, 20, 25], bosses, function (n) { return n === 1 ? "Erster Boss" : n === 5 ? "Boss-Jäger" : n === 10 ? "Boss-König" : n + " Bosse"; }, function (n) { return n === 1 ? "Eine Boss-Runde im Lernpfad besiegen" : n + " Bosse besiegen"; }, { 1: "common", 5: "rare", 10: "epic" });
    var g6 = G("saetze", "Sätze & Grammatik", "✏️");
    ladder(g6, "sat", [10, 25, 50, 75, 100, 150, 250, 350, 500], t.sentOk || 0, function (n) { return n + " Sätze"; }, function (n) { return n + " Sätze richtig zusammensetzen"; });
    ladder(g6, "gr", [1, 3, 5, 10, 15, 25, 35, 50], gram, function (n) { return n === 1 ? "Grammatik-Start" : n + " Lektionen"; }, function (n) { return n === 1 ? "Eine Grammatik-Lektion abschließen" : n + " Grammatik-Lektionen abschließen"; });
    var g7 = G("spiele", "Spiele & Duelle", "🕹️");
    ladder(g7, "gm", [1, 5, 10, 25, 50, 75, 100, 150, 250, 350, 500], games, function (n) { return n === 1 ? "Spieler" : n + " Spielrunden"; }, function (n) { return n === 1 ? "Eine Runde in der Arena, einem Wortspiel oder der Grammatik spielen" : n + " Runden in Arena, Wortspielen oder Grammatik spielen"; });
    M(g7, "duel1", "Erstes Duell", "common", du.p >= 1, "Ein Duell gegen einen Freund spielen", "⚔");
    ladder(g7, "duel", [5, 10, 20, 35, 50, 75, 100], du.w, function (n) { return n === 5 ? "Duell-Held" : n === 20 ? "Duell-König" : n + " Duellsiege"; }, function (n) { return n + " Duelle gewinnen"; }, { 5: "rare", 20: "epic" });
    M(g7, "crew1", "Crew-Mitglied", "common", crw.joined, "Einer Crew beitreten", "★");
    M(g7, "crewgold", "Team-Gold", "epic", crw.gold >= 1, "Mit deiner Crew ein Gold-Ziel schaffen", "★");
    var g8 = G("raenge", "Ränge", "🥇");
    [["silber", "S", "common"], ["gold", "G", "rare"], ["platin", "P", "rare"], ["diamant", "D", "epic"], ["elite", "E", "epic"], ["champion", "C", "legend"], ["unreal", "U", "unreal"], ["unreal-gold", "UG", "unreal"], ["unreal-platin", "UP", "unreal"], ["unreal-diamant", "UD", "unreal"], ["real-unreal", "★", "unreal"]].forEach(function (x) {
      var r = RANKS.filter(function (q) { return q.t === x[0]; })[0]; if (!r) return;
      M(g8, "rk-" + x[0], r.n.replace(/ I$/, ""), x[2], state.xp >= r.xp, "Rang " + r.n + " erreichen (ab " + nfmt(r.xp) + " XP)", x[1], Math.min(state.xp, r.xp), r.xp);
    });
    var g9 = G("sammler", "Sammler", "🎁");
    ladder(g9, "fig", [3, 5, 8, 10, 15, 20, 25, 32, 40], figs, function (n) { return n + " Figuren"; }, function (n) { return n + " verschiedene Figuren besitzen"; });
    ladder(g9, "buy", [5, 10, 25, 50, 75, 100, 150, 200, 300], buys, function (n) { return n + " Schätze"; }, function (n) { return n + " Dinge besitzen (Figuren, Rahmen, Effekte, Titel …)"; });
    ladder(g9, "acc", [1, 3, 5, 10, 15, 20, 29], owned.filter(function (id) { return id.indexOf("ac:") === 0; }).length, function (n) { return n === 1 ? "Erstes Zubehör" : n + " Zubehör-Teile"; }, function (n) { return n === 1 ? "Ein Zubehör kaufen (Brille, Mütze, Schal …)" : n + " Zubehör-Teile besitzen"; });
    ladder(g9, "stk", [1, 2, 3, 5, 6, 8, 10], stk, function (n) { return n === 1 ? "Erster Sticker" : n + " Sticker aufgeklebt"; }, function (n) { return n === 1 ? "Einen Sticker aufkleben" : n + " Sticker gleichzeitig aufgeklebt haben"; });
    var g10 = G("pass", "Pass & Saison", "❄️"), info = passInfo(), sid = info.season.id;
    info.weeks.forEach(function (w) { M(g10, sid + "p" + w.n, "Woche " + w.n, w.n === info.weeks.length ? "legend" : "epic", w.claimed, info.season.title + "-Pass, Woche " + w.n, String(w.n)); });
    if (info.season.finale) M(g10, sid + "cup", info.season.title + "-Pokal", "legend", info.fin.claimed, "Alle Wochen und das Finale im " + info.season.title + "-Pass", "cup");
    var sbd = (state.profile && state.profile.seasonBadge) || {}, yrN = new Date().getFullYear();
    [["halloween", "Halloween", "🎃"], ["herbst", "Herbst", "🍂"], ["arcade", "Arcade 3000", "🕹️"], ["winter", "Winter", "❄️"], ["xmas", "Weihnachten", "🎄"], ["spring", "Spring Break", "🌴"], ["aqua", "Aquarium", "🐠"]].forEach(function (z) {
      var ys = Object.keys(sbd).filter(function (k) { return k.indexOf(z[0] + "-") === 0; }).map(function (k) { return +k.slice(z[0].length + 1); });
      if (yrN && ys.indexOf(yrN) < 0) ys.push(yrN);
      ys.sort().forEach(function (y) { M(g10, "sea-" + z[0] + "-" + y, z[1] + " " + y, "rare", sbd[z[0] + "-" + y], "Den " + z[1] + "-Look im Jahr " + y + " erleben", z[2]); });
    });
    /* Wissen und Mathe (v2.226) */
    var wi = wissState(), wiIds = Object.keys(wi.read), wiRight = wiIds.filter(function (k) { return wi.read[k].q === 1; }).length, wiMin = Math.floor(((t.wissSec) || 0) / 60);
    var g11 = G("wissen", "Wissen", "🔬");
    ladder(g11, "wsl", [1, 3, 5, 10, 15, 20, 25, 50, 75, 100, 150], wiIds.length, function (n) { return n === 1 ? "Neugierig" : n === 150 ? "Wissens-Profi" : n + " Häppchen"; }, function (n) { return n === 1 ? "Ein Wissens-Häppchen lesen" : n + " Wissens-Häppchen lesen"; });
    ladder(g11, "wsq", [1, 5, 10, 15, 20, 25, 50, 75, 100, 150], wiRight, function (n) { return n === 1 ? "Schlaue Antwort" : n + " Quizfragen"; }, function (n) { return n + " Wissens-Quizfragen richtig beantworten"; });
    ladder(g11, "wsm", [5, 15, 30, 60, 120, 300, 600], wiMin, function (n) { return n + " Min. Wissen"; }, function (n) { return n + " Minuten Wissens-Häppchen lesen"; });
    [["ph", "Physiker", "⚛️", "Physik"], ["ch", "Chemiker", "🧪", "Chemie"], ["bi", "Biologe", "🌱", "Biologie"], ["er", "Entdecker", "🌍", "Erde & Weltall"], ["ge", "Allrounder", "🏛️", "Gesellschaft & Alltag"]].forEach(function (f) {
      var all = (global.WISSEN || []).filter(function (x) { return x.f === f[0]; }), n = all.filter(function (x) { return wi.read[x.id]; }).length;
      if (all.length) M(g11, "wsf-" + f[0], f[1], "rare", n >= all.length || !!(state.medalsGot && state.medalsGot["wsf-" + f[0]]), "Alle " + all.length + " Häppchen aus " + f[3] + " lesen", f[2], n, all.length);
    });
    var kf = (state.kopf && state.kopf.f) || {}, mf = (state.mal && state.mal.f) || {}, mOk = 0, mTypes = 0, mDays = 0;
    Object.keys(kf).forEach(function (k) { mOk += kf[k].ok || 0; if ((kf[k].ok || 0) >= 5) mTypes++; }); Object.keys(mf).forEach(function (k) { mOk += mf[k].ok || 0; });
    Object.keys(state.history || {}).forEach(function (k) { if (state.history[k].mathSec > 0) mDays++; }); if (state.daily && state.daily.mathSec > 0) mDays++;
    var mp = state.mpath || { days: {}, boss: {} }, mPath = Object.keys(mp.days || {}).length, mBoss = Object.keys(mp.boss || {}).length;
    if (mOk > 0 || mDays > 0 || state.settings.einmaleins === true || mathContract()) {
      var g12 = G("mathe", "Mathe", "🧮");
      ladder(g12, "mok", [50, 100, 250, 500, 1000, 2500, 5000, 10000], mOk, function (n) { return nfmt(n) + " Rechnungen"; }, function (n) { return nfmt(n) + " Mathe-Aufgaben richtig lösen (Einmaleins und Kopfrechnen)"; });
      ladder(g12, "mty", [3, 6, 10, 15, 20, 25], mTypes, function (n) { return n + " Aufgabenarten"; }, function (n) { return n + " verschiedene Aufgabenarten je mindestens 5-mal richtig lösen"; });
      ladder(g12, "mdy", [3, 7, 14, 30, 60, 100], mDays, function (n) { return n + " Mathe-Tage"; }, function (n) { return "An " + n + " verschiedenen Tagen Mathe üben"; });
      ladder(g12, "mpf", [5, 10, 20, 40, 80], mPath, function (n) { return n + " Pfad-Tage"; }, function (n) { return n + " Tage im Mathe-Pfad schaffen"; });
      ladder(g12, "mbo", [1, 3, 5, 10, 20], mBoss, function (n) { return n === 1 ? "Mathe-Boss" : n + " Mathe-Bosse"; }, function (n) { return n === 1 ? "Den Mathe-Boss am Samstag besiegen" : n + " Mathe-Bosse besiegen"; });
    }
    return groups;
  }
  function medalList() { var l = []; medalGroups().forEach(function (g) { l = l.concat(g.items); }); return l; }
  /* Neu erreichte Abzeichen (ohne die Meilensteine, die checkBadges schon meldet): beim ersten Aufruf nur Bestand aufnehmen, sonst gäbe es für alles Alte ein Fenster */
  function checkMedals() {
    var got = state.medalsGot || (state.medalsGot = {}), first = !state.medalsInit || (state.medalsVer || 0) < 4, out = [];
    medalGroups().forEach(function (g) { if (g.id === "pass" || g.id === "start") return; g.items.forEach(function (m) {
      if (!m.owned || got[m.id]) return; got[m.id] = 1; if (!first) out.push({ id: m.id, n: m.label, d: m.how.replace(/ \(\d+\/\d+\)$/, "") });
    }); });
    var hw2 = state.hw || (state.hw = { seen: 0, mast: 0 }), st2 = stats(), al = [0, 0, 0, 0, 0]; Object.keys(state.w || {}).forEach(function (id) { if (byId[id]) al[levelOf(id)]++; });
    hw2.mast = Math.max(hw2.mast || 0, st2.dist[4], al[4]); hw2.seen = Math.max(hw2.seen || 0, st2.dist[1] + st2.dist[2] + st2.dist[3] + st2.dist[4], al[1] + al[2] + al[3] + al[4]);
    state.medalsInit = 1; state.medalsVer = 4; return out;
  }
  function howText(x) {
    if (x.pass) return "Gibt es im " + x.pass + "-Pass";
    if (x.reward) { var s = SETS.filter(function (z) { return z.reward === x.id; })[0]; return "Belohnung für das " + (s ? s.name : "Set") + " (alle Teile sammeln)"; }
    if (x.cost === 0) return "Gratis";
    return "Im Shop" + (x.rank ? " ab Rang " + x.rank : "") + " für " + x.cost + " Münzen";
  }
  var CUP_TIERS = [{ n: "Bronze", pct: 25, coins: 30 }, { n: "Silber", pct: 50, coins: 60 }, { n: "Gold", pct: 75, coins: 120 }, { n: "Platin", pct: 100, coins: 300 }];
  function collection(award) {
    function mk(x) { return { id: x.id, label: x.label, kind: x.kind, val: x.val, rar: rarityOf(x), owned: owns(x), how: howText(x), it: x }; }
    var vis = SHOP.filter(function (x) { return !(x.val === "none" || x.val === ""); }), by = function (kinds) { return vis.filter(function (x) { return kinds.indexOf(x.kind) >= 0; }).map(mk).map(function (m, i) { m.o = i; return m; }).sort(function (p, q) { return (RAR_ORDER[p.rar] - RAR_ORDER[q.rar]) || (minXp(p.it) - minXp(q.it)) || (p.it.cost - q.it.cost) || (p.o - q.o); }); };   // immer: gewöhnlich, selten, episch, legendär
    var shelves = ([
      { id: "fig", title: "Figuren", icon: "🦊", items: by(["avatar"]) },
      { id: "dance", title: "Tänze", icon: "💃", items: by(["dance"]) },
      { id: "outfit", title: "Outfits & Trikots", icon: "👕", items: by(["outfit", "kit"]) },
      { id: "sticker", title: "Sticker", icon: "🏷️", items: by(["sticker"]) },
      { id: "acc", title: "Zubehör", icon: "🎩", items: by(["acc"]) },
      { id: "extra", title: "Rahmen, Effekte & mehr", icon: "🖼️", items: by(["frame", "fx", "snd", "bg", "theme", "title"]) }
    ]).concat(medalGroups().map(function (g) { return { id: "medal-" + g.id, title: g.title, icon: g.icon, items: g.items, medals: true }; })), own = 0, tot = 0, rar = { common: 0, rare: 0, epic: 0, legend: 0, unreal: 0 };
    shelves.forEach(function (s) { s.own = s.items.filter(function (i) { return i.owned; }).length; own += s.own; tot += s.items.length; s.items.forEach(function (i) { if (i.owned) rar[i.rar]++; }); });
    var pct = tot ? Math.floor(own * 100 / tot) : 0, cups = CUP_TIERS.map(function (t) { return { n: t.n, pct: t.pct, coins: t.coins, done: pct >= t.pct }; });
    if (award) {
      var got = state.cups || (state.cups = {});
      cups.forEach(function (c) { if (c.done && !got[c.pct]) { got[c.pct] = 1; parentCoins(c.coins); (state.news || (state.news = { ranks: [], sets: [] })).cups = ((state.news && state.news.cups) || []).concat([{ cup: c.n, coins: c.coins }]); } });
    }
    return { shelves: shelves, own: own, tot: tot, pct: pct, rar: rar, cups: cups };
  }
  function findCollItem(id) { var c = collection(false), r = null; c.shelves.forEach(function (s) { s.items.forEach(function (i) { if (i.id === id) r = i; }); }); return r; }
  /* Preisumstellung: Wurde etwas günstiger, gibt es die Differenz einmalig als Münzen zurück */
  function priceMigrate() {
    var pf = state.profile; if (!pf || pf.priceVer >= 4) return;
    var refund = 0, v3 = pf.priceVer >= 3, picked = {};
    Object.keys(state.rankPick || {}).forEach(function (k) { picked[state.rankPick[k]] = 1; });   // geschenkte Rang-Figuren nicht erstatten
    (pf.owned || []).forEach(function (id) {
      var it = itemById(id); if (!it) return;
      if (!v3) {
        var o = OLD_PRICES[id];
        if (o == null && id.indexOf("st:") === 0) { var oa = OLD_PRICES["av:" + id.slice(3)]; o = oa ? Math.max(20, Math.round(oa / 20) * 10) : null; }
        if (o != null && o > it.cost) refund += o - it.cost;
      }
      if (it.was && it.was > it.cost && !picked[id]) refund += it.was - it.cost;   // v2.154: Unreal-Preise halbiert
    });
    if (refund > 0) { state.coins += refund; state.priceNote = refund; }
    pf.priceVer = 4;
  }

  /* Einmalige Korrektur (v2.154.9): Abstände, die nur durch Zusatzübungen so groß geworden sind (bis 400 Tage), auf das Mögliche begrenzen:
     ein Abstand kann nie viel länger sein als das Profil alt ist (zweifaches Alter plus 3 Tage). Es wird nur gekürzt, nie verlängert. */
  /* Einmalig (v2.157.3): In Einheit s-02 wurden „to clear up“ und „to brighten up“ (beide „aufklaren“) durch „to warm up“ und „to cool down“ ersetzt (gleiche Plätze, IDs bleiben).
     Der alte Lernstand dieser zwei Plätze gehört zu den früheren Wörtern und wird gelöscht. */
  function wordFix1() {
    if (!state || state.wFix1) return;
    ["s-02#5", "s-02#6"].forEach(function (id) { if (state.w && state.w[id]) delete state.w[id]; });
    state.wFix1 = 1;
  }
  /* Einmalig (v2.195.1): Business-Wörter korrigiert (gleiche Plätze): b-62#3 call off (neuer Satz), b-62#4 turn down („ablehnen“), b-68#6 tackle → to tackle, b-68#9 replace → „ersetzen“, b-88#7 resort (neuer Satz).
     Der Lernstand der geänderten Wörter (tackle, replace) wird gelöscht; bei den übrigen ändert sich nur Satz bzw. Übersetzung. */
  function wordFix2() {
    if (!state || state.wFix2) return;
    ["b-68#6", "b-68#9"].forEach(function (id) { if (state.w && state.w[id]) delete state.w[id]; });
    state.wFix2 = 1;
  }
  /* Einmalig (v2.195.2): Business-Wörter, deren Bedeutung sich geändert hat (gleiche Plätze, IDs bleiben): alter Lernstand wird gelöscht. Reine Artikel-/Satzkorrekturen behalten ihren Lernstand. */
  function wordFix3() {
    if (!state || state.wFix3) return;
    ["b-68#10","b-85#8","b-74#8","b-94#0","b-66#11","b-65#2","b-72#14","b-64#16","b-64#5","b-62#7","b-62#10","b-62#11","b-63#1","b-88#3","b-88#4","b-78#6","b-78#0","b-78#12","b-77#9","b-76#6","b-71#2","b-69#13","b-70#6","b-94#4","b-95#9","b-93#2","b-73#13","b-89#15","b-69#5"].forEach(function (id) { if (state.w && state.w[id]) delete state.w[id]; });
    state.wFix3 = 1;
  }
  /* v2.198: die Profi-Sets b-97 bis b-104 wurden einen Tag nach dem Start durch Wiktionary-Wörter ersetzt (gleiche Plätze); alter Lernstand dieser Plätze wird einmalig gelöscht */
  function wordFix4() {
    if (!state || state.wFix4) return;
    for (var u = 97; u <= 104; u++) for (var i = 0; i < 16; i++) { var id = "b-" + u + "#" + i; if (state.w && state.w[id]) delete state.w[id]; }
    state.wFix4 = 1;
  }
  function ivMigrate() {
    if (!state || state.ivFix) return;
    var now = Date.now(), age = Math.max(1, Math.ceil((now - (state.created || now)) / 864e5)), cap = Math.min(400, Math.ceil(age * 2) + 3), n = 0;
    Object.keys(state.w || {}).forEach(function (id) {
      var r = state.w[id]; if (!r || !(r.iv > cap)) return;
      r.iv = cap; var d = (r.last || now) + cap * 864e5; if (r.due > d) r.due = d; n++;
    });
    state.ivFix = 1; if (n) state.ivFixed = n;
  }

  function boostActive() { var b = state.path && state.path.boost; return !!(b && b.on && b.left > 0); }
  function addCoins(v) {
    state.coins += v;
    if (v > 0) { var h = state.coinHist || (state.coinHist = {}), t = today(); h[t] = (h[t] || 0) + v; var ks = Object.keys(h).sort(); while (ks.length > 21) delete h[ks.shift()]; }
  }

  function bumpMission(type, amount) {
    var hit = [];
    state.daily.missions.forEach(function (m) {
      if (m.done || m.type !== type) return;
      m.p = type === "chain" ? Math.max(m.p, amount) : m.p + amount;
      if (m.p >= m.goal) { m.done = true; addCoins(m.coins); addCl("missionen", m.coins); hit.push(m); }
    });
    return hit;
  }
  function checkBadges() {
    var got = [], have = state.badges;
    function give(id) {
      var def = BADGES.filter(function (b) { return b.id === id; })[0];
      if (!def || have.indexOf(id) >= 0) return;
      have.push(id); got.push(def);
    }
    var seen = 0, mastered = 0;
    for (var id in state.w) { if (state.w[id].reps || state.w[id].no) seen++; if (levelOf(id) === 4) mastered++; }
    if (state.totals.sentOk >= 20) give("sent20");
    if (state.totals.sentOk >= 75) give("sent75");
    if (seen >= 1) give("start");
    if (seen >= 50) give("w50");
    if (seen >= 150) give("w150");
    if (mastered >= 25) give("m25");
    if (mastered >= 100) give("m100");
    if (state.streak.count >= 7) give("streak7");
    if (state.streak.count >= 30) give("streak30");
    if (Object.keys(state.history).length + 1 >= 5) give("early");
    if (seen > 20 && pools().box.length === 0) give("box0");
    var uDone = units.some(function (u) {
      return u.words.length > 0 && u.words.every(function (w, i) { return levelOf(u.id + "#" + i) === 4; });
    });
    if (uDone) give("unit1");
    return got;
  }
  function finishSession(res) {
    var bst = state.path && state.path.boost;
    if (bst && bst.on) { bst.left = Math.max(0, bst.left - (res.sec || 0)); if (bst.left <= 0) { bst.on = false; ev("boost", { k: "end", extra: bst.extra || 0, left: bst.stock }); } }   // Booster zählt echte Übungszeit
    cbTick(res.sec || 0); expTick(res.sec || 0);
    // res: {items, correct, sec, maxChain, newSeen, boxSolved}
    var d = state.daily;
    d.items += res.items; d.correct += res.correct; d.sec += res.sec; d.newSeen += res.newSeen || 0; d.deep = (d.deep || 0) + (res.deep || 0);
    state.totals.items += res.items; state.totals.correct += res.correct; state.totals.sec += res.sec;
    var rewards = { coins: 0, missions: [], badges: [], goalReached: false, streakUp: false };
    rewards.missions = rewards.missions
      .concat(bumpMission("items", (function () { var dd = (d.distinct || 0) - (d.distinctBooked || 0); d.distinctBooked = d.distinct || 0; return dd; })()))
      .concat(bumpMission("box", res.boxSolved || 0))
      .concat(bumpMission("new", res.deep || 0))
      .concat(bumpMission("chain", res.maxChain || 0))
      .concat(bumpMission("master", res.mastered || 0))
      .concat(bumpMission("sent", res.sentOk || 0))
      .concat(bumpMission("arena", res.arena ? 1 : 0));
    var goalSec = goalMin() * 60;
    if (d.sec >= goalSec && !d.done) {
      d.done = true; rewards.goalReached = true; rewards.stamp = passStamp(); var zc = boost(GOAL_COINS); addCoins(zc); addCl("ziel", zc); rewards.coins += zc;
      rewards.missions = rewards.missions.concat(bumpMission("goal", 1));
      streakTick(rewards);
    }
    var complete = res.complete !== false;
    var tt = state.totals; tt.rounds = (tt.rounds || 0) + 1;   // Zähler für Abzeichen (ab v2.138)
    if (complete && res.items >= 8 && res.correct === res.items) tt.perfect = (tt.perfect || 0) + 1;
    if (complete && res.arena) tt.games = (tt.games || 0) + 1;   // false = abgebrochen: Zeit, Antworten und XP zählen, Abschluss-Belohnungen (Daily Challenge, Bonus-Runden, Abzeichen für fehlerfreie Runde) nicht
    if (complete && res.items >= 8 && res.correct === res.items) {
      if (state.badges.indexOf("clean") < 0) { state.badges.push("clean"); rewards.badges.push(BADGES.filter(function (b) { return b.id === "clean"; })[0]); }
    }
    if ((res.maxChain || 0) >= 15 && state.badges.indexOf("chain15") < 0) {
      state.badges.push("chain15"); rewards.badges.push(BADGES.filter(function (b) { return b.id === "chain15"; })[0]);
    }
    rewards.badges = rewards.badges.concat(checkBadges()).concat(checkMedals());
    rewards.missions.forEach(function (m) { rewards.coins += m.coins; });
    rewards.parts = foldParts();
    /* Daily Challenge: die erste gemischte Runde des Tages (mind. 8 Aufgaben) gibt einmalig einen Bonus */
    if (complete && res.daily && res.items >= 8 && !d.chal) {
      d.chal = 1; var bc = boost(CHAL_COINS); addCoins(bc); addCl("ziel", bc); rewards.coins += bc; rewards.challenge = bc;
      rewards.parts.push({ c: bc, t: "Daily-Challenge-Bonus" });
      /* Challenge-Serie: Tage in Folge mit geschaffener Daily Challenge, Zusatzbonus bei 3, 7, 14 und 30 */
      var ch = state.chal || (state.chal = { last: "", streak: 0, best: 0, days: {} });
      if (ch.last !== d.date) {
        var yest = new Date(d.date + "T12:00:00"); yest.setDate(yest.getDate() - 1); var ys = yest.getFullYear() + "-" + ("0" + (yest.getMonth() + 1)).slice(-2) + "-" + ("0" + yest.getDate()).slice(-2);
        ch.streak = ch.last === ys ? ch.streak + 1 : 1; ch.last = d.date; ch.best = Math.max(ch.best || 0, ch.streak); ch.days[d.date] = 1;
        Object.keys(ch.days).sort().slice(0, -21).forEach(function (k) { delete ch.days[k]; });
        var sb2 = CHAL_BONUS[ch.streak];
        if (sb2) { var sc2 = boost(sb2); addCoins(sc2); addCl("ziel", sc2); rewards.coins += sc2; rewards.challengeStreak = { n: ch.streak, coins: sc2 }; rewards.parts.push({ c: sc2, t: ch.streak + " Challenge-Tage in Folge!" }); }
      }
    }
    /* Bonus-Runden: nach der Daily Challenge gibt jede weitere gemischte Runde (mind. 8 Aufgaben, mind. 60 % richtig) +5, höchstens 3 am Tag */
    else if (complete && res.daily && d.chal && res.items >= 8 && res.correct >= res.items * 0.6 && (d.xtra || 0) < XTRA_MAX) {
      d.xtra = (d.xtra || 0) + 1; var xc = boost(XTRA_COINS); addCoins(xc); addCl("ziel", xc); rewards.coins += xc; rewards.extra = { coins: xc, n: d.xtra, left: XTRA_MAX - d.xtra };
      rewards.parts.push({ c: xc, t: "Bonus-Runde" });
    }
    /* Zeit-Münzen: je Schwelle (10, 20, 30, 45, 60 Min. …) einmal am Tag */
    var tsi = d.timeStep || 0, tcs = 0;
    while (tsi < TIME_STEPS.length && d.sec >= TIME_STEPS[tsi][0] * 60) { tcs += TIME_STEPS[tsi][1]; tsi++; }
    if (tcs > 0) { d.timeStep = tsi; var tb = boost(tcs); addCoins(tb); addCl("ziel", tb); rewards.coins += tb; rewards.timeBonus = { coins: tb, min: TIME_STEPS[tsi - 1][0] }; ev("bonus", { k: "zeit", c: tb, min: TIME_STEPS[tsi - 1][0] }); rewards.parts.push({ c: tb, t: "Zeit-Bonus: " + TIME_STEPS[tsi - 1][0] + " Min. geübt" }); }
    /* Wochen-Münzen: 3, 5 und 7 Tage mit erreichtem Tagesziel in der Woche (Mo–So) */
    if (rewards.goalReached) {
      var wmon = weekMon(d.date), wk = state.wk;
      if (!wk || wk.mon !== wmon) wk = state.wk = { mon: wmon, n: 0, paid: 0 };
      wk.n += 1;
      var wcs = 0, wdays = 0;
      WEEK_STEPS.forEach(function (st) { if (wk.n >= st[0] && wk.paid < st[0]) { wcs += st[1]; wk.paid = st[0]; wdays = st[0]; } });
      if (wcs > 0) { var wb = boost(wcs); addCoins(wb); addCl("ziel", wb); rewards.coins += wb; rewards.weekBonus = { coins: wb, days: wdays }; ev("bonus", { k: "woche", c: wb, days: wdays }); rewards.parts.push({ c: wb, t: "Wochen-Bonus: " + wdays + " Tage Tagesziel geschafft" }); }
    }
    progressLog = { neu: 0, stufe: 0, gemeistert: 0, kartei: 0, einheit: 0, serie: 0, parts: [], n: {} };
    save(true);
    return rewards;
  }

  /* ---------- Statistik ---------- */
  function stats() {
    var act = activeWords(), dist = [0, 0, 0, 0, 0], ok = 0, no = 0;
    act.forEach(function (w) { dist[levelOf(w.id)]++; var r = state.w[w.id]; if (r) { ok += r.ok; no += r.no; } });
    var d14 = [], t = new Date();
    for (var i = 13; i >= 0; i--) {
      var dt = new Date(t.getTime() - i * 86400000), k = today(dt);
      var h = (state.daily && state.daily.date === k) ? state.daily : state.history[k];
      d14.push({ date: k, label: ["So","Mo","Di","Mi","Do","Fr","Sa"][dt.getDay()], items: h ? h.items : 0, sec: h ? h.sec : 0, correct: h ? h.correct : 0 });
    }
    var perUnit = units.filter(function (u) { return u.k !== "Herbst" && (u.track === state.settings.track || u.track === "eigen"); }).map(function (u) {
      var m = 0, s = 0, f = 0;
      u.words.forEach(function (w, i) { var l = levelOf(u.id + "#" + i); if (l === 4) m++; if (l >= 3) f++; if (l > 0) s++; });
      return { id: u.id, title: u.title, icon: u.icon || "📘", k: u.k, track: u.track, total: u.words.length, mastered: m, sure: f, seen: s };
    });
    var weak = Object.keys(state.w).filter(function (id) { return byId[id] && state.w[id].no > 0 && levelOf(id) < 3; })
      .map(function (id) { return { w: byId[id], r: state.w[id] }; })
      .sort(function (a, b) { return (b.r.no - a.r.no) || (a.r.ok - b.r.ok); }).slice(0, 25);
    return {
      dist: dist, total: act.length, ok: ok, no: no,
      acc: ok + no ? Math.round(ok * 100 / (ok + no)) : 0,
      d14: d14, perUnit: perUnit, weak: weak,
      boxSize: pools().box.length, dueNow: pools().due.length, sent: sentenceStats(),
      days: Object.keys(state.history).length + (state.daily && state.daily.items ? 1 : 0)
    };
  }

  /* ---------- CSV-Import / Export ---------- */
  function parseCsv(text, title) {
    var lines = text.replace(/\r/g, "").split("\n").filter(function (l) { return l.trim().length; });
    var sep = (lines[0].split(";").length > lines[0].split(",").length) ? ";" : (lines[0].split("\t").length > 1 ? "\t" : ",");
    var out = [], skipped = 0;
    lines.forEach(function (l, i) {
      var c = l.split(sep).map(function (x) { return x.trim().replace(/^"|"$/g, ""); });
      if (i === 0 && /^(en|english|englisch)$/i.test(c[0])) return;
      if (c.length < 2 || !c[0] || !c[1]) { skipped++; return; }
      out.push([c[0], c[1], Number(c[3]) || 2, c[2] || ""]);
    });
    if (!out.length) return { error: "Keine gültigen Zeilen gefunden." };
    var unit = { k: 0, track: "eigen", id: "eigen-" + Date.now().toString(36), title: title || "Eigene Liste", icon: "📝", words: out };
    state.custom.push(unit); buildCatalogue(state); save(true);
    return { unit: unit, count: out.length, skipped: skipped };
  }
  function removeCustom(id) {
    state.custom = state.custom.filter(function (u) { return u.id !== id; });
    state.settings.units = state.settings.units.filter(function (u) { return u !== id; });
    buildCatalogue(state); save(true);
  }
  function exportProgress() { return JSON.stringify(state); }
  function importProgress(text) {
    try {
      var p = JSON.parse(text);
      if (!p || p.v !== 2) return { error: "Das ist kein gültiger Lernstand." };
      writeBackup("pre", JSON.stringify(state));
      state = Object.assign(freshState(), p); buildCatalogue(state); rollDay(); save(true);
      return { ok: true };
    } catch (e) { return { error: "Die Datei konnte nicht gelesen werden." }; }
  }
  function exportCsv() {
    var rows = ["englisch;deutsch;einheit;stufe;richtig;falsch;naechste_wiederholung"];
    activeWords().forEach(function (w) {
      var r = state.w[w.id] || { ok: 0, no: 0, due: 0 };
      rows.push([w.en, w.de, w.unitTitle, LEVELS[levelOf(w.id)].n, r.ok, r.no,
        r.due ? new Date(r.due).toISOString().slice(0, 10) : "-"].join(";"));
    });
    return rows.join("\n");
  }
  function resetProgress() { writeBackup("pre", JSON.stringify(state)); var keep = state.custom, st = state.settings; state = freshState(); state.custom = keep; state.settings = st; buildCatalogue(state); rollDay(); save(true); }
  function setTrack(t) { state.settings.track = t; state.settings.units = []; save(true); }

  /* ---------- Shop ---------- */
  function itemById(id) { return SHOP.filter(function (x) { return x.id === id; })[0]; }
  function minXp(it) {
    if (!it.rank) return 0;
    var r = RANKS.filter(function (x) { return x.n === it.rank; })[0];
    return r ? r.xp : 0;
  }
  function owns(it) { return it.cost === 0 || state.profile.owned.indexOf(it.id) >= 0; }
  function stickerSlots() {   // bestehende Profile behalten, was sie schon aufgeklebt haben
    var p = state.profile;
    if (typeof p.stickerSlots !== "number") p.stickerSlots = Math.max(1, Array.isArray(p.stickers) ? p.stickers.length : 0);
    return Math.min(MAX_STICKERS, p.stickerSlots);
  }
  function buySlot() {
    var n = stickerSlots();
    if (n >= MAX_STICKERS) return { error: "Alle zehn Plätze sind schon freigeschaltet." };
    var cost = STICKER_SLOT_COST[n];
    if (state.coins < cost) return { error: "Dafür fehlen noch " + (cost - state.coins) + " Münzen." };
    state.coins -= cost; state.profile.stickerSlots = n + 1;
    ev("buy", { id: "slot:" + (n + 1), name: "Sticker-Platz " + (n + 1), cost: cost });
    save(true); return { ok: true, slots: n + 1, cost: cost };
  }
  function stickers() { var l = state.profile.stickers; if (!Array.isArray(l)) l = state.profile.stickers = []; return l; }
  function accOf(av) {
    var a = (state.profile.acc || {})[av];
    if (a && a.gear === "socken") { a.legs = "socken"; delete a.gear; }   // Socken sind seit 2.166 „Beine“ statt „Dabei“
    return a ? Object.assign({}, a) : {};
  }
  function stickerAcc() {   // Eigener Zubehör-Look je aufgeklebtem Sticker (für Freunde)
    var o = {}; stickers().forEach(function (id) { var it = itemById(id); if (it && it.val) { var a = accOf(it.id); if (Object.keys(a).length) o[it.id] = a; } }); return o;
  }
  /* Aussehen mit Namen für das Elternteil-Dashboard (nur Text): Figur, Zubehör, Rahmen, Titel, Sticker */
  function lookInfo() {
    var pf = state.profile, lab = function (kind, val) { var it = SHOP.filter(function (x) { return x.kind === kind && x.val === val; })[0]; return it ? it.label : ""; };
    var accNames = function (key) { var a = accOf(key); return ACC_SLOTS.map(function (sl) { var it = a[sl[0]] && itemById("ac:" + a[sl[0]]); return it ? (enName(it) || it.label) : ""; }).filter(Boolean); };   // Dashboard: Zubehör auf Englisch
    var accCode = function (key) { var a = accOf(key); return ACC_SLOTS.map(function (sl) { return a[sl[0]] ? sl[0] + ":" + a[sl[0]] : ""; }).filter(Boolean).join(","); };
    return { fig: lab("avatar", pf.avatar) || "Fuchs", figV: pf.avatar || "", figA: accCode(pf.avatar), figAcc: accNames(pf.avatar), frame: pf.frame && pf.frame !== "none" ? lab("frame", pf.frame) : "", title: pf.title || "",
      stk: stickers().map(function (id) { var it = itemById(id); return it ? { n: it.label.replace("-Sticker", ""), acc: accNames(id), v: it.val, a: accCode(id) } : null; }).filter(Boolean) };
  }
  function accToggle(av, id) {
    var it = itemById(id); if (!it || it.kind !== "acc") return { error: "Das ist kein Zubehör." }; if (!owns(it)) return { error: "Das gehört dir noch nicht." };
    var all = state.profile.acc || (state.profile.acc = {}), l = all[av] || (all[av] = {}), on = l[it.slot] !== it.val;
    if (on) l[it.slot] = it.val; else delete l[it.slot]; if (!Object.keys(l).length) delete all[av];
    save(true); return { ok: true, on: on, item: it };
  }
  function accClear(av) { if (state.profile.acc) delete state.profile.acc[av]; save(true); }
  function isActive(it) {
    if (it.kind === "acc") return (accOf(state.profile.avatar))[it.slot] === it.val;
    if (it.kind === "sticker") return stickers().indexOf(it.id) >= 0; var v = state.profile[PROFILE_KEY[it.kind]]; return (v == null ? defaultOf(it.kind) : v) === it.val; }
  function defaultOf(kind) { return kind === "avatar" ? "🦊" : kind === "theme" ? "paper" : kind === "dance" ? "wackler" : (kind === "outfit" || kind === "kit") ? "natur" : kind === "title" ? "" : "none"; }
  function equip(id) {
    var it = itemById(id); if (!it || !owns(it)) return { error: "Das gehört dir noch nicht." };
    if (it.kind === "sticker") {            // antippen klebt auf oder löst wieder ab; höchstens so viele wie freigeschaltete Plätze
      var l = stickers(), i = l.indexOf(it.id);
      if (i >= 0) l.splice(i, 1); else { l.push(it.id); while (l.length > stickerSlots()) l.shift(); }
      save(true); return { ok: true, item: it, on: i < 0 };
    }
    state.profile[PROFILE_KEY[it.kind]] = it.val; save(true); return { ok: true, item: it };
  }
  /* ---------- Lernpfad (Headlight 2): Abschnitte aus Stationen, Truhe am Ende jedes Abschnitts ---------- */
  /* Herbst (v2.172): state.herbst = {y, harvest, done, shroom:{day,n}, book:{id:n}, hog:"Tag", cap, lant}; jedes Jahr neu (Ernte, Mütze, Laterne), Pilzbuch bleibt */
  var HB_SHROOMS = [["fliege", "Fliegenpilz", "#C1331F", "fly agaric"], ["stein", "Steinpilz", "#8A4A22", "porcini"], ["pfiffer", "Pfifferling", "#E0A12E", "chanterelle"], ["marone", "Maronenröhrling", "#6B3A1E", "bay bolete"], ["parasol", "Parasol", "#D9B98A", "parasol mushroom"], ["champ", "Champignon", "#EADFC8", "button mushroom"]];
  var HB_SHROOM_DAY = 5, HB_HARVEST = 50;
  function hb() {
    var y = new Date().getFullYear(), h = state.herbst;
    if (!h) h = state.herbst = { y: y, harvest: 0, done: 0, shroom: { day: "", n: 0 }, book: {}, hog: "", cap: 0, lant: 0 };
    if (h.y !== y) { h.y = y; h.harvest = 0; h.done = 0; h.cap = 0; h.lant = 0; }
    return h;
  }
  function hbHarvest(n) {   // Ernte wächst mit jedem richtig gelernten Wort; 50 = Rahmen „Herbstlaub“
    var h = hb(); h.harvest = Math.min(HB_HARVEST, h.harvest + (n || 1)); var out = { n: h.harvest, need: HB_HARVEST, done: false };
    if (h.harvest >= HB_HARVEST && !h.done) { h.done = 1; passGrant({ items: ["fr:laub"] }); out.done = true; ev("herbst", { k: "ernte" }); }
    save(); return out;
  }
  function hbMushLeft() { var h = hb(); return h.shroom.day === today() ? Math.max(0, HB_SHROOM_DAY - h.shroom.n) : HB_SHROOM_DAY; }
  function hbShroom() {   // Pilz im Hintergrund antippen: Pilzbuch, höchstens 5 am Tag, keine XP
    var h = hb(), t = today(); if (h.shroom.day !== t) h.shroom = { day: t, n: 0 };
    if (h.shroom.n >= HB_SHROOM_DAY) return { left: 0 };
    var p = HB_SHROOMS[Math.random() * HB_SHROOMS.length | 0]; h.shroom.n++; h.book[p[0]] = (h.book[p[0]] || 0) + 1;
    ev("herbst", { k: "pilz", id: p[0] }); save(); return { id: p[0], name: p[1], col: p[2], en: p[3], n: h.book[p[0]], left: HB_SHROOM_DAY - h.shroom.n };
  }
  function hbPile() {   // Laubhaufen wächst mit der Serie, bei 7 Tagen: Reinspringen und Strickmütze (einmal im Jahr)
    var h = hb(), size = Math.max(0, Math.min(7, (state.streak && state.streak.count) || 0)), out = { size: size, got: null };
    if (size >= 7 && !h.cap && state.profile.owned.indexOf("ac:strickmuetze") >= 0) { h.cap = 1; out.had = true; save(); }   // Mütze schon da: nur springen, keine Belohnung
    else if (size >= 7 && !h.cap) { h.cap = 1; var g = passGrant({ items: ["ac:strickmuetze"] }); out.got = g.items && g.items[0] || { label: "Strickmütze" }; ev("herbst", { k: "haufen" }); save(); }
    return out;
  }
  function hbHog() {   // Igel bringt einmal am Tag ein Herbstwort
    var h = hb(), t = today(), fresh = h.hog !== t;
    var biz = state.settings.track === "business", list = words.filter(function (w) { return w.unit === (biz ? "herbst-b" : "herbst-s"); });
    if (!list.length) return null; h.hog = t; if (fresh) save();
    var w = list[Math.floor(Date.now() / 864e5) % list.length]; return { id: w.id, en: w.en, de: w.de, ex: w.ex, fresh: fresh };
  }
  function hbLantern() { var h = hb(); if (h.lant) return null; h.lant = 1; var g = passGrant({ items: ["ac:laterne"] }); ev("herbst", { k: "laterne" }); save(true); return g.items && g.items[0] || { label: "Laterne" }; }
  function hbInfo() { var h = hb(); return { harvest: h.harvest, need: HB_HARVEST, done: !!h.done, book: h.book, shrooms: HB_SHROOMS, left: hbMushLeft(), hogSeen: h.hog === today(), cap: !!h.cap, lant: !!h.lant }; }
  /* Arcade 3000 (v2.180): state.arcade = {y, hi (bester XP-Tag), waves (geschaffte Invader-Wellen), wday (Welle heute geschafft), nday/n (Treffer heute), beam (UFO-Münze heute)}; jedes Jahr neu */
  var ARC_NEED = 8, ARC_REW = [[3, "ac:pixelbrille"], [8, "ac:joystick"], [15, "fr:gitter"]];
  function arc() { var y = new Date().getFullYear(), a = state.arcade; if (!a || a.y !== y) a = state.arcade = { y: y, hi: 0, waves: 0, wday: "", nday: "", n: 0, beam: "" }; return a; }
  function arcHit() {   // eine richtige Antwort = ein Invader; 8 am Tag = Welle geschafft (+10 Münzen, nach 3/8/15 Wellen Pixel-Brille, Joystick, Neon-Gitter-Rahmen)
    var a = arc(), t = today(); if (a.wday === t) return { n: ARC_NEED, need: ARC_NEED, cleared: true };
    if (a.nday !== t) { a.nday = t; a.n = 0; } a.n++; var out = { n: a.n, need: ARC_NEED };
    if (a.n >= ARC_NEED) {
      a.wday = t; a.waves++; addCoins(10); out.done = true; out.coins = 10; out.waves = a.waves;
      ARC_REW.forEach(function (r) { if (a.waves >= r[0] && state.profile.owned.indexOf(r[1]) < 0 && !out.got) { var g = passGrant({ items: [r[1]] }); out.got = g.items && g.items[0] || { label: r[1] }; } });
      ev("arcade", { k: "welle", n: a.waves });
    }
    save(); return out;
  }
  function arcBeam() { var a = arc(), t = today(); if (a.beam === t) return 0; a.beam = t; addCoins(5); ev("arcade", { k: "beam" }); save(true); return 5; }
  function arcInfo() {
    var a = arc(), t = today(), x = state.daily && state.daily.xp || 0; if (x > a.hi) a.hi = x;
    var nx = ARC_REW.filter(function (r) { return a.waves < r[0] && state.profile.owned.indexOf(r[1]) < 0; })[0], it = nx && SHOP.filter(function (s) { return s.id === nx[1]; })[0];
    return { hi: a.hi, today: x, waves: a.waves, n: a.wday === t ? ARC_NEED : a.nday === t ? a.n : 0, need: ARC_NEED, cleared: a.wday === t, beam: a.beam === t, next: nx ? { at: nx[0], label: it ? it.label : nx[1] } : null };
  }
  var STATION_WORDS = 7, pathCache = null, pathCacheKey = "";
  function pathState() {
    var p = state.path;
    if (!p) p = state.path = { pos: 0, stars: {}, chests: {}, pending: [], boost: { stock: 0, on: false, left: 0 } };
    if (!p.boost) p.boost = { stock: 0, on: false, left: 0 };
    if (!Array.isArray(p.pending)) p.pending = [];
    if (!Array.isArray(p.bossLog)) p.bossLog = [];
    if (!p.bossFail) p.bossFail = {};
    return p;
  }
  var BIZ_ORDER = ["Basis", "Aufbau", "Profi", "Smalltalk", "Redewendungen", "Branchen", "Fachgebiete", "Jargon", "Sprüche", "Prüfung", "Wissenschaft", "Freizeit", "Gesellschaft", "Bausteine", "Herbst"];
  /* Welche Einheiten stehen im Pfad? Die Eltern können das im Dashboard festlegen; sonst Schule = Headlight 2, Business = die gewählten Stufen */
  function pathUnitList() {
    var tr = state.settings.track === "business" ? "business" : "schule", r = global.WordySync && global.WordySync.remote ? (global.WordySync.remote() || {}).pathUnits : null;
    var all = units.filter(function (u) { return u.track === tr; });
    if (tr === "business") all = all.map(function (u, i) { return { u: u, i: i }; }).sort(function (a, b) { return (BIZ_ORDER.indexOf(a.u.k) - BIZ_ORDER.indexOf(b.u.k)) || (a.i - b.i); }).map(function (x) { return x.u; });
    if (Array.isArray(r) && r.length) { var chosen = all.filter(function (u) { return r.indexOf(u.id) >= 0; }); if (chosen.length) return chosen; }
    if (tr === "schule") return all.filter(function (u) { return u.k === "Headlight 2"; });
    var g = state.settings.bizGroups || ["Basis"];
    return all.filter(function (u) { return g.indexOf(u.k) >= 0; });
  }
  var BOSS_MODES = ["match", "blitz", "survival"], BOSS_NEED = { match: 10, blitz: 12, survival: 7 };
  /* Boss-Schwierigkeit (Dashboard): leicht 0,7 / normal 1 / schwer 1,3 */
  function bossFactor() {
    var r = global.WordySync && global.WordySync.remote ? (global.WordySync.remote() || {}).bossDiff : "";
    return r === "leicht" ? 0.7 : r === "schwer" ? 1.3 : 1;
  }
  function examLevel(u) { var m = u && u.k === "Prüfung" && /Prüfung (A1|A2|B1|B2|C1)\b/.exec(u.title || ""); return m ? m[1] : ""; }
  function pathStations() {
    var ul = pathUnitList(), bf = bossFactor(), key = state.settings.track + ":" + bf + ":" + ul.map(function (u) { return u.id; }).join(",");
    if (pathCache && pathCacheKey === key) return pathCache;
    var out = [], secCount = 0, verbSec = 0, verbOrder = verbs.map(function (v, i) { return { id: v.id, l: v.lvl, i: i }; }).sort(function (a, b) { return (a.l - b.l) || (a.i - b.i); }).map(function (x) { return x.id; });
    ul.forEach(function (u, ui) {
      var ids = u.words.map(function (w, i) { return u.id + "#" + i; }), n = ids.length;
      if (n < 4) return;
      var ns = Math.max(1, Math.round(n / STATION_WORDS)), parts = Math.ceil(ns / 5), per = Math.ceil(ns / parts), chunk = Math.ceil(n / ns), k = 0;
      var name = u.title.replace(/^Headlight 2 · /, "");
      for (var part = 0; part < parts; part++) {
        var cnt = Math.min(per, ns - k), sec = [], secWords = [], secId = u.id + (parts > 1 ? "." + (part + 1) : "");
        for (var j = 0; j < cnt; j++, k++) {
          var w = ids.slice(k * chunk, (k + 1) * chunk); if (!w.length) continue;
          secWords = secWords.concat(w);
          sec.push({ id: "S" + u.id + "." + k, unit: u.id, section: secId, sectionTitle: name + (parts > 1 ? " (Teil " + (part + 1) + ")" : ""), words: w, last: false });
        }
        if (!sec.length) continue;
        var bs = sec[sec.length - 1]; bs.last = true; bs.reviewWords = secWords;   // die letzte Station jedes Abschnitts ist die Boss-Runde in der Arena
        bs.bossMode = BOSS_MODES[secCount++ % BOSS_MODES.length]; bs.bossNeed = Math.max(3, Math.min(Math.round(BOSS_NEED[bs.bossMode] * bf), Math.max(Math.round(5 * bf), Math.floor(secWords.length * 0.8 * bf))));
        sec.forEach(function (s, ix) { s.n = ix + 1; s.of = sec.length; });
        if (state.settings.track !== "business" && sec.length >= 2 && verbOrder.length) {   // in jedem Abschnitt einmal unregelmäßige Verben (Station vor dem Boss), fest nach Abschnitt verteilt
          sec[sec.length - 2].verbIds = [0, 1, 2, 3].map(function (q) { return verbOrder[(verbSec * 4 + q) % verbOrder.length]; }); verbSec++;
        }
        if (state.settings.track !== "business" && part === parts - 1) {   // Grammatik-Stationen (data/grammatik.js, Feld unit) vor der Boss-Runde dieser Einheit
          (global.GRAMMAR || []).forEach(function (t) { if (!t.soon && t.unit === u.id) sec.splice(sec.length - 1, 0, { id: "G" + t.id, unit: u.id, section: secId, sectionTitle: sec[0].sectionTitle, words: [], gram: t.id, gtitle: t.title, last: false }); });
          sec.forEach(function (s, ix) { s.n = ix + 1; s.of = sec.length; });
        }
        if (part === 0 && ui >= 1 && (state.settings.track !== "business" || u.k === "Prüfung")) {   // 🔁 Wiederholung (v2.193): Rückblick auf die Einheit davor und drei davor, vor den Stationen des Kapitels
          var ru = [ul[ui - 1].id]; if (ui >= 3) ru.push(ul[ui - 3].id);
          sec.unshift({ id: "R" + u.id, unit: u.id, section: secId, sectionTitle: sec[0].sectionTitle, words: [], review: true, reviewUnits: ru, last: false });
          sec.forEach(function (s2, ix) { s2.n = ix + 1; s2.of = sec.length; });
        }
        out = out.concat(sec);
      }
      var lv = examLevel(u), nx = ul[ui + 1];
      if (lv && !(nx && nx.k === u.k && examLevel(nx) === lv)) {   // 🎓 Stufen-Test (v2.217): letzter Baustein jeder Prüfungs-Stufe, 24 Wörter quer durch die ganze Stufe
        var lw = []; ul.forEach(function (x) { if (x.k === u.k && examLevel(x) === lv) x.words.forEach(function (w, i) { lw.push(x.id + "#" + i); }); });
        var step = lw.length / Math.min(24, lw.length), tw = []; for (var q = 0; q < Math.min(24, lw.length); q++) tw.push(lw[Math.floor(q * step)]);
        out.push({ id: "X" + lv, unit: u.id, section: "X" + lv, sectionTitle: "Stufen-Test " + lv, words: [], reviewWords: tw, exam: true, last: true, n: 1, of: 1, bossMode: "survival", bossNeed: Math.max(5, Math.round(10 * bf)) });
      }
    });
    out.forEach(function (s, i) { s.index = i; });
    pathCache = out; pathCacheKey = key;
    return out;
  }
  /* Abschnitte mit Stand für das Dashboard: [{id, u (Einheit), t (Titel), n (Stationen), d (geschafft), b (Boss geschafft), c (Truhe geholt)}] */
  function byUnit(id) { return units.filter(function (u) { return u.id === id; })[0]; }
  function pathSections() {
    var p = pathState(), secs = [], by = {};
    pathStations().forEach(function (s) {
      var x = by[s.section];
      if (!x) { var un = byUnit(s.unit); x = by[s.section] = { id: s.section, u: s.unit, k: un ? un.k : "", t: s.sectionTitle, n: 0, d: 0, b: 0, c: p.chests[s.section] ? 1 : 0 }; secs.push(x); }
      x.n++; if (p.stars[s.id]) { x.d++; if (s.last) x.b = 1; }
    });
    return secs;
  }
  /* Sanfte Hilfe: nach zwei verfehlten Versuchen sinkt das Ziel um 1, nach vier um 2 (mindestens 3) */
  function bossNeedFor(st) {
    var f = pathState().bossFail[st.id] || 0, help = f >= 4 ? 2 : f >= 2 ? 1 : 0;
    help = Math.min(help, Math.max(0, st.bossNeed - 3));
    return { need: st.bossNeed - help, base: st.bossNeed, help: help, tries: f };
  }
  function bossRecord(boss, correct, pass) {
    var p = pathState(), f = p.bossFail[boss.id] || 0;
    p.bossLog.push({ id: boss.id, t: Date.now(), s: boss.title, m: boss.mode, need: boss.need, base: boss.base || boss.need, c: correct, ok: pass ? 1 : 0, a: f + 1 });
    if (p.bossLog.length > 40) p.bossLog = p.bossLog.slice(-40);
    if (pass) delete p.bossFail[boss.id]; else p.bossFail[boss.id] = f + 1;
    save();
  }
  function bossLog() { return pathState().bossLog.slice(-30); }
  function pathProgress() { var p = pathState(), st = pathStations(), d = st.filter(function (s) { return p.stars[s.id]; }).length; return { done: d, total: st.length }; }
  /* Stationen, deren Wörter schon alle „sitzen“, werden übersprungen (Magnus hat Stoff ja schon gelernt) */
  /* Wiederholungs-Station: die schwächsten (schon gesehenen) Wörter der Rückblick-Einheiten, höchstens 10 */
  function reviewWords(st) {
    var ids = [];
    (st.reviewUnits || []).forEach(function (uid) { var u = byUnit(uid); if (u) u.words.forEach(function (w, i) { var id = uid + "#" + i; if (state.w[id]) ids.push(id); }); });
    return ids.map(function (id, i) { return { id: id, i: i, l: levelOf(id) }; }).sort(function (a, b) { return (a.l - b.l) || (a.i - b.i); }).slice(0, 10).map(function (x) { return x.id; });
  }
  function stWords(s) { return s.review ? reviewWords(s) : s.last ? s.reviewWords : s.words; }
  function pathSync() {
    var p = pathState(), st = pathStations(), pos = 0, moved = false;
    function laterDone(i) { for (var j = i + 1; j < st.length; j++) if (p.stars[st[j].id]) return true; return false; }
    function gramAuto(i) { if ((st[i].gram || st[i].review) && !p.stars[st[i].id] && laterDone(i)) { p.stars[st[i].id] = 1; p.auto = (p.auto || 0) + 1; moved = true; } return !!p.stars[st[i].id]; }   // neue Grammatik-Station in schon geschafftem Abschnitt: nicht zurückwerfen
    while (pos < st.length && (p.stars[st[pos].id] || gramAuto(pos))) pos++;   // Reihenfolge streng: die erste Station ohne Sterne ist dran
    while (pos < st.length) {
      if (st[pos].gram || st[pos].exam) break;   // Grammatik und Stufen-Test werden nie übersprungen
      if (p.run && p.run.id === st[pos].id && Date.now() - p.run.t < 7200000) break;   // Station läuft gerade: nicht mitten in der Runde als „schon gekonnt“ überspringen (sonst keine Truhe)
      var s = st[pos], all = stWords(s).concat(s.verbIds || []).every(function (id) { return levelOf(id) >= 3; });
      if (!all) break;
      p.stars[s.id] = Math.max(p.stars[s.id] || 0, 3); p.auto = (p.auto || 0) + 1;
      if (s.last) p.chests[s.section] = 1;   // übersprungener Abschnitt: keine Truhe
      pos++; moved = true;
    }
    p.pos = pos;
    if (moved) save();
    return p;
  }
  function pathLock(id) { pathState().run = { id: id, t: Date.now() }; }   // beim Start einer Station: pathSync darf sie bis zum Ende nicht überspringen
  function pathComplete(id, stars) {
    var p = pathState(), st = pathStations().filter(function (x) { return x.id === id; })[0];
    if (!st) return { error: true };
    pathSync();
    var adv = st.index === p.pos, chest = null;
    if (p.run && p.run.id === id) delete p.run;
    p.stars[id] = Math.max(p.stars[id] || 0, stars);
    if (adv) {
      if (st.last && !p.chests[st.section]) {
        p.chests[st.section] = 1;
        chest = { section: st.section, title: st.sectionTitle, coins: Math.min(coinBoostOn() ? 50 * REAL_COIN_X : 50, boost(25 + Math.floor(Math.random() * 26))), boost: realUnreal() ? false : bossBoostRoll(p), x2: boostActive() };   // 25 bis 50 Münzen je Boss (Münzfaktor, höchstens 50); läuft beim Boss ein XP-Booster, verdoppelt er die Truhe
        p.pending.push(chest);
      }
    }
    if (state.daily) state.daily.pathDone = (state.daily.pathDone || 0) + 1;   // für „Dein Tag“ auf dem Start-Reiter
    pathSync(); save(true);
    return { advanced: adv, chest: chest, finished: p.pos >= pathStations().length };
  }
  /* ---------- Wichtel-Kalender (Advent, v2.160) ----------
     24 Türchen vom 1. bis 24. Dezember. Jedes Türchen öffnet sich nur am Tag selbst und nur, wenn das Spiel des Tages gewonnen wird
     (Arena-Runde mit Weihnachtswörtern, Ziel in ADV_NEED). Verpasst: ❄️-Joker (2 am Start, +1 je 5 geöffnete, höchstens 3) holt ein Türchen bis zum 24.12. nach
     (halbe Münzen, alles andere voll). Zustand state.advent = {y, open:{"6":{late}}, flakes}. */
  var ADV_REW = {
    1: { c: 20 }, 2: { xp: 150 }, 3: { c: 25 }, 4: { flake: 1, c: 10 }, 5: { c: 25 }, 6: { item: "ac:nikolaus" }, 7: { boost: 1 }, 8: { c: 30 },
    9: { xp: 200 }, 10: { c: 30 }, 11: { item: "ac:xschal" }, 12: { c: 35 }, 13: { c: 40, candle: 1 }, 14: { xp: 250 }, 15: { c: 35 }, 16: { boost: 1 },
    17: { c: 40 }, 18: { item: "ac:geweih" }, 19: { c: 40 }, 20: { c: 40, candle: 1 }, 21: { xp: 300 }, 22: { c: 45 }, 23: { item: "ac:schlitten" }, 24: { c: 100, item: "fr:lichter" }
  };
  var ADV_STORY = {
    1: ["Wichtel Wolle packt im Nordpol die Weihnachtswörter ein. Plötzlich fegt ein Schneewirbel durch die Werkstatt!", "Wolle packs the Christmas words at the North Pole. Suddenly a snow whirl sweeps through the workshop!"],
    2: ["Der Wirbel hat die 24 Wörter-Sterne in alle Winde verstreut. Du hilfst Wolle beim Suchen!", "The whirl has scattered the 24 word stars. You help Wolle look for them!"],
    3: ["Ein Stern liegt unter dem Schlitten. Aber wer hat hier Pfotenspuren im Schnee hinterlassen?", "A star lies under the sleigh. But who left paw prints in the snow?"],
    4: ["Wolle findet eine Schneeflocke, die glitzert wie ein Joker. Hebe sie gut auf!", "Wolle finds a snowflake that sparkles like a joker. Keep it safe!"],
    5: ["Im Keks-Ofen versteckt sich ein Stern. Es riecht nach Lebkuchen!", "A star is hiding in the cookie oven. It smells like gingerbread!"],
    6: ["Heute ist Nikolaus! Wolle sucht seine rote Mütze, damit er die Stiefel füllen kann.", "Today is St Nicholas Day! Wolle is looking for his red hat to fill the boots."],
    7: ["Im Schornstein liegt ein Zettel: \"Morgen suche ich meinen Schlitten-Hund!\" Wer hat das geschrieben?", "There is a note in the chimney: \"Tomorrow I'll look for my sled dog!\" Who wrote it?"],
    8: ["Die Rentiere sind aufgeregt: Sie haben noch einen Stern gewittert.", "The reindeer are excited: they smelled another star."],
    9: ["Im Wunschzettel-Stapel glänzt es golden. Wolle liest ganz leise mit.", "Something shines golden in the wish-list pile. Wolle reads very quietly."],
    10: ["Hinter der Weihnachtsglocke hängt ein Stern. Bimmel, bimmel!", "A star hangs behind the Christmas bell. Ding-a-ling!"],
    11: ["Es wird kalt im Nordpol. Wolle braucht einen warmen Schal für die Suche.", "It is getting cold at the North Pole. Wolle needs a warm scarf for the search."],
    12: ["Ein Stern steckt im Lichterketten-Knäuel. Wolle entwirrt es ganz vorsichtig.", "A star is stuck in the tangle of fairy lights. Wolle carefully untangles it."],
    13: ["Die dritte Kerze brennt bald! Die Werkstatt riecht nach Zimt und Orangen.", "The third candle will soon burn! The workshop smells of cinnamon and oranges."],
    14: ["Die Pfotenspuren führen zum Schneemann. Er trägt plötzlich einen Stern als Nase!", "The paw prints lead to the snowman. He suddenly wears a star as a nose!"],
    15: ["Wolle hört Glöckchen im Schneegestöber. Wer klingelt da?", "Wolle hears little bells in the snowstorm. Who is ringing?"],
    16: ["Ein kleiner Schlitten ohne Hund steht im Hof. Der Zettel aus dem Schornstein passt dazu!", "A small sleigh without a dog stands in the yard. The note from the chimney fits!"],
    17: ["Im Geschenkpapier-Berg raschelt es. Zwei Augen blinzeln heraus.", "Something rustles in the pile of wrapping paper. Two eyes blink out."],
    18: ["Die Rentiere zeigen auf einen Hügel. Dort glitzert ein Geweih im Mondlicht.", "The reindeer point to a hill. An antler glitters in the moonlight."],
    19: ["Das Geheimnis wird größer: Wer hat den Schneewirbel gemacht? Wolle ahnt etwas.", "The mystery grows: who made the snow whirl? Wolle has an idea."],
    20: ["Die vierte Kerze brennt! Im Kerzenschein sieht Wolle einen Schatten mit Schwanz.", "The fourth candle is burning! In the candlelight Wolle sees a shadow with a tail."],
    21: ["Der Schatten ist ein kleiner Husky. Er heißt Flocke und hat den Wirbel aus Versehen gemacht!", "The shadow is a little husky. His name is Flocke and he made the whirl by accident!"],
    22: ["Flocke entschuldigt sich mit einem Stern. Wolle lacht und krault ihn.", "Flocke says sorry with a star. Wolle laughs and pets him."],
    23: ["Flocke darf den Schlitten ziehen! Nur noch ein Stern fehlt.", "Flocke may pull the sleigh! Only one star is missing."],
    24: ["Heiligabend! Alle Sterne leuchten am Baum. Frohe Weihnachten von Wolle, Flocke und dir!", "Christmas Eve! All the stars shine on the tree. Merry Christmas from Wolle, Flocke and you!"]
  };
  var ADV_MODES = ["blitz", "match", "survival"];
  function advNeed(d) { return 6 + Math.floor((d - 1) / 8); }   // 6, 7, 8 richtige Antworten
  function mathCfg() { var r = global.WordySync && global.WordySync.remote ? global.WordySync.remote() : null; return (r && r.math) || null; }   // Dashboard: on auto|on|off, min, level, since
  function mathMode() { var c = mathCfg(); return c && (c.on === "on" || c.on === "off") ? c.on : "auto"; }   // on/off = vom Dashboard festgelegt
  function advCfg() { var r = global.WordySync && global.WordySync.remote ? global.WordySync.remote() : null; return (r && r.advent) || null; }   // Dashboard: auto | on (Test) | off, Testdatum, Zurücksetzen
  function advNow() {   // wo wir im Kalender stehen: phase off | pre | run | over, day 1..24
    var cfg = advCfg(), t = state && state.settings && state.settings.adventPreview || "";
    if (cfg && cfg.all) { var ty = today().slice(0, 4); return { phase: "run", day: 24, y: +ty, t: ty + "-12-24" }; }   // Test: alle Türchen frei (Dashboard)   // adventPreview = lokale Testhilfe
    if (cfg && cfg.on === "off") return { phase: "off", day: 0, y: +today().slice(0, 4), t: today() };
    if (cfg && cfg.on === "on") t = cfg.date || (today().slice(0, 4) + "-12-01");   // Test: Datum aus dem Dashboard, sonst 1. Dezember
    else if (cfg && cfg.date && !t) t = cfg.date;
    if (!t) t = today();
    var y = +t.slice(0, 4), m = +t.slice(5, 7), dd = +t.slice(8, 10);
    if (m === 12 && dd <= 24) return { phase: "run", day: dd, y: y, t: t };
    if (m === 12) return { phase: "over", day: 24, y: y, t: t };
    if (m === 11 && dd >= 25) return { phase: "pre", day: 0, y: y, left: 31 - dd, t: t };   // 25.11. = 6 Tage, 30.11. = 1 Tag
    return { phase: "off", day: 0, y: y, t: t };
  }
  function advState() {
    var now = advNow(), a = state.advent, cfg = advCfg(), rs = cfg && cfg.reset || 0;
    if (!a || a.y !== now.y || (rs && (a.resetAt || 0) < rs)) a = state.advent = { y: now.y, open: {}, flakes: 2, resetAt: rs };
    return a;
  }
  function advCandles(now) {   // Adventssonntage: die vier Sonntage vor dem 25.12. (2026: 29.11., 6.12., 13.12., 20.12.)
    var y = now.y, c = new Date(Date.UTC(y, 11, 25)), dow = c.getUTCDay() || 7, a4 = new Date(Date.UTC(y, 11, 25 - dow)), n = 0, t = now.t;
    for (var i = 0; i < 4; i++) { var ds = new Date(a4.getTime() - (3 - i) * 7 * 86400000).toISOString().slice(0, 10); if (t >= ds) n++; }
    return n;
  }
  function adventInfo() {
    var now = advNow(), a = advState(), doors = [], openN = 0, d;
    for (d = 1; d <= 24; d++) {
      var o = a.open[d], free = !!(advCfg() && advCfg().all), st = o ? "open" : free ? "free" : now.phase === "run" && d === now.day ? "today" : now.phase === "run" && d < now.day ? "late" : now.phase === "over" ? "over" : "lock";
      if (o) openN++;
      doors.push({ d: d, st: st, late: !!(o && o.late), rew: ADV_REW[d], story: ADV_STORY[d] });
    }
    return { test: !!(advCfg() && advCfg().all), phase: now.phase, day: now.day, left: now.left || 0, flakes: a.flakes, open: openN, doors: doors, candles: advCandles(now), need: now.day ? advNeed(now.day) : 6 };
  }
  function advPlan(d) {   // Spiel des Tages: Modus, Ziel, 12 Weihnachtswörter (fest je Tag)
    var ids = [], n = 56, i;
    for (i = 0; i < 12; i++) ids.push("adv#" + ((d * 7 + i * 3 + i) % n));
    var seen = {}; ids = ids.filter(function (x) { if (seen[x]) return false; seen[x] = 1; return true; });
    for (i = 0; ids.length < 12; i++) { var x = "adv#" + ((d * 5 + i) % n); if (!seen[x]) { seen[x] = 1; ids.push(x); } }
    return { day: d, mode: ADV_MODES[d % ADV_MODES.length], need: advNeed(d), words: ids };
  }
  /* kann dieses Türchen jetzt gespielt werden? (heute, oder nachholen mit ❄️) */
  function advCan(d) {
    var now = advNow(), a = advState();
    if (a.open[d] || d < 1 || d > 24) return { ok: false, why: "open" };
    if (advCfg() && advCfg().all) return { ok: true, late: false };   // Test: alle Türchen frei, ohne Datum und ohne Joker
    if (now.phase === "run" && d === now.day) return { ok: true, late: false };
    if (now.phase === "run" && d < now.day) return a.flakes > 0 ? { ok: true, late: true } : { ok: false, why: "flake" };
    if (now.phase === "over") return { ok: false, why: "over" };
    return { ok: false, why: "lock" };
  }
  /* Spiel gewonnen: Türchen öffnen und das Geschenk gutschreiben */
  function advWin(d) {
    var c = advCan(d); if (!c.ok) return { error: c.why };
    var a = advState(), r = ADV_REW[d] || {}, out = { day: d, late: c.late, coins: 0, xp: 0, boost: 0, flake: 0, item: null, story: ADV_STORY[d], candle: !!r.candle };
    if (c.late) a.flakes = Math.max(0, a.flakes - 1);
    a.open[d] = { late: c.late ? 1 : 0, t: Date.now() };
    var coins = r.c || 0; if (c.late) coins = Math.floor(coins / 2);
    if (coins) { addCoins(coins); addCl("fortschritt", coins); out.coins = coins; }
    if (r.xp) out.xp = addXp(r.xp);
    if (r.boost) { pathState().boost.stock += r.boost; out.boost = r.boost; }
    if (r.flake) { a.flakes = Math.min(3, a.flakes + r.flake); out.flake = r.flake; }
    if (r.item) { var it = itemById(r.item); if (it && !owns(it)) { state.profile.owned.push(it.id); out.item = { id: it.id, label: it.label, kind: it.kind, val: it.val, slot: it.slot }; checkSets(); } }
    var n = Object.keys(a.open).length;
    if (n % 5 === 0 && n < 24 && a.flakes < 3) { a.flakes++; out.flake += 1; }   // alle 5 geöffneten Türchen eine ❄️ (höchstens 3)
    if (n === 24 && state.badges.indexOf("wichtel") < 0) { state.badges.push("wichtel"); out.master = true; }
    a.last = out; save(true);
    return out;
  }
  function claimChest() {
    var p = pathState(), c = p.pending.shift();
    if (!c) return null;
    c.base = Math.min(50, c.coins);   // normale Münzen (25 bis 50)
    c.coins = c.x2 ? c.base * 2 : c.base;   // Booster beim Boss: doppelt
    addCoins(c.coins); addCl("fortschritt", c.coins);
    if (c.boost) p.boost.stock++;
    if (Math.random() < 0.12) {   // Überraschung: ein Stück, das er noch nicht hat
      var cand = SHOP.filter(function (x) { return x.kind !== "sticker" && !x.reward && x.cost <= 350 && !owns(x) && state.xp >= minXp(x) && shopVisible(x); });
      if (cand.length) { var g = cand[Math.floor(Math.random() * cand.length)]; state.profile.owned.push(g.id); c.item = g.label; checkSets(); }
    }
    save(true); return c;
  }
  /* Booster-Fund bei Boss-Truhen: 10 % Zufall, spätestens die 5. Truhe ohne Booster bringt sicher einen (v2.185) */
  var BOSS_BOOST_PITY = 5;
  function bossBoostRoll(p) {
    var n = p.bossNoBoost || 0, hit = n + 1 >= BOSS_BOOST_PITY || Math.random() < 0.1;
    p.bossNoBoost = hit ? 0 : n + 1; return hit;
  }
  function boostStart() {
    var b = pathState().boost;
    if (b.on) return { error: "Ein Booster läuft schon." };
    if (b.stock < 1) return { error: "Kein Booster im Vorrat." };
    b.stock--; b.on = true; b.left = 900; b.extra = 0; b.used = (b.used || 0) + 1; b.lastAt = Date.now(); ev("boost", { k: "start", left: b.stock, n: b.used });
    save(true); return { ok: true, left: b.left };
  }
  /* Stand für das Dashboard: Vorrat, läuft gerade, wie oft benutzt, Mehr-XP durch Booster insgesamt */
  function boostInfo() {
    var b = (state.path && state.path.boost) || {};
    var p = state.path || {}; return { stock: b.stock || 0, on: !!(b.on && b.left > 0), left: b.on ? Math.max(0, b.left || 0) : 0, used: b.used || 0, last: b.lastAt || 0, extra: Math.round(state.xpBoostExtra || 0), bossIn: Math.max(1, BOSS_BOOST_PITY - (p.bossNoBoost || 0)), coinX: coinBoostOn() ? REAL_COIN_X : 1 };
  }

  /* Wunsch: ein Shop-Eintrag, auf den gespart wird; die Startseite zeigt den Fortschritt dorthin */
  /* Münzen heute nach Quelle, für die Übersicht im Fortschritt */
  function coinsToday() {
    var d = state.daily || {}, cl = d.cl || {}, next = 0, nextDays = 0;
    Object.keys(STREAK_BONUS).map(Number).sort(function (a, b) { return a - b; }).some(function (k) { if (k > state.streak.count) { next = k; nextDays = k - state.streak.count; return true; } });
    return { fortschritt: cl.fortschritt || 0, missionen: cl.missionen || 0, ziel: cl.ziel || 0, serie: cl.serie || 0, rang: cl.rang || 0, eltern: cl.eltern || 0, arena: d.arenaCoins || 0, gram: d.gramCoins || 0,
      missionenDone: (d.missions || []).filter(function (m) { return m.done; }).length, missionenAll: (d.missions || []).length,
      zielDone: !!d.done, streakNext: next, streakDays: nextDays, streakBonus: STREAK_BONUS[next] || 0 };
  }
  function parentCoins(c) { if (c > 0) { addCoins(c); addCl("eltern", c); save(true); } }
  function wish() {
    var id = state.profile.wish, it = id ? itemById(id) : null;
    if (it && owns(it)) { state.profile.wish = null; it = null; }
    return it;
  }
  function setWish(id) {
    var it = itemById(id); if (!it) return { error: "Unbekannt." };
    if (owns(it)) return { error: "Gehört dir schon." };
    var on = state.profile.wish !== id; state.profile.wish = on ? id : null; save(true);
    return { ok: true, on: on, item: it };
  }
  /* ---------- Shop-Kalender: was ab welcher Woche nach dem Go-live im Shop steht ---------- */
  var SHOP_GOLIVE = "2026-10-12";   // Standard, das Dashboard (Betreiber) kann ein anderes Datum setzen
  var SHOP_WEEK = {   // Woche seit Go-live; nur NEUE Artikel (Drops) stehen hier, der übrige Katalog ist von Anfang an im Shop. Sticker folgen ihrer Figur.
    /* Drop 1 · Cyber: Woche 0 (sofort) – Drop 2 · Ahoi: Woche 1 – Drop 3 · Zauber: Woche 2 – Drop 4 · Eis-Gipfel: Woche 3. Neue Drops hier anhängen. */
    "av:cyberfuchs": 0, "fr:neon": 0, "fx:pixel": 0, "ti:pixel": 0,
    "av:pirat": 1, "fr:pirat": 1, "fx:gold": 1, "ti:schatz": 1,
    "av:zauber": 1, "fr:sterne": 1, "fx:magie": 1, "ti:zauber": 1,   /* vorgezogen (war Woche 2) */
    "av:yeti": 3, "fr:kristall": 3, "ti:eis": 3,
    "of:dj": 1   /* Drop 5 · Verkleidung: die acht anderen Outfits sind sofort da, der Disco-DJ folgt als Kommt-bald */
  };
  function shopStart() { var r = global.WordySync && global.WordySync.remote ? (global.WordySync.remote() || {}).shop : null; return r && /^\d{4}-\d{2}-\d{2}$/.test(r.start || "") ? r.start : SHOP_GOLIVE; }
  function shopNow() { return Math.max(0, Math.floor(dayDiff(shopStart(), today()) / 7)); }   // aktuelle Shop-Woche
  function shopRel(it) {
    var r = global.WordySync && global.WordySync.remote ? ((global.WordySync.remote() || {}).shop || {}).over : null, id = it.kind === "sticker" ? "av:" + it.id.slice(3) : it.id;
    if (r && SHOP_WEEK[id] != null && r[id] != null && isFinite(+r[id])) return Math.max(0, +r[id]);   // Dashboard darf nur Drops verschieben
    return SHOP_WEEK[id] || 0;
  }
  /* sichtbar: schon gekauft, ein Geschenk (Set, Pass, Rang) oder freigeschaltet */
  function shopVisible(it) { return owns(it) || !!it.reward || !!it.pass || shopRel(it) <= shopNow(); }
  /* Wochen bis zur Freigabe im Shop-Kalender (0 = schon im Shop); für die Silhouetten „Kommt bald“ in der Figurenliste */
  function shopSoon(it) { return shopVisible(it) ? 0 : Math.max(1, shopRel(it) - shopNow()); }
  /* „Kommt bald“: die Artikel der nächsten zwei Wochen (ohne Sticker), höchstens sechs */
  function shopTeasers() {
    var w = shopNow(), st = shopStart();
    return SHOP.filter(function (x) { return x.kind !== "sticker" && !x.reward && !x.pass && !owns(x) && shopRel(x) > w && shopRel(x) <= w + 4; })
      .sort(function (a, b) { return shopRel(a) - shopRel(b); }).slice(0, 12).map(function (x) { return { id: x.id, kind: x.kind, rar: rarityOf(x), inWeeks: shopRel(x) - w, date: dayAdd(st, 7 * shopRel(x)) }; });
  }
  /* „NEU“: Artikel des aktuellen und des vorigen Drops */
  function shopIsNew(it) { var k = it.kind === "sticker" ? "av:" + it.id.slice(3) : it.id; return SHOP_WEEK[k] != null && shopRel(it) <= shopNow() && shopNow() - shopRel(it) <= 1; }

  /* Willkommenspaket für jedes neue Kind: eine Figur zur Wahl plus Münzen, Effekt und Titel */
  var WELCOME = { choices: ["av:🦊", "av:🐢", "av:🐼"], coins: 50, extras: ["fx:confetti", "ti:wort"] };
  function welcomeGrant(figId) {
    if (state.welcome || WELCOME.choices.indexOf(figId) < 0) return { error: true };
    var got = [figId, "st:" + figId.slice(3)].concat(WELCOME.extras);
    got.forEach(function (id) { var it = itemById(id); if (it && !owns(it)) state.profile.owned.push(id); });
    var fig = itemById(figId); if (fig) state.profile[PROFILE_KEY[fig.kind]] = fig.val;
    var fx = itemById("fx:confetti"); if (fx) state.profile[PROFILE_KEY[fx.kind]] = fx.val;
    addCoins(WELCOME.coins); addCl("geschenk", WELCOME.coins);
    state.welcome = 1; checkSets(); save(true);
    return { ok: true, coins: WELCOME.coins };
  }
  function welcomeNeeded() { if (state.welcome) return false; if (isFresh()) return true; state.welcome = 1; save(true); return false; }

  function denBeaten(it) { var b = state.eg && state.eg.pen && state.eg.pen.b && state.eg.pen.b[it.den]; return !!(b && b.wins > 0); }
  function buy(id) {
    var it = itemById(id);
    if (!it) return { error: "Unbekannt." };
    if (owns(it)) return { error: "Gehört dir schon." };
    if (state.xp < minXp(it)) return { error: "Das gibt es erst ab dem Rang " + it.rank + "." };
    if (it.reward) return { error: "Diese Belohnung gibt es nur für das komplette Set." };
    if (it.pass) return { error: "Das gibt es nur im " + it.pass + "-Pass." };
    if (!shopVisible(it)) return { error: "Das kommt später in den Shop." };
    if (it.den && !denBeaten(it)) return { error: "Besiege zuerst den " + it.den + " im Tages-Boss." };
    var price = priceOf(it);
    if (state.coins < price) return { error: "Dafür fehlen noch " + (price - state.coins) + " Münzen." };
    state.coins -= price; state.profile.owned.push(id);
    ev("buy", { id: id, name: it.label || it.id, cost: price });
    /* Seit 2.179 zieht ein Kauf nichts mehr an und klebt keinen Sticker auf: gekauft = im Spind, angezogen wird im Showroom (equip) */
    checkSets();
    save(true); return { ok: true, item: it };
  }

  /* ---------- Später weitermachen: unterbrochene Runden ----------
     state.resume = [{ key, kind, title, sub, day, ts, data }] (höchstens 3, je key einer). Der Stand gilt nur am selben Tag.
     Wörter, Verben und Sätze werden als Verweis (id) abgelegt, damit der Speicher klein bleibt und die Objekte beim Laden wieder die echten sind. */
  var RESUME_MAX = 3;
  function resumePack(o) {
    var m = new Map();
    words.forEach(function (w) { m.set(w, ["w", w.id]); });
    verbs.forEach(function (v) { m.set(v, ["v", v.id]); });
    sentences.forEach(function (x) { m.set(x, ["s", x.id]); });
    return JSON.parse(JSON.stringify(o, function (k, v) {
      if (v && typeof v === "object") { var r = m.get(v); if (r) return { $r: r[0], id: r[1] }; }
      return v;
    }));
  }
  /* Gibt null zurück, wenn ein Verweis nicht mehr aufzulösen ist (z. B. gelöschte eigene Liste) */
  function resumeUnpack(o) {
    var bad = false;
    var out = JSON.parse(JSON.stringify(o), function (k, v) {
      if (v && typeof v === "object" && v.$r) {
        var r = v.$r === "w" ? byId[v.id] : v.$r === "v" ? verbs[+String(v.id).slice(2)] : sentences[+String(v.id).slice(1)];
        if (!r) bad = true;
        return r;
      }
      return v;
    });
    return bad ? null : out;
  }
  function resumeList() {
    var t = today(), l = state.resume || [], keep = l.filter(function (e) { return e && e.day === t; });
    if (keep.length !== l.length) { state.resume = keep; save(); }
    return keep;
  }
  function resumeSave(e) {
    var l = resumeList().filter(function (x) { return x.key !== e.key; });
    e.day = today(); e.ts = Date.now();
    l.unshift(e); state.resume = l.slice(0, RESUME_MAX); save(true);
  }
  function resumeTake(key) {
    var l = resumeList(), hit = null;
    state.resume = l.filter(function (x) { if (x.key === key) { hit = x; return false; } return true; });
    if (hit) save(true);
    return hit;
  }
  function resumeHas(key) { return resumeList().some(function (x) { return x.key === key; }); }

  global.VT = {
    rankCoins: rankCoins, LEVELS: LEVELS, enName: enName, ACC: ACC, ACC_SLOTS: ACC_SLOTS, accOf: accOf, stickerAcc: stickerAcc, lookInfo: lookInfo, accToggle: accToggle, accClear: accClear, medalGroups: medalGroups, streakInfo: streakInfo, streakNoteTake: streakNoteTake, medalList: medalList, RANKS: RANKS, AVATARS: AVATARS, SHOP: SHOP, BADGES: BADGES,
    SEC_PER_ITEM: SEC_PER_ITEM, secPerItem: secPerItem, itemsFor: itemsFor, recordPace: recordPace,
    resumePack: resumePack, resumeUnpack: resumeUnpack, resumeList: resumeList, resumeSave: resumeSave, resumeTake: resumeTake, resumeHas: resumeHas,
    load: load, save: save, get state() { return state; },
    units: function () { return units; }, words: function () { return words; }, byId: function (id) { return byId[id]; },
    buildCatalogue: function () { return buildCatalogue(state); },
    levelOf: levelOf, grade: grade, inErrorBox: inErrorBox, rec: rec,
    pools: pools, planSession: planSession, activeWords: activeWords, masterList: masterList,
    sentences: function () { return sentences; }, activeSentences: activeSentences,
    planSentences: planSentences, gradeSentence: gradeSentence, sentenceStats: sentenceStats,
    srec: srec, groupsOf: groupsOf, setTrack: setTrack,
    newBlocked: newBlocked, crewReward: crewReward, crewJoined: crewJoined, duelDone: duelDone, chalInfo: chalInfo, challengeDone: function () { return !!(state.daily && state.daily.date === today() && state.daily.chal); }, rankOf: rankOf, shopSoon: shopSoon, shopIsNew: shopIsNew, rankPicks: rankPicks, rankPickable: rankPickable, rankPickClaim: rankPickClaim, RANK_SLOTS: RANK_SLOTS, addXp: addXp, addCoins: addCoins, finishSession: finishSession,
    stats: stats, today: today, shuffle: shuffle, regenHearts: regenHearts, heartsIn: heartsIn,
    rollDay: rollDay, mathCfg: mathCfg, reviewWords: reviewWords, mathPathInfo: mathPathInfo, mathInfo: mathInfo, mathGoalMin: mathGoalMin, mathSecOf: mathSecOf, wissReward: wissReward, wissInfo: wissInfo, mathMode: mathMode, malReward: malReward, malInfo: malInfo, verbs: function () { return verbs; }, verbPools: verbPools, planVerbs: planVerbs, verbStats: verbStats, parseCsv: parseCsv, removeCustom: removeCustom,
    restoreState: restoreState, isFresh: isFresh, backupInfo: backupInfo, restoreBackup: restoreBackup, keepStorage: keepStorage, isPersisted: function () { return persisted; },
    profiles: profiles, addProfile: addProfile, switchProfile: switchProfile, renameProfile: renameProfile, deleteProfile: deleteProfile,
    exportProgress: exportProgress, importProgress: importProgress, exportCsv: exportCsv,
    hbHarvest: hbHarvest, hbShroom: hbShroom, hbMushLeft: hbMushLeft, hbPile: hbPile, hbHog: hbHog, hbLantern: hbLantern, hbInfo: hbInfo, arcHit: arcHit, arcBeam: arcBeam, arcInfo: arcInfo,
    grantItem: function (id) { return passGrant({ items: [id] }); }, resetProgress: resetProgress, stampNew: stampNew, passStamp: passStamp, shopVisible: shopVisible, shopWeeks: shopWeeks, shopCatalog: shopCatalog, shopTeasers: shopTeasers, shopNow: shopNow, shopRel: shopRel, WELCOME: WELCOME, welcomeGrant: welcomeGrant, welcomeNeeded: welcomeNeeded, steered: steered, pathUnitList: pathUnitList, buy: buy, equip: equip, wish: wish, setWish: setWish, coinsToday: coinsToday, parentCoins: parentCoins, stickers: stickers, pathState: pathState, pathLock: pathLock, adventInfo: adventInfo, advPlan: advPlan, advCan: advCan, advWin: advWin, pathStations: pathStations, goalMin: goalMin, freeDay: freeDay, planMin: planMin, weekPlan: weekPlan, pathProgress: pathProgress, bossNeedFor: bossNeedFor, bossRecord: bossRecord, bossLog: bossLog, pathSections: pathSections, pathSync: pathSync, pathComplete: pathComplete, claimChest: claimChest, boostStart: boostStart, boostInfo: boostInfo, boostActive: boostActive, stickerSlots: stickerSlots, buySlot: buySlot, SLOT_COST: STICKER_SLOT_COST, owns: owns, isActive: isActive, boost: boost, cbInfo: cbInfo, egOn: egOn, egMode: egMode, egAny: egAny, ascInfo: ascInfo, ascCheck: ascCheck, ascCoins: ascCoins, hoardInfo: hoardInfo, hoardBuy: hoardBuy, raidInfo: raidInfo, raidDone: raidDone, flawlessInfo: flawlessInfo, flawlessDone: flawlessDone, penInfo: penInfo, BOSS_MODS: BOSS_MODS, weekInfo: weekInfo, weekDone: weekDone, mascotInfo: mascotInfo, mascotPick: mascotPick, mascotFeed: mascotFeed, expInfo: expInfo, expCalc: expCalc, expStart: expStart, expCollect: expCollect, expTick: expTick, ELEMENTS: ELEMENTS, MONSTERS: MONSTERS, denBeaten: denBeaten, penFeed: penFeed, penCollect: penCollect, confusable: confusable, coinFactor: coinFactor, realUnreal: realUnreal, coinBoostOn: coinBoostOn, avgCoins: avgCoins, dealItem: dealItem, priceOf: priceOf, passInfo: passInfo, favs: favs, toggleFav: toggleFav, collection: collection, findCollItem: findCollItem, CUP_TIERS: CUP_TIERS, claimPassWeek: claimPassWeek, claimPassTier: claimPassTier, claimPassCrew: claimPassCrew, claimPassFinale: claimPassFinale, passMeta: passMeta, rarityOf: rarityOf, shopList: shopList, activeSetDeal: activeSetDeal, buySet: buySet, takeNews: takeNews, SETS: SETS, itemById: itemById, minXp: minXp, defaultOf: defaultOf
  };
})(window);
