# Quellen und Herkunft der Business-Vokabeln

Diese Datei wird mit `node tools/gen_sources.js` aus den Daten erzeugt. Rechtlich offene Punkte stehen unten unter „Offene Punkte“.

## Zugelassene Quellen (Whitelist)

| Kürzel | Quelle | Lizenz |
|---|---|---|
| `ngsl` | NGSL (New General Service List) | CC-BY-SA-4.0 |
| `bsl` | BSL (Business Service List) | CC-BY-SA-4.0 |
| `wikt` | Wiktionary / Wiktextract | CC-BY-SA-4.0 |
| `tatoeba` | Tatoeba | CC-BY-2.0-FR / CC0-1.0 |
| `ewn` | Open English WordNet | CC-BY-4.0 |
| `own` | eigene Formulierung | CC-BY-SA-4.0 |

Alles andere ist nicht zulässig. `node build.js` bricht ab, wenn ein Eintrag in `data/open` kein `src` und `lic` von dieser Liste hat.

## Altbestand (vor Einführung der Herkunftsangaben)

Diese Einheiten haben **keine** `src`/`lic`-Angaben. Ihre Herkunft ist nicht belegt; sie fallen nicht unter die Datenlizenz in LICENSE-DATA.md. Status: **ungeprüft, Entscheidung des Betreibers offen**.

| Datei | Einheiten (ID, Titel, Stufe, Wörter) |
|---|---|
| `data/business.js` | b-01 Meetings & Termine (Basis, 15); b-02 Telefonieren (Basis, 15); b-03 E-Mails & Korrespondenz (Basis, 15); b-04 Firma & Abteilungen (Basis, 15); b-05 Verkauf & Kunden (Aufbau, 15); b-06 Zahlen & Finanzen (Aufbau, 15); b-07 Verhandlungen (Aufbau, 15); b-08 Projekte & Fristen (Aufbau, 15); b-09 Personal & Bewerbung (Profi, 15); b-10 Präsentationen (Profi, 15); b-11 Verträge & Recht (Profi, 15); b-12 Logistik & Beschaffung (Profi, 15) |
| `data/business-basis2.js` | b-13 Büro & Arbeitsmittel (Basis, 15); b-14 Arbeitszeit & Abwesenheit (Basis, 15); b-15 Videokonferenz & Homeoffice (Basis, 15); b-16 Termine & Kalender (Basis, 15); b-17 Geschäftsreise & Hotel (Basis, 15); b-18 Empfang & Besucher (Basis, 15); b-19 Zahlen, Maße & Daten (Basis, 15); b-20 Höflich formulieren (Basis, 15) |
| `data/business-aufbau2.js` | b-21 Marketing & Werbung (Aufbau, 15); b-22 Markt & Wettbewerb (Aufbau, 15); b-23 Produkt & Entwicklung (Aufbau, 15); b-24 Kundenservice & Beschwerden (Aufbau, 15); b-25 Bank & Zahlungsverkehr (Aufbau, 15); b-26 Buchhaltung & Controlling (Aufbau, 15); b-27 Angebot & Ausschreibung (Aufbau, 15); b-28 Qualität & Prozesse (Aufbau, 15) |
| `data/business-profi2.js` | b-29 Führung & Team (Profi, 15); b-30 Strategie & Entwicklung (Profi, 15); b-31 Fusionen & Beteiligungen (Profi, 15); b-32 Steuern & Prüfung (Profi, 15); b-33 Datenschutz & IT-Sicherheit (Profi, 15); b-34 Digitalisierung & KI (Profi, 15); b-35 Nachhaltigkeit & Verantwortung (Profi, 15); b-36 Krise & Veränderung (Profi, 15) |
| `data/smalltalk.js` | s-01 Begrüßen & Vorstellen (Smalltalk, 15); s-02 Wetter & Jahreszeiten (Smalltalk, 15); s-03 Wochenende & Freizeit (Smalltalk, 15); s-04 Reisen & Herkunft (Smalltalk, 15); s-05 Geschäftsessen (Smalltalk, 15); s-06 Kultur, Film & Lesen (Smalltalk, 15); s-07 Sport & Fitness (Smalltalk, 15); s-08 Konferenz & Networking (Smalltalk, 15); s-09 Loben & Reagieren (Smalltalk, 15); s-10 Heikles elegant umgehen (Smalltalk, 15); s-11 Wohnen & Lebenslage (Smalltalk, 15); s-12 Abschied & Kontakt halten (Smalltalk, 15) |
| `data/idioms.js` | i-01 Lebensweisheiten (Redewendungen, 15); i-02 Zeit & Gelegenheit (Redewendungen, 15); i-03 Geld & Kosten (Redewendungen, 15); i-04 Arbeit & Einsatz (Redewendungen, 15); i-05 Risiko & Entscheidung (Redewendungen, 15); i-06 Erfolg & Scheitern (Redewendungen, 15); i-07 Menschen & Charakter (Redewendungen, 15); i-08 Reden & Streiten (Redewendungen, 15); i-09 Verhandeln & Abschließen (Redewendungen, 15); i-10 Körper-Redewendungen (Redewendungen, 15); i-11 Tier-Redewendungen (Redewendungen, 15); i-12 Wetter & Wasser (Redewendungen, 15) |

## Offene Einheiten (data/open)

| Einheit | Titel | Stufe | Wörter | Quellen der Wörter | Beispielsätze | Status |
|---|---|---|---|---|---|---|
| b-107 | ✊ Arbeitswelt & Gewerkschaft | Aufbau | 13 | wikt 13 | wikt 4 | Entwurf |
| b-109 | 🏗️ Bau & Architektur | Aufbau | 16 | wikt 16 | wikt 4 | Entwurf |
| b-110 | 🏠 Gebäude & Bauteile | Aufbau | 12 | wikt 12 | wikt 2 | Entwurf |
| b-111 | 🔩 Metall & Fertigung | Aufbau | 15 | wikt 15 | wikt 5 | Entwurf |
| b-112 | ✈️ Luft- & Schifffahrt | Aufbau | 13 | wikt 13 | wikt 4 | Entwurf |
| b-114 | 🌍 Klima & Natur | Aufbau | 14 | wikt 14 | wikt 3 | Entwurf |
| b-115 | 🧵 Textil & Mode | Aufbau | 12 | wikt 12 | wikt 9 | Entwurf |
| b-116 | 📚 Druck, Verlag & Messe | Aufbau | 16 | wikt 16 | wikt 10 | Entwurf |
| b-117 | 📷 Foto, Film & Design | Aufbau | 13 | wikt 13 | wikt 6 | Entwurf |
| b-120 | 💡 Elektrotechnik | Aufbau | 16 | wikt 16 | wikt 6 | Entwurf |
| b-121 | 🚨 Sicherheit & Kriminalität | Aufbau | 12 | wikt 12 | wikt 5 | Entwurf |
| b-122 | ⛏️ Rohstoffe & Bergbau | Aufbau | 16 | wikt 16 | wikt 9 | Entwurf |
| b-129 | 🪝 Häkeln: Technik | Aufbau | 13 | wikt 13 | wikt 1 | Entwurf |
| b-131 | 🪡 Häkeln: Maschen & Schritte | Aufbau | 14 | own 14 | - | Entwurf |
| b-40 | 🧑‍💼 Bewerbung & Vorstellungsgespräch | Aufbau | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-42 | 🐞 Software-Projekte & Fehler | Aufbau | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-43 | 🛡️ Versicherung: Police & Schaden | Aufbau | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-45 | 🏦 Kredit, Zinsen & Anlage | Aufbau | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-47 | 🛎️ Hotel: Rezeption & Beschwerde | Aufbau | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-49 | 🏗️ Baustelle: Angebot & Termin | Aufbau | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-51 | 🧑‍⚕️ Pflege & Betreuung | Aufbau | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-53 | 🧴 Sortiment & Kundenberatung | Aufbau | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-55 | 🏭 Lager & Fuhrpark | Aufbau | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-58 | 🦺 Wartung & Sicherheit am Arbeitsplatz | Aufbau | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-59 | 📲 Online-Vertrieb & Social Media | Aufbau | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-108 | 🎓 Bildung & Weiterbildung | Basis | 13 | wikt 13 | wikt 6 | Entwurf |
| b-113 | ♻️ Recycling & Abfall | Basis | 12 | wikt 12 | wikt 3 | Entwurf |
| b-118 | 🧯 Brandschutz & Sicherheitstechnik | Basis | 12 | wikt 12 | wikt 3 | Entwurf |
| b-119 | 📱 Telefon & Netzwerk | Basis | 20 | wikt 20 | wikt 4 | Entwurf |
| b-123 | 💇 Friseur & Kosmetik | Basis | 17 | wikt 17 | wikt 7 | Entwurf |
| b-124 | 🦷 Zahnarzt, Optiker & Massage | Basis | 12 | wikt 12 | wikt 5 | Entwurf |
| b-125 | 🐄 Tierhaltung & Veterinär | Basis | 19 | wikt 19 | wikt 8 | Entwurf |
| b-126 | 📦 Verpackung & Post | Basis | 17 | wikt 17 | wikt 6 | Entwurf |
| b-127 | 📎 Schreibwaren & Büro-Kleinteile | Basis | 15 | wikt 15 | wikt 3 | Entwurf |
| b-128 | 🍸 Bar & Getränke-Service | Basis | 14 | wikt 14 | wikt 7 | Entwurf |
| b-130 | 🧶 Häkeln: Wolle & Gehäkeltes | Basis | 13 | wikt 13 | wikt 1 | Entwurf |
| b-132 | 🧸 Häkeln: Zubehör & Projekte | Basis | 15 | own 15 | - | Entwurf |
| b-37 | 🛒 Bestellen & Liefern | Basis | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-38 | 🏷️ Preise, Rabatt & Angebot | Basis | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-39 | 🧾 Rechnung & Zahlung | Basis | 16 | own 16 | own 16 | Muster (geprüft): eigene Formulierung (src own); Häufigkeit nicht gegen NGSL/BSL belegt; Mehrdeutigkeiten: change = Wechselgeld, deposit = Anzahlung, tip = Trinkgeld |
| b-41 | 💻 IT-Support & Geräte | Basis | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-44 | 💳 Konto, Karte & Geld abheben | Basis | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-46 | 🍽️ Restaurant: Reservierung & Bestellung | Basis | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-48 | 🔧 Werkzeug & Material | Basis | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-50 | 🩺 Praxis & Termin beim Arzt | Basis | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-52 | 🛍️ Laden & Kasse | Basis | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-54 | 📦 Versand & Transport | Basis | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-56 | 🗃️ Verwaltung: Formulare & Post | Basis | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-57 | ⚙️ Produktion: Maschinen & Arbeitsschritte | Basis | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-225 | 🧩 Phrasal Verbs · 1 | Bausteine | 15 | wikt 15 | wikt 15 | Entwurf |
| b-226 | 🧩 Phrasal Verbs · 2 | Bausteine | 14 | wikt 14 | wikt 14 | Entwurf |
| b-227 | 🧩 Phrasal Verbs · 3 | Bausteine | 14 | wikt 14 | wikt 14 | Entwurf |
| b-228 | 🧩 Phrasal Verbs · 4 | Bausteine | 14 | wikt 14 | wikt 14 | Entwurf |
| b-229 | 🔗 Linking Words | Bausteine | 19 | wikt 19 | wikt 17 | Entwurf |
| b-77 | 🚢 Außenhandel & Zoll | Branchen | 18 | own 2, wikt 16 | own 2, wikt 3 | Entwurf |
| b-78 | 🏢 Immobilien & Vermietung | Branchen | 20 | own 4, wikt 16 | own 3, wikt 3 | Entwurf |
| b-79 | ⚡ Energie & Versorger (1) | Branchen | 15 | own 1, wikt 14 | wikt 4 | Entwurf |
| b-80 | ⚡ Energie & Versorger (2) | Branchen | 15 | own 3, wikt 12 | own 2, wikt 3 | Entwurf |
| b-81 | 🚗 Automobil & Werkstatt | Branchen | 20 | own 4, wikt 16 | own 3, wikt 4 | Entwurf |
| b-82 | 🍽️ Lebensmittel & Gastronomie-Betrieb | Branchen | 20 | own 4, wikt 16 | own 3, wikt 8 | Entwurf |
| b-83 | 🌾 Landwirtschaft & Agrarhandel (1) | Branchen | 16 | own 6, wikt 10 | own 5, wikt 3 | Entwurf |
| b-84 | 🌾 Landwirtschaft & Agrarhandel (2) | Branchen | 16 | own 1, wikt 15 | own 1, wikt 8 | Entwurf |
| b-85 | 💊 Medizin & Pharma (1) | Branchen | 12 | own 2, wikt 10 | own 2, wikt 3 | Entwurf |
| b-86 | 💊 Medizin & Pharma (2) | Branchen | 12 | wikt 12 | wikt 5 | Entwurf |
| b-87 | 🎪 Handel, Tourismus & Veranstaltungen (1) | Branchen | 17 | own 1, wikt 16 | own 1, wikt 7 | Entwurf |
| b-88 | 🎪 Handel, Tourismus & Veranstaltungen (2) | Branchen | 17 | own 4, wikt 13 | own 3, wikt 5 | Entwurf |
| b-89 | 📰 Medien, PR & Presse | Branchen | 20 | own 3, wikt 17 | own 3, wikt 8 | Entwurf |
| b-90 | 🔧 Handwerk & Installation | Branchen | 16 | own 2, wikt 14 | own 1, wikt 3 | Entwurf |
| b-91 | 🏛️ Behörden & öffentlicher Dienst | Branchen | 16 | own 3, wikt 13 | own 2, wikt 9 | Entwurf |
| b-69 | 🚀 Start-up & Finanzierung | Fachgebiete | 14 | own 2, wikt 12 | own 1, wikt 1 | Entwurf |
| b-70 | 📊 Agiles Arbeiten & Kennzahlen (1) | Fachgebiete | 13 | own 3, wikt 10 | own 3, wikt 9 | Entwurf |
| b-71 | 📊 Agiles Arbeiten & Kennzahlen (2) | Fachgebiete | 13 | own 2, wikt 11 | own 2, wikt 2 | Entwurf |
| b-72 | 🤝 Kundenbindung & Beratung | Fachgebiete | 17 | own 3, wikt 14 | own 2, wikt 7 | Entwurf |
| b-73 | ©️ Patente, Marken & Urheberrecht | Fachgebiete | 20 | own 6, wikt 14 | own 5, wikt 10 | Entwurf |
| b-74 | ⚖️ Arbeitsrecht & Betriebsrat (1) | Fachgebiete | 13 | own 2, wikt 11 | own 2, wikt 4 | Entwurf |
| b-75 | ⚖️ Arbeitsrecht & Betriebsrat (2) | Fachgebiete | 13 | own 3, wikt 10 | own 2, wikt 1 | Entwurf |
| b-76 | 📬 Mahnwesen & Forderungen | Fachgebiete | 13 | own 3, wikt 10 | wikt 3 | Entwurf |
| b-218 | 🎸 Sport, Musik & Spiele · 1 | Freizeit | 17 | wikt 17 | wikt 6 | Entwurf |
| b-219 | 🎸 Sport, Musik & Spiele · 2 | Freizeit | 16 | wikt 16 | wikt 1 | Entwurf |
| b-220 | 🎸 Sport, Musik & Spiele · 3 | Freizeit | 16 | wikt 16 | wikt 5 | Entwurf |
| b-221 | ⚖️ Recht, Schule & Medizin · 1 | Gesellschaft | 17 | wikt 17 | wikt 5 | Entwurf |
| b-222 | ⚖️ Recht, Schule & Medizin · 2 | Gesellschaft | 16 | wikt 16 | wikt 3 | Entwurf |
| b-223 | 👷 Berufe · 1 | Gesellschaft | 19 | wikt 19 | wikt 2 | Entwurf |
| b-224 | 👷 Berufe · 2 | Gesellschaft | 19 | wikt 19 | wikt 3 | Entwurf |
| b-61 | 🔤 Akronyme & Buzzwords | Jargon | 20 | own 2, wikt 18 | own 1, wikt 4 | Entwurf |
| b-62 | ⚙️ Phrasal Verbs im Büro (1) | Jargon | 13 | own 6, wikt 7 | own 6, wikt 7 | Entwurf |
| b-63 | ⚙️ Phrasal Verbs im Büro (2) | Jargon | 12 | own 3, wikt 9 | own 3, wikt 7 | Entwurf |
| b-64 | 🔗 Wortpaare & Formulierungen | Jargon | 20 | own 4, wikt 16 | own 3, wikt 12 | Entwurf |
| b-65 | 🗣️ Meeting-Sprache | Jargon | 12 | own 3, wikt 9 | own 2, wikt 6 | Entwurf |
| b-66 | 🔢 Zahlen & Anteile (1) | Jargon | 16 | own 4, wikt 12 | own 3, wikt 7 | Entwurf |
| b-67 | 🔢 Zahlen & Anteile (2) | Jargon | 15 | own 1, wikt 14 | own 1, wikt 11 | Entwurf |
| b-68 | 🛠️ Probleme ansprechen & lösen | Jargon | 18 | own 4, wikt 14 | own 4, wikt 12 | Entwurf |
| b-100 | 🧶 Handarbeiten | Profi | 16 | wikt 16 | wikt 4 | Entwurf |
| b-101 | 🛋️ Mobiliar & Einrichtung | Profi | 16 | wikt 16 | wikt 1 | Entwurf |
| b-102 | 🌳 Garten & Gartenarbeit | Profi | 16 | wikt 16 | wikt 4 | Entwurf |
| b-103 | 🌿 Pflanzen & Botanik | Profi | 16 | wikt 16 | wikt 6 | Entwurf |
| b-104 | 🛒 Lebensmittel & Zutaten | Profi | 16 | wikt 16 | wikt 5 | Entwurf |
| b-105 | ⚖️ Recht & Gericht | Profi | 14 | wikt 14 | wikt 9 | Entwurf |
| b-106 | 📈 Börse & Wirtschaftslage | Profi | 14 | wikt 14 | wikt 4 | Entwurf |
| b-60 | 🛰️ IT-Sicherheit im Alltag | Profi | 16 | own 16 | own 16 | Entwurf zur Prüfung: eigene Formulierung; Häufigkeit nicht gegen NGSL/BSL geprüft |
| b-97 | 🍳 Kochen & Küchentechnik | Profi | 16 | wikt 16 | wikt 9 | Entwurf |
| b-98 | 🧹 Haushalt & Putzen | Profi | 16 | wikt 16 | wikt 5 | Entwurf |
| b-99 | 🔨 Heimwerken & Reparieren | Profi | 16 | wikt 16 | - | Entwurf |
| b-133 | 🌱 Prüfung A1 · 01 | Prüfung | 21 | wikt 21 | wikt 21 | Entwurf |
| b-134 | 🌱 Prüfung A1 · 02 | Prüfung | 21 | wikt 21 | wikt 21 | Entwurf |
| b-135 | 🌱 Prüfung A1 · 03 | Prüfung | 21 | wikt 21 | wikt 20 | Entwurf |
| b-136 | 🌱 Prüfung A1 · 04 | Prüfung | 20 | wikt 20 | wikt 19 | Entwurf |
| b-137 | 🌿 Prüfung A2 · 01 | Prüfung | 24 | wikt 24 | wikt 22 | Entwurf |
| b-138 | 🌿 Prüfung A2 · 02 | Prüfung | 24 | wikt 24 | wikt 23 | Entwurf |
| b-139 | 🌿 Prüfung A2 · 03 | Prüfung | 24 | wikt 24 | wikt 23 | Entwurf |
| b-140 | 🌿 Prüfung A2 · 04 | Prüfung | 24 | wikt 24 | wikt 22 | Entwurf |
| b-141 | 🌿 Prüfung A2 · 05 | Prüfung | 24 | wikt 24 | wikt 21 | Entwurf |
| b-142 | 🌿 Prüfung A2 · 06 | Prüfung | 24 | wikt 24 | wikt 16 | Entwurf |
| b-143 | 🌿 Prüfung A2 · 07 | Prüfung | 24 | wikt 24 | wikt 23 | Entwurf |
| b-144 | 🌿 Prüfung A2 · 08 | Prüfung | 23 | wikt 23 | wikt 18 | Entwurf |
| b-145 | 🌿 Prüfung A2 · 09 | Prüfung | 23 | wikt 23 | wikt 19 | Entwurf |
| b-146 | 🌳 Prüfung B1 · 01 | Prüfung | 25 | wikt 25 | wikt 22 | Entwurf |
| b-147 | 🌳 Prüfung B1 · 02 | Prüfung | 24 | wikt 24 | wikt 20 | Entwurf |
| b-148 | 🌳 Prüfung B1 · 03 | Prüfung | 24 | wikt 24 | wikt 21 | Entwurf |
| b-149 | 🌳 Prüfung B1 · 04 | Prüfung | 24 | wikt 24 | wikt 22 | Entwurf |
| b-150 | 🌳 Prüfung B1 · 05 | Prüfung | 24 | wikt 24 | wikt 20 | Entwurf |
| b-151 | 🌳 Prüfung B1 · 06 | Prüfung | 24 | wikt 24 | wikt 22 | Entwurf |
| b-152 | 🌳 Prüfung B1 · 07 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-153 | 🌳 Prüfung B1 · 08 | Prüfung | 24 | wikt 24 | wikt 23 | Entwurf |
| b-154 | 🌳 Prüfung B1 · 09 | Prüfung | 24 | wikt 24 | wikt 21 | Entwurf |
| b-155 | 🌳 Prüfung B1 · 10 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-156 | 🌳 Prüfung B1 · 11 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-157 | 🌳 Prüfung B1 · 12 | Prüfung | 24 | wikt 24 | wikt 22 | Entwurf |
| b-158 | 🌳 Prüfung B1 · 13 | Prüfung | 24 | wikt 24 | wikt 22 | Entwurf |
| b-159 | 🌳 Prüfung B1 · 14 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-160 | 🌳 Prüfung B1 · 15 | Prüfung | 24 | wikt 24 | wikt 20 | Entwurf |
| b-161 | 🌳 Prüfung B1 · 16 | Prüfung | 24 | wikt 24 | wikt 18 | Entwurf |
| b-162 | 🌳 Prüfung B1 · 17 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-163 | 🌳 Prüfung B1 · 18 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-164 | 🌳 Prüfung B1 · 19 | Prüfung | 24 | wikt 24 | wikt 18 | Entwurf |
| b-165 | 🌳 Prüfung B1 · 20 | Prüfung | 24 | wikt 24 | wikt 20 | Entwurf |
| b-166 | 🏔️ Prüfung B2 · 01 | Prüfung | 25 | wikt 25 | wikt 18 | Entwurf |
| b-167 | 🏔️ Prüfung B2 · 02 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-168 | 🏔️ Prüfung B2 · 03 | Prüfung | 24 | wikt 24 | wikt 21 | Entwurf |
| b-169 | 🏔️ Prüfung B2 · 04 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-170 | 🏔️ Prüfung B2 · 05 | Prüfung | 24 | wikt 24 | wikt 18 | Entwurf |
| b-171 | 🏔️ Prüfung B2 · 06 | Prüfung | 24 | wikt 24 | wikt 21 | Entwurf |
| b-172 | 🏔️ Prüfung B2 · 07 | Prüfung | 24 | wikt 24 | wikt 22 | Entwurf |
| b-173 | 🏔️ Prüfung B2 · 08 | Prüfung | 24 | wikt 24 | wikt 21 | Entwurf |
| b-174 | 🏔️ Prüfung B2 · 09 | Prüfung | 24 | wikt 24 | wikt 18 | Entwurf |
| b-175 | 🏔️ Prüfung B2 · 10 | Prüfung | 24 | wikt 24 | wikt 18 | Entwurf |
| b-176 | 🏔️ Prüfung B2 · 11 | Prüfung | 24 | wikt 24 | wikt 18 | Entwurf |
| b-177 | 🏔️ Prüfung B2 · 12 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-178 | 🏔️ Prüfung B2 · 13 | Prüfung | 24 | wikt 24 | wikt 20 | Entwurf |
| b-179 | 🏔️ Prüfung B2 · 14 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-180 | 🏔️ Prüfung B2 · 15 | Prüfung | 24 | wikt 24 | wikt 22 | Entwurf |
| b-181 | 🏔️ Prüfung B2 · 16 | Prüfung | 24 | wikt 24 | wikt 20 | Entwurf |
| b-182 | 🏔️ Prüfung B2 · 17 | Prüfung | 24 | wikt 24 | wikt 18 | Entwurf |
| b-183 | 🏔️ Prüfung B2 · 18 | Prüfung | 24 | wikt 24 | wikt 20 | Entwurf |
| b-184 | 🏔️ Prüfung B2 · 19 | Prüfung | 24 | wikt 24 | wikt 17 | Entwurf |
| b-185 | 🏔️ Prüfung B2 · 20 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-186 | 🏔️ Prüfung B2 · 21 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-187 | 🏔️ Prüfung B2 · 22 | Prüfung | 24 | wikt 24 | wikt 14 | Entwurf |
| b-188 | 🎓 Prüfung C1 · 01 | Prüfung | 25 | wikt 25 | wikt 15 | Entwurf |
| b-189 | 🎓 Prüfung C1 · 02 | Prüfung | 25 | wikt 25 | wikt 12 | Entwurf |
| b-190 | 🎓 Prüfung C1 · 03 | Prüfung | 25 | wikt 25 | wikt 18 | Entwurf |
| b-191 | 🎓 Prüfung C1 · 04 | Prüfung | 25 | wikt 25 | wikt 15 | Entwurf |
| b-192 | 🎓 Prüfung C1 · 05 | Prüfung | 25 | wikt 25 | wikt 12 | Entwurf |
| b-193 | 🎓 Prüfung C1 · 06 | Prüfung | 24 | wikt 24 | wikt 12 | Entwurf |
| b-194 | 🎓 Prüfung C1 · 07 | Prüfung | 24 | wikt 24 | wikt 15 | Entwurf |
| b-195 | 🎓 Prüfung C1 · 08 | Prüfung | 24 | wikt 24 | wikt 13 | Entwurf |
| b-196 | 🎓 Prüfung C1 · 09 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-197 | 🎓 Prüfung C1 · 10 | Prüfung | 24 | wikt 24 | wikt 13 | Entwurf |
| b-198 | 🎓 Prüfung C1 · 11 | Prüfung | 24 | wikt 24 | wikt 15 | Entwurf |
| b-199 | 🎓 Prüfung C1 · 12 | Prüfung | 24 | wikt 24 | wikt 16 | Entwurf |
| b-200 | 🎓 Prüfung C1 · 13 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-201 | 🎓 Prüfung C1 · 14 | Prüfung | 24 | wikt 24 | wikt 18 | Entwurf |
| b-202 | 🎓 Prüfung C1 · 15 | Prüfung | 24 | wikt 24 | wikt 19 | Entwurf |
| b-203 | 🎓 Prüfung C1 · 16 | Prüfung | 24 | wikt 24 | wikt 13 | Entwurf |
| b-204 | 🎓 Prüfung C1 · 17 | Prüfung | 24 | wikt 24 | wikt 17 | Entwurf |
| b-205 | 🎓 Prüfung C1 · 18 | Prüfung | 24 | wikt 24 | wikt 13 | Entwurf |
| b-206 | 🎓 Prüfung C1 · 19 | Prüfung | 24 | wikt 24 | wikt 17 | Entwurf |
| b-207 | 🎓 Prüfung C1 · 20 | Prüfung | 24 | wikt 24 | wikt 12 | Entwurf |
| b-208 | 🎓 Prüfung C1 · 21 | Prüfung | 24 | wikt 24 | wikt 12 | Entwurf |
| b-209 | 🎓 Prüfung C1 · 22 | Prüfung | 24 | wikt 24 | wikt 14 | Entwurf |
| b-210 | 🎓 Prüfung C1 · 23 | Prüfung | 24 | wikt 24 | wikt 14 | Entwurf |
| b-211 | 🎓 Prüfung C1 · 24 | Prüfung | 24 | wikt 24 | wikt 17 | Entwurf |
| b-212 | 🎓 Prüfung C1 · 25 | Prüfung | 24 | wikt 24 | wikt 18 | Entwurf |
| b-213 | 🎓 Prüfung C1 · 26 | Prüfung | 24 | wikt 24 | wikt 14 | Entwurf |
| b-214 | 🎓 Prüfung C1 · 27 | Prüfung | 24 | wikt 24 | wikt 12 | Entwurf |
| b-215 | 🎓 Prüfung C1 · 28 | Prüfung | 24 | wikt 24 | wikt 15 | Entwurf |
| b-92 | 📜 Sprichwörter & Weisheiten | Sprüche | 20 | wikt 20 | - | Entwurf |
| b-93 | 🏗️ Bauen, Farben & Zahlen (Redewendungen) (1) | Sprüche | 13 | own 5, wikt 8 | own 4, wikt 4 | Entwurf |
| b-94 | 🏗️ Bauen, Farben & Zahlen (Redewendungen) (2) | Sprüche | 13 | own 3, wikt 10 | own 2, wikt 3 | Entwurf |
| b-95 | 🎲 Redewendungen: Sport, Spiel & See | Sprüche | 17 | own 4, wikt 13 | own 1, wikt 5 | Entwurf |
| b-96 | 🍳 Essen & Kochen (Redewendungen) | Sprüche | 12 | own 2, wikt 10 | wikt 7 | Entwurf |
| b-216 | 🔬 Wissenschaft & Natur · 1 | Wissenschaft | 12 | wikt 12 | wikt 5 | Entwurf |
| b-217 | 🔬 Wissenschaft & Natur · 2 | Wissenschaft | 12 | wikt 12 | wikt 3 | Entwurf |

## Offene Punkte (rechtlich und fachlich, keine Rechtsberatung)

- Altbestand ohne Herkunftsangaben: bleibt bis zu einer Entscheidung des Betreibers unverändert und ist nicht unter CC BY-SA 4.0 gestellt.
- BSL: Lizenz und Weitergabebedingungen vor der Aufnahme auf der Originalseite erneut prüfen und hier mit Datum eintragen.
- Tatoeba steht unter CC BY 2.0 FR (einzelne Sätze CC0). Ob Sätze unter dieser Lizenz in einer CC BY-SA 4.0-Sammlung weitergegeben werden dürfen, sollte jemand mit juristischer Fachkenntnis bestätigen.
- Tatoeba-Übersetzungen haben eigene Autoren: für Englisch und Deutsch werden Autor und Satznummer getrennt festgehalten.
- Wiktionary-Lautschrift und Übersetzungen: je Eintrag ist die gewählte Bedeutung (Sense) im Feld `note` der Einheit zu vermerken, wenn das Wort mehrdeutig ist.
