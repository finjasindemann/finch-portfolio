#!/usr/bin/env bash
# Erstellt aus einem Original-Video die drei Dateien für die Website:
#   video.mp4  (ganzes Video in Web-Qualität, mit Ton)
#   loop.mp4   (kurzer, kleiner Loop ohne Ton für die Startseite)
#   poster.jpg (Standbild)
#
# Benötigt ffmpeg (Mac: "brew install ffmpeg").
#
# Benutzung:
#   bash scripts/neues-video.sh "/Pfad/zum/Original.mov" 08-mein-projekt [loop-start] [loop-dauer] [zweiter-loop-start]
# Beispiel:
#   bash scripts/neues-video.sh ~/Desktop/film.mov 08-nachtschicht 12 7 40
# (der zweite Loop ist optional und wird für die zweite Kachel des Projekts benutzt)

set -euo pipefail
QUELLE="${1:?Bitte Pfad zum Original-Video angeben}"
ORDNER="${2:?Bitte Ordnernamen angeben, z. B. 08-mein-projekt}"
START="${3:-2}"
DAUER="${4:-7}"
START2="${5:-}"

ZIEL="$(cd "$(dirname "$0")/.." && pwd)/media/projekte/$ORDNER"
mkdir -p "$ZIEL"

# Hochformat oder Querformat?
read -r W H < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=' ':p=0 "$QUELLE")
if [ "$H" -gt "$W" ]; then GROSS=1080; KLEIN=216; else GROSS=1920; KLEIN=384; fi

echo "→ video.mp4"
ffmpeg -v error -y -i "$QUELLE" -map 0:v:0 -map 0:a:0? -vf "scale=$GROSS:-2" \
  -c:v libx264 -preset slow -crf 22 -maxrate 5000k -bufsize 10000k -pix_fmt yuv420p \
  -c:a aac -b:a 128k -movflags +faststart "$ZIEL/video.mp4"

echo "→ loop.mp4"
ffmpeg -v error -y -ss "$START" -t "$DAUER" -i "$QUELLE" -an -vf "scale=$KLEIN:-2,fps=24" \
  -c:v libx264 -preset slow -tune fastdecode -profile:v baseline -crf 30 -pix_fmt yuv420p -g 48 \
  -movflags +faststart "$ZIEL/loop.mp4"

if [ -n "$START2" ]; then
  echo "→ loop-2.mp4"
  ffmpeg -v error -y -ss "$START2" -t "$DAUER" -i "$QUELLE" -an -vf "scale=$KLEIN:-2,fps=24" \
    -c:v libx264 -preset slow -tune fastdecode -profile:v baseline -crf 30 -pix_fmt yuv420p -g 48 \
    -movflags +faststart "$ZIEL/loop-2.mp4"
fi

echo "→ erstes-bild.jpg"
ffmpeg -v error -y -ss 0 -i "$ZIEL/video.mp4" -frames:v 1 -vf "scale='if(gt(iw,ih),1280,720)':-2" -q:v 4 "$ZIEL/erstes-bild.jpg"

echo "→ poster.jpg"
ffmpeg -v error -y -ss "$START" -i "$QUELLE" -frames:v 1 -vf "scale=1280:-2" -q:v 4 "$ZIEL/poster.jpg"

echo "Fertig: $ZIEL"
echo "Jetzt noch das Projekt in content/inhalt.js eintragen (ordner: \"$ORDNER\")."
if [ "$H" -gt "$W" ]; then echo "format: \"9:16\""; else echo "format: \"16:9\""; fi
