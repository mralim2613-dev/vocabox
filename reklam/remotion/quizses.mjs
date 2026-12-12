// Quiz səsi: yüklə → sükutlardan 10 sətri tap → geri sayım üçün sükut əlavə et → setirler/kelimeler.json
// İstifadə: node quizses.mjs quizN <ElevenLabs url | yerli mp3>   (mətn quizlar.json-dan)
import {copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {KOK} from './ortak.mjs';

const [id, menbe] = process.argv.slice(2);
const q = JSON.parse(readFileSync(path.join(KOK, 'quizlar.json'), 'utf8')).find((x) => x.id === id);
if (!q || !menbe) { console.error('İstifadə: node quizses.mjs quizN <url|yol>'); process.exit(1); }
const dir = path.join(KOK, 'public', id);
mkdirSync(dir, {recursive: true});
const ham = path.join(dir, 'orijinal.mp3');
if (/^https?:/.test(menbe)) {
  const r = await fetch(menbe);
  if (!r.ok) throw new Error('Yükləmə: HTTP ' + r.status);
  writeFileSync(ham, Buffer.from(await r.arrayBuffer()));
} else copyFileSync(menbe, ham);

const satirlar = ['Diqqətlə qulaq as.', 'Təsvir hansı şəklə aiddir?', q.s1, q.s2, q.s3, 'A, yoxsa B?', `Cavab: ${q.cavab}!`,
  `"${q.soz[0].toUpperCase() + q.soz.slice(1)}" — ${q.tercume}.`, q.az, 'Belə sözləri Vocabox-da kartlarla təkrar et.'];
writeFileSync(path.join(dir, 'metin.txt'), satirlar.join('\n') + '\n');

const olc = (f) => {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-i', f, '-af', 'silencedetect=noise=-38dB:d=0.2', '-f', 'null', '-'], {encoding: 'utf8'});
  const log = r.stderr;
  const dm = log.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const muddet = +dm[1] * 3600 + +dm[2] * 60 + +dm[3];
  const sukut = [...log.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
  return {muddet, sukut};
};
let {muddet, sukut} = olc(ham);
const ici = sukut.filter(([s]) => s > 0.05); // baştakı sükutu at
// 9 ən uzun boşluq = sətir sərhədləri
const sec = [...ici].sort((a, b) => (b[1] - b[0]) - (a[1] - a[0])).slice(0, 9).sort((a, b) => a[0] - b[0]);
if (sec.length < 9) throw new Error('Kifayət qədər fasilə yoxdur');
const bas0 = sukut.length && sukut[0][0] < 0.05 ? sukut[0][1] : 0.05;
const son0 = ici.length && ici.at(-1)[1] > muddet - 0.05 ? ici.at(-1)[0] : muddet - 0.05;
let setir = [];
let b = bas0;
for (const [s, e] of sec) { setir.push([b, s]); b = e; }
setir.push([b, son0]);
// Geri sayım: 5→6 arası ən azı 3.9 san.
const [gs, ge] = sec[5];
const elave = Math.max(0, 3.9 - (ge - gs));
const kes = (gs + ge) / 2;
const son = path.join(dir, 'ses.mp3');
spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', ham, '-filter_complex',
  `[0]atrim=0:${kes},asetpts=N/SR/TB[a];anullsrc=r=44100:cl=mono,atrim=0:${elave.toFixed(3)}[s];[0]atrim=start=${kes},asetpts=N/SR/TB[b];[a][s][b]concat=n=3:v=0:a=1`,
  '-ar', '44100', '-ac', '1', '-b:a', '128k', son], {stdio: 'inherit'});
setir = setir.map(([a, z], i) => (i >= 6 ? [a + elave, z + elave] : [a, z]).map((x) => +x.toFixed(2)));
writeFileSync(path.join(dir, 'setirler.json'), JSON.stringify(setir));
rmSync(ham);
setir.forEach(([a, z], i) => console.log(String(i).padStart(2), a.toFixed(2), z.toFixed(2), (satirlar[i].length / (z - a)).toFixed(1) + ' hərf/s', satirlar[i]));
console.log('əlavə sükut', elave.toFixed(2));
const r = spawnSync(process.execPath, ['zamanlar.mjs', `public/${id}`], {cwd: KOK, stdio: 'inherit'});
process.exit(r.status ?? 0);
