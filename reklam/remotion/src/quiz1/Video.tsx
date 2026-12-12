// Quiz 1 — "Təsvir hansı şəklə aiddir?" (dinlə və seç formatı)
// İki demək olar eyni otaq (A və B). Yeganə fərq: pişik stulun ÜSTÜNDƏ (A) / ALTINDA (B).
// Səs ingiliscə təsvir edir, sual verir, geri sayım (səsdə 2 san. əlavə sükut), cavab, söz izahı.
// Stil: risoqraf çap — kağız + iki boya (mavi, flüoresan çəhrayı), çəhrayı qat "multiply" ilə,
// girişdə çap qatları bir-birinə oturur (misregistration). İmza: "under" sözü xəttin altına düşür.
import React from 'react';
import {AbsoluteFill, Audio, Composition, getInputProps, staticFile, useCurrentFrame} from 'remotion';
import veri from '../../public/quiz1/kelimeler.json';
import {FONT, useFontlar} from '../ortak/fontlar';
import {DOLLY, FPS, KALEM, Kelime, TERK, kamera, karis, u, zamanYarat} from '../ortak/zaman';

const SES = 'quiz1/ses.mp3';
const K = veri as Kelime[];
const {an, satirMetni, aktivSatir, sure} = zamanYarat(K);

// Palitra: risoqraf boyaları (Medium Blue + Fluorescent Pink) və çap kağızı
const P = {kagiz: '#f2ead8', mavi: '#2c47a6', cehrayi: '#ff5c8a'};
const W = 940, H = 540; // bir şəklin daxili ölçüsü
const PANEL = {A: {x: 70, y: 300}, B: {x: 70, y: 890}};
const GERI_SAY = [13.9, 14.9, 15.9]; // səsdəki sükut (13.36–17.28) içində 3-2-1

const MAVI_X = {fill: 'none', stroke: P.mavi, strokeWidth: 6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

// --- Otaq: iki çap qatı. "alt" = pişik stulun altında. ---
const Otaq: React.FC<{alt: boolean; t: number; giris: number}> = ({alt, t, giris}) => {
  const qayma = 1 - giris; // çəhrayı qat girişdə sürüşük, sonra yerinə oturur (2 px qalıq)
  const dx = 2 + 22 * qayma, dy = -1 - 14 * qayma;
  const quyruq = Math.sin(t * 2.2) * 6; // pişik tam donmur
  const nefes = Math.sin(t * 1.6) * 1.5;
  return (
    <g>
      <defs>
        <pattern id={`noqte${alt}`} width={12} height={12} patternUnits="userSpaceOnUse">
          <circle cx={6} cy={6} r={2.4} fill={P.mavi} />
        </pattern>
        <pattern id={`xett${alt}`} width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
          <rect width={16} height={5} fill={P.mavi} />
        </pattern>
        <clipPath id={`kesik${alt}`}><rect width={W} height={H} /></clipPath>
      </defs>
      <g clipPath={`url(#kesik${alt})`}>
        <rect width={W} height={H} fill={P.kagiz} />
        {/* ÇƏHRAYI QAT */}
        <g transform={`translate(${dx} ${dy})`} style={{mixBlendMode: 'multiply'}} fill={P.cehrayi}>
          <path d="M 236 66 C 250 120 226 180 246 274 L 262 274 L 262 66 Z" /> {/* pərdə */}
          <circle cx={500} cy={122} r={18} /> {/* şəkildəki günəş */}
          <rect x={298} y={350} width={124} height={12} rx={6} /> {/* yastıq */}
          <circle cx={590} cy={272} r={24} />
          <circle cx={650} cy={272} r={24} />
          <path d="M 846 420 L 904 420 L 896 480 L 854 480 Z" /> {/* dibçək */}
          <rect x={0} y={480} width={W} height={H - 480} opacity={0.35} />
          {alt ? (
            <ellipse cx={355} cy={452 + nefes * 0.5} rx={52} ry={21} />
          ) : (
            <ellipse cx={362} cy={318 + nefes} rx={38} ry={42} />
          )}
        </g>
        {/* MAVİ QAT */}
        <g>
          {/* pəncərə: açıq, qanadlar bayıra */}
          <rect x={64} y={64} width={202} height={212} fill={`url(#noqte${alt})`} opacity={0.45} />
          <path d="M 110 150 q 20 -28 48 -10 q 22 -20 44 4 q 24 2 16 22 l -112 0 q -16 -6 4 -16 Z" fill={P.kagiz} />
          <rect x={60} y={60} width={210} height={220} {...MAVI_X} strokeWidth={8} />
          <path d="M 60 62 L 22 40 L 22 300 L 60 278 Z M 41 52 L 41 289" {...MAVI_X} fill={P.kagiz} />
          <path d="M 270 62 L 308 40 L 308 300 L 270 278 Z M 289 52 L 289 289" {...MAVI_X} fill={P.kagiz} />
          <rect x={30} y={280} width={270} height={12} fill={P.mavi} />
          {/* divardakı şəkil */}
          <rect x={430} y={88} width={130} height={96} {...MAVI_X} />
          <path d="M 438 176 L 476 128 L 500 154 L 520 136 L 552 176" {...MAVI_X} strokeWidth={5} />
          {/* stol */}
          <rect x={470} y={296} width={350} height={16} fill={P.mavi} />
          <path d="M 492 312 L 492 480 M 798 312 L 798 480" {...MAVI_X} strokeWidth={12} />
          {[590, 650].map((x) => (
            <g key={x}>
              <circle cx={x} cy={272} r={24} {...MAVI_X} strokeWidth={5} />
              <path d={`M ${x} 250 L ${x + 3} 238 M ${x + 3} 242 q 12 -10 20 -2 q -10 8 -20 2`} {...MAVI_X} strokeWidth={4} />
            </g>
          ))}
          {/* stul */}
          <path d="M 306 204 L 306 368 M 296 204 L 318 204" {...MAVI_X} strokeWidth={12} />
          <rect x={296} y={362} width={128} height={12} fill={P.mavi} />
          <path d="M 306 374 L 306 480 M 414 374 L 414 480" {...MAVI_X} strokeWidth={10} />
          {/* bitki */}
          <path d="M 875 420 q -30 -50 -10 -100 M 875 420 q 10 -60 40 -90 M 875 420 q -40 -20 -60 -60 M 875 420 q 30 -20 50 -40" {...MAVI_X} strokeWidth={5} />
          <path d="M 846 420 L 904 420 L 896 480 L 854 480 Z" {...MAVI_X} strokeWidth={5} />
          {/* döşəmə */}
          <rect x={0} y={480} width={W} height={8} fill={P.mavi} />
          <rect x={0} y={488} width={W} height={H - 488} fill={`url(#xett${alt})`} opacity={0.5} />
          {/* pişik */}
          {alt ? (
            <g>
              <ellipse cx={355} cy={452 + nefes * 0.5} rx={52} ry={21} {...MAVI_X} strokeWidth={5} />
              <circle cx={410} cy={446} r={22} fill={P.kagiz} {...{stroke: P.mavi, strokeWidth: 5}} />
              <path d="M 394 432 L 392 410 L 408 425 M 418 425 L 430 408 L 430 432" {...MAVI_X} strokeWidth={5} fill={P.kagiz} />
              <path d="M 398 448 q 6 5 12 0 M 414 448 q 6 5 12 0" {...MAVI_X} strokeWidth={3.5} />
              <path d={`M 304 456 q -30 ${10 + quyruq * 0.3} -10 26 q 24 10 56 2`} {...MAVI_X} strokeWidth={6} />
              <text x={440} y={420} fontFamily={FONT.serif} fontWeight={700} fontSize={26} fill={P.mavi}>z</text>
            </g>
          ) : (
            <g>
              <ellipse cx={362} cy={318 + nefes} rx={38} ry={42} {...MAVI_X} strokeWidth={5} />
              <circle cx={372} cy={262} r={28} fill={P.kagiz} {...{stroke: P.mavi, strokeWidth: 5}} />
              <path d="M 352 246 L 352 220 L 370 236 M 376 236 L 394 220 L 394 248" {...MAVI_X} strokeWidth={5} fill={P.kagiz} />
              <circle cx={362} cy={262} r={4} fill={P.mavi} />
              <circle cx={384} cy={262} r={4} fill={P.mavi} />
              <path d="M 368 274 q 4 4 8 0" {...MAVI_X} strokeWidth={3} />
              <path d={`M 330 344 q -28 10 -20 ${44 + quyruq} q 4 14 -8 22`} {...MAVI_X} strokeWidth={6} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

// Əl ilə çəkilmiş dairə (qələm əyrisi ilə açılır)
const Dairə: React.FC<{cx: number; cy: number; rx: number; ry: number; p: number; op: number}> = ({cx, cy, rx, ry, p, op}) => {
  const L = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2) * 1.08;
  const d = `M ${cx + rx} ${cy - 6} A ${rx} ${ry} 0 1 1 ${cx + rx - 4} ${cy - ry * 0.3} L ${cx + rx * 0.92} ${cy - ry * 0.55}`;
  return <path d={d} fill="none" stroke={P.cehrayi} strokeWidth={7} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} opacity={op} style={{mixBlendMode: 'multiply'}} />;
};

const Panel: React.FC<{ad: 'A' | 'B'; t: number}> = ({ad, t}) => {
  const alt = ad === 'B';
  const {x, y} = PANEL[ad];
  const giris = u(t, alt ? 0.35 : 0.1, 1.3, DOLLY);
  const cavab = an(6, 1) - 0.05; // "B!"
  const sonuk = !alt ? u(t, cavab, 0.5) : 0;
  const isarelerOp = 1 - u(t, an(5, 0) - 0.3, 0.4); // təsvir bitəndə dairələr çəkilir
  const qalin = alt && t >= cavab;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g opacity={1 - 0.72 * sonuk}>
        <Otaq alt={alt} t={t} giris={giris} />
        <Dairə cx={620} cy={272} rx={92} ry={50} p={u(t, an(2, 3) - 0.05, 0.6, KALEM)} op={isarelerOp} />
        <Dairə cx={165} cy={170} rx={170} ry={150} p={u(t, an(3, 1) - 0.05, 0.7, KALEM)} op={isarelerOp} />
        <Dairə cx={362} cy={350} rx={96} ry={160} p={u(t, an(4, 2) - 0.05, 0.7, KALEM)} op={isarelerOp} />
      </g>
      <rect x={0} y={0} width={W} height={H} fill="none" stroke={qalin ? P.cehrayi : P.mavi} strokeWidth={qalin ? 18 : 6} />
      {/* hərf: şəklin "nömrəsi" */}
      <g opacity={1 - 0.6 * sonuk}>
        <rect x={W - 128} y={0} width={128} height={128} fill={qalin ? P.cehrayi : P.mavi} />
        <text x={W - 64} y={104} textAnchor="middle" fontFamily={FONT.serif} fontWeight={900} fontSize={110} fill={P.kagiz}>{ad}</text>
      </g>
      {/* cavabdan sonra: etiketlər "on" / "under" */}
      {t >= cavab + 0.35 && (
        <g opacity={u(t, cavab + 0.35, 0.3)}>
          {alt ? (
            <>
              <path d="M 520 452 L 446 452 M 462 440 L 446 452 L 462 464" {...MAVI_X} strokeWidth={5} />
              <text x={530} y={468} fontFamily={FONT.el} fontWeight={700} fontSize={58} fill={P.mavi}>under</text>
            </>
          ) : (
            <>
              <path d="M 520 236 L 410 260 M 428 246 L 410 260 L 430 268" {...MAVI_X} strokeWidth={5} />
              <text x={530} y={244} fontFamily={FONT.el} fontWeight={700} fontSize={58} fill={P.mavi}>on</text>
            </>
          )}
        </g>
      )}
    </g>
  );
};

// Geri sayım stikeri (iki şəklin arasında). Rəqəmlər easing-siz dəyişir, halqa saniyə ilə boşalır.
const GeriSay: React.FC<{t: number}> = ({t}) => {
  const i = GERI_SAY.findIndex((s) => t >= s && t < s + 1);
  if (i < 0) return null;
  const p = t - GERI_SAY[i];
  const r = 92, L = 2 * Math.PI * r;
  return (
    <g transform="translate(540 860)">
      <circle r={112} fill={P.kagiz} stroke={P.mavi} strokeWidth={6} />
      <circle r={r} fill="none" stroke={P.cehrayi} strokeWidth={14} strokeDasharray={L} strokeDashoffset={L * p} transform="rotate(-90)" />
      <text y={52} textAnchor="middle" fontFamily={FONT.serif} fontWeight={900} fontSize={150} fill={P.mavi}>{3 - i}</text>
    </g>
  );
};

// Səs altyazısı: cümlə bloku, sola yaslı. İngilis təsviri mono şriftlə (dinləmə transkripti kimi).
const Altyazi: React.FC<{t: number; gizli: number[]}> = ({t, gizli}) => {
  const c = aktivSatir(t);
  if (c === undefined || gizli.includes(c)) return null;
  const ing = c >= 2 && c <= 4;
  return (
    <div lang={ing ? 'en' : 'az'} style={{position: 'absolute', left: 70, right: 70, top: 1478, fontFamily: ing ? FONT.mono : FONT.sans, fontWeight: 600, fontSize: ing ? 44 : 46, lineHeight: 1.22, color: P.mavi}}>
      {satirMetni(c)}
    </div>
  );
};

const Video: React.FC = () => {
  useFontlar();
  const f = useCurrentFrame();
  const t = f / FPS;
  const zoomT = an(7, 0) - 0.35, geriT = an(9, 0) - 0.25;
  const kam = kamera(t, [
    {t: zoomT, d: 1.1, S: 2.1, fx: PANEL.B.x + 425, fy: PANEL.B.y + 420, sx: 540, sy: 1130},
    {t: geriT, d: 1.2, S: 1, fx: 540, fy: 960, sx: 540, sy: 960},
  ]);
  const basliqOp = 1 - u(t, zoomT, 0.4); // yaxın planda başlıq çəkilir
  const basliq = t < an(1, 0) - 0.05 ? satirMetni(0) : satirMetni(1);

  // İmza: "under" xəttin üstündə görünür, tire anında xəttin altına düşür (sürətlənərək, sərt dayanma)
  const lent = u(t, an(7, 0) - 0.2, 0.35) * (1 - u(t, geriT, 0.4));
  const dus = u(t, an(7, 1) - 0.08, 0.32, TERK);
  const XETT = 250;

  const son9 = u(t, an(9, 0), 0.5);
  return (
    <AbsoluteFill style={{background: P.kagiz}}>
      {!getInputProps().sessiz && <Audio src={staticFile(SES)} />}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={kam}>
          <Panel ad="A" t={t} />
          <Panel ad="B" t={t} />
        </g>
        <GeriSay t={t} />
      </svg>

      {/* başlıq: 1-ci cümlə böyük, sonra sual başlıqda qalır */}
      {basliqOp > 0 && t < geriT && (
        <div lang="az" style={{position: 'absolute', left: 70, right: 70, top: 92, fontFamily: FONT.serif, fontWeight: 900, fontSize: t < an(1, 0) - 0.05 ? 96 : 74, lineHeight: 1.02, color: P.mavi, opacity: basliqOp}}>
          {basliq}
        </div>
      )}

      {/* imza: under → altında */}
      {lent > 0 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 660, background: P.kagiz, opacity: lent, borderBottom: `6px solid ${P.mavi}`}}>
          <div style={{position: 'absolute', left: 70, right: 70, top: XETT, height: 12, background: P.mavi}} />
          <div lang="en" style={{position: 'absolute', left: 92, top: karis(XETT - 168, XETT + 30, dus), fontFamily: FONT.serif, fontWeight: 900, fontSize: 180, lineHeight: 1, color: P.cehrayi, mixBlendMode: 'multiply'}}>
            under
          </div>
          {t >= an(7, 2) - 0.05 && (
            <div lang="az" style={{position: 'absolute', left: 100, top: XETT + 200, fontFamily: FONT.el, fontWeight: 700, fontSize: 96, color: P.mavi, opacity: u(t, an(7, 2) - 0.05, 0.25)}}>
              altında
            </div>
          )}
        </div>
      )}

      {/* sonluq: başlıq zonasında marka, ikinci funksiya bir sətir */}
      {son9 > 0 && (
        <div style={{position: 'absolute', left: 70, right: 70, top: 70, opacity: son9}}>
          <div style={{fontFamily: FONT.serif, fontWeight: 900, fontSize: 104, lineHeight: 1, color: P.cehrayi, mixBlendMode: 'multiply'}}>Vocabox</div>
          <div lang="az" style={{fontFamily: FONT.sans, fontWeight: 600, fontSize: 36, marginTop: 14, color: P.mavi}}>Hazır ingilis dəstləri · Leitner qutuları ilə təkrar</div>
        </div>
      )}

      <Altyazi t={t} gizli={[0, 1, 7]} />

      {/* kağız dənəsi */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: 0.22}}>
        <filter id="den"><feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={7} /><feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.5  0 0 0 0 0.42  0 0 0 0.9 0" /></filter>
        <rect width={1080} height={1920} filter="url(#den)" />
      </svg>
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => <Composition id="Video" component={Video} durationInFrames={sure()} fps={FPS} width={1080} height={1920} />;
