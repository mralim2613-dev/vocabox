// Quiz 6 — yataq otağı: oğlan YATIR (A) / oturub OXUYUR (B). Cavab: A. Söz: sleeping.
import React from 'react';
import veri from '../../public/quiz6/kelimeler.json';
import {FONT} from '../ortak/fontlar';
import {Kelime} from '../ortak/zaman';
import {Hərf, KM, M, P, quizYarat} from '../quizlar/motor';
import {birles, doseme, pencere} from '../quizlar/ortaq';

const sahne = (v: Hərf, t: number) => {
  const yatir = v === 'A';
  const nefes = Math.sin(t * 1.4) * 3;
  const ay = {
    c: <path d="M 170 100 a 38 38 0 1 0 22 62 a 30 30 0 1 1 -22 -62 Z" />,
    m: <path d="M 90 110 l 0 10 M 85 115 l 10 0 M 200 200 l 0 10 M 195 205 l 10 0" {...M(3)} />,
  };
  return birles(pencere(v, 60, 60, 180, 190, false, ay), doseme(v, 480), {
    c: (
      <>
        <ellipse cx={372} cy={366} rx={48} ry={16} />
        {yatir ? (
          <path d={`M 400 410 Q 420 ${345 - nefes} 520 ${345 - nefes} Q 640 350 735 362 L 735 410 Z`} />
        ) : (
          <>
            <path d="M 470 410 Q 520 368 620 366 Q 690 366 735 372 L 735 410 Z" />
            <rect x={398} y={272} width={56} height={100} rx={20} opacity={0.6} />
            <rect x={456} y={282} width={62} height={46} />
          </>
        )}
        <rect x={140} y={460} width={72} height={20} />
      </>
    ),
    m: (
      <>
        <rect x={298} y={250} width={22} height={230} fill={P.mavi} />
        <rect x={740} y={330} width={20} height={150} fill={P.mavi} />
        <rect x={320} y={400} width={420} height={30} {...M(5)} />
        <ellipse cx={372} cy={366} rx={48} ry={16} {...M(4)} />
        {yatir ? (
          <>
            <path d={`M 400 410 Q 420 ${345 - nefes} 520 ${345 - nefes} Q 640 350 735 362`} {...M(5)} />
            <circle cx={372} cy={338} r={28} {...KM(5)} />
            <path d="M 352 322 q 20 -22 44 -6" {...M(7)} />
            <path d="M 358 340 q 5 4 10 0 M 378 340 q 5 4 10 0" {...M(3.5)} />
            <text x={404} y={300 - (t * 12) % 30} fontFamily={FONT.serif} fontWeight={700} fontSize={30} fill={P.mavi}>z</text>
          </>
        ) : (
          <>
            <path d="M 470 410 Q 520 368 620 366 Q 690 366 735 372" {...M(5)} />
            <rect x={398} y={272} width={56} height={100} rx={20} {...M(5)} />
            <circle cx={426} cy={244} r={28} {...KM(5)} />
            <path d="M 404 228 q 22 -22 46 -6" {...M(7)} />
            <circle cx={418} cy={244} r={3.5} fill={P.mavi} />
            <circle cx={436} cy={244} r={3.5} fill={P.mavi} />
            <rect x={456} y={282} width={62} height={46} {...M(5)} />
            <path d="M 487 282 L 487 328" {...M(3)} />
            <path d="M 440 300 L 462 304" {...M(8)} />
          </>
        )}
        <rect x={140} y={460} width={72} height={20} {...M(4)} />
      </>
    ),
  });
};

export const Root = quizYarat({
  ses: 'quiz6/ses.mp3', veri: veri as Kelime[], cavab: 'A', soz: 'sleeping', tercume: 'yatır', sahne,
  dairələr: [{soz: 'moon', A: [150, 155, 115, 115]}, {soz: 'book', A: [176, 468, 72, 36]}, {soz: 'boy', A: [430, 320, 125, 105]}],
  etiket: {A: {metin: 'sleeping', x: 470, y: 250, ox: 400, oy: 320}, B: {metin: 'reading', x: 560, y: 230, ox: 515, oy: 280}},
  zoom: [440, 340],
});
