// Quiz 9 — qonaq otağı: quş qəfəsin ÜSTÜNDƏ (A) / İÇİNDƏ (B). Cavab: B. Söz: inside.
import React from 'react';
import veri from '../../public/quiz9/kelimeler.json';
import {Kelime} from '../ortak/zaman';
import {Hərf, KM, M, P, quizYarat} from '../quizlar/motor';
import {birles, doseme, pencere} from '../quizlar/ortaq';

const sahne = (v: Hərf, t: number) => {
  const [qx, qy] = v === 'A' ? [500, 132] : [500, 258];
  const bas = Math.sin(t * 3) > 0.6 ? 4 : 0;
  return birles(pencere(v, 50, 70, 170, 190, false), doseme(v, 480), {
    c: (
      <>
        <rect x={428} y={200} width={144} height={126} opacity={0.22} />
        <ellipse cx={qx} cy={qy} rx={24} ry={17} />
        <path d="M 780 150 L 860 150 L 880 210 L 760 210 Z" />
      </>
    ),
    m: (
      <>
        <rect x={300} y={340} width={400} height={14} fill={P.mavi} />
        <path d="M 330 354 L 330 480 M 670 354 L 670 480" {...M(12)} />
        <rect x={418} y={326} width={164} height={14} fill={P.mavi} />
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M ${430 + i * 20} 200 L ${430 + i * 20} 326`} {...M(4)} />)}
        <path d="M 425 202 Q 500 112 575 202 M 425 202 L 575 202" {...M(5)} />
        <path d="M 455 280 L 545 280" {...M(5)} />
        <ellipse cx={qx} cy={qy} rx={24} ry={17} {...M(4)} />
        <circle cx={qx + 20} cy={qy - 14 + bas} r={12} {...KM(4)} />
        <path d={`M ${qx + 31} ${qy - 16 + bas} l 10 3 l -10 4`} {...M(3)} />
        <circle cx={qx + 23} cy={qy - 16 + bas} r={2.5} fill={P.mavi} />
        <path d={`M ${qx - 22} ${qy - 2} l -18 -8 M ${qx - 22} ${qy + 2} l -18 4 M ${qx - 4} ${qy + 16} l 0 10 M ${qx + 6} ${qy + 16} l 0 10`} {...M(3)} />
        <path d="M 820 210 L 820 480 M 790 480 L 850 480" {...M(6)} />
        <path d="M 780 150 L 860 150 L 880 210 L 760 210 Z" {...M(5)} />
      </>
    ),
  });
};

export const Root = quizYarat({
  ses: 'quiz9/ses.mp3', veri: veri as Kelime[], cavab: 'B', soz: 'inside', tercume: 'içində', sahne,
  dairələr: [{soz: 'cage', A: [500, 245, 115, 125]}, {soz: 'window', A: [135, 165, 118, 128]}, {soz: 'bird', A: [505, 125, 62, 52], B: [505, 258, 62, 52]}],
  etiket: {A: {metin: 'on', x: 610, y: 135, ox: 545, oy: 130}, B: {metin: 'inside', x: 620, y: 250, ox: 540, oy: 255}},
  zoom: [500, 250],
});
