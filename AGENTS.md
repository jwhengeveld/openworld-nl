# Voor agents

Deze repository is een landpakket: **Nederland** (`land-nl`). Gemaakt voor de [Openworld Engine](https://github.com/jwhengeveld/openworld-engine). Alles wat in elke stad van Nederland hetzelfde is staat hier modulair opgedeeld zodat meerdere bijdragers en agents zonder conflicten kunnen samenwerken.

## Mappenoverzicht

```
pack.json          beschrijving, versie, licenties, bronnen; bestandenlijst vult `uitgeven` in
land.js            ingang: voegt alle onderstaande modules samen tot één landobject
borden.js          verkeersborden (canvas-tekenfunctie, zonder merknamen/logo's)
kenteken.js        kentekenkleuren, landstrook, formaat en patronen
politie.js         kleurstelling en woordmerk van de politie
ambulance.js       kleurstelling en nummer van de ambulance
gevels.js          typisch gevelsteen-/stuc-/hout- en dakpankleurpalet
snelwegen.js       wegmarkering, vangrail, barrier, hectometerbordjes en schildkleuren
treinen.js         trein- en OV-kleurenpalet
automix.js         aandeel autosoorten en lakkleuren
modellen.js        catalogus van herbruikbare .glb-modellen onder modellen/
bronnen.js         optioneel: open geodatabronnen voor zelfgebouwde steden
modellen/          herbruikbare GLB 2.0-modellen (zonder Draco/Meshopt compressie)
```

## Modellen (`.glb`) toevoegen

- Zet herbruikbare landelijke modellen (treinen, bussen, auto's, bovenleiding, seinen, vangrails, straatverlichting) in `modellen/<categorie>/<naam>.glb`.
- Exporteer als **GLB 2.0 zonder Draco- of Meshopt-compressie** (max. 50 MB per bestand, praktisch liever 0,2–3 MB).
- Registreer het pad in `modellen.js` onder `treinen`, `bussen`, `voertuigen` of `infra`.
- Vermeld bron en licentie altijd in `modellen/LICENTIE-*.txt` en in `pack.json` (`bronvermelding`).

## Controleren na wijzigingen

```sh
node ../openworld-engine/tools/compileer.mjs uitgeven land-nl .
node ../openworld-engine/tools/compileer.mjs nakijken .
```

Geen `._*`-bestanden committen, geen Google-beelden/logo's en alleen open/vrije data met duidelijke licentie gebruiken.
