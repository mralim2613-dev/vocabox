// Hook QA (HOOK_SISTEMI.md bölmə 10): hazır MP4-ü avtomatik yoxlayır.
//   1. 15-ci kadrdan (0,5 s) əvvəl görünən hərəkət var?
//   2. 2 s-dən uzun tam sabit hissə var?
//   3. Səs −14 LUFS (±1) və pik ≤ −1 dBTP?
// İstifadə: node hookqa.mjs cikti/skriptN.mp4   (render.mjs sonda özü çağırır)
// Kadrlar kiçildilib boz rəngdə müqayisə olunur; gren (3–5%) hərəkət sayılmır.
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {KOK} from './ortak.mjs';

const EN = 108, HUN = 192, FPS = 30;
const ESIK = 0.8; // orta mütləq fərq (0–255): bundan böyükdürsə "hərəkət var"
const WIN = process.platform === 'win32';

const ff = (args, encoding = 'utf8') =>
  spawnSync('npx', ['remotion', 'ffmpeg', '-hide_banner', ...args], {cwd: KOK, shell: WIN, encoding, maxBuffer: 1024 * 1024 * 1024});

/** loudnorm ölçməsi (input_i, input_tp, input_lra, input_thresh, target_offset) və ya null. */
export function olcSes(fayl) {
  const r = ff(['-i', fayl, '-vn', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-']);
  const m = String(r.stderr || '').match(/\{[^{}]*"input_i"[^{}]*\}/);
  return m ? JSON.parse(m[0]) : null;
}

function kadrlar(fayl) {
  const r = ff(['-loglevel', 'error', '-i', fayl, '-vf', `scale=${EN}:${HUN},format=gray`, '-f', 'image2pipe', '-vcodec', 'rawvideo', '-'], 'buffer');
  if (r.status !== 0) throw new Error('Kadrlar oxunmadı: ' + String(r.stderr));
  const olcu = EN * HUN, n = Math.floor(r.stdout.length / olcu);
  return Array.from({length: n}, (_, i) => r.stdout.subarray(i * olcu, (i + 1) * olcu));
}
const ferq = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s / a.length; };

export function hookQA(fayl) {
  console.log(`\nHook QA: ${fayl}`);
  const K = kadrlar(path.resolve(KOK, fayl));
  let ok = true;

  // 1. 15-ci kadrdan əvvəl hərəkət (kadr 0 ilə müqayisə)
  let ilk = -1;
  for (let i = 1; i < Math.min(15, K.length); i++) if (ferq(K[0], K[i]) > ESIK) { ilk = i; break; }
  if (ilk > 0) console.log(`  ✅ İlk görünən hərəkət: ${ilk}-ci kadr (${(ilk / FPS).toFixed(2)} s)${ilk > 12 ? ' — tövsiyə 3–12' : ''}`);
  else { ok = false; console.log('  ❌ 15-ci kadrdan əvvəl görünən hərəkət yoxdur'); }

  // 2. Sabit hissələr: lövbər kadrından ESIK-dən az fərqlənən ardıcıl kadrlar
  const uzun = [];
  let lovber = 0;
  for (let i = 1; i <= K.length; i++) {
    if (i === K.length || ferq(K[lovber], K[i]) > ESIK) {
      if (i - lovber > 2 * FPS) uzun.push([lovber, i - 1]);
      lovber = i;
    }
  }
  if (!uzun.length) console.log('  ✅ 2 s-dən uzun sabit hissə yoxdur');
  else { ok = false; for (const [a, b] of uzun) console.log(`  ❌ Sabit: ${(a / FPS).toFixed(2)}–${(b / FPS).toFixed(2)} s (${((b - a + 1) / FPS).toFixed(1)} s)`); }

  // 3. Səs səviyyəsi
  const m = olcSes(path.resolve(KOK, fayl));
  if (!m) console.log('  ⚠️ Səs ölçülmədi (səs yolu yoxdur?)');
  else {
    const I = +m.input_i, TP = +m.input_tp;
    const sesOk = Math.abs(I + 14) <= 1 && TP <= -1;
    if (!sesOk) ok = false;
    console.log(`  ${sesOk ? '✅' : '❌'} Səs: ${I.toFixed(1)} LUFS, pik ${TP.toFixed(1)} dBTP (hədəf −14 ±1, ≤ −1)`);
  }
  console.log(ok ? 'Hook QA: ✅ keçdi' : 'Hook QA: ❌ düzəlt (HOOK_SISTEMI.md bölmə 6, 8, 10)');
  console.log('Əllə yoxla: kadr 0 səssiz tutur? başlıq ≤10 söz? texniki yazı yoxdur? WRITE səsi təkrarlamır? (bölmə 10.3)\n');
  return ok;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const fayl = process.argv[2];
  if (!fayl) { console.error('İstifadə: node hookqa.mjs cikti/skriptN.mp4'); process.exit(1); }
  process.exit(hookQA(fayl) ? 0 : 1);
}
