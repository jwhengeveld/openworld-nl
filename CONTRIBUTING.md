# Bijdragen aan Nederland (`land-nl`)

Bedankt dat je wilt meebouwen aan het landpakket **Nederland**! Elk onderdeel staat in een eigen bestand zodat pull requests klein en conflictvrij blijven:

| Wat je wilt verbeteren | Bestand |
|---|---|
| Verkeersborden | `borden.js` |
| Kentekens | `kenteken.js` |
| Politie / ambulance | `politie.js` / `ambulance.js` |
| Gevelstenen en dakpannen | `gevels.js` |
| Snelwegbelijning, vangrail, hm-bordjes | `snelwegen.js` |
| Trein- en buskleuren | `treinen.js` |
| Auto-verdeling en kleuren | `automix.js` |
| Herbruikbare `.glb`-modellen | `modellen/<categorie>/` + `modellen.js` + `modellen/LICENTIE-*.txt` |

## Regels

- Gebruik alleen open data en vrij gelicentieerde modellen (CC0, CC BY 4.0, MIT) met bronvermelding.
- Geen Google-beelden, merknamen of beschermde logo's.
- Exporteer `.glb`-bestanden als **GLB 2.0 zonder Draco/Meshopt-compressie**.
- Draai vóór je PR:
  ```sh
  node ../openworld-engine/tools/compileer.mjs uitgeven land-nl .
  node ../openworld-engine/tools/compileer.mjs nakijken .
  ```

---

## English

Contributions to the **Nederland** (`land-nl`) country pack are welcome! Edit only the relevant module (`borden.js`, `kenteken.js`, `politie.js`, `ambulance.js`, `gevels.js`, `snelwegen.js`, `treinen.js`, `automix.js`, `modellen.js`), add reusable GLB 2.0 models (without Draco/Meshopt) under `modellen/` with attribution, and run `uitgeven` + `nakijken` before opening a PR.
