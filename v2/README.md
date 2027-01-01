# Onze Dansreis 2.0 — geïsoleerde ontwikkelpreview

Deze versie is toegevoegd in een eigen map op de ontwikkelbranch. De oude HTML, JavaScript, service worker, database, accounts en voortgang worden **niet** aangepast.

## Starten
Vanuit de repository-root:
```sh
python3 -m http.server 8000
```
Open http://localhost:8000/v2/ in een browser.

De preview gebruikt geen externe JavaScript-dependencies, geen cloud en geen authenticatie. Voortgang is lokaal en apart opgeslagen onder `onze-dansreis-v2-preview`. Export is mogelijk via Instellingen. De 28 bestaande lescodes worden behouden voor een toekomstige veilige migratie.

## Eerste iteratie
- Theorie, beide rollen, stapsgewijze praktijk, quiz en gezamenlijke beheerscriteria per les.
- Een les kan alleen als beheerst worden gemarkeerd na een correcte quiz en afgevinkte criteria.
- Lesfilter, woordenboek, favorieten, notities, lokaal oefendagboek.
- Dynamische trainingssessies op duur/dansspoor, met prioriteit voor lessen in oefening en herhaling van beheerste lessen indien aanwezig.
- Timer en stille visuele metronoom.
- De bronlinks zijn overgenomen uit versie 1, maar niet live gecontroleerd. De nieuwe cursusinhoud is geen vervanging van observatie door een gekwalificeerde dansdocent.

## Volgende iteratie
- Gecontroleerde bron- en video-audit en praktijkreview door gebruikers/dansdocent.
- Werkelijke synchronisatie, per gebruiker afzonderlijke vaardigheidsstatus, offline-first synchronisatie en exports/imports.
- Veilige migratie van bestaande data en accountkoppeling, met backups en verificatie.
- Animaties van voetenwerk, uitgebreidere dansgrammatica, en eventueel een AI-coach met afgeschermde backend.

**Niet publiceren onder de actieve v1 Pages-scope zonder de v1-service-worker te herstellen of een aparte origin te gebruiken.** De bestaande worker kan navigaties van subpaden verkeerd als v1-index cachen. Deze preview is bedoeld voor lokale test of een afzonderlijke preview-origin; de live v1 blijft onaangetast.
