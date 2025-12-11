🎵 Mini Music Player – Skoleprosjekt

Dette er et skoleprosjekt hvor jeg har laget en enkel “musikk-nettside” som kjører på en Raspberry Pi.
Nettsiden lar brukeren spille av sanger, se album-cover og bruke en musikkbar nederst med play/pause, skip osv.

Jeg har brukt Flask, HTML, CSS og JavaScript, og musikkfilene ligger i static-mappen.


📌 Hva prosjektet gjør
Viser en moderne musikk-forside med flere sanger

Hver sang har sitt eget bilde (cover)

Når man trykker på en sang så starter den i en musikkbar nederst

Man kan:

pause

play

skippe

gå tilbake

se hvilken sang som spiller

Alt kjører via Flask på Raspberry Pi

📁 Filstruktur
/static
   style.css
   script.js
   *.mp3
   *.jpg
/templates
   index.html
app.py
README.md
/docs
   arbeidslogg.md
   teknisk_dokumentasjon.md
   database.md


🚀 Hvordan starte prosjektet på Raspberry Pi
Åpne terminal

Gå til prosjektmappen

Start Flask:

python3 app.py


Åpne nettleser og gå til:

http://<din_pi_ip>:5000


Nettsiden skal da vises.

🖥️ Brukt teknologi

Raspberry Pi (webserver)

Flask (backend)

HTML / CSS / JavaScript (frontend)

MP3-filer lagret i static-mappen

GitHub for prosjektstyring og dokumentasjon



🛠️ Hvorfor jeg valgte dette prosjektet
Jeg ville lage noe praktisk som både ser bra ut og bruker HTML, CSS, JS og Flask.
Musikk-spiller er et bra valg fordi:

det er enkelt å lage og forstå

det bruker flere IT-fagområder

det er lett å vise fram i demo

jeg kan bygge videre hvis jeg vil