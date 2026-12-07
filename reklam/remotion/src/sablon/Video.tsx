// ŞABLON — yeni skript üçün bu qovluğu kopyala: src/sablon → src/skriptN, sonra aşağıdakı
// VERI və SES yollarını public/skriptN-ə yönəlt. Bu fayl quruluşu göstərir; görünüşü stil kartına
// görə sıfırdan qur (skript1/skript5-in görünüşünü təkrarlama).
//
// Qaydalar (tam: reklam/sistem/HOOK_SISTEMI.md — hook barədə üstün qayda):
// - Görüntü yalnız kadr nömrəsinin funksiyasıdır (CSS transition, setTimeout, Date.now, toxumsuz Math.random yox).
// - Səhnələr ayrıdır: SAHNELER cədvəli (kadr aralıqları). Hook hookH1/hookH2/hookH3 kimi ayrıca funksiyadır;
//   `--hook H2` input prop-u ilə seçilir. 1-ci saniyəni dəyişmək 15-ci saniyəni sındırmır.
// - Kadr 0 = üz qabığı: hook başlığı (WRITE, ≤10 söz, ≥56 px) 0-cı kadrda artıq tam oxunur.
// - İlk görünən hərəkət 3–12-ci kadrda; HIT → HOLD (15–20 kadr, yalnız idle) → BUILD (1,0–3,0 s).
// - Girişlər spring (gir/gorun), çıxışlar ~11 kadr. Tək opacity fade və xətti giriş yoxdur.
// - 5 qat: Fon → struktur → kinetik başlıq → Ton (pivot) → GrenVinyet. Altyazı ayrıca qatdır.
// - Vacib hər şey x 96–888, y 288–1248 qutusunda. Kadrda texniki yazı (kadr, BPM, hook, səhnə…) YOXDUR.
// - Anlar söz vaxtlarından: an(sətir, söz). Şriftlər yalnız FONT-dan.
// - <Audio> render zamanı söndürülür (sessiz prop), səs render.mjs ilə ffmpeg-lə birləşdirilir.
import React from 'react';
import {AbsoluteFill, Audio, Composition, getInputProps, staticFile, useCurrentFrame} from 'remotion';
import veri from '../../public/sablon/kelimeler.json'; // VERI: public/skriptN/kelimeler.json
import {FONT, useFontlar} from '../ortak/fontlar';
import {FontTesti} from '../ortak/FontTesti';
import {BREND, HookAd, Sahne, ZONA, gir, gorun, hookSec, kadr, kenBurns, nefes, sahneSec, yay} from '../ortak/hook';
import {Altyazi, Fon, GrenVinyet, Ton, ZonaXetleri} from '../ortak/Qatlar';
import {FPS, Kelime, zamanYarat} from '../ortak/zaman';

const SES = 'sablon/ses.mp3'; // SES: skriptN/ses.mp3
const K = veri as Kelime[];
const {an, sure} = zamanYarat(K);
const N = sure();
const P = {...BREND}; // Palitranı stil kartındakı mənbədən türət

type Ctx = {hook: HookAd};
const HOOK_SON = 90; // hook 0–3 s
const PIVOT = 60; // H2: işıq dönüşü 2,0 s-də (1,8–2,2 s aralığı)

// Hook başlığı (WRITE): 0-cı kadrda hazırdır, giriş animasiyası yoxdur. Gövdə başlayanda sürətlə çıxır.
const Basliq: React.FC<{f: number; children: React.ReactNode; top?: number}> = ({f, children, top = 330}) => (
  <div style={{position: 'absolute', top, left: ZONA.sol, width: ZONA.en, fontFamily: FONT.dar, fontWeight: 800, fontSize: 104, lineHeight: 0.98, color: P.ink, transformOrigin: 'left top', ...gorun(f, -99, HOOK_SON - 6, 'energetic')}}>
    {children}
  </div>
);

// ── HOOK 0–3 s ──────────────────────────────────────────────────────────────
// Storyboard: reklam/skriptN/sahne_plani.md → "Hook 0–3 s" bloku (H1/H2/H3 hər biri üçün).

// H1 · Maraq boşluğu → transform. WRITE "Bu söz nə demək idi?" · SHOW: söz karta çevrilir.
const hookH1 = (f: number) => {
  const hit = yay(f, 4, 'playful'); // HIT: sözün altından marker çəkilir
  const kart = yay(f, 36, 'crisp'); // BUILD: söz kartın üzünə keçir
  return (
    <>
      <Basliq f={f}>Bu söz nə<br />demək idi?</Basliq>
      <div style={{position: 'absolute', top: 700, left: ZONA.sol, width: ZONA.en, textAlign: 'center', transform: `scale(${nefes(f)})`}}>
        <div style={{display: 'inline-block', position: 'relative', fontFamily: FONT.serif2, fontSize: 72, color: P.ink, padding: '28px 48px', borderRadius: 24, background: `rgba(255,255,255,${kart})`, boxShadow: `0 ${24 * kart}px ${60 * kart}px rgba(23,47,41,${0.18 * kart})`, transform: `translateY(${-60 * kart}px) rotate(${-3 * kart}deg)`}}>
          <div style={{position: 'absolute', left: 40, right: 40, bottom: 26, height: 18, borderRadius: 9, background: P.lime, transformOrigin: 'left', transform: `scaleX(${hit})`}} />
          <span style={{position: 'relative'}}>inevitable</span>
        </div>
        <div style={{marginTop: 20, fontFamily: FONT.sans, fontWeight: 600, fontSize: 48, color: P.ink, ...gir(f, 46, 'crisp', {dy: 30})}}>qaçılmaz</div>
      </div>
    </>
  );
};

// H2 · Paradoks + işıq dönüşü. WRITE "Üç dəfə eşitdin. Yenə bilmirsən." · pivotda problem tonu → brend tonu.
const hookH2 = (f: number) => {
  const hit = yay(f, 6, 'energetic'); // HIT: üçüncü dairə vurulur
  return (
    <>
      <Basliq f={f}>Üç dəfə eşitdin.<br /><span style={{color: f < PIVOT ? P.qirmizi : P.ink}}>Yenə bilmirsən.</span></Basliq>
      <div style={{position: 'absolute', top: 760, left: ZONA.sol, width: ZONA.en, display: 'flex', justifyContent: 'center', gap: 28}}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{width: 150, height: 150, borderRadius: 75, border: `8px solid ${P.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.dar, fontWeight: 800, fontSize: 80, color: P.ink, transform: `scale(${(i === 2 ? 0.6 + 0.4 * hit : 1) * nefes(f + i * 20)})`}}>
            {i + 1}
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', top: 980, left: ZONA.merkezSol, width: ZONA.merkezEn, textAlign: 'center', fontFamily: FONT.sans, fontWeight: 700, fontSize: 56, color: P.ink, ...gir(f, PIVOT + 2, 'energetic')}}>
        Problem söz deyil.
      </div>
    </>
  );
};

// H3 · Qapalı qayda. WRITE "Bildin → irəli. Səhv → geri." · kart qutular arasında hərəkət edir (Q1: yalnız bir qutu geri).
const hookH3 = (f: number) => {
  const ireli = yay(f, 8, 'crisp'); // HIT: kart 1-dən 2-yə
  const geri = yay(f, 48, 'crisp'); // BUILD: səhv → bir qutu geri
  return (
    <>
      <Basliq f={f}>Bildin → irəli.<br />Səhv → geri.</Basliq>
      <div style={{position: 'absolute', top: 760, left: 0, width: 1080, height: 320}}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{position: 'absolute', left: ZONA.sol + 40 + i * 260, top: 100, width: 200, height: 200, borderRadius: 28, border: `6px solid ${P.ink}`, background: 'rgba(255,255,255,.7)', fontFamily: FONT.dar, fontWeight: 700, fontSize: 52, color: P.ink, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 12, boxSizing: 'border-box'}}>
            {i + 1}
          </div>
        ))}
        <div style={{position: 'absolute', left: ZONA.sol + 60 + 260 * (ireli - geri), top: 40, width: 160, height: 110, borderRadius: 16, background: geri > 0.05 ? P.qirmizi : P.lime, border: `5px solid ${P.ink}`, transform: `rotate(${4 * Math.sin(f / 12)}deg)`}} />
      </div>
    </>
  );
};

const HOOKLAR: Record<HookAd, (f: number) => React.ReactNode> = {H1: hookH1, H2: hookH2, H3: hookH3};

// ── Gövdə (hər üç hook versiyasında eynidir) ────────────────────────────────
// Nümunə: hər yeni cümlədə kartda yeni element (hər 2–4 s-də sıfırlama), kart nəfəs alır, kamera Ken Burns.
const SETIRLER = [...new Set(K.map((k) => k.c))];
const govde = (f: number) => {
  const bas = HOOK_SON - 6;
  const anlar = SETIRLER.map((c) => Math.max(6, kadr(an(c, 0)) - bas)); // anlar söz vaxtlarından; yerli kadra çevrilir
  const indi = anlar.filter((a) => a <= f).length; // neçə cümlə başlayıb
  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${kenBurns(f, 0, N - HOOK_SON) * nefes(f)})`, transformOrigin: '50% 45%'}}>
      <div style={{position: 'absolute', top: 520, left: ZONA.sol + 96, width: ZONA.en - 192, height: 560, borderRadius: 40, background: '#fff', boxShadow: '0 30px 80px rgba(23,47,41,.18)', overflow: 'hidden', ...gir(f, 0, 'crisp')}}>
        {anlar.map((a, i) =>
          i < indi - 5 || a > f ? null : (
            <div key={i} style={{position: 'absolute', left: 56, top: 56 + ((i % 5) * 92), height: 40, width: `${40 + ((i * 37) % 45)}%`, borderRadius: 20, background: i === indi - 1 ? P.lime : P.xett, ...gir(f, a, 'energetic', {dy: 24})}} />
          ),
        )}
      </div>
    </div>
  );
};

const SAHNELER: Sahne<Ctx>[] = [
  {ad: 'hook', bas: 0, son: HOOK_SON, render: (f, p) => HOOKLAR[p.hook](f)},
  {ad: 'govde', bas: HOOK_SON - 6, son: N, render: (f) => govde(f)},
];

const Video: React.FC = () => {
  useFontlar();
  const f = useCurrentFrame();
  const t = f / FPS;
  const hook = hookSec();
  return (
    <AbsoluteFill>
      {!getInputProps().sessiz && <Audio src={staticFile(SES)} />}
      <Fon f={f} />
      {sahneSec(f, SAHNELER, {hook}).map((s) => (
        <AbsoluteFill key={s.ad}>{s.el}</AbsoluteFill>
      ))}
      {hook === 'H2' && <Ton f={f} fPivot={PIVOT} />}
      <Altyazi t={t} K={K} />
      <GrenVinyet f={f} />
      <ZonaXetleri />
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (
  <>
    <Composition id="Video" component={Video} durationInFrames={N} fps={FPS} width={1080} height={1920} />
    <Composition id="FontTesti" component={FontTesti} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
