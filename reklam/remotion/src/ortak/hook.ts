// Hook sistemi (reklam/sistem/HOOK_SISTEMI.md) üçün ortaq köməkçilər.
// Hamısı kadr nömrəsinin saf funksiyasıdır: CSS transition, setTimeout, Date.now, toxumsuz Math.random YOXDUR.
//
//   SPRING, yay()         — spring presetləri: crisp / energetic / playful (bölmə 7)
//   gir(), cix(), gorun() — mürəkkəb giriş (opacity + translateY + scale + blur), sürətli çıxış (bölmə 6–7)
//   ZONA, ALTYAZI         — 9:16 təhlükəsiz zona və altyazı ölçüləri (bölmə 9)
//   kenBurns(), nefes()   — idle hərəkət: heç bir kadr 2 s-dən çox sabit qalmır (bölmə 6)
//   mulberry32()          — toxumlu təsadüf
//   sahneSec(), hookSec() — SCENES cədvəli və H1/H2/H3 seçimi (bölmə 8)
//
// Bu fayldakı adlar (preset, kadr, zona) yalnız kodda qalır: kadrda heç vaxt yazılmır (bölmə 2).
import type {CSSProperties} from 'react';
import {getInputProps, interpolate, spring} from 'remotion';
import {FPS} from './zaman';

// ── Brend (Vocabox tətbiqindəki CSS dəyişənləri) ─────────────────────────────
export const BREND = {
  ink: '#172f29', // --ink: əsas tünd yaşıl (mətn, tünd fon)
  lime: '#d8ed9b', // --lime: vurğu
  zemin: '#f5f4ef', // --bg
  acig: '#e4f2d7', // açıq yaşıl (fon qradiyentinin mərkəzi)
  xett: '#e2e7e1', // --line
  qirmizi: '#a33c3c', // --red: problem tonu, "səhv"
};

// ── Spring presetləri ────────────────────────────────────────────────────────
export const SPRING = {
  crisp: {damping: 200, stiffness: 300, mass: 1}, // overshoot yox: real ekran, kart, izah, kamera
  energetic: {damping: 14, stiffness: 200, mass: 0.8}, // hook başlığı, nəticə pill-i, CTA
  playful: {damping: 6, stiffness: 180, mass: 0.4}, // ✕/✓ möhürü, toxunma, oynaq vurğu
} as const;
export type Preset = keyof typeof SPRING;

/** f0 kadrından başlayan spring (0 → 1, energetic/playful-da 1-i bir az keçir). */
export const yay = (f: number, f0: number, preset: Preset = 'crisp', durationInFrames?: number) =>
  spring({frame: f - f0, fps: FPS, config: SPRING[preset], durationInFrames});

// ── Giriş / çıxış ────────────────────────────────────────────────────────────
// Giriş ~20 kadr spring, çıxış ~10–12 kadr (girişdən 30–50% sürətli). Tək opacity fade və xətti giriş QADAĞANDIR.
export const GIRIS = 20;
export const CIXIS = 11;
export const ARALIQ = 4; // ardıcıl elementlər arası 3–6 kadr

type Hereket = {dy?: number; s0?: number; blur?: number};

/** Giriş dəyəri (0..~1.1) → stil. dy: aşağıdan neçə px, s0: başlanğıc miqyas, blur: başlanğıc bulanıqlıq. */
const stil = (p: number, {dy = 48, s0 = 0.92, blur = 8}: Hereket): CSSProperties => ({
  opacity: Math.min(1, Math.max(0, p * 1.4)),
  transform: `translateY(${(1 - p) * dy}px) scale(${s0 + (1 - s0) * p})`,
  filter: blur ? `blur(${Math.max(0, (1 - p) * blur).toFixed(2)}px)` : undefined,
});

/** Element f0-da daxil olur (spring), fCix verilibsə orada sürətlə çıxır. 0-cı kadrda hazır olmalı elementə f0 < 0 ver. */
export const gorun = (f: number, f0: number, fCix?: number, preset: Preset = 'crisp', h: Hereket = {}): CSSProperties => {
  const g = f0 <= -GIRIS ? 1 : yay(f, f0, preset, GIRIS + 10);
  const c = fCix === undefined ? 0 : interpolate(f, [fCix, fCix + CIXIS], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => x * x});
  const s = stil(g, h);
  if (!c) return s;
  // Çıxış: yuxarı sürüşür və kiçilir (girişin əksi deyil, daha qısa)
  return {
    ...s,
    opacity: Number(s.opacity) * (1 - c),
    transform: `translateY(${-c * (h.dy ?? 48) * 0.6}px) scale(${1 - c * 0.06})`,
    filter: `blur(${(c * 6).toFixed(2)}px)`,
  };
};
export const gir = (f: number, f0: number, preset: Preset = 'crisp', h: Hereket = {}) => gorun(f, f0, undefined, preset, h);
export const cix = (f: number, f0: number, fCix: number, preset: Preset = 'crisp', h: Hereket = {}) => gorun(f, f0, fCix, preset, h);

// ── Təhlükəsiz zona (1080×1920) ──────────────────────────────────────────────
export const ZONA = {
  ust: 288, // axtarış çubuğu, tablar
  alt: 1248, // 1920 − 672: caption, ad, səs çubuğu
  sol: 96,
  sag: 888, // 1080 − 192: Like/Comment/Share
  merkezSol: 192, // mərkəzlənmiş mətn: x 192–888
  en: 792, // 96–888
  merkezEn: 696,
};
export const OLCU = {basliq: 56, altyazi: 36, etiket: 28}; // minimum px
export const ALTYAZI = {top: 1150, left: ZONA.merkezSol, width: ZONA.merkezEn, fontSize: 56, fontWeight: 800, maxSimvol: 16};

// ── İdle hərəkət ─────────────────────────────────────────────────────────────
/** Yavaş Ken Burns: f0..f1 arasında scale 1 → 1.08 (xətti deyil, yumşaq). */
export const kenBurns = (f: number, f0: number, f1: number, son = 1.08) =>
  1 + (son - 1) * interpolate(f, [f0, f1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 0.5 - Math.cos(Math.PI * x) / 2});
/** "Nəfəs": ±amp (default 1.5%) ilə yavaş miqyas dəyişməsi. */
export const nefes = (f: number, amp = 0.015, periodSan = 4) => 1 + amp * Math.sin((2 * Math.PI * f) / (periodSan * FPS));

// ── Toxumlu təsadüf ──────────────────────────────────────────────────────────
export const mulberry32 = (seed: number) => () => {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ── Səhnələr və hook versiyaları ─────────────────────────────────────────────
export type HookAd = 'H1' | 'H2' | 'H3';
/** `node render.mjs skriptN --hook H2` / `node kadr.mjs skriptN --hook H2` → H2. Default H1. */
export const hookSec = (): HookAd => {
  const h = String(getInputProps().hook ?? 'H1').toUpperCase();
  return h === 'H2' || h === 'H3' ? h : 'H1';
};

export type Sahne<P> = {ad: string; bas: number; son: number; render: (f: number, p: P) => React.ReactNode};
/**
 * SCENES cədvəli: hər səhnə öz kadr aralığında [bas, son) işləyir və yerli kadr (f − bas) alır.
 * Keçid üçün yan-yana səhnələr 12 kadr üst-üstə düşə bilər (`ortaq`).
 */
export const sahneSec = <P>(f: number, sahneler: Sahne<P>[], p: P, ortaq = 0) =>
  sahneler.filter((s) => f >= s.bas && f < s.son + ortaq).map((s) => ({ad: s.ad, el: s.render(f - s.bas, p)}));

/** Saniyəni kadra çevir (söz vaxtları saniyə ilə gəlir). */
export const kadr = (san: number) => Math.round(san * FPS);
