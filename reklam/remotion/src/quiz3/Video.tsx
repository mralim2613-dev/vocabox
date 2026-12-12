// Quiz 3 — mətbəx: stəkan DOLU (A) / BOŞ (B). Cavab: B. Söz: empty.
import React from 'react';
import veri from '../../public/quiz3/kelimeler.json';
import {Kelime} from '../ortak/zaman';
import {Hərf, KM, M, P, quizYarat} from '../quizlar/motor';
import {birles, doseme, pencere} from '../quizlar/ortaq';

const sahne = (v: Hərf, t: number) => {
  const dolu = v === 'A';
  const titre = 0.16 + Math.sin(t * 3) * 0.02;
  return birles(pencere(v, 50, 60, 160, 170, false), doseme(v, 480), {
    c: (
      <>
        <path d="M 405 125 L 535 125 L 650 330 L 290 330 Z" opacity={titre} />
        <path d="M 420 70 L 520 70 L 545 125 L 395 125 Z" />
        <rect x={150} y={346} width={640} height={26} opacity={0.7} />
        <path d="M 268 312 q 4 -38 62 -38 q 58 0 62 38 Z" />
      </>
    ),
    m: (
      <>
        {[300, 360, 420, 600, 660, 720, 780].map((x) => <path key={x} d={`M ${x} 0 L ${x} 330`} {...M(2)} opacity={0.18} />)}
        <path d="M 470 0 L 470 70" {...M(4)} />
        <path d="M 420 70 L 520 70 L 545 125 L 395 125 Z" {...M(5)} />
        <path d="M 455 125 a 15 15 0 0 0 30 0" {...KM(4)} />
        <rect x={140} y={330} width={660} height={16} fill={P.mavi} />
        <path d="M 170 346 L 170 480 M 770 346 L 770 480" {...M(12)} />
        <ellipse cx={330} cy={322} rx={88} ry={12} {...KM(5)} />
        <path d="M 268 312 q 4 -38 62 -38 q 58 0 62 38 Z" {...M(5)} />
        <path d="M 305 290 l 10 -10 M 330 288 l 10 -10 M 355 290 l 10 -10" {...M(4)} />
        {dolu && <path d="M 579 258 L 621 258 L 617 320 L 583 320 Z" fill={P.mavi} opacity={0.55} />}
        {dolu && <path d="M 579 258 L 621 258" {...M(4)} />}
        <path d="M 574 236 L 626 236 L 618 322 L 582 322 Z" {...M(5)} />
        <path d="M 588 246 L 586 300" {...M(3)} opacity={0.6} />
      </>
    ),
  });
};

export const Root = quizYarat({
  ses: 'quiz3/ses.mp3', veri: veri as Kelime[], cavab: 'B', soz: 'empty', tercume: 'boş', sahne,
  dairələr: [{soz: 'plate', A: [330, 300, 125, 55]}, {soz: 'lamp', A: [470, 98, 105, 70]}, {soz: 'glass', A: [600, 280, 68, 72]}],
  etiket: {A: {metin: 'full', x: 690, y: 250, ox: 632, oy: 275}, B: {metin: 'empty', x: 690, y: 250, ox: 632, oy: 275}},
  zoom: [560, 300],
});
