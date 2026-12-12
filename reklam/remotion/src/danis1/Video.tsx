// Danış 1 — aşpaz. A: sağ əlində tava, sol əli belində, arxada rəflər. B: qazanı iki əllə tutur, arxada pəncərə. Cavab: A.
import React from 'react';
import veri from '../../public/danis1/kelimeler.json';
import {Kelime} from '../ortak/zaman';
import {danisYarat} from '../quizlar/danis';
import {insan} from '../quizlar/insan';
import {Hərf, KM, M, P} from '../quizlar/motor';
import {birles, doseme, pencere} from '../quizlar/ortaq';

const sahne = (v: Hərf, t: number) => {
  const a = v === 'A';
  const cx = 470;
  const ins = insan({cx, papaq: 'aspaz', govde: 'ag', gulur: true, sag: a ? 'tut' : 'qucaq', sol: a ? 'bel' : 'qucaq'}, t);
  const [hx, hy] = ins.el.sag;
  const buxar = (t * 30) % 40;
  const arxa = a
    ? {
        c: <>{[[660, 110], [710, 120], [770, 104], [680, 214], [760, 206], [820, 216]].map(([x, y], i) => <rect key={i} x={x} y={y} width={40} height={150 - (y % 100) - 6} rx={8} opacity={i % 2 ? 0.55 : 1} />)}</>,
        m: (
          <>
            <rect x={640} y={150} width={260} height={10} fill={P.mavi} />
            <rect x={640} y={254} width={260} height={10} fill={P.mavi} />
            {[[660, 110], [710, 120], [770, 104], [680, 214], [760, 206], [820, 216]].map(([x, y], i) => (
              <g key={i}><rect x={x} y={y} width={40} height={150 - (y % 100) - 6} rx={8} {...M(4)} /><rect x={x + 6} y={y - 8} width={28} height={10} fill={P.mavi} /></g>
            ))}
          </>
        ),
      }
    : pencere(v, 660, 80, 190, 190, false);
  return birles(
    {
      c: <><rect x={0} y={372} width={940} height={128} opacity={0.3} /><path d="M 150 60 L 330 60 L 350 130 L 130 130 Z" opacity={0.5} /></>,
      m: (
        <>
          {[60, 120, 180, 240, 300].map((y) => <path key={y} d={`M 0 ${y} L 940 ${y}`} {...M(2)} opacity={0.15} />)}
          <path d="M 150 60 L 330 60 L 350 130 L 130 130 Z M 230 0 L 230 60" {...M(5)} />
          <rect x={0} y={360} width={940} height={12} fill={P.mavi} />
          {[0, 160, 320, 620, 780].map((x) => <rect key={x} x={x + 14} y={386} width={132} height={100} {...M(4)} />)}
        </>
      ),
    },
    arxa,
    doseme(v, 500),
    {c: ins.c, m: ins.m},
    a
      ? {
          c: <ellipse cx={hx - 66} cy={hy + 8} rx={50} ry={13} opacity={0.4} />,
          m: <><path d={`M ${hx - 8} ${hy + 4} L ${hx - 30} ${hy + 8}`} {...M(9)} /><ellipse cx={hx - 66} cy={hy + 8} rx={50} ry={13} {...M(6)} /><circle cx={hx} cy={hy} r={11} {...KM(4)} /></>,
        }
      : {
          c: <rect x={cx - 92} y={256} width={184} height={92} rx={10} />,
          m: (
            <>
              <path d={`M ${cx - 30} ${236 - buxar} q -10 -12 0 -24 M ${cx + 4} ${232 - buxar} q -10 -12 0 -24 M ${cx + 36} ${236 - buxar} q -10 -12 0 -24`} {...M(3)} opacity={1 - buxar / 40} />
              <rect x={cx - 92} y={256} width={184} height={92} rx={10} {...M(6)} />
              <path d={`M ${cx - 100} 256 L ${cx + 100} 256 M ${cx - 92} 280 l -22 0 l 0 22 l 22 0 M ${cx + 92} 280 l 22 0 l 0 22 l -22 0 M ${cx - 60} 300 L ${cx + 60} 300`} {...M(6)} />
              <circle cx={ins.el.sag[0]} cy={ins.el.sag[1]} r={11} {...KM(4)} />
              <circle cx={ins.el.sol[0]} cy={ins.el.sol[1]} r={11} {...KM(4)} />
            </>
          ),
        },
  );
};

export const Root = danisYarat({ses: 'danis1/ses.mp3', veri: veri as Kelime[], sahne});
