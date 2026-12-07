// Hook sistemi: 5 vizual qatdan 1, 4, 5-ci qatlar + altyazı + QA zona xətləri (HOOK_SISTEMI.md bölmə 7, 9).
// 2-ci (struktur) və 3-cü (kinetik başlıq) qatlar hər videonun öz Video.tsx-ində çəkilir.
import React from 'react';
import {AbsoluteFill, getInputProps, interpolate} from 'remotion';
import {FONT} from './fontlar';
import {ALTYAZI, BREND, ZONA} from './hook';
import {FPS, Kelime} from './zaman';

/** Qat 1: sürüşən radial qradiyent fon (düz rəng deyil). Mərkəz yavaş hərəkət edir. */
export const Fon: React.FC<{f: number; merkez?: string; kenar?: string}> = ({f, merkez = BREND.acig, kenar = '#ffffff'}) => {
  const x = 50 + 14 * Math.sin(f / (FPS * 5.3));
  const y = 40 + 10 * Math.cos(f / (FPS * 7.1));
  return <AbsoluteFill style={{background: `radial-gradient(120% 80% at ${x.toFixed(2)}% ${y.toFixed(2)}%, ${merkez} 0%, ${kenar} 70%)`}} />;
};

/**
 * Qat 4: rəng tonu / işıq sürüşməsi (pivot). fPivot-a qədər problem tonu, sonra ~0,6 s-də brend tonuna keçir.
 * Paradoks arxetipində pivot 1,8–2,2 s (kadr 54–66) arasında olmalıdır.
 */
export const Ton: React.FC<{f: number; fPivot: number; problem?: string; brend?: string; guc?: number}> = ({f, fPivot, problem = BREND.qirmizi, brend = BREND.lime, guc = 0.16}) => {
  const p = interpolate(f, [fPivot, fPivot + 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
  return (
    <AbsoluteFill style={{mixBlendMode: 'multiply', pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: problem, opacity: guc * (1 - p)}} />
      <AbsoluteFill style={{background: brend, opacity: guc * 0.8 * p}} />
    </AbsoluteFill>
  );
};

/** Qat 5: çox zəif gren (3–5%, toxumu kadr nömrəsi) və yumşaq vinyet. */
export const GrenVinyet: React.FC<{f: number; gren?: number; vinyet?: number}> = ({f, gren = 0.04, vinyet = 0.22}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: gren, mixBlendMode: 'multiply'}}>
      <filter id="gren">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 997} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#gren)" />
    </svg>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 85% 70% at 50% 45%, transparent 55%, rgba(10,25,20,${vinyet}) 100%)`}} />
  </AbsoluteFill>
);

/**
 * Altyazı (səsin transkripti, WRITE sayılmır): top 1150, x 192–888, 56 px 800,
 * sətirdə ≤16 simvol, 1–3 söz. Deyilən söz yaşıl vurğulu.
 */
export const Altyazi: React.FC<{t: number; K: Kelime[]; gizli?: number[]; reng?: string; vurgu?: string}> = ({t, K, gizli = [], reng = BREND.ink, vurgu = BREND.lime}) => {
  const aktiv = K.filter((k) => k.s - 0.04 <= t).pop();
  if (!aktiv || gizli.includes(aktiv.c)) return null;
  const setir = K.filter((k) => k.c === aktiv.c);
  if (t > setir[setir.length - 1].e + 0.35) return null;
  // Sətri ≤16 simvol və ≤3 sözlük parçalara böl
  const parcalar: Kelime[][] = [];
  for (const k of setir) {
    const son = parcalar[parcalar.length - 1];
    const uzunluq = son ? son.map((x) => x.w).join(' ').length + 1 + k.w.length : Infinity;
    if (!son || son.length >= 3 || uzunluq > ALTYAZI.maxSimvol) parcalar.push([k]);
    else son.push(k);
  }
  const parca = parcalar.find((p) => p.includes(aktiv))!;
  return (
    <div style={{position: 'absolute', top: ALTYAZI.top, left: ALTYAZI.left, width: ALTYAZI.width, textAlign: 'center', fontFamily: FONT.sans, fontWeight: 700, fontSize: ALTYAZI.fontSize, lineHeight: 1.15, color: reng}}>
      {parca.map((k, i) => (
        <span key={i} style={{padding: '0 8px', borderRadius: 10, background: k === aktiv ? vurgu : 'transparent'}}>
          {k.w}
          {i < parca.length - 1 ? ' ' : ''}
        </span>
      ))}
    </div>
  );
};

/** Yalnız QA kadrlarında (kadr.mjs --zona / --hookpano): təhlükəsiz zona xətləri. Render-də görünmür. */
export const ZonaXetleri: React.FC = () =>
  getInputProps().zona ? (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <rect x={0} y={0} width={1080} height={ZONA.ust} fill="rgba(255,0,80,.18)" />
      <rect x={0} y={ZONA.alt} width={1080} height={1920 - ZONA.alt} fill="rgba(255,0,80,.18)" />
      <rect x={0} y={ZONA.ust} width={ZONA.sol} height={ZONA.alt - ZONA.ust} fill="rgba(255,0,80,.18)" />
      <rect x={ZONA.sag} y={ZONA.ust} width={1080 - ZONA.sag} height={ZONA.alt - ZONA.ust} fill="rgba(255,0,80,.18)" />
      <line x1={ZONA.merkezSol} x2={ZONA.merkezSol} y1={ZONA.ust} y2={ZONA.alt} stroke="rgba(255,0,80,.6)" strokeWidth={3} strokeDasharray="12 10" />
    </svg>
  ) : null;
