// Quiz 8 — bağ: ağac ALÇAQ (A) / HÜNDÜR (B). Cavab: A. Söz: short.
import React from 'react';
import veri from '../../public/quiz8/kelimeler.json';
import {Kelime} from '../ortak/zaman';
import {Hərf, KM, M, P, noqte, quizYarat} from '../quizlar/motor';
import {birles, doseme} from '../quizlar/ortaq';

const bulud = (x: number, y: number) => `M ${x - 60} ${y + 20} q -10 -30 24 -30 q 10 -30 44 -18 q 30 -10 40 18 q 30 0 22 30 Z`;
const sahne = (v: Hərf, t: number) => {
  const alcaq = v === 'A';
  const [ty, cy, cr] = alcaq ? [400, 352, 58] : [220, 180, 84];
  const sur = Math.sin(t * 0.5) * 10;
  return birles(doseme(v, 470), {
    c: (
      <>
        <path d="M 90 292 L 230 180 L 370 292 Z" />
        <rect x={200} y={380} width={50} height={90} />
        <circle cx={650} cy={cy} r={cr} />
        <ellipse cx={460} cy={462} rx={50} ry={16} opacity={0.6} />
      </>
    ),
    m: (
      <>
        <path d={bulud(520 + sur, 100)} {...KM(5)} />
        <path d={bulud(740 + sur * 0.6, 160)} {...KM(5)} />
        <rect x={300} y={196} width={28} height={60} fill={P.mavi} />
        <path d="M 90 292 L 230 180 L 370 292 Z" {...M(6)} />
        <rect x={110} y={292} width={240} height={178} {...M(6)} />
        <rect x={200} y={380} width={50} height={90} {...M(5)} />
        <rect x={270} y={320} width={50} height={50} fill={noqte(v)} />
        <rect x={270} y={320} width={50} height={50} {...M(5)} />
        <path d="M 400 440 L 400 470 M 430 436 L 430 470 M 490 436 L 490 470 M 520 440 L 520 470 M 390 452 L 530 452" {...M(5)} />
        <rect x={640} y={ty} width={20} height={470 - ty} fill={P.mavi} />
        <circle cx={650} cy={cy} r={cr} {...M(6)} />
      </>
    ),
  });
};

export const Root = quizYarat({
  ses: 'quiz8/ses.mp3', veri: veri as Kelime[], cavab: 'A', soz: 'short', tercume: 'alçaq', sahne,
  dairələr: [{soz: 'house', A: [230, 330, 165, 160]}, {soz: 'clouds', A: [630, 125, 200, 75]}, {soz: 'tree', A: [650, 330, 115, 175]}],
  etiket: {A: {metin: 'short', x: 740, y: 330, ox: 708, oy: 360}, B: {metin: 'tall', x: 760, y: 260, ox: 735, oy: 200}},
  zoom: [620, 380],
});
