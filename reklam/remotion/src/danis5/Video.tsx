// Danış 5 — bağban. A: sol əlində suçiləyən, arxadakı ağacda alma var. B: sol əlində bel (kürək), ağacda alma yoxdur. Cavab: A.
import React from 'react';
import veri from '../../public/danis5/kelimeler.json';
import {Kelime} from '../ortak/zaman';
import {danisYarat} from '../quizlar/danis';
import {insan} from '../quizlar/insan';
import {Hərf, KM, M, P, noqte} from '../quizlar/motor';
import {birles, doseme} from '../quizlar/ortaq';

const ALMA = [[690, 140], [760, 120], [800, 190], [700, 220], [650, 180], [770, 240]];
const GUL = [70, 140, 210, 280, 610, 820, 890];
const sahne = (v: Hərf, t: number) => {
  const a = v === 'A';
  const cx = 420;
  const ins = insan({cx, yer: 490, papaq: 'sapka', cekme: true, govde: 'cehrayi', gulur: true, sag: 'asagi', sol: 'tut'}, t);
  const [hx, hy] = ins.el.sol;
  const yel = Math.sin(t * 1.3) * 3;
  return birles(
    {
      c: <>{a && ALMA.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={15} />)}</>,
      m: (
        <>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <path key={i} d={`M ${i * 84 + 20} 360 L ${i * 84 + 20} 490`} {...M(5)} />)}
          <path d="M 0 390 L 940 390 M 0 440 L 940 440" {...M(5)} />
          <rect x={720} y={230} width={26} height={260} fill={P.mavi} />
          <circle cx={733} cy={180} r={105} fill={noqte(v)} opacity={0.35} />
          <circle cx={733} cy={180} r={105} {...M(6)} />
          {a && ALMA.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={15} {...M(4)} />)}
        </>
      ),
    },
    doseme(v, 490),
    {
      c: <>{GUL.map((x) => <circle key={x} cx={x + yel} cy={452} r={14} />)}</>,
      m: <>{GUL.map((x) => <g key={x}><path d={`M ${x} 490 q 2 -18 ${yel} -36`} {...M(4)} /><circle cx={x + yel} cy={452} r={14} {...M(4)} /><circle cx={x + yel} cy={452} r={4} fill={P.mavi} /></g>)}</>,
    },
    {c: ins.c, m: ins.m},
    a
      ? {
          c: <rect x={hx - 10} y={hy + 6} width={62} height={50} rx={8} />,
          m: (
            <>
              <rect x={hx - 10} y={hy + 6} width={62} height={50} rx={8} {...M(5)} />
              <path d={`M ${hx - 8} ${hy + 8} Q ${hx + 20} ${hy - 30} ${hx + 48} ${hy + 8} M ${hx + 50} ${hy + 44} L ${hx + 98} ${hy + 6} M ${hx + 90} ${hy} l 16 14`} {...M(5)} />
              <circle cx={hx} cy={hy} r={11} {...KM(4)} />
            </>
          ),
        }
      : {
          c: <path d={`M ${hx - 14} 448 L ${hx + 22} 448 L ${hx + 16} 486 L ${hx - 8} 486 Z`} />,
          m: (
            <>
              <path d={`M ${hx + 2} ${hy - 70} L ${hx + 4} 448 M ${hx - 14} ${hy - 70} L ${hx + 18} ${hy - 70}`} {...M(7)} />
              <path d={`M ${hx - 14} 448 L ${hx + 22} 448 L ${hx + 16} 486 L ${hx - 8} 486 Z`} {...M(5)} />
              <circle cx={hx} cy={hy} r={11} {...KM(4)} />
            </>
          ),
        },
  );
};

export const Root = danisYarat({ses: 'danis5/ses.mp3', veri: veri as Kelime[], sahne});
