// Danış 3 — kuryer. A: qucağında iki qutu, evin qapısı açıq. B: bir qutu, qapı bağlı. Hər ikisində velosiped. Cavab: A.
import React from 'react';
import veri from '../../public/danis3/kelimeler.json';
import {Kelime} from '../ortak/zaman';
import {danisYarat} from '../quizlar/danis';
import {insan} from '../quizlar/insan';
import {Hərf, KM, M, P, noqte} from '../quizlar/motor';
import {birles, doseme} from '../quizlar/ortaq';

const qutu = (v: Hərf, x: number, y: number, w: number, h: number) => ({
  c: <rect x={x} y={y} width={w} height={h} />,
  m: <><rect x={x} y={y} width={w} height={h} fill={P.kagiz} /><rect x={x} y={y} width={w} height={h} fill={noqte(v)} opacity={0.6} /><rect x={x} y={y} width={w} height={h} {...M(5)} /><path d={`M ${x + w / 2 - 10} ${y} l 0 ${h * 0.4} l 20 0 l 0 ${-h * 0.4}`} {...M(4)} /></>,
});

const sahne = (v: Hərf, t: number) => {
  const a = v === 'A';
  const cx = 440;
  const ins = insan({cx, yer: 490, papaq: 'kepka', govde: 'ag', gulur: true, sag: 'qucaq', sol: 'qucaq'}, t);
  const teker = (x: number) => <><circle cx={x} cy={440} r={46} {...M(6)} /><circle cx={x} cy={440} r={6} fill={P.mavi} /></>;
  return birles(
    {
      c: <><rect x={580} y={70} width={380} height={420} opacity={0.25} />{!a && <rect x={690} y={250} width={110} height={240} />}{a && <path d="M 690 250 L 732 230 L 732 506 L 690 490 Z" />}</>,
      m: (
        <>
          <rect x={580} y={70} width={380} height={420} {...M(6)} />
          <path d="M 560 74 L 960 74" {...M(10)} />
          <rect x={840} y={120} width={80} height={80} fill={noqte(v)} opacity={0.5} />
          <rect x={840} y={120} width={80} height={80} {...M(5)} />
          <rect x={690} y={250} width={110} height={240} {...M(6)} />
          {a ? (
            <><rect x={694} y={254} width={102} height={234} fill={P.mavi} opacity={0.75} /><path d="M 690 250 L 732 230 L 732 506 L 690 490 Z" {...M(5)} /><circle cx={722} cy={370} r={5} fill={P.mavi} /></>
          ) : (
            <circle cx={782} cy={370} r={7} fill={P.mavi} />
          )}
          {teker(120)}{teker(290)}
          <path d="M 120 440 L 180 360 L 260 360 L 290 440 M 180 360 L 205 440 L 260 360 M 205 440 L 120 440 M 172 346 L 196 346 M 260 360 L 250 330 L 274 326" {...M(6)} />
        </>
      ),
    },
    doseme(v, 490),
    {c: ins.c, m: ins.m},
    a ? birles(qutu(v, cx - 70, 196, 140, 66), qutu(v, cx - 86, 262, 172, 80)) : qutu(v, cx - 86, 262, 172, 80),
    {c: null, m: <><circle cx={ins.el.sag[0]} cy={ins.el.sag[1]} r={11} {...KM(4)} /><circle cx={ins.el.sol[0]} cy={ins.el.sol[1]} r={11} {...KM(4)} /></>},
  );
};

export const Root = danisYarat({ses: 'danis3/ses.mp3', veri: veri as Kelime[], sahne});
