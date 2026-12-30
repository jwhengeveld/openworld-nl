// Nederland: alles waaraan je op straat ziet dat je in Nederland bent. Wat elk veld doet staat in docs/LANDEN.md.
import { borden } from './borden.js';
import { politie } from './politie.js';
import { ambulance } from './ambulance.js';
import { automix } from './automix.js';

export default {
  id: 'nl',
  rijdt: 'rechts',
  borden,
  politie,
  ambulance,
  automix,
  kenteken: {
    vlak: '#efc427',
    letter: '#191919',
    strook: 'NL',
    patronen: ['LL-DDD-L', 'D-LLL-DD', 'DD-LL-DD', 'D-LL-DDD'],
  },
  // zwart achtergrondschild met witte rand, en een gele drukknop
  lichten: { paal: '#959799', kast: '#212122', schild: '#1d1d1e', rand: '#dadad7', knop: '#e1bf27' },
  naambord: { vlak: '#0b3a8c', letter: '#ffffff', rand: '#ffffff' },
};
