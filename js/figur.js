/* Ganze Figuren: jede Figur hat einen eigenen Körper (Farben, Schwanz, Flügel, Panzer, Flossen …), der Kopf ist ihre bekannte Zeichnung.
   Arme, Beine und Schwanz sind einzelne Teile und werden von den Tänzen (CSS, index.html) bewegt. Outfits liegen als Kleidung darüber. */
(function (global) {
  "use strict";
  /* Eintrag: [Typ, Gliedmaßen, Bauch, Füße, Schwanz, Schwanzfarbe, Zusatz, Zusatzfarbe]
     Typ: fur | bird | tent | crys; Schwanz: fox cat dino fish pom rb tuft feat sting – (keiner);  Zusatz: shell fin spikes wings stripes */
  var S = {
    "🦊": ["fur", "#F28A30", "#FFF2E0", "#4A3020", "fox", "#F28A30"],
    "🐼": ["fur", "#2B2B33", "#F6F6F6", "#2B2B33", "pom", "#F6F6F6"],
    "🐢": ["fur", "#7FBF5A", "#EAD99E", "#6AA84A", "", "", "shell", "#3F8F3A"],
    "🦉": ["bird", "#A9743F", "#EBCB9C", "#F2A93D", "feat", "#8A5A2C"],
    "🐙": ["tent", "#B06AD6", "#D9A8EE", "#B06AD6", "", ""],
    "🦕": ["fur", "#5CC27A", "#DDF3B8", "#4AA865", "dino", "#5CC27A", "spikes", "#3E9B5C"],
    "🦈": ["fur", "#6C8FAF", "#E8F0F6", "#5A7B99", "fish", "#5A7B99", "fin", "#5A7B99"],
    "🦄": ["fur", "#F3ECFF", "#FFFFFF", "#C9A7FF", "rb", ""],
    "🐝": ["fur", "#2B2B33", "#FFD23D", "#2B2B33", "sting", "#2B2B33", "wings", "#CDEEFF"],
    "🦁": ["fur", "#E5A33B", "#F7D9A0", "#B87A22", "tuft", "#E5A33B", "", "#8A4B14"],
    "🐧": ["bird", "#2B3A55", "#FFFFFF", "#F59E0B", "pom", "#2B3A55"],
    "🐨": ["fur", "#A9A9B6", "#E9E9F0", "#8E8E9C", "", ""],
    "svg:pummel": ["fur", "#FFC9E3", "#FFF4FA", "#F7A8CF", "rb", ""],
    "svg:eisbaer": ["fur", "#F4F8FC", "#FFFFFF", "#BFD3E6", "pom", "#FFFFFF"],
    "svg:pbaer": ["fur", "#D9A877", "#F6E0C2", "#B98557", "pom", "#F6E0C2"],
    "svg:phase": ["fur", "#F4F2FA", "#FFFFFF", "#DAD6EA", "pom", "#FFFFFF"],
    "svg:pkatze": ["fur", "#FFD9A8", "#FFF1DC", "#F2B676", "cat", "#FFD9A8"],
    "svg:pdrache": ["fur", "#9EE6A8", "#E3F9D9", "#6FCB86", "dino", "#9EE6A8", "spikes", "#6FCB86"],
    "svg:clombo": ["fur", "#B063CC", "#D9A8EE", "#8E48AE", "cat", "#B063CC"],
    "svg:pphoenix": ["bird", "#FFB36B", "#FFE0B0", "#F28A3D", "feat", "#F28A3D"],
    "svg:pgold": ["fur", "#FFD65C", "#FFF0B0", "#E8B22B", "pom", "#FFF0B0"],
    "svg:pregen": ["fur", "#B9A3E8", "#FFFFFF", "#9C86D8", "rb", ""],
    "svg:pgalaxie": ["fur", "#4B3B8F", "#6C5BC0", "#3A2D73", "pom", "#6C5BC0"],
    "svg:blitzwolf": ["fur", "#33448F", "#CFE4FF", "#1B2660", "tuft", "#33448F", "", "#CFE4FF"],
    "svg:ninja": ["fur", "#2E2358", "#7C6BB8", "#17113A", "cat", "#2E2358"],
    "svg:sdrache": ["fur", "#1FB59A", "#FFF2B8", "#0F6F7F", "dino", "#1FB59A", "spikes", "#FFD34D"],
    "svg:fnhuhn": ["bird", "#F1E8D0", "#FFFDF5", "#F59E0B", "feat", "#F1E8D0"],
    "svg:fnschwein": ["fur", "#9A6240", "#E7B197", "#5E361F", "pom", "#E7B197"],
    "svg:fnfrosch": ["fur", "#5CCB5C", "#C8F5B0", "#3FA83F", "", ""],
    "svg:fnwolf": ["fur", "#9AA5BA", "#E7ECF4", "#444E63", "tuft", "#9AA5BA", "", "#E7ECF4"],
    "svg:fnraptor": ["fur", "#86C23A", "#E6F5C0", "#4C7A1C", "dino", "#86C23A", "spikes", "#F97316"],
    "svg:fnllama": ["fur", "#B05CF0", "#FF7EC7", "#4B2A8A", "pom", "#FF7EC7"],
    "svg:cyberfuchs": ["fur", "#141C45", "#1D2A5E", "#080C26", "fox", "#141C45"],
    "svg:pirat": ["bird", "#E02F3F", "#FFD34D", "#FFB84D", "feat", "#3AA0FF"],
    "svg:zauber": ["bird", "#6D4FD8", "#E6DCFF", "#FFD34D", "feat", "#FFD34D"],
    "svg:greif": ["bird", "#E0A53A", "#FFF1C2", "#F2A93D", "feat", "#C98A2B"],
    "svg:kitsune": ["fur", "#FFB36B", "#FFFFFF", "#2B1A2A", "fox", "#FFB36B"],
    "svg:pegasus": ["fur", "#F4F8FF", "#FFE0F0", "#C9D8F2", "rb", ""],
    "svg:zyklop": ["fur", "#5FD3B0", "#D8FFF0", "#1F8F6A", "dino", "#5FD3B0"],
    "svg:sphinx": ["fur", "#F2C14E", "#FFF3C9", "#B88A1F", "tuft", "#F2C14E", "wings", "#2F7BE8"],
    "svg:golem": ["fur", "#6B7088", "#4A4F66", "#3C4055", "dino", "#6B7088", "spikes", "#FF8A1F"],
    "svg:funkendrache": ["fur", "#FF8A3D", "#FFE3B0", "#C2410C", "dino", "#FF8A3D", "spikes", "#FFD25A"],
    "svg:hortdrache": ["fur", "#C2261A", "#FFD9A0", "#6E0E08", "dino", "#C2261A", "wings", "#FFB02E"],
    "svg:weltenschlange": ["fur", "#2FBF8F", "#E8FFD0", "#0E5F4A", "dino", "#2FBF8F", "wings", "#FFD25A"],
    "svg:nebelhydra": ["fur", "#8E6BD8", "#E6DBFF", "#3B2478", "dino", "#8E6BD8", "wings", "#C9B8FF"],
    "svg:aschewyrm": ["fur", "#7B7F8E", "#FFD0A0", "#2E3040", "dino", "#7B7F8E", "wings", "#FF7A2E"],
    "svg:sturmleviathan": ["fur", "#2F7BE8", "#CFE9FF", "#12306E", "dino", "#2F7BE8", "wings", "#FFE27A"],
    "svg:kristalldrache": ["fur", "#5FD8F0", "#F2FFFF", "#1B6A86", "dino", "#5FD8F0", "wings", "#FFFFFF"],
    "svg:schattenbasilisk": ["fur", "#4A3B6E", "#B8A6E8", "#17102E", "dino", "#4A3B6E", "wings", "#7DF0B0"],
    "svg:aurex": ["fur", "#FFB02E", "#FFF1C2", "#B5230E", "dino", "#FFB02E", "wings", "#E0341C"],
    "svg:prisma": ["fur", "#9BE8A8", "#FFFFFF", "#FFD27A", "dino", "#9BE8A8", "spikes", "#8ED0F8"],
    "svg:nebelwal": ["fur", "#4660E8", "#DFE9FF", "#1F2A8F", "fish", "#4660E8", "fin", "#3B4FD0"],
    "svg:donnervogel": ["bird", "#2B3A8F", "#9FB0FF", "#FFE04A", "feat", "#FFE04A"],
    "svg:sonnenloewe": ["fur", "#FFC24A", "#FFF3C9", "#E08A0A", "tuft", "#FF7A1F", "", "#8A4B14"],
    "svg:athene": ["bird", "#E8C06A", "#FFF8DC", "#FFD34D", "feat", "#C98A2B"],
    "svg:goldkrake": ["tent", "#FFC83A", "#FFF3C9", "#FFC83A", "", ""],
    "svg:fenrir": ["fur", "#B8C4D8", "#FFFFFF", "#6D7A94", "tuft", "#B8C4D8", "", "#FFFFFF"],
    "svg:mondhase": ["fur", "#EEF2FF", "#FFFFFF", "#B8C4E8", "pom", "#FFFFFF"],
    "svg:zeitschildi": ["fur", "#8EE0C8", "#D9F7EC", "#4FA89A", "", "", "shell", "#6D7FA6"],
    "svg:kristallhirsch": ["fur", "#F2F8FF", "#DCEFFF", "#9CC4F0", "pom", "#BFE9FF"],
    "svg:nebelpanther": ["fur", "#3A2A7A", "#4B3A9A", "#14123A", "cat", "#3A2A7A"],
    "svg:qilin": ["fur", "#46E0A4", "#FFF3C9", "#1F9C74", "fox", "#FF6A3D"],
    "svg:unreallama": ["fur", "#8F7DFF", "#FFFFFF", "#37C6E8", "rb", ""],
    "svg:gepard": ["fur", "#F6B73C", "#FFF3C9", "#C27A14", "cat", "#F6B73C"],
    "svg:yeti": ["fur", "#E4F1FF", "#A9D6FF", "#B6D4F2", "pom", "#FFFFFF"],
    "svg:flamingo": ["bird", "#FF6FA8", "#FFE0EF", "#FFD34D", "feat", "#FF8FC0"],
    "svg:faultier": ["fur", "#A67C52", "#F2DFC4", "#6E4B2C", "", ""],
    "svg:fnrakete": ["fur", "#FF9A3D", "#FFD7A8", "#5A1A1A", "pom", "#FFD7A8"],
    "svg:fngold": ["fur", "#FFD34D", "#FFF6C0", "#6A3A00", "pom", "#9FEFFF"],
    "svg:fnkristall": ["fur", "#BFE9FF", "#FFFFFF", "#7FA8FF", "pom", "#FFFFFF"],
    "svg:fnelite": ["crys", "#5B8CFF", "#9FE7FF", "#1E2A6B", "", ""],
    "svg:fnchamp": ["crys", "#CFE9FF", "#FFFFFF", "#5B54C8", "", ""],
    "svg:fnunreal": ["crys", "#8F7DFF", "#FFD66B", "#C2410C", "", ""]
  };
  /* Trikots: Farben und Streifen (keine Wappen oder Sponsoren), Rückennummer immer 7. [Shirt-Hintergrund, Ärmel, Hose, Stutzen, Kragen, Nummer, Nummern-Schatten] */
  var KITS = {
    "k-muenchen": ["linear-gradient(#d4151f,#d4151f)", "#d4151f", "#ffffff", "#d4151f", "#ffffff", "#ffffff", "rgba(0,0,0,.35)"],
    "k-barcelona": ["repeating-linear-gradient(90deg,#a50044 0 7px,#004d98 7px 14px)", "#004d98", "#1b2a6b", "#1b2a6b", "#edbb00", "#ffffff", "rgba(0,0,0,.6)"],
    "k-turin": ["repeating-linear-gradient(90deg,#111 0 7px,#fff 7px 14px)", "#111111", "#111111", "#ffffff", "#111111", "#e53935", "#ffffff"],
    "k-deutschland": ["linear-gradient(#ffffff,#f1f1f4)", "#ffffff", "#111111", "#ffffff", "#111111", "#111111", "rgba(255,255,255,.4)"],
    "k-argentinien": ["repeating-linear-gradient(90deg,#74acdf 0 7px,#fff 7px 14px)", "#74acdf", "#111111", "#ffffff", "#111111", "#111111", "#ffffff"],
    "k-portugal": ["linear-gradient(#c1121f,#c1121f)", "#c1121f", "#0b6b3a", "#c1121f", "#0b6b3a", "#f7d117", "rgba(0,0,0,.4)"]
  };
  var EMB = { cowboy: "★", pirat: "☠", ritter: "⚔", dj: "♫", zauberer: "★", koenig: "♛", trikot: "7", held: "★", raum: "★", rock: "♪", polar: "❄" };
  /* Eigene Köpfe für Figuren, deren Emoji/Zeichnung schon ein ganzes Tier zeigt (sonst säße ein Tier auf dem Körper) */
  var V = '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
  function eyes(y, dx, r, c) { return '<circle cx="' + (32 - dx) + '" cy="' + y + '" r="' + r + '" fill="' + (c || "#1B1230") + '"/><circle cx="' + (32 + dx) + '" cy="' + y + '" r="' + r + '" fill="' + (c || "#1B1230") + '"/><circle cx="' + (32 - dx + 1.3) + '" cy="' + (y - 1.3) + '" r="' + r * .35 + '" fill="#fff"/><circle cx="' + (32 + dx + 1.3) + '" cy="' + (y - 1.3) + '" r="' + r * .35 + '" fill="#fff"/>'; }
  var cheeks = '<ellipse cx="17" cy="42" rx="4.5" ry="3" fill="#FF8FA8" opacity=".5"/><ellipse cx="47" cy="42" rx="4.5" ry="3" fill="#FF8FA8" opacity=".5"/>';
  var smile = '<path d="M26 43q6 6 12 0" fill="none" stroke="#1B1230" stroke-width="2.2" stroke-linecap="round"/>';
  var HEAD = {
    "🐢": V + '<ellipse cx="32" cy="36" rx="25" ry="23" fill="#7FBF5A" stroke="#4B8A3A" stroke-width="1.6"/><ellipse cx="32" cy="46" rx="15" ry="9" fill="#B8E08A" opacity=".7"/>' + eyes(30, 10, 4.6) + cheeks + smile + '<circle cx="28" cy="36" r="1" fill="#4B8A3A"/><circle cx="36" cy="36" r="1" fill="#4B8A3A"/></svg>',
    "🐙": V + '<path d="M6 44C4 14 18 4 32 4s28 10 26 40c-4 8-48 8-52 0z" fill="#B06AD6" stroke="#7E3FA3" stroke-width="1.6"/><circle cx="20" cy="16" r="3" fill="#D9A8EE"/><circle cx="46" cy="20" r="2.4" fill="#D9A8EE"/><circle cx="34" cy="11" r="2" fill="#D9A8EE"/>' + eyes(34, 10, 5.4) + cheeks + '<path d="M27 46q5 4 10 0" fill="none" stroke="#1B1230" stroke-width="2.2" stroke-linecap="round"/></svg>',
    "🦕": V + '<path d="M12 22l4-12 7 8 9-12 9 12 7-8 4 12z" fill="#3E9B5C"/><ellipse cx="32" cy="38" rx="24" ry="21" fill="#5CC27A" stroke="#2F7D4A" stroke-width="1.6"/><ellipse cx="32" cy="48" rx="15" ry="9" fill="#DDF3B8"/>' + eyes(32, 11, 4.6) + '<circle cx="28" cy="47" r="1.3" fill="#2F7D4A"/><circle cx="36" cy="47" r="1.3" fill="#2F7D4A"/><path d="M25 53q7 4 14 0" fill="none" stroke="#1B1230" stroke-width="2" stroke-linecap="round"/></svg>',
    "🦈": V + '<path d="M28 18L36 2l6 16z" fill="#5A7B99"/><ellipse cx="32" cy="38" rx="26" ry="21" fill="#6C8FAF" stroke="#44627F" stroke-width="1.6"/><path d="M8 46q24 18 48 0v6q-24 16-48 0z" fill="#E8F0F6"/>' + eyes(32, 12, 4.4) + '<path d="M18 48l3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M18 48q14 4 28 0" fill="none" stroke="#1B1230" stroke-width="1.8"/></svg>',
    "🐧": V + '<ellipse cx="32" cy="36" rx="25" ry="24" fill="#2B3A55" stroke="#161F33" stroke-width="1.6"/><path d="M12 38c2-14 12-16 20-10 8-6 18-4 20 10 -2 12-12 18-20 18s-18-6-20-18z" fill="#fff"/>' + eyes(34, 10, 4.2) + '<path d="M26 42h12l-6 8z" fill="#F59E0B" stroke="#D97706" stroke-width="1" stroke-linejoin="round"/>' + cheeks + '</svg>',
    "🐝": V + '<path d="M22 14l-7-10M42 14l7-10" stroke="#2B2B33" stroke-width="2.4" stroke-linecap="round"/><circle cx="14.5" cy="4.5" r="2.6" fill="#2B2B33"/><circle cx="49.5" cy="4.5" r="2.6" fill="#2B2B33"/><ellipse cx="32" cy="38" rx="25" ry="22" fill="#FFD23D" stroke="#C99A00" stroke-width="1.6"/><path d="M9 22q23-8 46 0" fill="none" stroke="#2B2B33" stroke-width="4" stroke-linecap="round" opacity=".85"/>' + eyes(36, 10, 5.2) + cheeks + smile + '</svg>',
    "svg:fnllama": V + '<path d="M16 22L12 2l10 12zM48 22l4-20-10 12z" fill="#C06CF5" stroke="#4B2A8A" stroke-width="1.2" stroke-linejoin="round"/><ellipse cx="32" cy="36" rx="22" ry="25" fill="#B05CF0" stroke="#4B2A8A" stroke-width="1.6"/><ellipse cx="32" cy="46" rx="13" ry="10" fill="#D79BFF" stroke="#4B2A8A" stroke-width="1"/><path d="M18 18q14-9 28 0" fill="none" stroke="#FF7EC7" stroke-width="4" stroke-linecap="round"/>' + eyes(32, 10, 4.2) + '<ellipse cx="28" cy="45" rx="1.5" ry="2" fill="#4B2A8A"/><ellipse cx="36" cy="45" rx="1.5" ry="2" fill="#4B2A8A"/><path d="M27 51q5 3 10 0" fill="none" stroke="#4B2A8A" stroke-width="1.8" stroke-linecap="round"/></svg>',
    "svg:fnkristall": V + '<path d="M16 22L12 2l10 12zM48 22l4-20-10 12z" fill="#CFF6FF" stroke="#3E5BB8" stroke-width="1.2" stroke-linejoin="round"/><ellipse cx="32" cy="36" rx="22" ry="25" fill="#BFE9FF" stroke="#3E5BB8" stroke-width="1.6"/><ellipse cx="32" cy="46" rx="13" ry="10" fill="#F2FCFF" stroke="#3E5BB8" stroke-width="1"/><path d="M26 16l6 10 6-10z" fill="#fff" opacity=".7"/>' + eyes(32, 10, 4.2) + '<ellipse cx="28" cy="45" rx="1.5" ry="2" fill="#3E5BB8"/><ellipse cx="36" cy="45" rx="1.5" ry="2" fill="#3E5BB8"/><path d="M27 51q5 3 10 0" fill="none" stroke="#3E5BB8" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };
  var DEF = ["fur", "#9BB0C8", "#EEF3F8", "#5A6B80", "pom", "#EEF3F8"];
  function figure(av, outfit, headHtml) {
    var d = S[av] || DEF, t = d[0], ex = d[6] || "";
    var st = "--limb:" + d[1] + ";--belly:" + d[2] + ";--feet:" + d[3] + ";--tl:" + d[5] + ";--ex:" + (d[7] || d[1]) + ";--tt:" + (d[7] || "#fff");
    var back = "";
    if (d[4]) back += '<div class="tail t-' + d[4] + '"></div>';
    if (ex === "shell") back += '<div class="shell"></div>';
    if (ex === "fin") back += '<div class="fin"></div>';
    if (ex === "spikes") back += '<div class="spk"></div>';
    if (ex === "wings") back += '<div class="wg wg1"></div><div class="wg wg2"></div>';
    if (t === "tent") back += '<div class="te te1"></div><div class="te te2"></div>';
    back += '<div class="cape"></div>';
    var kit = KITS[outfit], ofc = kit ? " kit of-kit" : " of-" + (outfit || "natur");
    if (kit) st += ";--tb:" + kit[0] + ";--sl:" + kit[1] + ";--pc:" + kit[2] + ";--sk:" + kit[3] + ";--col:" + kit[4] + ";--nc:" + kit[5] + ";--ns:" + kit[6];
    return '<div class="fig k-' + t + (ex === "stripes" ? " stripes" : "") + ofc + '" style="' + st + '">' +
      '<div class="bk">' + back + '</div><div class="ll lg"></div><div class="lr lg"></div><div class="to" data-e="' + (kit ? "7" : (EMB[outfit] || "")) + '"><i></i></div>' +
      '<div class="al ar"></div><div class="arr ar"></div><div class="hd">' + (HEAD[av] || headHtml) + '</div></div>';
  }
  global.VTFIG = { figure: figure };
})(window);
