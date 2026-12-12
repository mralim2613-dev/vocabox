// Quiz 10 — dəhliz: qapı BAĞLI (A) / AÇIQ (B). Cavab: A. Söz: closed.
import React from 'react';
import veri from '../../public/quiz10/kelimeler.json';
import {Kelime} from '../ortak/zaman';
import {Hərf, M, P, noqte, quizYarat} from '../quizlar/motor';
import {birles, doseme, tablo} from '../quizlar/ortaq';

const PALTO = 'M 200 180 L 160 200 L 148 330 L 252 330 L 240 200 Z';
const ayaqqabi = (x: number) => `M ${x} 478 L ${x} 458 q 14 -6 22 4 q 16 4 26 16 L ${x + 48} 478 Z`;
const sahne = (v: Hərf, t: number) => {
  const bagli = v === 'A';
  const yelle = Math.sin(t * 1.5) * 2;
  return birles(tablo(690, 170, 110, 80), doseme(v, 480), {
    c: (
      <>
        <path d={PALTO} transform={`rotate(${yelle} 200 180)`} />
        {bagli ? <rect x={388} y={118} width={204} height={362} opacity={0.85} /> : <path d="M 388 118 L 440 92 L 440 506 L 388 480 Z" />}
        <path d={ayaqqabi(630)} />
        <path d={ayaqqabi(690)} />
      </>
    ),
    m: (
      <>
        <rect x={130} y={168} width={150} height={10} fill={P.mavi} />
        <path d="M 160 178 l 0 12 M 200 178 l 0 12 M 240 178 l 0 12" {...M(5)} />
        <g transform={`rotate(${yelle} 200 180)`}>
          <path d={PALTO} {...M(5)} />
          <path d="M 185 192 L 200 230 L 215 192 M 200 240 l 0 0 M 200 270 l 0 0" {...M(5)} />
          <circle cx={200} cy={252} r={4} fill={P.mavi} />
          <circle cx={200} cy={282} r={4} fill={P.mavi} />
        </g>
        <path d="M 380 480 L 380 110 L 600 110 L 600 480" {...M(10)} />
        {bagli ? (
          <>
            <rect x={418} y={146} width={144} height={130} {...M(4)} />
            <rect x={418} y={300} width={144} height={150} {...M(4)} />
            <circle cx={570} cy={300} r={8} fill={P.mavi} />
          </>
        ) : (
          <>
            <rect x={388} y={118} width={204} height={362} fill={noqte(v)} opacity={0.4} />
            <path d="M 440 420 q 60 -20 152 -4" {...M(4)} />
            <path d="M 388 118 L 440 92 L 440 506 L 388 480 Z" {...M(5)} />
            <circle cx={430} cy={300} r={6} fill={P.mavi} />
          </>
        )}
        <path d={ayaqqabi(630)} {...M(4)} />
        <path d={ayaqqabi(690)} {...M(4)} />
      </>
    ),
  });
};

export const Root = quizYarat({
  ses: 'quiz10/ses.mp3', veri: veri as Kelime[], cavab: 'A', soz: 'closed', tercume: 'bağlı', sahne,
  dairələr: [{soz: 'coat', A: [200, 255, 85, 115]}, {soz: 'shoes', A: [680, 462, 85, 38]}, {soz: 'door', A: [490, 295, 145, 210]}],
  etiket: {A: {metin: 'closed', x: 640, y: 380, ox: 585, oy: 330}, B: {metin: 'open', x: 640, y: 380, ox: 540, oy: 330}},
  zoom: [545, 300],
});
