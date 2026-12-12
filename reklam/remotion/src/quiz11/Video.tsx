// Quiz 11 — qonaq otağı: şəkil divanın YANINDA (A) / YUXARISINDA (B). Cavab: B. Söz: above.
import React from 'react';
import veri from '../../public/quiz11/kelimeler.json';
import {Kelime} from '../ortak/zaman';
import {Hərf, KM, M, quizYarat} from '../quizlar/motor';
import {birles, bitki, doseme, tablo} from '../quizlar/ortaq';

const sahne = (v: Hərf, t: number) => {
  const yuxari = v === 'B';
  const tab = yuxari ? tablo(385, 140, 150, 110) : tablo(60, 250, 150, 110);
  const yastiq = Math.sin(t * 1.2) * 2;
  return birles(tab, bitki(735, 420, 1), doseme(v, 480), {
    c: (
      <>
        <rect x={290} y={300} width={340} height={90} rx={20} opacity={0.75} />
        <rect x={330} y={330 + yastiq} width={70} height={50} rx={12} />
        <rect x={520} y={330 - yastiq} width={70} height={50} rx={12} />
        <ellipse cx={460} cy={500} rx={260} ry={20} opacity={0.5} />
      </>
    ),
    m: (
      <>
        <rect x={290} y={300} width={340} height={90} rx={20} {...M(5)} />
        <rect x={330} y={330 + yastiq} width={70} height={50} rx={12} {...M(4)} />
        <rect x={520} y={330 - yastiq} width={70} height={50} rx={12} {...M(4)} />
        <rect x={280} y={380} width={360} height={50} rx={12} {...KM(5)} />
        <rect x={258} y={340} width={42} height={100} rx={16} {...KM(5)} />
        <rect x={620} y={340} width={42} height={100} rx={16} {...KM(5)} />
        <path d="M 290 440 L 290 480 M 630 440 L 630 480" {...M(8)} />
      </>
    ),
  });
};

export const Root = quizYarat({
  ses: 'quiz11/ses.mp3', veri: veri as Kelime[], cavab: 'B', soz: 'above', tercume: 'yuxarısında', sahne,
  dairələr: [{soz: 'sofa', A: [460, 375, 235, 105]}, {soz: 'plant', A: [735, 380, 80, 115]}, {soz: 'picture', A: [135, 305, 108, 82], B: [460, 195, 108, 82]}],
  etiket: {A: {metin: 'next to', x: 90, y: 440, ox: 135, oy: 370}, B: {metin: 'above', x: 565, y: 180, ox: 542, oy: 192}},
  zoom: [460, 270],
});
