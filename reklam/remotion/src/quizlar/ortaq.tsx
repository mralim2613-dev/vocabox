// Quiz səhnələri üçün ortaq SVG parçaları. Hər parça iki qat qaytarır: c (çəhrayı), m (mavi).
import React from 'react';
import {H, Hərf, KM, M, P, W, noqte, xett} from './motor';

type Qat = {c: React.ReactNode; m: React.ReactNode};

// Döşəmə: y-dən aşağı cızıq rastr
export const doseme = (v: Hərf, y = 480): Qat => ({
  c: <rect x={0} y={y} width={W} height={H - y} opacity={0.35} />,
  m: (
    <>
      <rect x={0} y={y} width={W} height={8} fill={P.mavi} />
      <rect x={0} y={y + 8} width={W} height={H - y - 8} fill={xett(v)} opacity={0.5} />
    </>
  ),
});

// Pəncərə: bağlı (ortada çərçivə xətti) və ya açıq (qanadlar bayıra). İçində əlavə (ay, bulud) ola bilər.
export const pencere = (v: Hərf, x: number, y: number, w: number, h: number, acik: boolean, ici?: Qat): Qat => ({
  c: (
    <>
      <path d={`M ${x + w - 30} ${y + 6} C ${x + w - 14} ${y + h * 0.4} ${x + w - 36} ${y + h * 0.7} ${x + w - 16} ${y + h} L ${x + w - 2} ${y + h} L ${x + w - 2} ${y + 6} Z`} />
      {ici?.c}
    </>
  ),
  m: (
    <>
      <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} fill={noqte(v)} opacity={0.45} />
      {ici?.m}
      <rect x={x} y={y} width={w} height={h} {...M(8)} />
      {acik ? (
        <>
          <path d={`M ${x} ${y + 2} L ${x - 38} ${y - 20} L ${x - 38} ${y + h + 20} L ${x} ${y + h - 2} Z M ${x - 19} ${y - 8} L ${x - 19} ${y + h + 9}`} {...KM(6)} />
          <path d={`M ${x + w} ${y + 2} L ${x + w + 38} ${y - 20} L ${x + w + 38} ${y + h + 20} L ${x + w} ${y + h - 2} Z M ${x + w + 19} ${y - 8} L ${x + w + 19} ${y + h + 9}`} {...KM(6)} />
        </>
      ) : (
        <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`} {...M(7)} />
      )}
      <rect x={x - 30} y={y + h} width={w + 60} height={12} fill={P.mavi} />
    </>
  ),
});

// Dibçəkdə bitki (dibçəyin üst-ortası: x, y)
export const bitki = (x: number, y: number, s = 1): Qat => {
  const d = `M ${x - 29 * s} ${y} L ${x + 29 * s} ${y} L ${x + 21 * s} ${y + 60 * s} L ${x - 21 * s} ${y + 60 * s} Z`;
  return {
    c: <path d={d} />,
    m: (
      <>
        <path d={`M ${x} ${y} q ${-30 * s} ${-50 * s} ${-10 * s} ${-100 * s} M ${x} ${y} q ${10 * s} ${-60 * s} ${40 * s} ${-90 * s} M ${x} ${y} q ${-40 * s} ${-20 * s} ${-60 * s} ${-60 * s} M ${x} ${y} q ${30 * s} ${-20 * s} ${50 * s} ${-40 * s}`} {...M(5)} />
        <path d={d} {...M(5)} />
      </>
    ),
  };
};

// Divar şəkli (dağ + günəş)
export const tablo = (x: number, y: number, w = 130, h = 96): Qat => ({
  c: <circle cx={x + w * 0.54} cy={y + h * 0.36} r={h * 0.19} />,
  m: (
    <>
      <rect x={x} y={y} width={w} height={h} {...M(6)} />
      <path d={`M ${x + 8} ${y + h - 8} L ${x + w * 0.35} ${y + h * 0.42} L ${x + w * 0.54} ${y + h * 0.69} L ${x + w * 0.69} ${y + h * 0.5} L ${x + w - 8} ${y + h - 8}`} {...M(5)} />
    </>
  ),
});

// Divar saatı
export const saat = (x: number, y: number, r = 56): Qat => ({
  c: <circle cx={x} cy={y} r={r - 8} opacity={0.5} />,
  m: (
    <>
      <circle cx={x} cy={y} r={r} {...M(7)} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${x + Math.cos(i * Math.PI / 2) * (r - 14)} ${y + Math.sin(i * Math.PI / 2) * (r - 14)} L ${x + Math.cos(i * Math.PI / 2) * (r - 6)} ${y + Math.sin(i * Math.PI / 2) * (r - 6)}`} {...M(5)} />)}
      <path d={`M ${x} ${y} L ${x} ${y - r * 0.62} M ${x} ${y} L ${x + r * 0.45} ${y}`} {...M(6)} />
    </>
  ),
});

// Qatları birləşdir
export const birles = (...q: Qat[]): Qat => ({
  c: <>{q.map((x, i) => <React.Fragment key={i}>{x.c}</React.Fragment>)}</>,
  m: <>{q.map((x, i) => <React.Fragment key={i}>{x.m}</React.Fragment>)}</>,
});
