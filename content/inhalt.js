/*
  INHALT DER SEITE  –  hier änderst du Texte, Projekte und Reihenfolge.

  So geht's:
  - Texte stehen in Anführungszeichen "…". Einen Absatz machst du mit \n\n
  - Die Reihenfolge der Projekte in der Liste unten = Reihenfolge auf der Seite (01, 02, …).
  - Ein Projekt rausnehmen: den ganzen Block { … }, inklusive Komma danach, löschen.
  - Ein neues Projekt: einen Block kopieren, Werte anpassen und im Ordner
    media/projekte/<ordner>/ die drei Dateien video.mp4, loop.mp4 und poster.jpg ablegen
    (das Skript scripts/neues-video.sh erstellt sie dir aus deinem Original-Video).
  - format: Seitenverhältnis des Videos, z. B. "16:9" (quer) oder "9:16" (hoch).
  - kategorien: in welchen Bereichen (unten links auf der Startseite) das Projekt auftaucht.

  Hier gehören KEINE Passwörter, Schlüssel oder Zugangsdaten hinein.
*/

window.FINCH_SEITE = {
  name: "finch.",
  // Bereiche unten links auf der Startseite. Jedes Projekt bekommt unten bei "kategorien" einen oder mehrere davon.
  kategorien: ["3D", "Bewegtbild", "Virtual Reality", "Grafik"],
  stadt: "Hannover",
  email: "finja.sindemann@googlemail.com",
  ueber:
    "Ich bin Finja, studiere Visuelle Kommunikation an der Hochschule Hannover. Ich liebe 3D und Motion Design und das Zusammenspiel zwischen analogen und digitalen Medien. Ich wage auch gerade meine ersten Schritte in Richtung VR.",
  jahr: "2026"
};

window.FINCH_PROJEKTE = [
  {
    ordner: "01-zehrstrasse",
    kategorien: ["3D"],
    titel: "Zehrstrasse",
    art: "3D",
    jahr: "2025",
    format: "16:9",
    text:
      "In „Zehrstraße“ entsteht eine dystopische Traumwelt, zusammengestellt aus 3D-Scans von Gebäuden und Objekten aus meinem gewohnten Umfeld. Alltägliche Elemente werden digital neu zusammengesetzt und wirken dadurch zeitgleich vertraut und fremd. Zwischen Realität und Surrealität entsteht ein Raum, der gleichzeitig Unbehagen und Faszination erzeugt."
  },
  {
    ordner: "02-tauben-am-steuer",
    kategorien: ["Bewegtbild"],
    titel: "Tauben am Steuer",
    art: "KI · Bewegtbild",
    jahr: "2025",
    format: "9:16",
    text:
      "„Tauben am Steuer“ ist ein experimentelles Projekt mit KI. Eigene Fotos aus meinem gewohnten Umfeld werden mit Video- und Soundbearbeitung KI‘s zum Leben erweckt. Die Fehler der KI wurden zur Inspirationsquelle und formten den Werdegang des Projekts mit."
  },
  {
    ordner: "03-orchideen",
    kategorien: ["3D", "Bewegtbild"],
    titel: "Orchideen",
    art: "VJing",
    jahr: "2026",
    format: "16:9",
    text:
      "„Orchideen“ entstand als visuelle Begleitung einer Musikveranstaltung. 3D-modellierte Orchideen treffen auf Videomaterial aus meinem alltäglichen Archiv und verschmelzen live mit der Musik.\n\nUmgesetzt mit Blender, Resolume Arena und einem programmierten MIDI-Setup."
  },
  {
    ordner: "04-mathilda-invites",
    kategorien: ["Bewegtbild", "Grafik"],
    titel: "MATHILDA invites",
    art: "Motion Design · Bewegtbild",
    jahr: "2025",
    format: "9:16",
    text:
      "„MATHILDA invites“ ist ein bewegtes Poster, das ich entwickelt habe, um eine Musikveranstaltung zu bewerben. Begleitend entstanden gedruckte Poster und weitere Motive zum Plakatieren."
  },
  {
    ordner: "05-waescheleinen",
    kategorien: ["Bewegtbild"],
    titel: "Wäscheleinen",
    art: "Multimedia-Installation",
    jahr: "2025",
    format: "16:9",
    text:
      "In „Wäscheleinen“ entsteht eine fragile Bildarchitektur im rohen Raum eines brutalistisch wirkenden Treppenhauses.\nUnterschiedlich Tief gespannte Tücher fungieren zugleich als Träger und als Störung von projizierten Bildern. Figuren, urbane Sequenzen und Landschaften legen sich über, um und zwischen die Stoffe. Es entsteht ein Gesamtbild aus Fragmenten.\n\nIn einem Raum, der sonst zum schnellen Durchqueren einlädt, setzt die Installation einen Gegenimpuls. Sie verlangsamt, ohne Stillstand zu fordern. Dadurch entsteht eine unerwartete Ruhe in der sonst kargen, flüchtigen Passage."
  },
  {
    ordner: "06-sapadore",
    kategorien: ["Bewegtbild"],
    titel: "SAPADORE",
    art: "Film",
    jahr: "2025",
    format: "16:9",
    text:
      "Dieser Film entstand während meiner Zeit in Lissabon und stellt meinen Weg nach Hause dar."
  },
  {
    ordner: "07-u-bahn",
    kategorien: ["Bewegtbild"],
    titel: "U-Bahn",
    art: "Film",
    jahr: "2024",
    format: "9:16",
    text:
      "Ein Film, der nach einem wilden Traum entstanden ist, in dem mein Hauseingang eine Hauptrolle spielte. Dafür habe ich eigenes Film- und Fotomaterial mit Stock Footage kombiniert."
  }
];
