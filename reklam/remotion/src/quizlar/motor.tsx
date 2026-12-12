// Quiz mühərriki — "Təsvir hansı şəklə aiddir?" seriyası (quiz1-in ümumiləşdirilmiş forması).
// Hər quiz yalnız konfiqurasiya verir: səhnə (iki çap qatı), dairələr, etiketlər, zoom nöqtəsi.
// Sətirlər (public/quizN/metin.txt): 0 hook · 1 sual · 2-4 ingilis təsviri · 5 "A, yoxsa B?" ·
// 6 cavab · 7 "söz — tərcümə" · 8 az. cümlə · 9 çağırış. Geri sayım 5→6 sükutunda.
import React from 'react';
import {AbsoluteFill, Audio, Composition, getInputProps, staticFile, useCurrentFrame} from 'remotion';
import {FONT, useFontlar} from '../ortak/fontlar';
import {DOLLY, FPS, KALEM, Kelime, TERK, kamera, karis, u, zamanYarat} from '../ortak/zaman';

export const P = {kagiz: '#f2ead8', mavi: '#2c47a6', cehrayi: '#ff5c8a'};
export const W = 940, H = 540;
export const M = (sw = 6) => ({fill: 'none', stroke: P.mavi, strokeWidth: sw, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
export const KM = (sw = 5) => ({fill: P.kagiz, stroke: P.mavi, strokeWidth: sw, strokeLinejoin: 'round' as const}); // kağız dolğulu kontur

export type Hərf = 'A' | 'B';
export type Sahne = (v: Hərf, t: number) => {c: React.ReactNode; m: React.ReactNode}; // c: çəhrayı qat, m: mavi qat
type Ellips = [number, number, number, number];
export type QuizCfg = {
  ses: string;
  veri: Kelime[];
  cavab: Hərf;
  soz: string;
  tercume: string;
  sahne: Sahne;
  dairələr: {soz: string; A: Ellips; B?: Ellips}[]; // sətir 2, 3, 4 üçün
  etiket: Record<Hərf, {metin: string; x: number; y: number; ox: number; oy: number}>;
  zoom: [number, number]; // cavab panelində yaxın plan nöqtəsi
};

const PANEL = {A: {x: 70, y: 300}, B: {x: 70, y: 890}};
const tam = (s: string) => s.toLowerCase().replace(/[^\p{L}]/gu, '');

// Ortaq desenlər (hər paneldə id fərqli olsun deyə v ilə)
export const Desen: React.FC<{v: Hərf}> = ({v}) => (
  <defs>
    <pattern id={`noqte${v}`} width={12} height={12} patternUnits="userSpaceOnUse"><circle cx={6} cy={6} r={2.4} fill={P.mavi} /></pattern>
    <pattern id={`xett${v}`} width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><rect width={16} height={5} fill={P.mavi} /></pattern>
    <clipPath id={`kesik${v}`}><rect width={W} height={H} /></clipPath>
  </defs>
);
export const noqte = (v: Hərf) => `url(#noqte${v})`;
export const xett = (v: Hərf) => `url(#xett${v})`;

const Dairə: React.FC<{e: Ellips; p: number; op: number}> = ({e: [cx, cy, rx, ry], p, op}) => {
  const L = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2) * 1.08;
  const d = `M ${cx + rx} ${cy - 6} A ${rx} ${ry} 0 1 1 ${cx + rx - 4} ${cy - ry * 0.3} L ${cx + rx * 0.92} ${cy - ry * 0.55}`;
  return <path d={d} fill="none" stroke={P.cehrayi} strokeWidth={7} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} opacity={op} style={{mixBlendMode: 'multiply'}} />;
};

export const quizYarat = (cfg: QuizCfg) => {
  const K = cfg.veri;
  const {an, son, satirMetni, aktivSatir, sure} = zamanYarat(K);
  const sozAn = (satir: number, soz: string) => {
    const s = K.filter((k) => k.c === satir);
    const i = s.findIndex((k) => tam(k.w) === tam(soz));
    if (i < 0) throw new Error(`"${soz}" ${satir}-ci sətirdə tapılmadı`);
    return s[i].s;
  };
  const cavabT = an(6, 1) - 0.05;
  const geriSay = [0, 1, 2].map((i) => son(5) + 0.45 + i);
  const SOZ = cfg.soz;

  const Panel: React.FC<{ad: Hərf; t: number}> = ({ad, t}) => {
    const {x, y} = PANEL[ad];
    const dogru = ad === cfg.cavab;
    const giris = u(t, ad === 'B' ? 0.35 : 0.1, 1.3, DOLLY);
    const qayma = 1 - giris, dx = 2 + 22 * qayma, dy = -1 - 14 * qayma;
    const sonuk = !dogru ? u(t, cavabT, 0.5) : 0;
    const isOp = 1 - u(t, an(5, 0) - 0.3, 0.4);
    const qalin = dogru && t >= cavabT;
    const {c, m} = cfg.sahne(ad, t);
    const et = cfg.etiket[ad];
    return (
      <g transform={`translate(${x} ${y})`}>
        <g opacity={1 - 0.72 * sonuk}>
          <Desen v={ad} />
          <g clipPath={`url(#kesik${ad})`}>
            <rect width={W} height={H} fill={P.kagiz} />
            <g transform={`translate(${dx} ${dy})`} style={{mixBlendMode: 'multiply'}} fill={P.cehrayi}>{c}</g>
            <g>{m}</g>
          </g>
          {cfg.dairələr.map((d, i) => (
            <Dairə key={i} e={ad === 'B' && d.B ? d.B : d.A} p={u(t, sozAn(2 + i, d.soz) - 0.05, 0.65, KALEM)} op={isOp} />
          ))}
        </g>
        <rect x={0} y={0} width={W} height={H} fill="none" stroke={qalin ? P.cehrayi : P.mavi} strokeWidth={qalin ? 18 : 6} />
        <g opacity={1 - 0.6 * sonuk}>
          <rect x={W - 128} y={0} width={128} height={128} fill={qalin ? P.cehrayi : P.mavi} />
          <text x={W - 64} y={104} textAnchor="middle" fontFamily={FONT.serif} fontWeight={900} fontSize={110} fill={P.kagiz}>{ad}</text>
        </g>
        {t >= cavabT + 0.35 && (
          <g opacity={u(t, cavabT + 0.35, 0.3)}>
            {(() => {
              // ox: mətnin sol kənarından hədəfə
              const sx = et.x - 12, sy = et.y - 18;
              const ang = Math.atan2(et.oy - sy, et.ox - sx);
              const a1 = ang + 2.6, a2 = ang - 2.6;
              return <path d={`M ${sx} ${sy} L ${et.ox} ${et.oy} M ${et.ox + 18 * Math.cos(a1)} ${et.oy + 18 * Math.sin(a1)} L ${et.ox} ${et.oy} L ${et.ox + 18 * Math.cos(a2)} ${et.oy + 18 * Math.sin(a2)}`} {...M(5)} />;
            })()}
            <rect x={et.x - 6} y={et.y - 50} width={et.metin.length * 27 + 12} height={64} fill={P.kagiz} opacity={0.85} />
            <text x={et.x} y={et.y} fontFamily={FONT.el} fontWeight={700} fontSize={58} fill={P.mavi}>{et.metin}</text>
          </g>
        )}
      </g>
    );
  };

  const GeriSay: React.FC<{t: number}> = ({t}) => {
    const i = geriSay.findIndex((s) => t >= s && t < s + 1);
    if (i < 0) return null;
    const p = t - geriSay[i];
    const r = 92, L = 2 * Math.PI * r;
    return (
      <g transform="translate(540 860)">
        <circle r={112} fill={P.kagiz} stroke={P.mavi} strokeWidth={6} />
        <circle r={r} fill="none" stroke={P.cehrayi} strokeWidth={14} strokeDasharray={L} strokeDashoffset={L * p} transform="rotate(-90)" />
        <text y={52} textAnchor="middle" fontFamily={FONT.serif} fontWeight={900} fontSize={150} fill={P.mavi}>{3 - i}</text>
      </g>
    );
  };

  const Altyazi: React.FC<{t: number}> = ({t}) => {
    const c = aktivSatir(t);
    if (c === undefined || [0, 1, 7].includes(c)) return null;
    const ing = c >= 2 && c <= 4;
    return (
      <div lang={ing ? 'en' : 'az'} style={{position: 'absolute', left: 70, right: 70, top: 1478, fontFamily: ing ? FONT.mono : FONT.sans, fontWeight: 600, fontSize: ing ? 44 : 46, lineHeight: 1.22, color: P.mavi}}>
        {satirMetni(c)}
      </div>
    );
  };

  const Video: React.FC = () => {
    useFontlar();
    const t = useCurrentFrame() / FPS;
    const zoomT = an(7, 0) - 0.35, geriT = an(9, 0) - 0.25;
    const pn = PANEL[cfg.cavab];
    const kam = kamera(t, [
      {t: zoomT, d: 1.1, S: 2.1, fx: pn.x + cfg.zoom[0], fy: pn.y + cfg.zoom[1], sx: 540, sy: 1130},
      {t: geriT, d: 1.2, S: 1, fx: 540, fy: 960, sx: 540, sy: 960},
    ]);
    const basliqOp = 1 - u(t, zoomT, 0.4);
    const ilk = t < an(1, 0) - 0.05;
    const lent = u(t, an(7, 0) - 0.2, 0.35) * (1 - u(t, geriT, 0.4));
    const dus = u(t, an(7, 1) - 0.08, 0.32, TERK);
    const XETT = 250;
    const boyuk = SOZ.length > 7 ? 1300 / SOZ.length : 180; // uzun söz kadra sığsın
    const son9 = u(t, an(9, 0), 0.5);
    return (
      <AbsoluteFill style={{background: P.kagiz}}>
        {!getInputProps().sessiz && <Audio src={staticFile(cfg.ses)} />}
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <g transform={kam}>
            <Panel ad="A" t={t} />
            <Panel ad="B" t={t} />
          </g>
          <GeriSay t={t} />
        </svg>
        {basliqOp > 0 && t < geriT && (
          <div lang="az" style={{position: 'absolute', left: 70, right: 70, top: 92, fontFamily: FONT.serif, fontWeight: 900, fontSize: ilk ? 96 : 74, lineHeight: 1.02, color: P.mavi, opacity: basliqOp}}>
            {satirMetni(ilk ? 0 : 1)}
          </div>
        )}
        {lent > 0 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 660, background: P.kagiz, opacity: lent, borderBottom: `6px solid ${P.mavi}`}}>
            <div style={{position: 'absolute', left: 70, right: 70, top: XETT, height: 12, background: P.mavi}} />
            <div lang="en" style={{position: 'absolute', left: 92, top: karis(XETT - boyuk * 0.93, XETT + 30, dus), fontFamily: FONT.serif, fontWeight: 900, fontSize: boyuk, lineHeight: 1, color: P.cehrayi, mixBlendMode: 'multiply'}}>
              {SOZ}
            </div>
            {t >= an(7, 2) - 0.05 && (
              <div lang="az" style={{position: 'absolute', left: 100, top: XETT + 30 + boyuk + 10, fontFamily: FONT.el, fontWeight: 700, fontSize: 96, lineHeight: 1, color: P.mavi, opacity: u(t, an(7, 2) - 0.05, 0.25)}}>
                {cfg.tercume}
              </div>
            )}
          </div>
        )}
        {lent > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1450, bottom: 0, background: P.kagiz, opacity: lent, borderTop: `6px solid ${P.mavi}`}} />}
        {son9 > 0 && (
          <div style={{position: 'absolute', left: 70, right: 70, top: 70, opacity: son9}}>
            <div style={{fontFamily: FONT.serif, fontWeight: 900, fontSize: 104, lineHeight: 1.05, color: P.cehrayi, mixBlendMode: 'multiply'}}>Vocabox</div>
            <div lang="az" style={{fontFamily: FONT.sans, fontWeight: 600, fontSize: 36, marginTop: 14, color: P.mavi}}>Hazır ingilis dəstləri · Leitner qutuları ilə təkrar</div>
          </div>
        )}
        <Altyazi t={t} />
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: 0.22}}>
          <filter id="den"><feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={7} /><feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.5  0 0 0 0 0.42  0 0 0 0.9 0" /></filter>
          <rect width={1080} height={1920} filter="url(#den)" />
        </svg>
      </AbsoluteFill>
    );
  };

  const Root: React.FC = () => <Composition id="Video" component={Video} durationInFrames={sure()} fps={FPS} width={1080} height={1920} />;
  return Root;
};
