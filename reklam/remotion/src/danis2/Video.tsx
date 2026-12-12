// Danış 2 — həkim. A: eynəksiz, qovluğu iki əllə sinəsində tutur, arxada kitab rəfi.
// B: eynəkli, sol əlində qovluq, sağ əlində qələm, arxada pəncərə və yanında bitki. Cavab: B.
import React from 'react';
import veri from '../../public/danis2/kelimeler.json';
import {Kelime} from '../ortak/zaman';
import {danisYarat} from '../quizlar/danis';
import {insan} from '../quizlar/insan';
import {Hərf, KM, M, P} from '../quizlar/motor';
import {birles, bitki, doseme, pencere} from '../quizlar/ortaq';

const qovluq = (x: number, y: number, w = 66, h = 88) => ({
  c: <rect x={x} y={y} width={w} height={h} />,
  m: <><rect x={x} y={y} width={w} height={h} {...M(5)} /><rect x={x + w / 2 - 14} y={y - 6} width={28} height={12} fill={P.mavi} /><path d={`M ${x + 12} ${y + 26} l ${w - 24} 0 M ${x + 12} ${y + 42} l ${w - 24} 0 M ${x + 12} ${y + 58} l ${w - 34} 0`} {...M(3)} /></>,
});

const sahne = (v: Hərf, t: number) => {
  const b = v === 'B';
  const cx = 430;
  const ins = insan({cx, sac: 'uzun', palto: true, stetoskop: true, govde: 'ag', eynek: b, gulur: true, sag: b ? 'tut' : 'sine', sol: b ? 'tut' : 'sine'}, t);
  const [lx, ly] = ins.el.sol, [rx, ry] = ins.el.sag;
  const arxa = b
    ? birles(pencere(v, 630, 100, 190, 180, false), bitki(888, 440, 0.9))
    : {
        c: <>{[0, 1, 2].flatMap((r) => [0, 1, 2, 3, 4].map((i) => <rect key={`${r}${i}`} x={660 + i * 40 + (r % 2) * 10} y={130 + r * 110} width={28} height={80 - (i % 3) * 8} opacity={(i + r) % 2 ? 0.5 : 1} />))}</>,
        m: (
          <>
            <rect x={640} y={110} width={260} height={390} {...M(6)} />
            {[210, 320, 430].map((y) => <rect key={y} x={640} y={y} width={260} height={8} fill={P.mavi} />)}
            {[0, 1, 2].flatMap((r) => [0, 1, 2, 3, 4].map((i) => <rect key={`${r}${i}`} x={660 + i * 40 + (r % 2) * 10} y={130 + r * 110} width={28} height={80 - (i % 3) * 8} {...M(3)} />))}
          </>
        ),
      };
  return birles(arxa, doseme(v, 500), {c: ins.c, m: ins.m},
    b
      ? birles(qovluq(lx - 18, ly - 70), {c: null, m: <><path d={`M ${rx - 10} ${ry + 12} L ${rx - 30} ${ry - 40}`} {...M(6)} /><circle cx={rx} cy={ry} r={11} {...KM(4)} /><circle cx={lx} cy={ly} r={11} {...KM(4)} /></>})
      : birles(qovluq(cx - 34, 232, 68, 90), {c: null, m: <><circle cx={rx} cy={ry} r={11} {...KM(4)} /><circle cx={lx} cy={ly} r={11} {...KM(4)} /></>}),
  );
};

export const Root = danisYarat({ses: 'danis2/ses.mp3', veri: veri as Kelime[], sahne});
