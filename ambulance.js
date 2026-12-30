// De kleurstelling van de Nederlandse ambulance, op ware grootte in meters getekend (engine/leven/dienstlak.js legt haar op de wagen).
const BLAUW = '#0a2a8c',
  ROOD = '#d81e12',
  /** roepnummer; Nederland heeft 25 ambulanceregio's, dus 26 bestaat niet */ NUMMER = '26-104';

/** zespuntige ster met een staf en een slang, zelf getekend */
const ster = (g, x, y, r) => {
  g.save();
  g.translate(x, y);
  for (const [k, m] of [
    ['#ffffff', 1.13],
    [BLAUW, 1],
  ]) {
    g.fillStyle = k;
    for (let i = 0; i < 3; i++) {
      g.save();
      g.rotate((i * Math.PI) / 3);
      const b = r * 0.36 + (m - 1) * r,
        h = r * 2 * m;
      g.fillRect(-b / 2, -h / 2, b, h);
      g.restore();
    }
  }
  g.strokeStyle = '#ffffff';
  g.lineCap = 'round';
  g.lineWidth = r * 0.085;
  g.beginPath();
  g.moveTo(0, -r * 0.74);
  g.lineTo(0, r * 0.76);
  g.stroke();
  g.lineWidth = r * 0.075;
  g.beginPath();
  for (let i = 0; i <= 40; i++) {
    const t = i / 40,
      sx = Math.sin(t * Math.PI * 3.2 + 0.4) * r * (0.1 + 0.13 * (1 - t));
    g[i ? 'lineTo' : 'moveTo'](sx, r * (-0.55 + 1.12 * t));
  }
  g.stroke();
  g.restore();
};
/** h: g het tekenvlak, vlak(naam, teken) zet het klaar voor één kant van de wagen, tekst en banen tekenen in meters */
function teken({ g, vlak, tekst, banen: schuin }) {
  const banen = (...a) => schuin([BLAUW, ROOD], ...a);
  const zijkant = (g, k) => {
    // k = 1: rechterkant (de neus wijst naar rechts), k = -1: linkerkant (naar links)
    g.save();
    g.beginPath();
    g.rect(k > 0 ? -3.5 : -3.02, -1.22, 6.52, 0.56);
    g.clip();
    banen(-3.6, 3.7, -1.22, -0.66, 0.42 * k);
    g.restore();
    g.fillStyle = BLAUW;
    g.fillRect(k > 0 ? -3.5 : -3.02, -1.262, 6.52, 0.02);
    tekst('AMBULANCE', -1.25 * k, -2.36, 0.24, BLAUW, 2.3);
    ster(g, -2.72 * k, -1.72, 0.25);
    tekst('112', -1.95 * k, -1.72, 0.3, ROOD, 0.62);
  };
  const nummerplaat = (g, x, y, h, b) => {
    // het nummer op een geel vlak, zodat het tussen de banen leesbaar blijft
    g.fillStyle = '#f2df1e';
    g.fillRect(x - b / 2 - 0.05, y - h * 0.72, b + 0.1, h * 1.44);
    tekst(NUMMER, x, y, h, BLAUW, b);
  };

  vlak('rechts', () => {
    zijkant(g, 1);
    nummerplaat(g, 1.45, -0.94, 0.15, 0.52);
  });
  vlak('links', () => {
    zijkant(g, -1);
    nummerplaat(g, -1.45, -0.94, 0.15, 0.52);
  });
  vlak('achter', () => {
    for (const k of [-1, 1]) {
      g.save();
      g.beginPath();
      g.rect(k > 0 ? 0 : -1, -1.24, 1, 0.78);
      g.clip();
      banen(-1.8, 1.8, -1.24, -0.46, -0.6 * k, 0.17, 0.09);
      g.restore();
    }
    tekst('AMBULANCE', 0, -2.36, 0.2, BLAUW, 1.24);
  });
  vlak('kap', () => {
    for (const k of [-1, 1]) {
      g.save();
      g.beginPath();
      g.moveTo(k * 1.02, 2.3);
      g.lineTo(k * 0.74, 2.3);
      g.lineTo(k * 0.56, 3.45);
      g.lineTo(k * 1.02, 3.45);
      g.clip();
      banen(-1.6, 1.6, 2.3, 3.45, 0.9 * k, 0.17, 0.1);
      g.restore();
    }
    // spiegelschrift: in de achteruitkijkspiegel van je voorganger staat het goed
    g.save();
    g.scale(-1, 1);
    tekst('AMBULANCE', 0, 2.92, 0.24, BLAUW, 1.08);
    g.restore();
  });
  vlak('hoofd', () => tekst('AMBULANCE', 0, -2.4, 0.19, BLAUW, 1.1));
  vlak('dak', () => {
    tekst(NUMMER, 0, 1.75, 0.46, BLAUW, 1.2);
    ster(g, 0, 2.45, 0.26);
  });
}

export const ambulance = { lak: '#efd41b', teken };
