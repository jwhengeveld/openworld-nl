// De strepen en het woordmerk van een Nederlandse politiewagen. `vlak` is GLSL: vO is de plek op de wagen in meters, vNo de richting van het vlak, uL de maat,
// bus is 1 voor een busje, zc de afstand tot het midden, re 1 aan de rechterkant. Zet pc (kleur), pk (1 = beplakt) en q (plek in het woordmerk, 0 tot 1).
const vlak = `vec3 pB=vec3(.004,.040,.42),pR=vec3(.72,.010,.008);
    if(abs(vNo.z)>.42&&vO.y<mix(1.02,1.42,bus)){ float yM=mix(.64,.86,bus),k=mix(.80,.92,bus),x0=mix(-.12,.30,bus),d=(vO.x-x0-(vO.y-yM)*.92)/k,g=fract(d),aa=max(.004,fwidth(d));
      float in_=smoothstep(-aa,aa,g-.02)*(1.-smoothstep(-aa,aa,g-.52))*step(x0,vO.x)*step(vO.x,uL.x-.16)*step(mix(.20,.34,bus),vO.y),bo=smoothstep(-.004,.004,vO.y-yM); pc=mix(pW,mix(mix(pB,pR,bo),mix(pR,pB,bo),re),in_); pk=1.;
      vec4 B=mix(vec4(-1.17,.70,-.17,.95),vec4(-1.75,.98,.18,1.46),bus); q=(vO.xy-B.xy)/(B.zw-B.xy); if(re<.5)q.x=1.-q.x; q.y=(1.-q.y)*.5; if(q.y>.5)q.x=-1.; }
    else if(vNo.y>.42&&vO.x>uL.x-1.45&&vO.x<uL.x-.02&&vO.y>mix(.74,.95,bus)&&vO.y<mix(1.15,1.5,bus)){ float v=(vO.x-(uL.x-mix(.36,.16,bus)))/-mix(.36,.30,bus),u=-zc/.74,aa=max(.008,fwidth(u)); pk=1.; if(v<1.){ float e1=mix(-.24,-.68,v),e2=mix(.40,.03,v);
        pc=mix(pR,pB,smoothstep(-aa,aa,u-e1)); pc=mix(pc,v>.45?mix(pR,pW,smoothstep(-aa,aa,u-mix(.10,.36,(v-.45)/.55))):pW,smoothstep(-aa,aa,u-e2)); pc=mix(pc,pR,smoothstep(-aa,aa,u-mix(.40,.74,v))); }
      q=vec2(u*.74/.80+.5,.5+.5*(vO.x-(uL.x-mix(1.14,.78,bus)))/.24); if(q.y<.5||q.y>1.)q.x=-1.; }
    else if(vNo.x<-.30){ pk=1.; if(vO.y>mix(.56,.80,bus)&&vO.y<mix(.93,1.22,bus)){ float d=(zc-(vO.y-.6)*.62+.34)/.40,g=fract(d),aa=max(.01,fwidth(d)); pc=mix(pW,floor(d)<-.5?pB:pR,smoothstep(-aa,aa,g-.02)*(1.-smoothstep(-aa,aa,g-.54))); } }`;
/** het woordmerk op een vlak van 1024 bij 512: boven voor de zijkant, met de vlam boven de o, onder kale letters voor motorkap en achterklep */
function woord(g, TX) {
  const k = '#0a2a8c',
    L = [
      ['P', 88],
      ['L', 418],
      ['I', 535],
      ['T', 652],
      ['I', 770],
      ['E', 890],
    ];
  for (const [t, x] of L) TX(g, t, x, 178, 178, k, 800);
  g.strokeStyle = k;
  g.lineWidth = 27;
  g.beginPath();
  g.arc(252, 196, 46, 0, 7);
  g.stroke();
  g.fillStyle = '#c9952b';
  g.beginPath();
  g.moveTo(262, 4);
  g.quadraticCurveTo(316, 66, 292, 118);
  g.quadraticCurveTo(276, 146, 246, 142);
  g.quadraticCurveTo(204, 132, 214, 88);
  g.quadraticCurveTo(224, 98, 234, 96);
  g.quadraticCurveTo(226, 44, 262, 4);
  g.fill();
  [...'POLITIE'].forEach((t, i) => TX(g, t, [96, 250, 400, 512, 624, 736, 868][i], 394, 230, k, 800));
}

export const politie = { vlak, teken: woord };
