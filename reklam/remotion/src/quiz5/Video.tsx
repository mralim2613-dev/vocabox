// Quiz 5 — oyuncaq otağı: top qutunun ÜSTÜNDƏ (A) / qutuların ARASINDA (B). Cavab: B. Söz: between.
import React from 'react';
import veri from '../../public/quiz5/kelimeler.json';
import {Kelime} from '../ortak/zaman';
import {Hərf, M, quizYarat} from '../quizlar/motor';
import {birles, doseme, pencere} from '../quizlar/ortaq';

const ulduz = (cx: number, cy: number, r: number) =>
  Array.from({length: 10}, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
    return `${i ? 'L' : 'M'} ${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr}`;
  }).join(' ') + ' Z';

const sahne = (v: Hərf, t: number) => {
  const [bx, by] = v === 'A' ? [300, 324] : [425, 444];
  const don = t * 20;
  return birles(pencere(v, 40, 70, 150, 170, false), doseme(v, 480), {
    c: (
      <>
        <rect x={230} y={360} width={140} height={120} opacity={0.5} />
        <rect x={480} y={360} width={140} height={120} opacity={0.5} />
        <circle cx={bx} cy={by} r={36} />
        <path d={ulduz(720, 140, 52)} />
      </>
    ),
    m: (
      <>
        {[230, 480].map((x) => (
          <g key={x}>
            <rect x={x} y={360} width={140} height={120} {...M(6)} />
            <path d={`M ${x} 360 L ${x - 18} 336 M ${x + 140} 360 L ${x + 158} 336 M ${x + 60} 360 L ${x + 60} 400 L ${x + 80} 400 L ${x + 80} 360`} {...M(5)} />
          </g>
        ))}
        <circle cx={bx} cy={by} r={36} {...M(5)} />
        <path d={`M ${bx - 34} ${by} q 34 ${-22 + Math.sin(don / 10) * 4} 68 0`} {...M(4)} />
        <path d={ulduz(720, 140, 52)} {...M(5)} />
      </>
    ),
  });
};

export const Root = quizYarat({
  ses: 'quiz5/ses.mp3', veri: veri as Kelime[], cavab: 'B', soz: 'between', tercume: 'arasında', sahne,
  dairələr: [{soz: 'boxes', A: [425, 420, 235, 85]}, {soz: 'star', A: [720, 140, 78, 78]}, {soz: 'ball', A: [300, 324, 70, 62], B: [425, 444, 70, 62]}],
  etiket: {A: {metin: 'on', x: 390, y: 270, ox: 340, oy: 305}, B: {metin: 'between', x: 450, y: 300, ox: 432, oy: 395}},
  zoom: [425, 400],
});
