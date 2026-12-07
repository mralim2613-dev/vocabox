// Tam video: əvvəl səssiz render, sonra public/skriptN/ses.mp3 −14 LUFS-a normallaşdırılıb ffmpeg ilə birləşdirilir
// → cikti/skriptN.mp4 (H2/H3 üçün cikti/skriptN_H2.mp4). Sonda hook QA avtomatik işləyir (hookqa.mjs).
// (Windows-da Remotion render serveri localhost-u ::1 kimi açıb səsi yükləyə bilmir; bu yol hər yerdə işləyir.)
// İstifadə: node render.mjs skriptN [--hook H1|H2|H3] [--concurrency 2] [--qasiz]
import {existsSync, mkdirSync, rmSync, statSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {BRAUZER, KOK, bayraqlar, ffmpeg, npx} from './ortak.mjs';
import {hookQA, olcSes} from './hookqa.mjs';

const o = bayraqlar(process.argv.slice(2));
const skript = o._[0];
if (!skript) { console.error('İstifadə: node render.mjs skriptN [--hook H2]'); process.exit(1); }
if (!existsSync(path.join(KOK, 'public', skript, 'ses.mp3'))) throw new Error(`public/${skript}/ses.mp3 yoxdur`);
mkdirSync(path.join(KOK, 'cikti'), {recursive: true});

const hook = String(o.hook || 'H1').toUpperCase();
const ad = hook === 'H1' ? skript : `${skript}_${hook}`;
const props = `cikti/${ad}_props.json`, sessiz = `cikti/${ad}_sessiz.mp4`, son = `cikti/${ad}.mp4`;
writeFileSync(path.join(KOK, props), JSON.stringify({sessiz: true, hook}));
npx(['remotion', 'render', `src/${skript}/index.ts`, 'Video', sessiz, `--concurrency=${o.concurrency ?? 2}`, '--overwrite', '--muted', `--props=${props}`, ...(BRAUZER ? [`--browser-executable=${BRAUZER}`] : [])]);
rmSync(path.join(KOK, son), {force: true});

// Səs: −14 LUFS (inteqral), pik ≤ −1 dBTP. İki keçidli loudnorm: əvvəl ölç, sonra ölçülmüş dəyərlərlə xətti normallaşdır.
const ses = `public/${skript}/ses.mp3`;
const m = olcSes(ses);
const af = m
  ? `loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`
  : 'loudnorm=I=-14:TP=-1.5:LRA=11';
// Diqqət: -af apad -shortest + -vcodec copy sonsuza qədər işləyir — işlətmə.
ffmpeg(['-y', '-loglevel', 'error', '-i', sessiz, '-i', ses, '-map', '0:v', '-map', '1:a', '-vcodec', 'copy', '-af', af, '-ar', '48000', '-acodec', 'aac', '-ab', '192k', son]);
if (!existsSync(path.join(KOK, son))) throw new Error('Səs birləşdirilmədi');
rmSync(path.join(KOK, sessiz), {force: true});
rmSync(path.join(KOK, props), {force: true});
console.log(`Hazırdır: ${son} (${(statSync(path.join(KOK, son)).size / 1e6).toFixed(1)} MB)`);

if (!o.qasiz) hookQA(son);
console.log(`Üz qabığı (0-cı kadr): node kadr.mjs ${skript}${hook === 'H1' ? '' : ' --hook ' + hook} --uzqabigi`);
