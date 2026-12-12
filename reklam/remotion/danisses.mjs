// "Hansı şəkildən danışıram?" səsi: ingilis təsviri + ortaq Azərbaycanca sonluq → public/danisN/
// İstifadə: node danisses.mjs danisN <ingilis səsi url|yol> <sonluq mp3 yolu>
// Sonluq: "A, yoxsa B? [long pause] Cavabını şərhlərdə yaz. [pause] Belə sözləri Vocabox-da kartlarla təkrar et."
import {copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {KOK} from './ortak.mjs';

const [id, enMenbe, azYol] = process.argv.slice(2);
const q = JSON.parse(readFileSync(path.join(KOK, 'danislar.json'), 'utf8')).find((x) => x.id === id);
if (!q || !enMenbe || !azYol) { console.error('İstifadə: node danisses.mjs danisN <url|yol> <sonluq.mp3>'); process.exit(1); }
const dir = path.join(KOK, 'public', id);
mkdirSync(dir, {recursive: true});
const en = path.join(dir, 'en.mp3');
if (/^https?:/.test(enMenbe)) {
  const r = await fetch(enMenbe);
  if (!r.ok) throw new Error('Yükləmə: HTTP ' + r.status);
  writeFileSync(en, Buffer.from(await r.arrayBuffer()));
} else copyFileSync(enMenbe, en);

const SONLUQ = ['A, yoxsa B?', 'Cavabını şərhlərdə yaz.', 'Belə sözləri Vocabox-da kartlarla təkrar et.'];
const satirlar = [...q.cumleler, ...SONLUQ];
writeFileSync(path.join(dir, 'metin.txt'), satirlar.join('\n') + '\n');

// Səsi n sətrə böl: n-1 ən uzun daxili sükut
const bol = (f, n) => {
  const log = spawnSync('ffmpeg', ['-hide_banner', '-i', f, '-af', 'silencedetect=noise=-38dB:d=0.18', '-f', 'null', '-'], {encoding: 'utf8'}).stderr;
  const dm = log.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const muddet = +dm[1] * 3600 + +dm[2] * 60 + +dm[3];
  const sukut = [...log.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
  const bas = sukut.length && sukut[0][0] < 0.05 ? sukut[0][1] : 0.03;
  const sonS = sukut.find(([s, e]) => e > muddet - 0.05 && s > bas + 0.5);
  const son = sonS ? sonS[0] : muddet - 0.03;
  const ici = sukut.filter(([s, e]) => s > bas + 0.05 && e < son - 0.05);
  const sec = [...ici].sort((a, b) => (b[1] - b[0]) - (a[1] - a[0])).slice(0, n - 1).sort((a, b) => a[0] - b[0]);
  if (sec.length < n - 1) throw new Error(`${f}: ${n - 1} fasilə lazımdır, ${sec.length} tapıldı`);
  const s = []; let b = bas;
  for (const [x, e] of sec) { s.push([b, x]); b = e; }
  s.push([b, son]);
  return {setir: s, sec, son};
};
const E = bol(en, q.cumleler.length);
const A = bol(azYol, 3);
const enSon = E.son + 0.25, ara = 0.7;
const [gs, ge] = A.sec[0];
const elave = Math.max(0, 3.9 - (ge - gs));
const kes = (gs + ge) / 2;
const out = path.join(dir, 'ses.mp3');
const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', en, '-i', azYol, '-filter_complex',
  `[0]aresample=44100,aformat=channel_layouts=mono,atrim=0:${enSon.toFixed(3)},asetpts=N/SR/TB[e];` +
  `anullsrc=r=44100:cl=mono,atrim=0:${ara}[s1];` +
  `[1]aresample=44100,aformat=channel_layouts=mono,atrim=0:${kes.toFixed(3)},asetpts=N/SR/TB[a1];` +
  `anullsrc=r=44100:cl=mono,atrim=0:${elave.toFixed(3)}[s2];` +
  `[1]aresample=44100,aformat=channel_layouts=mono,atrim=start=${kes.toFixed(3)},asetpts=N/SR/TB[a2];` +
  `[e][s1][a1][s2][a2]concat=n=5:v=0:a=1`, '-b:a', '128k', out], {stdio: 'inherit'});
if (r.status) process.exit(r.status);
const ofs = enSon + ara;
const setir = [...E.setir, ...A.setir.map(([a, z], i) => (i >= 1 ? [a + ofs + elave, z + ofs + elave] : [a + ofs, z + ofs]))].map(([a, z]) => [+a.toFixed(2), +z.toFixed(2)]);
writeFileSync(path.join(dir, 'setirler.json'), JSON.stringify(setir));
rmSync(en);
setir.forEach(([a, z], i) => console.log(String(i).padStart(2), a.toFixed(2), z.toFixed(2), (satirlar[i].length / (z - a)).toFixed(1) + ' hərf/s', satirlar[i]));
const z = spawnSync(process.execPath, ['zamanlar.mjs', `public/${id}`], {cwd: KOK, stdio: 'inherit'});
process.exit(z.status ?? 0);
