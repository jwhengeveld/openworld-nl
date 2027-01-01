// Nederland: alles waaraan je op straat ziet dat je in Nederland bent. Wat elk veld doet staat in docs/LANDEN.md.
import { borden } from './borden.js';
import { kenteken } from './kenteken.js';
import { politie } from './politie.js';
import { ambulance } from './ambulance.js';
import { gevels } from './gevels.js';
import { snelwegen } from './snelwegen.js';
import { treinen, ov } from './treinen.js';
import { automix } from './automix.js';
import { modellen } from './modellen.js';

export default {
  id: 'nl',
  rijdt: 'rechts',
  borden,
  kenteken,
  politie,
  ambulance,
  gevels,
  snelwegen,
  treinen,
  ov,
  automix,
  modellen,
  // zwart achtergrondschild met witte rand, en een gele drukknop
  lichten: { paal: '#959799', kast: '#212122', schild: '#1d1d1e', rand: '#dadad7', knop: '#e1bf27' },
  naambord: { vlak: '#0b3a8c', letter: '#ffffff', rand: '#ffffff' },
};
