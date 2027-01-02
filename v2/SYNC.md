# Onze Dansreis 2.0 — synchronisatie
- Alleen de v2-preview wordt bijgewerkt; oude v1-tabellen en gebruikers worden niet veranderd.
- De eerste start houdt de bestaande lokale voortgang onder Samen; de oude opslag blijft als veiligheidskopie beschikbaar.
- Persoonlijke records zijn per profiel, alleen het eigen account kan zijn eigen cloudprofiel lezen en aanvullen. Beide bestaande accounts kunnen Samen lezen en aanvullen. De andere persoonlijke keuze is uitsluitend lokaal beschikbaar wanneer je niet met dat account bent ingelogd.
- De cloud gebruikt additionele, onveranderlijke snapshots met een unieke oplopende revisie. Bij gelijklopende wijzigingen wordt niet blind overschreven: beide versies blijven lokaal in het archief, de gebruiker kiest. De vorige cloudrevisies blijven opgeslagen, ook na een reset.
- Een reset wist alleen de actieve profielvoortgang. Instellingen zijn apparaatgebonden.
- Exporteer een individueel profiel of het hele archief. Een volledig archief kan per geselecteerd profiel worden geïmporteerd.
- De service worker cachet alleen statische appbestanden, geen auth- of cloudgegevens. Offline openen vereist een geslaagde online installatie van de app-shell.
- De SQL-migratie bevat geen gebruikersidentificatoren; de twee bevestigde bestaande accounts zijn apart server-side aan de ledenlijst gekoppeld.
- Build vanuit v2: npm ci && npm run build; test: npm test.

## Wachtwoord vergeten
Gebruik Instellingen → Profiel & synchronisatie → Wachtwoord vergeten. Supabase stuurt de herstelmail naar het bestaande Dansreis-account. Kopieer de ongeopende link uit die mail naar het herstelveld in de app, of vul de cijfercode in als de mail die bevat. De app verifieert de link rechtstreeks met de bestaande Supabase-authenticatie, zonder afhankelijkheid van een nieuw redirect-adres. Pas na verificatie kun je een nieuw wachtwoord instellen. De bestaande account-ID en voortgang veranderen niet. Deel de herstellink of code nooit met iemand anders.
