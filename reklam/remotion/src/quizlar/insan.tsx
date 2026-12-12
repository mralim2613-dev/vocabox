// İnsan fiquru (risoqraf, iki qat). Sağ/sol — İNSANIN öz tərəfi: "sag" izləyicinin solunda görünür.
import React from 'react';
import {KM, M, P} from './motor';

export type Poz = 'asagi' | 'bel' | 'tut' | 'goster' | 'qucaq' | 'sine' | 'arxa';
type Nok = [number, number];
export type Insan = {
  cx: number;
  yer?: number; // ayaqların altı (default 500)
  sac?: 'qisa' | 'uzun';
  papaq?: 'aspaz' | 'kepka' | 'sapka';
  eynek?: boolean;
  govde?: 'ag' | 'cehrayi';
  palto?: boolean; // uzun xalat
  stetoskop?: boolean;
  cekme?: boolean; // çəkmə
  gulur?: boolean;
  sag: Poz;
  sol: Poz;
};

// Çiyin, dirsək, əl nöqtələri (yer 500 üçün; fiqur yer-500 qədər sürüşdürülür)
const qol = (cx: number, s: number, p: Poz): [Nok, Nok, Nok] => {
  const S: Nok = [cx + s * 52, 212];
  const t: Record<Poz, [Nok, Nok]> = {
    asagi: [[cx + s * 62, 282], [cx + s * 66, 345]],
    bel: [[cx + s * 94, 272], [cx + s * 46, 330]],
    tut: [[cx + s * 68, 286], [cx + s * 114, 268]],
    goster: [[cx + s * 112, 190], [cx + s * 172, 160]],
    qucaq: [[cx + s * 64, 286], [cx + s * 24, 292]],
    sine: [[cx + s * 60, 290], [cx + s * 18, 256]],
    arxa: [[cx + s * 60, 276], [cx + s * 30, 322]],
  };
  return [S, t[p][0], t[p][1]];
};

export const insan = (o: Insan, t: number) => {
  const {cx} = o;
  const dy = (o.yer ?? 500) - 500;
  const nefes = Math.sin(t * 1.5) * 1.5;
  const goz = (t + cx / 300) % 3.4 < 0.13; // göz qırpma
  const ag = o.govde !== 'cehrayi';
  const alt = o.palto ? 420 : 352;
  const govde = `M ${cx - 52} 206 L ${cx + 52} 206 L ${cx + (o.palto ? 50 : 42)} ${alt} L ${cx - (o.palto ? 50 : 42)} ${alt} Z`;
  const qollar = (['sag', 'sol'] as const).map((k) => ({k, s: k === 'sag' ? -1 : 1, p: o[k], n: qol(cx, k === 'sag' ? -1 : 1, o[k])}));
  const qolCiz = (n: [Nok, Nok, Nok], arxa: boolean) => {
    const d = `M ${n[0][0]} ${n[0][1]} L ${n[1][0]} ${n[1][1]} L ${n[2][0]} ${n[2][1]}`;
    return (
      <g>
        <path d={d} fill="none" stroke={P.mavi} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={ag ? P.kagiz : '#ffd0dc'} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
        {!arxa && <circle cx={n[2][0]} cy={n[2][1]} r={11} {...KM(4)} />}
      </g>
    );
  };
  const el = Object.fromEntries(qollar.map((q) => [q.k, [q.n[2][0], q.n[2][1] + dy] as Nok])) as {sag: Nok; sol: Nok};
  const c = (
    <g transform={`translate(0 ${dy})`}>
      {!ag && <path d={govde} transform={`translate(0 ${nefes})`} />}
      {o.papaq === 'kepka' && <path d={`M ${cx - 36} 128 q 0 -40 36 -40 q 36 0 36 40 Z`} />}
      {o.papaq === 'sapka' && <ellipse cx={cx} cy={122} rx={66} ry={13} />}
      {o.cekme && <><rect x={cx - 32} y={458} width={28} height={42} /><rect x={cx + 4} y={458} width={28} height={42} /></>}
    </g>
  );
  const m = (
    <g transform={`translate(0 ${dy})`}>
      {o.sac === 'uzun' && <path d={`M ${cx - 40} 150 q 0 -58 40 -58 q 40 0 40 58 L ${cx + 46} 238 L ${cx - 46} 238 Z`} fill={P.mavi} />}
      {qollar.filter((q) => q.p === 'arxa').map((q) => <React.Fragment key={q.k}>{qolCiz(q.n, true)}</React.Fragment>)}
      {/* ayaqlar */}
      <rect x={cx - 32} y={340} width={28} height={158} fill={P.mavi} />
      <rect x={cx + 4} y={340} width={28} height={158} fill={P.mavi} />
      {o.cekme ? (
        <><rect x={cx - 32} y={458} width={28} height={42} {...M(4)} /><rect x={cx + 4} y={458} width={28} height={42} {...M(4)} /></>
      ) : (
        <path d={`M ${cx - 36} 500 L ${cx - 2} 500 M ${cx + 2} 500 L ${cx + 40} 500`} {...M(10)} />
      )}
      {/* gövdə */}
      <g transform={`translate(0 ${nefes})`}>
        <path d={govde} {...(ag ? KM(5) : M(5))} />
        <path d={`M ${cx - 18} 206 L ${cx} 238 L ${cx + 18} 206`} {...M(4)} />
        {ag && [262, 296, 330].filter((y) => y < alt - 10).map((y) => <circle key={y} cx={cx + 6} cy={y} r={3.5} fill={P.mavi} />)}
        {o.stetoskop && (
          <>
            <path d={`M ${cx - 24} 206 q -8 66 18 86 M ${cx + 24} 206 q 8 50 -6 76`} {...M(4)} />
            <circle cx={cx - 4} cy={294} r={9} {...KM(4)} />
          </>
        )}
      </g>
      {/* baş */}
      <rect x={cx - 11} y={176} width={22} height={34} {...KM(4)} />
      <circle cx={cx} cy={150} r={34} {...KM(5)} />
      {o.sac === 'uzun' ? (
        <path d={`M ${cx - 34} 146 q 4 -38 34 -38 q 30 0 34 38 q -18 -22 -34 -22 q -16 0 -34 22 Z`} fill={P.mavi} />
      ) : (
        <path d={`M ${cx - 34} 148 q 0 -42 34 -42 q 34 0 34 42 q -10 -24 -34 -24 q -24 0 -34 24 Z`} fill={P.mavi} />
      )}
      {goz ? (
        <path d={`M ${cx - 18} 150 l 12 0 M ${cx + 6} 150 l 12 0`} {...M(3)} />
      ) : (
        <><circle cx={cx - 12} cy={150} r={3.8} fill={P.mavi} /><circle cx={cx + 12} cy={150} r={3.8} fill={P.mavi} /></>
      )}
      {o.eynek && <path d={`M ${cx - 24} 150 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0 M ${cx + 2} 150 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0 M ${cx - 2} 150 l 4 0`} {...M(3)} />}
      {o.gulur ? <path d={`M ${cx - 11} 164 q 11 10 22 0`} {...M(3.5)} /> : <path d={`M ${cx - 8} 167 l 16 0`} {...M(3.5)} />}
      {o.papaq === 'aspaz' && (
        <path d={`M ${cx - 30} 124 L ${cx - 34} 86 q -20 -18 0 -36 q 8 -22 34 -14 q 26 -8 34 14 q 20 18 0 36 L ${cx + 30} 124 Z M ${cx - 30} 112 L ${cx + 30} 112`} {...KM(5)} />
      )}
      {o.papaq === 'kepka' && <path d={`M ${cx - 36} 128 q 0 -40 36 -40 q 36 0 36 40 Z M ${cx + 30} 126 l 34 6`} {...M(5)} />}
      {o.papaq === 'sapka' && (
        <><ellipse cx={cx} cy={122} rx={66} ry={13} {...M(5)} /><path d={`M ${cx - 32} 120 q 0 -36 32 -36 q 32 0 32 36`} {...KM(5)} /></>
      )}
      {qollar.filter((q) => q.p !== 'arxa').map((q) => <React.Fragment key={q.k}>{qolCiz(q.n, false)}</React.Fragment>)}
    </g>
  );
  return {c, m, el};
};
