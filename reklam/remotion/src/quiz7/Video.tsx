// Quiz 7 — yağışlı küçə: çətir MAVİ (A) / ÇƏHRAYI (B). Cavab: B. Söz: pink.
import React from 'react';
import veri from '../../public/quiz7/kelimeler.json';
import {Kelime} from '../ortak/zaman';
import {Hərf, KM, M, P, noqte, quizYarat} from '../quizlar/motor';
import {birles, doseme} from '../quizlar/ortaq';

const CETIR = 'M 410 232 A 110 92 0 0 1 630 232 q -18 -14 -37 0 q -18 -14 -37 0 q -18 -14 -36 0 q -18 -14 -37 0 q -18 -14 -36 0 q -18 -14 -37 0 Z';
const sahne = (v: Hərf, t: number) => {
  const cehrayi = v === 'B';
  return birles(doseme(v, 470), {
    c: (
      <>
        <circle cx={196} cy={138} r={34} opacity={0.8} />
        <path d="M 120 470 L 280 470 L 196 160 Z" opacity={0.15} />
        <rect x={790} y={390} width={50} height={80} />
        <ellipse cx={360} cy={500} rx={70} ry={10} />
        <ellipse cx={700} cy={515} rx={90} ry={10} />
        {cehrayi && <path d={CETIR} />}
        <path d="M 492 300 L 548 300 L 560 420 L 480 420 Z" opacity={0.35} />
      </>
    ),
    m: (
      <>
        {Array.from({length: 46}, (_, i) => {
          const x = (i * 97) % 940, y = (i * 53 + t * 420) % 470;
          return <path key={i} d={`M ${x} ${y} l -8 22`} {...M(3)} opacity={0.55} />;
        })}
        <rect x={152} y={120} width={12} height={350} fill={P.mavi} />
        <path d="M 158 124 q 10 -24 38 -16 L 196 112" {...M(6)} />
        <path d="M 176 110 L 216 110 L 210 132 L 182 132 Z" {...KM(5)} />
        <rect x={730} y={210} width={200} height={260} {...M(6)} />
        <path d="M 715 214 L 830 140 L 945 214" {...M(6)} />
        <rect x={750} y={240} width={60} height={60} fill={noqte(v)} />
        <rect x={850} y={240} width={60} height={60} fill={noqte(v)} />
        <rect x={790} y={390} width={50} height={80} {...M(5)} />
        <path d="M 505 420 L 500 470 M 535 420 L 540 470" {...M(8)} />
        <path d="M 492 300 L 548 300 L 560 420 L 480 420 Z" {...M(5)} />
        <circle cx={520} cy={282} r={22} {...KM(5)} />
        <path d="M 520 232 L 520 312 q 0 14 -14 10" {...M(5)} />
        <path d="M 548 320 L 524 300" {...M(7)} />
        <path d={CETIR} {...(cehrayi ? M(6) : {fill: P.mavi, stroke: P.mavi, strokeWidth: 6})} />
        <path d="M 520 140 L 520 128" {...M(5)} />
      </>
    ),
  });
};

export const Root = quizYarat({
  ses: 'quiz7/ses.mp3', veri: veri as Kelime[], cavab: 'B', soz: 'pink', tercume: 'çəhrayı', sahne,
  dairələr: [{soz: 'raining', A: [380, 100, 250, 80]}, {soz: 'lamp', A: [180, 200, 75, 135]}, {soz: 'umbrella', A: [520, 195, 135, 75]}],
  etiket: {A: {metin: 'blue', x: 650, y: 150, ox: 600, oy: 190}, B: {metin: 'pink', x: 650, y: 150, ox: 600, oy: 190}},
  zoom: [520, 270],
});
