// Quiz 4 — rəf: ÜÇ kitab (A) / DÖRD kitab (B). Cavab: A. Söz: three.
import React from 'react';
import veri from '../../public/quiz4/kelimeler.json';
import {Kelime} from '../ortak/zaman';
import {Hərf, KM, M, P, quizYarat} from '../quizlar/motor';
import {birles, bitki, doseme, saat} from '../quizlar/ortaq';

const BOY = [120, 100, 112, 96];
const sahne = (v: Hərf, t: number) => {
  const say = v === 'A' ? 3 : 4;
  const kitab = BOY.slice(0, say).map((h, i) => ({x: 330 + i * 40, h}));
  return birles(bitki(190, 254, 0.6), saat(620, 150, 55), doseme(v, 480), {
    c: (
      <>
        {kitab.map((k, i) => <rect key={i} x={k.x} y={290 - k.h} width={34} height={k.h} opacity={i % 2 ? 0.55 : 1} />)}
        <rect x={690} y={330} width={150} height={90} rx={16} opacity={0.6} />
        <ellipse cx={420} cy={505} rx={230} ry={22} opacity={0.5} />
      </>
    ),
    m: (
      <>
        <rect x={120} y={290} width={600} height={12} fill={P.mavi} />
        <path d="M 160 302 L 160 340 L 200 302 M 680 302 L 680 340 L 640 302" {...M(6)} />
        {kitab.map((k, i) => (
          <g key={i}>
            <rect x={k.x} y={290 - k.h} width={34} height={k.h} {...M(5)} />
            <path d={`M ${k.x + 8} ${290 - k.h + 20} L ${k.x + 26} ${290 - k.h + 20} M ${k.x + 8} ${290 - k.h + 30} L ${k.x + 26} ${290 - k.h + 30}`} {...M(3)} />
          </g>
        ))}
        <rect x={680} y={320} width={170} height={110} rx={20} {...M(5)} />
        <rect x={660} y={400} width={210} height={50} rx={14} {...KM(5)} />
        <rect x={648} y={380} width={30} height={70} rx={12} {...KM(5)} />
        <rect x={852} y={380} width={30} height={70} rx={12} {...KM(5)} />
        <path d="M 675 450 L 675 480 M 855 450 L 855 480" {...M(8)} />
      </>
    ),
  });
};

export const Root = quizYarat({
  ses: 'quiz4/ses.mp3', veri: veri as Kelime[], cavab: 'A', soz: 'three', tercume: 'üç', sahne,
  dairələr: [{soz: 'plant', A: [190, 230, 75, 90]}, {soz: 'clock', A: [620, 150, 80, 80]}, {soz: 'books', A: [410, 232, 115, 82]}],
  etiket: {A: {metin: 'three', x: 440, y: 395, ox: 400, oy: 310}, B: {metin: 'four', x: 440, y: 395, ox: 420, oy: 310}},
  zoom: [420, 260],
});
