// Nederlandse verkeersborden (RVV 1990) en hoe ze in het bordenbestand van het NDW heten: soort = 'code[:opdruk][:Z (begin zone) | :E (einde)]', onderbord = 'OB:…'
const ONDER = /^OB:/,
  ZONEBORD = /^(A1|E\d+)(:.*)?:[ZE]$/;
/** plaatmaat: halve zijde van het vierkant in de wereld, en hoe hoog het bord daarvan echt is (voor het stapelen) */
const maat = k =>
  ONDER.test(k)
    ? [0.3, 0.24]
    : /^J1[23]$/.test(k)
      ? [0.46, 0.66]
      : /^H[12]/.test(k)
        ? [0.6, 0.46]
        : ZONEBORD.test(k)
          ? [0.38, 0.75]
          : /^J|^B[67]$|^B[345]$/.test(k)
            ? [0.36, 0.66]
            : /^B[12]$/.test(k)
              ? [0.3, 0.66]
              : /^(C[345]|E([4-9]|1[23])[a-z]?|G[567]|G8|L)/.test(k)
                ? [0.3, 0.56]
                : [0.31, 0.62];
const RVV = {
  A1: 2,
  A2: 2,
  A3: 2,
  A4: 2,
  C11: 1,
  E8c: 1,
  E13: 1,
  F1: 1,
  F2: 1,
  F3: 1,
  F4: 1,
  F5: 1,
  F6: 1,
  F7: 1,
  F8: 1,
  F13: 1,
  G9: 1,
  J10: 1,
  J12: 1,
  J13: 1,
  J33: 1,
  J36: 1,
  J39: 1,
  K14: 1,
  L4: 1,
  L5: 1,
  L7: 1,
  L9: 1,
  L17: 1,
  B1: 1,
  B2: 1,
  B3: 1,
  B4: 1,
  B5: 1,
  B6: 1,
  B7: 1,
  C1: 1,
  C2: 1,
  C3: 1,
  C4: 1,
  C6: 1,
  C7: 1,
  C8: 1,
  C9: 1,
  C12: 1,
  C13: 1,
  C14: 1,
  C15: 1,
  C16: 1,
  C17: 2,
  C18: 2,
  C19: 2,
  C20: 2,
  C21: 2,
  D1: 1,
  D2: 1,
  D3: 1,
  D4: 1,
  D5: 1,
  D6: 1,
  D7: 1,
  E1: 1,
  E2: 1,
  E3: 1,
  E4: 1,
  E5: 1,
  E6: 1,
  E7: 1,
  E8: 1,
  E9: 1,
  E10: 1,
  E11: 1,
  G1: 1,
  G2: 1,
  G3: 1,
  G4: 1,
  G5: 1,
  G6: 1,
  G7: 1,
  G11: 1,
  G12: 1,
  G12a: 1,
  G12b: 1,
  G13: 1,
  G14: 1,
  H1: 2,
  H2: 2,
  J1: 1,
  J2: 1,
  J3: 1,
  J4: 1,
  J5: 1,
  J8: 1,
  J9: 1,
  J14: 1,
  J15: 1,
  J16: 1,
  J17: 1,
  J18: 1,
  J19: 1,
  J20: 1,
  J21: 1,
  J22: 1,
  J23: 1,
  J24: 1,
  J29: 1,
  J32: 1,
  J37: 1,
  J38: 1,
  L2: 1,
  L8: 1,
  OB: 2,
};
/** kunnen we dit bord eerlijk tekenen? Onbekende codes blijven weg, liever geen bord dan een verkeerd bord */
const kan = k => {
  const [c, v] = k.split(':');
  return !!RVV[c] && (RVV[c] < 2 || (v !== undefined && v !== ''));
};
function rvv(g, key, { o, circ, rr, tri, tx, pen, bike, brommer, man, BL, RD }) {
  const [c, ...rest] = key.split(':'),
    einde = rest[rest.length - 1] === 'E',
    zone = rest[rest.length - 1] === 'Z',
    v = rest.length && !(rest.length === 1 && (zone || einde)) ? rest[0] : '';
  const lijn = (w, k, ...L) => {
      g.strokeStyle = k;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      pen(g, w, L);
    },
    vlak = (k, ...P) => {
      g.fillStyle = k;
      g.beginPath();
      P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.closePath();
      g.fill();
    };
  const pijl = (x0, y0, x1, y1, w, k = '#fff') => {
    const a = Math.atan2(y1 - y0, x1 - x0),
      ux = Math.cos(a),
      uy = Math.sin(a),
      bx = x1 - ux * w * 1.9,
      by = y1 - uy * w * 1.9;
    g.lineCap = 'butt';
    g.strokeStyle = k;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(x0, y0);
    g.lineTo(bx + ux * 2, by + uy * 2);
    g.stroke();
    vlak(k, [x1, y1], [bx - uy * w * 1.25, by + ux * w * 1.25], [bx + uy * w * 1.25, by - ux * w * 1.25]);
  };
  const vierkant = (k = BL) => {
      rr(14, 14, 228, 228, 14, '#fff');
      rr(20, 20, 216, 216, 10, k);
    },
    rond = () => {
      circ(120, '#fff');
      circ(115, BL);
    },
    verbod = () => {
      circ(120, '#fff');
      circ(116, RD);
      circ(90, '#fff');
    };
  const streep = (k = RD, w = 24) => {
      g.save();
      g.translate(o, o);
      g.rotate(-Math.PI / 4);
      g.fillStyle = k;
      g.fillRect(-w / 2, -116, w, 232);
      g.restore();
    },
    schuin = () => {
      g.save();
      g.beginPath();
      g.arc(o, o, 112, 0, 7);
      g.clip();
      for (const d of [-20, 0, 20])
        lijn(7, '#222', [
          [52 + d, 204 + d],
          [204 + d, 52 + d],
        ]);
      g.restore();
    };
  const wiel = (x, y, r, k) => {
    g.fillStyle = k;
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.fill();
  };
  const auto = (cx, cy, s, k = '#111') => {
    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    vlak(k, [-58, 14], [-58, -6], [-40, -10], [-26, -34], [24, -34], [40, -10], [58, -6], [58, 14]);
    wiel(-34, 18, 13, k);
    wiel(34, 18, 13, k);
    vlak('#fff', [-22, -28], [-3, -28], [-3, -11], [-34, -11]);
    vlak('#fff', [3, -28], [21, -28], [33, -11], [3, -11]);
    g.restore();
  };
  const vracht = (cx, cy, s, k = '#111') => {
    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    vlak(k, [-64, -34], [22, -34], [22, 14], [-64, 14]);
    vlak(k, [28, -20], [48, -20], [64, -2], [64, 14], [28, 14]);
    for (const x of [-44, -12, 46]) wiel(x, 18, 12, k);
    g.restore();
  };
  const trekker = (cx, cy, s, k = '#111') => {
    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    vlak(k, [-44, -6], [-44, -46], [0, -46], [6, -12], [48, -10], [48, 12], [-44, 12]);
    wiel(-28, 14, 26, k);
    wiel(38, 20, 15, k);
    wiel(-28, 14, 9, '#fff');
    g.restore();
  };
  const tram = (cx, cy, s, k = '#111') => {
    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    rr(-42, -44, 84, 84, 12, k);
    rr(-32, -32, 28, 30, 4, '#fff');
    rr(4, -32, 28, 30, 4, '#fff');
    wiel(-24, 22, 7, '#fff');
    wiel(24, 22, 7, '#fff');
    lijn(
      6,
      k,
      [
        [0, -44],
        [-16, -62],
        [16, -62],
        [0, -44],
      ],
      [
        [-26, 44],
        [-38, 60],
      ],
      [
        [26, 44],
        [38, 60],
      ]
    );
    g.restore();
  };
  const rolstoel = (cx, cy, s, k = '#fff') => {
    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    wiel(-6, -44, 11, k);
    lijn(
      11,
      k,
      [
        [-8, -28],
        [-5, 8],
        [24, 8],
        [36, 38],
        [46, 34],
      ],
      [
        [-6, -10],
        [18, -10],
      ]
    );
    g.strokeStyle = k;
    g.lineWidth = 9;
    g.beginPath();
    g.arc(-8, 16, 30, 0.5, 5.2);
    g.stroke();
    g.restore();
  };
  const tekstin = (t, y, s, k = '#111', w = 170) => {
    g.fillStyle = k;
    g.font = `800 ${s}px Overpass, Arial`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(t, o, y, w);
  };
  // ---- zonebord: wit vlak met het bord en 'ZONE'; einde zone in grijs met strepen
  if ((zone || einde) && /^(A1|E\d+)$/.test(c)) {
    rr(30, 4, 196, 248, 10, '#fff');
    g.strokeStyle = '#222';
    g.lineWidth = 3;
    g.strokeRect(36, 10, 184, 236);
    tx('ZONE', 218, 46, einde ? '#777' : '#111');
    g.save();
    g.translate(28, -10);
    g.scale(0.78, 0.78);
    if (c === 'A1') {
      circ(120, einde ? '#999' : RD);
      circ(92, '#fff');
      tekstin(v, 138, 122, einde ? '#777' : '#111');
    } else if (c === 'E10') {
      circ(120, RD);
      circ(92, BL);
      streep();
    } else {
      circ(120, RD);
      circ(92, BL);
      streep();
      if (c === 'E2') {
        g.save();
        g.translate(2 * o, 0);
        g.scale(-1, 1);
        streep();
        g.restore();
      }
    }
    g.restore();
    if (einde) {
      g.save();
      g.beginPath();
      g.rect(36, 10, 184, 236);
      g.clip();
      for (const d of [-18, 0, 18])
        lijn(6, '#222', [
          [40 + d, 236 + d],
          [216 + d, 20 + d],
        ]);
      g.restore();
    }
    return;
  }
  const grens = i => {
    verbod();
    tekstin(v.replace('.', ','), i ? 132 : 136, v.length > 3 ? 70 : 88, '#111', 150);
    if (i === 'h') {
      vlak('#111', [o - 14, 46], [o + 14, 46], [o, 64]);
      vlak('#111', [o - 14, 212], [o + 14, 212], [o, 194]);
    } else if (i === 'l') {
      vlak('#111', [44, o - 12], [44, o + 12], [62, o]);
      vlak('#111', [212, o - 12], [212, o + 12], [194, o]);
    }
  };
  const J = f => {
    tri(118, true, RD);
    tri(78, true, '#fff');
    g.save();
    g.translate(o, 140);
    f();
    g.restore();
  };
  switch (c) {
    case 'A1':
      circ(120, '#fff');
      circ(116, RD);
      circ(90, '#fff');
      tekstin(v || '', 136, v.length > 2 ? 90 : 112);
      break;
    case 'A2':
      circ(120, '#222');
      circ(114, '#fff');
      tekstin(v || '', 136, v.length > 2 ? 90 : 112, '#888');
      schuin();
      break;
    case 'A4':
      vierkant();
      tekstin(v || '', 136, 112, '#fff');
      break;
    case 'B1':
    case 'B2':
      g.save();
      g.translate(o, o);
      g.rotate(Math.PI / 4);
      g.fillStyle = '#fff';
      g.fillRect(-82, -82, 164, 164);
      g.fillStyle = '#f7a800';
      g.fillRect(-58, -58, 116, 116);
      g.restore();
      if (c === 'B2')
        for (const d of [-22, 0, 22])
          lijn(8, '#222', [
            [66 + d, 190 + d],
            [190 + d, 66 + d],
          ]);
      break;
    case 'B3':
    case 'B4':
    case 'B5':
      J(() => {
        pijl(0, 52, 0, -52, 26, '#111');
        if (c !== 'B5')
          lijn(16, '#111', [
            [-48, 16],
            [0, 16],
          ]);
        if (c !== 'B4')
          lijn(16, '#111', [
            [0, 16],
            [48, 16],
          ]);
      });
      break;
    case 'B6':
      tri(112, false, RD);
      tri(66, false, '#fff');
      break;
    case 'B7': {
      const p = (r, k) =>
        vlak(
          k,
          ...[...Array(8)].map((_, i) => {
            const a = (i * Math.PI) / 4 + Math.PI / 8;
            return [o + Math.cos(a) * r, o + Math.sin(a) * r];
          })
        );
      p(122, '#fff');
      p(113, RD);
      tx('STOP', 134, 78, '#fff');
      break;
    }
    case 'C1':
      verbod();
      break;
    case 'C2':
      circ(120, '#fff');
      circ(115, RD);
      rr(42, 106, 172, 44, 4, '#fff');
      break;
    case 'C3':
      vierkant();
      pijl(128, 214, 128, 40, 44);
      break;
    case 'C4':
      vierkant();
      if (v === 'L') pijl(214, 128, 40, 128, 44);
      else pijl(42, 128, 216, 128, 44);
      break;
    case 'C6':
      verbod();
      auto(128, 130, 1.2);
      break;
    case 'C7':
      verbod();
      vracht(128, 132, 1.05);
      break;
    case 'C8':
      verbod();
      trekker(128, 138, 1.15);
      break;
    case 'C9':
      verbod();
      trekker(104, 106, 0.7);
      brommer(150, 168, 0.85, '#111');
      break;
    case 'C12':
      verbod();
      auto(128, 100, 0.95);
      brommer(128, 170, 0.95, '#111');
      break;
    case 'C13':
      verbod();
      brommer(128, 132, 1.3, '#111');
      break;
    case 'C14':
      verbod();
      bike(128, 132, 1.35, '#111');
      break;
    case 'C15':
      verbod();
      bike(128, 100, 0.95, '#111');
      brommer(128, 168, 0.95, '#111');
      break;
    case 'C16':
      verbod();
      man(128, 134, 1.05, '#111');
      break;
    case 'C17':
      grens('');
      tekstin('lengte', 186, 30);
      break;
    case 'C18':
      grens('l');
      break;
    case 'C19':
      grens('h');
      break;
    case 'C20':
      grens('');
      tekstin('as', 186, 34);
      break;
    case 'C21':
      grens('');
      tekstin('t', 188, 44);
      break;
    case 'D1':
      rond();
      g.strokeStyle = g.fillStyle = '#fff';
      g.lineWidth = 19;
      for (let i = 0; i < 3; i++) {
        const a = i * 2.094;
        g.beginPath();
        g.arc(o, o, 58, a + 0.5, a + 1.85);
        g.stroke();
        g.save();
        g.translate(o + Math.cos(a + 0.42) * 58, o + Math.sin(a + 0.42) * 58);
        g.rotate(a + 0.42 - Math.PI / 2 - 0.1);
        vlak('#fff', [30, 0], [-4, -28], [-4, 28]);
        g.restore();
      }
      break;
    case 'D2':
      rond();
      if (v === 'LO') pijl(186, 70, 66, 190, 34);
      else pijl(70, 70, 190, 190, 34);
      break;
    case 'D3':
      rond();
      pijl(128, 52, 56, 184, 26);
      pijl(128, 52, 200, 184, 26);
      break;
    case 'D4':
      rond();
      pijl(128, 212, 128, 40, 36);
      break;
    case 'D5':
      rond();
      if (v === 'L') pijl(210, 128, 40, 128, 36);
      else pijl(46, 128, 216, 128, 36);
      break;
    case 'D6':
      rond();
      pijl(128, 214, 128, 40, 30);
      if (v === 'L') pijl(142, 148, 44, 148, 30);
      else pijl(114, 148, 212, 148, 30);
      break;
    case 'D7':
      rond();
      pijl(128, 148, 36, 148, 30);
      pijl(128, 148, 220, 148, 30);
      lijn(30, '#fff', [
        [128, 148],
        [128, 212],
      ]);
      break;
    case 'E1':
    case 'E2':
    case 'E3':
      circ(120, RD);
      circ(92, BL);
      if (c === 'E3') {
        circ(92, '#fff');
        bike(128, 132, 1.3, '#111');
        streep(RD, 18);
        break;
      }
      streep();
      if (c === 'E2') {
        g.save();
        g.translate(2 * o, 0);
        g.scale(-1, 1);
        streep();
        g.restore();
      }
      break;
    case 'E4':
      vierkant();
      tx('P', 142, 190, '#fff');
      break;
    case 'E5':
      vierkant();
      tx('P', 108, 130, '#fff');
      tekstin('TAXI', 204, 52, '#fff');
      break;
    case 'E6':
      vierkant();
      tx('P', 96, 104, '#fff');
      rolstoel(150, 176, 0.95);
      break;
    case 'E7':
      vierkant();
      tx('P', 96, 104, '#fff');
      tekstin('laden en', 176, 36, '#fff', 200);
      tekstin('lossen', 212, 36, '#fff', 200);
      break;
    case 'E8':
      vierkant();
      tx('P', 100, 140, '#fff');
      auto(128, 196, 0.8, '#fff');
      break;
    case 'E9':
      vierkant();
      tx('P', 100, 134, '#fff');
      tekstin('vergunning-', 180, 32, '#fff', 200);
      tekstin('houders', 214, 32, '#fff', 200);
      break;
    case 'E10':
    case 'E11':
      vierkant();
      rr(68, 44, 120, 120, 8, '#fff');
      g.save();
      g.translate(128, 104);
      g.strokeStyle = '#0a4fa3';
      g.lineWidth = 8;
      g.beginPath();
      g.arc(0, 0, 44, 0, 7);
      g.stroke();
      lijn(9, '#0a4fa3', [
        [0, -30],
        [0, 0],
        [22, 10],
      ]);
      g.restore();
      tx('P', 204, 70, '#fff');
      if (c === 'E11') streep(RD, 20);
      break;
    case 'G1':
    case 'G2':
    case 'G3':
    case 'G4':
      vierkant();
      if (c < 'G3') {
        lijn(
          20,
          '#fff',
          [
            [84, 214],
            [108, 92],
          ],
          [
            [172, 214],
            [148, 92],
          ]
        );
        rr(40, 74, 176, 22, 4, '#fff');
      } else auto(128, 140, 1.45, '#fff');
      if (c === 'G2' || c === 'G4') streep(RD, 22);
      break;
    case 'G5':
    case 'G6':
      vierkant();
      man(76, 112, 0.72);
      man(116, 140, 0.5);
      vlak('#fff', [146, 90], [146, 62], [178, 36], [212, 62], [212, 90]);
      auto(172, 196, 0.7, '#fff');
      if (c === 'G6') streep(RD, 22);
      break;
    case 'G7':
      vierkant();
      man(128, 142, 1.35);
      break;
    case 'G11':
    case 'G12':
      rond();
      bike(128, 134, 1.72);
      if (c === 'G12') streep(RD, 22);
      break;
    case 'G12a':
    case 'G12b':
      rond();
      bike(128, 88, 1.22);
      brommer(128, 170, 1.22);
      if (c === 'G12b') streep(RD, 22);
      break;
    case 'G13':
    case 'G14':
      rr(8, 78, 240, 100, 10, '#fff');
      rr(14, 84, 228, 88, 8, BL);
      tekstin('fietspad', 130, 52, '#fff', 200);
      if (c === 'G14')
        lijn(14, RD, [
          [30, 164],
          [226, 92],
        ]);
      break;
    case 'H1':
    case 'H2':
      rr(2, 70, 252, 116, 8, '#fff');
      rr(9, 77, 238, 102, 5, BL);
      tekstin(v, 130, 48, '#fff', 220);
      if (c === 'H2')
        lijn(14, RD, [
          [22, 170],
          [234, 86],
        ]);
      break;
    case 'J1':
      J(() => {
        lijn(10, '#111', [
          [-50, 32],
          [50, 32],
        ]);
        vlak('#111', [-34, 32], [-18, 10], [-2, 32]);
        vlak('#111', [6, 32], [22, 6], [38, 32]);
      });
      break;
    case 'J2':
      J(() => {
        lijn(16, '#111', [
          [-16, 44],
          [-16, 4],
        ]);
        pijl(-18, 10, 26, -30, 16, '#111');
      });
      break;
    case 'J3':
      J(() => {
        lijn(16, '#111', [
          [16, 44],
          [16, 4],
        ]);
        pijl(18, 10, -26, -30, 16, '#111');
      });
      break;
    case 'J4':
      J(() => {
        lijn(16, '#111', [
          [-14, 44],
          [-14, 22],
          [14, 0],
        ]);
        pijl(14, 2, 14, -44, 16, '#111');
      });
      break;
    case 'J5':
      J(() => {
        lijn(16, '#111', [
          [14, 44],
          [14, 22],
          [-14, 0],
        ]);
        pijl(-14, 2, -14, -44, 16, '#111');
      });
      break;
    case 'J8':
      J(() =>
        lijn(
          15,
          '#111',
          [
            [-30, -20],
            [30, 40],
          ],
          [
            [30, -20],
            [-30, 40],
          ]
        )
      );
      break;
    case 'J9':
      J(() => {
        for (let i = 0; i < 3; i++) {
          const a = i * 2.094;
          g.strokeStyle = '#111';
          g.lineWidth = 10;
          g.beginPath();
          g.arc(0, 8, 28, a + 0.5, a + 1.8);
          g.stroke();
          pijl(
            Math.cos(a + 0.9) * 28,
            8 + Math.sin(a + 0.9) * 28,
            Math.cos(a + 0.2) * 30,
            8 + Math.sin(a + 0.2) * 30,
            9,
            '#111'
          );
        }
      });
      break;
    case 'J14':
      J(() => tram(0, 6, 0.72));
      break;
    case 'J15':
      J(() => {
        lijn(
          10,
          '#111',
          [
            [-54, 30],
            [-16, 30],
          ],
          [
            [16, 30],
            [54, 30],
          ],
          [
            [-16, 30],
            [8, -12],
          ],
          [
            [16, 30],
            [32, -2],
          ]
        );
        lijn(5, '#111', [
          [-40, 44],
          [-24, 38],
          [-8, 44],
          [8, 38],
          [24, 44],
          [40, 38],
        ]);
      });
      break;
    case 'J16':
      J(() => {
        man(-8, 12, 0.66, '#111');
        vlak('#111', [8, 40], [32, 14], [56, 40]);
        lijn(6, '#111', [
          [10, -10],
          [34, 30],
        ]);
      });
      break;
    case 'J17':
    case 'J18':
    case 'J19':
      J(() => {
        lijn(
          13,
          '#111',
          c === 'J19'
            ? [
                [-24, 44],
                [-24, -40],
              ]
            : [
                [-30, 44],
                [-30, 14],
                [-13, -6],
                [-13, -40],
              ],
          c === 'J18'
            ? [
                [24, 44],
                [24, -40],
              ]
            : [
                [30, 44],
                [30, 14],
                [13, -6],
                [13, -40],
              ]
        );
      });
      break;
    case 'J20':
      J(() => {
        auto(6, -6, 0.72);
        lijn(
          6,
          '#111',
          [
            [-34, 16],
            [-18, 24],
            [-36, 36],
            [-22, 46],
          ],
          [
            [10, 16],
            [26, 24],
            [8, 36],
            [22, 46],
          ]
        );
      });
      break;
    case 'J21':
      J(() => {
        man(-18, 8, 0.62, '#111');
        man(24, 18, 0.46, '#111');
      });
      break;
    case 'J22':
      J(() => {
        man(0, -4, 0.56, '#111');
        g.fillStyle = '#111';
        for (let i = -2; i < 3; i++) g.fillRect(i * 22 - 7, 34, 13, 10);
      });
      break;
    case 'J23':
      J(() => man(0, 6, 0.72, '#111'));
      break;
    case 'J24':
      J(() => bike(0, 8, 0.88, '#111'));
      break;
    case 'J29':
      J(() => {
        pijl(-18, -34, -18, 44, 16, '#111');
        pijl(18, 44, 18, -34, 16, RD);
      });
      break;
    case 'J32':
      J(() => {
        rr(-18, -36, 36, 84, 9, '#111');
        wiel(0, -18, 10, RD);
        wiel(0, 6, 10, '#f7a800');
        wiel(0, 30, 10, '#1d9e4b');
      });
      break;
    case 'J37':
      J(() => {
        rr(-9, -34, 18, 52, 7, '#111');
        wiel(0, 36, 11, '#111');
      });
      break;
    case 'J38':
      J(() => {
        g.fillStyle = '#111';
        g.beginPath();
        g.moveTo(-54, 34);
        g.lineTo(-34, 34);
        g.quadraticCurveTo(0, -8, 34, 34);
        g.lineTo(54, 34);
        g.lineTo(54, 44);
        g.lineTo(-54, 44);
        g.fill();
      });
      break;
    case 'L2':
      vierkant();
      tri(98, true, '#fff');
      man(128, 126, 0.82, '#111');
      g.fillStyle = '#111';
      for (let i = 0; i < 5; i++) g.fillRect(76 + i * 23, 162, 13, 12);
      break;
    case 'A3':
      rr(8, 40, 240, 176, 14, '#222');
      tekstin(v, 134, v.length > 2 ? 96 : 124, '#fff');
      break; // elektronisch bord boven de rijbaan
    case 'C11':
      verbod();
      wiel(94, 164, 20, '#111');
      wiel(166, 164, 20, '#111');
      wiel(94, 164, 9, '#fff');
      wiel(166, 164, 9, '#fff');
      lijn(
        16,
        '#111',
        [
          [96, 160],
          [126, 132],
          [160, 160],
        ],
        [
          [126, 132],
          [118, 100],
          [152, 116],
        ]
      );
      wiel(132, 74, 17, '#111');
      break;
    case 'E8c':
      vierkant();
      tx('P', 96, 104, '#fff');
      auto(140, 190, 0.82, '#fff');
      lijn(8, '#fff', [
        [200, 186],
        [222, 186],
        [222, 112],
      ]);
      rr(208, 80, 28, 36, 7, '#fff');
      lijn(
        5,
        '#fff',
        [
          [215, 80],
          [215, 64],
        ],
        [
          [229, 80],
          [229, 64],
        ]
      );
      break;
    case 'E13':
      vierkant();
      tx('P', 108, 144, '#fff');
      tekstin('carpool', 196, 50, '#fff', 200);
      break;
    case 'F1':
    case 'F3':
      verbod();
      if (c === 'F3') vracht(96, 138, 0.62, RD);
      else auto(86, 140, 0.66, RD);
      auto(170, 140, 0.66);
      break;
    case 'F2':
    case 'F4':
      circ(120, '#999');
      circ(116, '#fff');
      if (c === 'F4') vracht(96, 138, 0.72, '#999');
      else auto(84, 140, 0.72, '#999');
      auto(172, 140, 0.72, '#999');
      schuin();
      break;
    case 'F5':
      verbod();
      pijl(104, 68, 104, 192, 20, '#111');
      pijl(154, 192, 154, 68, 20, RD);
      break;
    case 'F6':
      vierkant();
      pijl(92, 48, 92, 212, 24, RD);
      pijl(160, 212, 160, 48, 34);
      break;
    case 'F7':
      verbod();
      g.strokeStyle = '#111';
      g.lineWidth = 22;
      g.lineCap = 'butt';
      g.beginPath();
      g.moveTo(156, 190);
      g.lineTo(156, 108);
      g.arc(128, 108, 28, 0, Math.PI, true);
      g.lineTo(100, 140);
      g.stroke();
      vlak('#111', [70, 136], [130, 136], [100, 182]);
      break;
    case 'F8':
      circ(120, '#999');
      circ(116, '#fff');
      schuin();
      break;
    case 'F13':
      rond();
      rr(46, 88, 164, 72, 12, '#fff');
      for (let i = 0; i < 4; i++) rr(58 + i * 37, 100, 29, 26, 3, BL);
      wiel(80, 164, 15, '#fff');
      wiel(176, 164, 15, '#fff');
      break;
    case 'G9':
      rond();
      g.fillStyle = '#fff';
      g.beginPath();
      g.ellipse(134, 138, 46, 23, 0, 0, 7);
      g.fill();
      vlak('#fff', [92, 138], [70, 84], [88, 74], [122, 124]);
      vlak('#fff', [72, 80], [46, 108], [52, 120], [86, 100]);
      vlak('#fff', [74, 84], [76, 62], [88, 78]);
      lijn(
        11,
        '#fff',
        [
          [104, 150],
          [90, 178],
          [96, 206],
        ],
        [
          [118, 154],
          [122, 208],
        ],
        [
          [160, 152],
          [178, 180],
          [170, 206],
        ],
        [
          [172, 142],
          [190, 176],
          [192, 206],
        ]
      );
      lijn(13, '#fff', [
        [176, 130],
        [198, 142],
        [202, 170],
      ]);
      wiel(138, 58, 13, '#fff');
      lijn(14, '#fff', [
        [138, 76],
        [136, 112],
        [120, 134],
        [122, 160],
      ]);
      lijn(8, '#fff', [
        [136, 90],
        [104, 104],
      ]);
      break;
    case 'J10':
      J(() => {
        for (const x of [-36, -18, 0, 18, 36])
          vlak('#111', [x - 6, 42], [x - 6, -2], [x, -14], [x + 6, -2], [x + 6, 42]);
        lijn(
          8,
          '#111',
          [
            [-44, 10],
            [44, 10],
          ],
          [
            [-44, 30],
            [44, 30],
          ]
        );
      });
      break;
    case 'J12':
    case 'J13': {
      // andreaskruis op een rood-witte paal; bij twee of meer sporen met een tweede kruisbeen eronder
      rr(118, 60, 20, 192, 3, '#fff');
      for (let y = 92; y < 240; y += 44) rr(118, y, 20, 22, 0, RD);
      const arm = (y, d) => {
        g.lineCap = 'butt';
        for (const [w, k, l] of [
          [34, RD, 1],
          [22, '#fff', 0.9],
        ])
          lijn(w, k, [
            [128 - 108 * l, y - d * 46 * l],
            [128 + 108 * l, y + d * 46 * l],
          ]);
        g.lineCap = 'butt';
        for (const e of [-1, 1])
          lijn(22, RD, [
            [128 + e * 72, y + e * d * 30.7],
            [128 + e * 98, y + e * d * 41.7],
          ]);
      };
      if (c === 'J13') {
        arm(112, 1);
        arm(112, -1);
      }
      arm(60, 1);
      arm(60, -1);
      break;
    }
    case 'J33':
      J(() => {
        auto(-18, -22, 0.34);
        auto(-2, 4, 0.44);
        auto(14, 34, 0.56);
      });
      break;
    case 'J36':
      J(() => {
        for (let i = 0; i < 3; i++) {
          const a = i * 1.047 + Math.PI / 2,
            x = Math.cos(a),
            y = Math.sin(a);
          lijn(8, '#111', [
            [-x * 40, 8 - y * 40],
            [x * 40, 8 + y * 40],
          ]);
          for (const e of [-1, 1])
            lijn(6, '#111', [
              [x * e * 38 - y * 11, 8 + y * e * 38 + x * 11],
              [x * e * 26, 8 + y * e * 26],
              [x * e * 38 + y * 11, 8 + y * e * 38 - x * 11],
            ]);
        }
      });
      break;
    case 'J39':
      J(() => {
        lijn(5, '#111', [
          [-56, 42],
          [56, 42],
        ]);
        rr(-10, 20, 15, 22, 2, '#111');
        g.translate(2, -2);
        g.rotate(-0.2);
        auto(0, 0, 0.72);
      });
      break;
    case 'K14':
      rr(40, 6, 176, 244, 8, '#e85d04');
      g.strokeStyle = '#111';
      g.lineWidth = 6;
      g.strokeRect(50, 16, 156, 224);
      pijl(128, 148, 128, 34, 34, '#111');
      wiel(128, 196, 30, '#111');
      break; // omleiding
    case 'L4':
      vierkant();
      pijl(196, 214, 196, 48, 16);
      lijn(16, '#fff', [
        [196, 150],
        [224, 122],
      ]);
      vlak('#fff', [236, 108], [208, 118], [226, 138]);
      pijl(128, 214, 128, 48, 16);
      lijn(16, '#fff', [
        [60, 214],
        [60, 140],
      ]);
      pijl(62, 142, 34, 82, 16);
      break;
    case 'L5':
      vierkant();
      pijl(124, 214, 124, 44, 18);
      pijl(190, 214, 190, 44, 18);
      lijn(18, '#fff', [
        [58, 214],
        [58, 164],
      ]);
      pijl(58, 166, 98, 120, 18);
      break;
    case 'L7':
      vierkant();
      for (const x of [62, 128, 194]) pijl(x, 214, x, 44, 18);
      break;
    case 'L9':
      vierkant();
      pijl(100, 218, 100, 36, 22);
      lijn(18, '#fff', [
        [100, 132],
        [176, 132],
      ]);
      rr(172, 94, 38, 76, 2, RD);
      break;
    case 'L17':
      vierkant();
      rr(48, 48, 160, 160, 4, '#fff');
      rr(104, 92, 48, 100, 12, RD);
      rr(116, 70, 24, 26, 3, RD);
      lijn(10, RD, [
        [118, 76],
        [94, 80],
        [90, 102],
      ]);
      break;
    case 'L8':
      vierkant();
      rr(106, 92, 44, 130, 3, '#fff');
      rr(62, 50, 132, 44, 3, '#fff');
      rr(68, 56, 120, 32, 2, RD);
      break;
    case 'OB': {
      rr(6, 62, 244, 132, 10, '#fff');
      g.strokeStyle = '#111';
      g.lineWidth = 4;
      g.strokeRect(12, 68, 232, 120);
      if (v === 'uitz-fiets') {
        tekstin('uitgezonderd', 96, 34, '#111', 220);
        bike(128, 144, 0.8, '#111');
      } else if (v === 'uitz') tekstin('uitgezonderd', 130, 36, '#111', 220);
      else if (v === 'laden') {
        tekstin('alleen opladen', 110, 32, '#111', 220);
        tekstin('elektrisch', 150, 32, '#111', 220);
      } else tekstin(v, 132, 64, '#111', 220);
      break;
    }
  }
}

export const borden = {
  /** tekent bord k; geeft false als de engine het zelf mag tekenen */
  teken(g, k, h) {
    if (/^[A-Z]/.test(k)) rvv(g, k, h);
    else if (k === 'ob54') rvv(g, 'OB:uitz-fiets', h);
    else return false;
    return true;
  },
  /** de codes uit data/borden.json van een stad */
  lijst: { kan, maat, onder: k => ONDER.test(k) },
};
