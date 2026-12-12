// Quiz 2 — park: it ağacın ARXASINDA (A) / QABAĞINDA (B). Cavab: A. Söz: behind.
import React from 'react';
import veri from '../../public/quiz2/kelimeler.json';
import {Kelime} from '../ortak/zaman';
import {Hərf, KM, M, P, quizYarat} from '../quizlar/motor';
import {birles, doseme} from '../quizlar/ortaq';

const it = (cx: number, cy: number, t: number, onde: boolean) => {
  const q = Math.sin(t * 5) * 8;
  const govde = onde ? {fill: P.cehrayi, stroke: P.mavi, strokeWidth: 5} : M(5);
  return (
    <g>
      <path d={`M ${cx - 40} ${cy + 10} L ${cx - 44} ${cy + 34} M ${cx - 20} ${cy + 14} L ${cx - 20} ${cy + 34} M ${cx + 22} ${cy + 14} L ${cx + 22} ${cy + 34} M ${cx + 40} ${cy + 10} L ${cx + 44} ${cy + 34}`} {...M(7)} />
      <path d={`M ${cx - 54} ${cy - 6} q -14 -18 ${-26} ${-30 + q}`} {...M(7)} />
      <ellipse cx={cx} cy={cy} rx={58} ry={24} {...govde} />
      <circle cx={cx + 62} cy={cy - 26} r={22} {...KM(5)} />
      <path d={`M ${cx + 50} ${cy - 44} q -14 8 -10 30`} {...M(6)} />
      <circle cx={cx + 68} cy={cy - 30} r={3.5} fill={P.mavi} />
      <circle cx={cx + 84} cy={cy - 22} r={5} fill={P.mavi} />
    </g>
  );
};

const sahne = (v: Hərf, t: number) => {
  const arxa = v === 'A';
  const DX = 560, DY = 436;
  return birles(doseme(v, 470), {
    c: (
      <>
        <circle cx={820} cy={95} r={40} />
        <rect x={120} y={330} width={200} height={12} />
        <rect x={120} y={352} width={200} height={12} />
        <circle cx={560} cy={200} r={125} />
        {arxa && <ellipse cx={DX} cy={DY} rx={58} ry={24} />}
      </>
    ),
    m: (
      <>
        {Array.from({length: 8}, (_, i) => {
          const a = (i * Math.PI) / 4 + t * 0.2;
          return <path key={i} d={`M ${820 + Math.cos(a) * 54} ${95 + Math.sin(a) * 54} L ${820 + Math.cos(a) * 74} ${95 + Math.sin(a) * 74}`} {...M(5)} />;
        })}
        <rect x={120} y={330} width={200} height={12} {...M(4)} />
        <rect x={120} y={352} width={200} height={12} {...M(4)} />
        <rect x={110} y={380} width={220} height={12} fill={P.mavi} />
        <path d="M 130 392 L 130 470 M 310 392 L 310 470 M 140 342 L 140 380 M 300 342 L 300 380" {...M(8)} />
        <circle cx={560} cy={200} r={125} {...M(6)} />
        <path d="M 520 240 q -40 -30 -60 -70 M 600 230 q 40 -40 50 -80 M 560 260 L 560 120" {...M(5)} />
        {arxa && it(DX, DY, t, false)}
        <rect x={535} y={250} width={50} height={222} fill={P.mavi} />
        {!arxa && it(DX, DY, t, true)}
      </>
    ),
  });
};

export const Root = quizYarat({
  ses: 'quiz2/ses.mp3', veri: veri as Kelime[], cavab: 'A', soz: 'behind', tercume: 'arxasında', sahne,
  dairələr: [{soz: 'bench', A: [220, 365, 135, 75]}, {soz: 'sun', A: [820, 95, 90, 85]}, {soz: 'dog', A: [570, 425, 145, 70]}],
  etiket: {A: {metin: 'behind', x: 670, y: 330, ox: 630, oy: 395}, B: {metin: 'in front of', x: 620, y: 330, ox: 600, oy: 410}},
  zoom: [570, 390],
});
