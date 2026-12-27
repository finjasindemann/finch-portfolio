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
  kategorien: ["3D", "Motion Design", "Virtual Reality", "Grafik"],
  stadt: "Hannover",
  email: "finja.sindemann@googlemail.com",
  ueber:
    "Ich bin Finja und arbeite am liebsten dort, wo Analoges und Digitales zusammenkommen. Meine liebsten Werkzeuge sind After Effects und Blender, und mit Unity wage ich gerade meine ersten Schritte in Richtung VR. Auch in Illustrator und Photoshop tobe ich mich gerne aus.",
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
      "„Zehrstrasse“ ist eine dystopische Traumwelt, gebaut aus meinem gewohnten Umfeld. Dafür habe ich Gebäude und Objekte aus meiner Umgebung in 3D gescannt, vom Kiosk bis zum Altglascontainer, und in Blender zu einer neuen Straße zusammengesetzt. Die Verzerrungen der Scans bleiben sichtbar. So wirkt Alltägliches vertraut und fremd zugleich, und zwischen Realität und Surrealität entsteht ein Raum, der Unbehagen und Faszination auslöst.\n\nTools: Polycam, Blender, DaVinci Resolve"
  },
  {
    ordner: "02-tauben-am-steuer",
    kategorien: ["Motion Design"],
    titel: "Tauben am Steuer",
    art: "KI · Motion Design",
    jahr: "2025",
    format: "9:16",
    text:
      "„Tauben am Steuer“ ist ein Experiment mit KI. Ausgangspunkt sind eigene Fotos von Fassaden und Hauseingängen aus meinem Alltag, die ich mit KI zum Leben erweckt habe. In After Effects habe ich die Clips zu einer Collage geschichtet, in der Busse durch Türen fahren und Tauben durchs Bild fliegen. Die Fehler der KI habe ich nicht aussortiert, sondern als Inspiration genutzt. Sie haben mitbestimmt, wohin sich das Projekt entwickelt. Auch den Sound habe ich mit KI erarbeitet und anschließend zusammengeschnitten.\n\nTools: Sora 2.0, After Effects"
  },
  {
    ordner: "03-orchideen",
    kategorien: ["3D", "Motion Design"],
    titel: "Orchideen",
    art: "VJing",
    jahr: "2026",
    format: "16:9",
    text:
      "„Orchideen“ entstand als visuelle Begleitung einer Musikveranstaltung. In Blender modellierte Orchideen treffen auf Videos aus meinem persönlichen Archiv, sodass sich künstliche Blüten und echter Alltag überlagern. Einen fertigen Film gibt es dabei nicht: Übergänge und Filter steuere ich live über ein selbst programmiertes MIDI-Setup und reagiere damit direkt auf die Musik. So sieht jeder Auftritt anders aus.\n\nTools: Blender, Resolume Arena, MIDI-Controller"
  },
  {
    ordner: "04-mathilda-invites",
    kategorien: ["3D", "Motion Design", "Grafik"],
    titel: "MATHILDA invites",
    art: "Motion Design",
    jahr: "2025",
    format: "9:16",
    text:
      "„MATHILDA invites“ ist ein bewegtes Poster für eine Musikveranstaltung im Klub Pan. Im Mittelpunkt steht eine glänzende rote Form, die ich in Blender gebaut und animiert habe. Sie dreht sich hinter der Schrift und zeigt dabei immer neue Umrisse, während die Typografie ruhig stehen bleibt und lesbar ist. Aus demselben Motiv sind gedruckte Poster und weitere Motive zum Plakatieren entstanden.\n\nTools: Blender, Illustrator"
  },
  {
    ordner: "05-waescheleinen",
    kategorien: ["Motion Design"],
    titel: "Wäscheleinen",
    art: "Multimedia-Installation",
    jahr: "2025",
    format: "16:9",
    text:
      "„Wäscheleinen“ ist eine Videoinstallation in einem kargen, brutalistisch wirkenden Treppenhaus. Ich habe Tücher unterschiedlich tief in den Raum gespannt und Videos darauf projiziert. Der Stoff trägt die Bilder und zerstört sie zugleich: Figuren, Stadtszenen und Landschaften brechen sich in den Falten und werden zu einem Gesamtbild aus Fragmenten. An einem Ort, den man sonst nur schnell durchquert, entsteht so eine unerwartete Ruhe.\n\nTools: DaVinci Resolve, Projektion auf Stoff"
  },
  {
    ordner: "06-sapadore",
    kategorien: ["Motion Design"],
    titel: "SAPADORES",
    art: "Film",
    jahr: "2025",
    format: "16:9",
    text:
      "„SAPADORES“ entstand während meiner Zeit in Lissabon und ist nach der Bushaltestelle bei meinem alten Zuhause benannt. Auf meinen alltäglichen Wegen durch die neue Stadt habe ich Videos gesammelt, von Wäscheleinen vor Fenstern, parkenden Autos und Anzeigetafeln. Daraus habe ich einen Film geschnitten, der den Trubel und gleichzeitig die Ruhe meines Alltags dort einfängt.\n\nTools: Kamera, After Effects"
  },
  {
    ordner: "07-u-bahn",
    kategorien: ["Motion Design"],
    titel: "U-Bahn",
    art: "Film",
    jahr: "2025",
    format: "9:16",
    text:
      "„U-Bahn“ entstand nach einem wilden Traum, in dem mein Hauseingang eine Hauptrolle spielte. Dafür habe ich eigenes Film- und Fotomaterial aus Köln mit Stock Footage kombiniert. Türen und Fenster werden zu Rahmen, in denen andere Orte auftauchen. Den Schnitt habe ich an die urbanen, teils schnelllebigen Bilder angepasst, um die Essenz der Großstadt einzufangen, in der ich damals lebte. Der Titel kommt vom Track, der im Film läuft.\n\nTools: After Effects, Illustrator"
  }
];
