// Danış 4 — müəllim. A: kitabı iki əllə sinəsində tutur, saat yan divarda.
// B: sağ əli ilə lövhəni göstərir, sol əlində kitab, saat lövhənin üstündə. Cavab: B.
import React from 'react';
import veri from '../../public/danis4/kelimeler.json';
import {FONT} from '../ortak/fontlar';
import {Kelime} from '../ortak/zaman';
import {danisYarat} from '../quizlar/danis';
import {insan} from '../quizlar/insan';
import {Hərf, KM, M, P} from '../quizlar/motor';
import {birles, doseme, saat} from '../quizlar/ortaq';

const kitab = (x: number, y: number) => ({
  c: <rect x={x} y={y} width={92} height={66} />,
  m: <><rect x={x} y={y} width={92} height={66} fill={P.cehrayi} /><rect x={x} y={y} width={92} height={66} {...M(5)} /><path d={`M ${x + 46} ${y} L ${x + 46} ${y + 66}`} {...M(4)} /></>,
});

const sahne = (v: Hərf, t: number) => {
  const b = v === 'B';
  const cx = 620;
  const ins = insan({cx, sac: 'uzun', govde: 'ag', gulur: true, sag: b ? 'goster' : 'sine', sol: b ? 'tut' : 'sine'}, t);
  const [lx, ly] = ins.el.sol, [rx, ry] = ins.el.sag;
  return birles(
    b ? saat(300, 62, 36) : saat(840, 230, 40),
    {
      c: <rect x={800} y={380} width={130} height={14} />,
      m: (
        <>
          <rect x={150} y={120} width={300} height={220} fill={P.mavi} />
          <rect x={150} y={120} width={300} height={220} {...M(8)} />
          <text x={180} y={200} fontFamily={FONT.el} fontWeight={700} fontSize={56} fill={P.kagiz}>a b c</text>
          <path d="M 184 250 L 400 250 M 184 290 L 340 290" stroke={P.kagiz} strokeWidth={5} strokeLinecap="round" />
          <rect x={140} y={340} width={320} height={10} fill={P.mavi} />
          <rect x={800} y={380} width={130} height={14} {...M(4)} />
          <path d="M 812 394 L 812 500 M 918 394 L 918 500" {...M(7)} />
        </>
      ),
    },
    doseme(v, 500),
    {c: ins.c, m: ins.m},
    b ? kitab(lx - 14, ly - 44) : kitab(cx - 46, 226),
    {c: null, m: <><circle cx={rx} cy={ry} r={11} {...KM(4)} /><circle cx={lx} cy={ly} r={11} {...KM(4)} /></>},
  );
};

export const Root = danisYarat({ses: 'danis4/ses.mp3', veri: veri as Kelime[], sahne});
