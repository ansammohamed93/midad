import { CylinderGeometry, Group } from 'three';
import { drawing, curve } from './drawing.js';
import { makeDeck, contactShadow } from './deck.js';

export function createObject(palette) {
  const d = drawing(palette);
  const { root, fill, line } = d;
  const pencil = new Group();
  pencil.rotation.z = -.96;
  pencil.rotation.x = .12;
  const top=makeDeck(d,palette,15.8,8.0);
  pencil.position.y = 3.69;
  contactShadow(root,palette,-3.5,top+.015,-.22,5.5,3.3,.94);
  contactShadow(root,palette,1.6,top+.013,-1.05,12.9,4.8,.61);
  root.add(pencil);

  const ring = (y, r, n = 6) => curve(n, a => [r * Math.sin(a), y, r * Math.cos(a)]);
  const shell = (top, bottom, y0, y1, n, a, b, base, rim) => {
    const part = fill(pencil, new CylinderGeometry(top, bottom, y1 - y0, n, 1, false), a, b, base, rim);
    part.position.y = (y0 + y1) / 2;
  };
  const body = ring(-3.6, .86);
  const cap = ring(4.95, .86);
  const spines = body.slice(0, 6).map((pt, i) => [pt, cap[i]]);
  line(pencil, [body, ...spines, cap], .02, .62);
  shell(.86, .86, -3.6, 4.95, 6, .18, .46);

  const collar = ring(-3.8, .75);
  const lead = ring(-5.55, .225, 6);
  const tip = [0, -6.21, 0];
  line(pencil, [collar, ...collar.slice(0, 6).map((pt, i) => [pt, lead[i]]), lead, ...lead.slice(0, 6).map((pt) => [pt, tip])], .25, .72);
  shell(.86, .75, -3.8, -3.6, 6, .29, .51, palette.face, palette.warm);
  shell(.75, .225, -5.55, -3.8, 6, .37, .63, palette.face, palette.warm);
  shell(.225, 0, -6.21, -5.55, 6, .50, .68);
  const scoring = [];
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2;
    const offset = .46 * (i % 4) / 3;
    scoring.push([[Math.sin(a) * .682, -3.8 - offset * .14, Math.cos(a) * .682], [Math.sin(a) * .30, -5.1 + offset, Math.cos(a) * .30]]);
  }
  line(pencil, scoring, .49, .94, palette.warmHot, .58);

  shell(.89, .89, 4.95, 5.76, 36, .42, .65, palette.face, palette.warmHot);
  line(pencil, [ring(4.96, .895, 44), ring(5.72, .895, 44), ring(5.11, .895, 44), ring(5.56, .895, 44)], .38, .80);
  const crimp = curve(36, a => [Math.sin(a) * .897, 5.15, Math.cos(a) * .897]).slice(0, -1);
  line(pencil, crimp.map(([x,y,z]) => [[x,y,z], [x,5.55,z]]), .53, 1, palette.warmHot, .8);
  shell(.79, .82, 5.76, 6.26, 36, .48, .69, palette.face, palette.warm);
  shell(.62, .79, 6.26, 6.4, 36, .54, .71, palette.face, palette.warm);
  line(pencil, [ring(5.77, .826, 48), ring(6.26, .795, 48), ring(6.4, .622, 44)], .51, .95);
  const rings = [];
  for (const y of [-3.44,-3.32,4.51,4.63,4.76]) rings.push(ring(y,.864));
  line(pencil,rings,.32,.79,palette.line,.9);
  const engrave = [];
  for (let i=0;i<6;i++) {
    const a=i*Math.PI/3+Math.PI/6;
    const pos=(u,v)=>[Math.sin(a)*.754+Math.cos(a)*u,v,Math.cos(a)*.754-Math.sin(a)*u];
    for(let j=0;j<9;j++){
      const y=3.73-j*.09;
      engrave.push([pos(-.225,y),pos(j%3===0?.28:-.04,y)]);
    }
    engrave.push([pos(-.28,3.80),pos(.31,3.80),pos(.31,2.93),pos(-.28,2.93),pos(-.28,3.80)]);
    engrave.push([pos(-.28,-3.03),pos(.28,-3.03),pos(.28,-1.9),pos(-.28,-1.9),pos(-.28,-3.03)]);
    for(let j=0;j<5;j++) engrave.push([pos(-.22,-2.8+j*.15),pos(.2,-2.63+j*.15)]);
    for(const x of [-.33,-.27,.27,.33]) engrave.push([pos(x,-1.72),pos(x,2.76)]);
  }
  line(pencil,engrave,.42,.91,palette.line,.92);
  const stripes = [];
  for (const x of [-.56, -.31, .31, .56]) {
    const z = .872 - Math.abs(x) / Math.sqrt(3);
    for (const k of [-1,1]) stripes.push([[x, -2.8, k*z], [x, 4.55, k*z]]);
  }
  line(pencil, stripes, .56, 1, palette.warmHot, .72);
  return d;
}
