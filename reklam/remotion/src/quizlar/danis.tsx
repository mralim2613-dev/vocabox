// "Hansı şəkildən danışıram?" mühərriki. İstinad videonun ssenarisi: iki oxşar şəkil (A, B),
// səs birini ingiliscə ətraflı təsvir edir ("In the picture, I can see..."), cavab videoda AÇILMIR —
// izləyici şərhdə yazır. Sətirlər: 0..n-1 təsvir · n "A, yoxsa B?" · n+1 "Cavabını şərhlərdə yaz." · n+2 çağırış.
import React from 'react';
import {AbsoluteFill, Audio, Composition, getInputProps, staticFile, useCurrentFrame} from 'remotion';
import {FONT, useFontlar} from '../ortak/fontlar';
import {DOLLY, FPS, Kelime, u, zamanYarat} from '../ortak/zaman';
import {Desen, H, Hərf, P, Sahne, W} from './motor';

export type DanisCfg = {ses: string; veri: Kelime[]; sahne: Sahne};
const PANEL = {A: {x: 70, y: 320}, B: {x: 70, y: 900}};
const BASLIQ = 'Hansı şəkildən danışıram?';

export const danisYarat = (cfg: DanisCfg) => {
  const K = cfg.veri;
  const {an, son, satirMetni, aktivSatir, sure} = zamanYarat(K);
  const n = Math.max(...K.map((k) => k.c)) - 2; // təsvir cümlələrinin sayı
  const sual = n, serh = n + 1, cagiris = n + 2;
  const geriSay = [0, 1, 2].map((i) => son(sual) + 0.45 + i);

  const Panel: React.FC<{ad: Hərf; t: number}> = ({ad, t}) => {
    const {x, y} = PANEL[ad];
    const giris = u(t, ad === 'B' ? 0.3 : 0.05, 1.2, DOLLY);
    const q = 1 - giris, dx = 2 + 22 * q, dy = -1 - 14 * q;
    // "A, yoxsa B?": hərflər növbə ilə yanır
    const yan = (ad === 'A' ? t >= an(sual, 0) - 0.05 && t < an(sual, 1) : t >= an(sual, 2) - 0.05 && t < geriSay[0]) || (t >= son(serh) + 0.2 && Math.floor((t - son(serh)) * 1.2) % 2 === (ad === 'A' ? 0 : 1));
    const {c, m} = cfg.sahne(ad, t);
    return (
      <g transform={`translate(${x} ${y})`}>
        <Desen v={ad} />
        <g clipPath={`url(#kesik${ad})`}>
          <rect width={W} height={H} fill={P.kagiz} />
          <g transform={`translate(${dx} ${dy})`} style={{mixBlendMode: 'multiply'}} fill={P.cehrayi}>{c}</g>
          <g>{m}</g>
        </g>
        <rect x={0} y={0} width={W} height={H} fill="none" stroke={yan ? P.cehrayi : P.mavi} strokeWidth={yan ? 14 : 6} />
        <rect x={0} y={0} width={128} height={128} fill={yan ? P.cehrayi : P.mavi} />
        <text x={64} y={104} textAnchor="middle" fontFamily={FONT.serif} fontWeight={900} fontSize={110} fill={P.kagiz}>{ad}</text>
      </g>
    );
  };

  const GeriSay: React.FC<{t: number}> = ({t}) => {
    const i = geriSay.findIndex((s) => t >= s && t < s + 1);
    if (i < 0) return null;
    const p = t - geriSay[i], r = 92, L = 2 * Math.PI * r;
    return (
      <g transform="translate(540 880)">
        <circle r={112} fill={P.kagiz} stroke={P.mavi} strokeWidth={6} />
        <circle r={r} fill="none" stroke={P.cehrayi} strokeWidth={14} strokeDasharray={L} strokeDashoffset={L * p} transform="rotate(-90)" />
        <text y={52} textAnchor="middle" fontFamily={FONT.serif} fontWeight={900} fontSize={150} fill={P.mavi}>{3 - i}</text>
      </g>
    );
  };

  // Təsvirin gedişi: hər cümlə bir seqment (başlığın altında)
  const Gedis: React.FC<{t: number}> = ({t}) => {
    const en = 940, ara = 10, w = (en - ara * (n - 1)) / n;
    return (
      <div style={{position: 'absolute', left: 70, top: 262, width: en, height: 12, display: 'flex', gap: ara}}>
        {Array.from({length: n}, (_, i) => {
          const p = u(t, an(i, 0), son(i) - an(i, 0), (x) => x);
          return (
            <div key={i} style={{width: w, height: 12, border: `3px solid ${P.mavi}`, boxSizing: 'border-box', position: 'relative'}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${p * 100}%`, background: P.cehrayi}} />
            </div>
          );
        })}
      </div>
    );
  };

  const Altyazi: React.FC<{t: number}> = ({t}) => {
    const c = aktivSatir(t);
    if (c === undefined || c === serh) return null;
    const ing = c < n;
    return (
      <div lang={ing ? 'en' : 'az'} style={{position: 'absolute', left: 70, right: 70, top: 1474, fontFamily: ing ? FONT.mono : FONT.sans, fontWeight: 600, fontSize: ing ? 40 : 46, lineHeight: 1.25, color: P.mavi}}>
        {satirMetni(c)}
      </div>
    );
  };

  const Video: React.FC = () => {
    useFontlar();
    const t = useCurrentFrame() / FPS;
    const serhOp = u(t, an(serh, 0) - 0.1, 0.3);
    const sonOp = u(t, an(cagiris, 0), 0.4);
    return (
      <AbsoluteFill style={{background: P.kagiz}}>
        {!getInputProps().sessiz && <Audio src={staticFile(cfg.ses)} />}
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <Panel ad="A" t={t} />
          <Panel ad="B" t={t} />
          <GeriSay t={t} />
        </svg>
        {sonOp < 1 && (
          <div lang="az" style={{position: 'absolute', left: 70, right: 70, top: 86, fontFamily: FONT.serif, fontWeight: 900, fontSize: 80, lineHeight: 1.02, color: P.mavi, opacity: 1 - sonOp}}>
            {serhOp > 0 ? <span style={{color: P.cehrayi, mixBlendMode: 'multiply'}}>Cavabını şərhlərdə yaz</span> : BASLIQ}
          </div>
        )}
        {serhOp === 0 && <Gedis t={t} />}
        {sonOp > 0 && (
          <div style={{position: 'absolute', left: 70, right: 70, top: 80, opacity: sonOp}}>
            <div style={{fontFamily: FONT.serif, fontWeight: 900, fontSize: 104, lineHeight: 1.05, color: P.cehrayi, mixBlendMode: 'multiply'}}>Vocabox</div>
            <div lang="az" style={{fontFamily: FONT.sans, fontWeight: 600, fontSize: 36, marginTop: 12, color: P.mavi}}>Hazır ingilis dəstləri · Leitner qutuları ilə təkrar</div>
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
  const Root: React.FC = () => <Composition id="Video" component={Video} durationInFrames={sure(1.4)} fps={FPS} width={1080} height={1920} />;
  return Root;
};
