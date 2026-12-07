# Vocabox — Hook sistemi (ilk 0–3 saniyə)

> **Mənbə:** `reklam/sistem/viral-animation-hooks/SKILL.md` (istifadəçinin verdiyi "viral-animation-hooks" sənədi).
> Bu fayl hook barədə **yeganə və üstün qaydadır**. Başqa sənəddə (strategiya, məzmun planı, `LAYIHE_VIDEO_TELIMATI.md`,
> `ozansihay-motion`, `Claude Animasyon Sistemi.md`) hook, açılış, təhlükəsiz zona, giriş/çıxış müddəti, LUFS və ya
> durğunluq barədə fərqli rəqəm görsən — **bu fayl keçərlidir**. Ziddiyyətlərdə qərar yeni sənədin xeyrinə verilib (bölmə 11).
> Məzmun qaydaları (`REKLAM_QAYDALARI.md` Q1–Q6, CTA = DM, F1/F3 ilə açılış) dəyişmir: bu fayl hookun **formasını** müəyyən edir.
> **Bu repoda** (Remotion sistemi, `reklam/remotion/`) fayl və əmr adları fərqlidir: qarşılıqlar **bölmə 13**-dədir.
> Son yenilənmə: 2026-12-07 (Remotion sisteminə inteqrasiya).

---

## 1. Hook nədir

Hook = videonun **0–3 saniyəsi**: 0-cı kadrdakı başlıq (WRITE), ilk cümlə (SAY) və vizual metafor (SHOW).
Ekrandakı hər element izləyicinin hekayəsinə, marağına və ya emosional nəticəsinə xidmət edir.

Hər video üçün **3 hook** (H1 əsas, H2/H3 test) qalır (strategiya, bölmə 6.1). Üçü də bu faylın qaydalarına tabedir
və kodda ayrıca `hook(t)` səhnəsi kimi yazılır (bölmə 8), gövdə eyni qalır.

## 2. Sıfır texniki yazı (əsas qayda)

Kadrda **heç vaxt** istehsal, vaxt və ya mühəndislik məlumatı göstərilmir:

- ritm/vaxt: `120 BPM`, `RİTM 2`, `0.67s`, `KADR 19`, `30 FPS`;
- quruluş/faza: `HOOK`, `SƏHNƏ 01`, `FORMULA 02`, `PATTERN INTERRUPT`, `LOOP`, `H1/H2/H3`;
- mühərrik/fizika: `SPRING: 200`, `DAMPING`, `RENDER: 100%`, `SAFE ZONE`, `REMOTION`, `PLAYWRIGHT`.

Bunlar yalnız kod şərhlərində və loqlarda qalır. Yeganə istisna: real tətbiq ekranındakı real məlumat hekayənin sübutudursa
(məs. "Mətn → lüğət"dəki real prompt/JSON, "Qutu 3 → 2"). "1 / 3" kimi nömrə yalnız **real ardıcıllıq** olduqda yazılır.

## 3. Kodu yazmazdan əvvəl: hook storyboard-u

Animasiya koduna keçmədən `sahne_plani.md`-də (və ya `stil-karti.md`-də) **"Hook 0–3 s"** bloku yazılır və
mətn + plan TƏSDİQ-i ilə birlikdə istifadəçiyə göstərilir:

```
HOOK 0–3 s  (H1 / H2 / H3 — hər biri üçün ayrıca)
Arxetip:          (bölmə 4-dən biri)
SAY  (səs):       ilk cümlə
WRITE (başlıq):   ≤10 söz, səsi sözbəsöz təkrarlamır
SHOW (vizual):    metafor / real ekran
Kadr 0:           ekranda tam olaraq nə var (üz qabığı budur)
Kadr 1–14:        ilk hərəkət (hansı element, hansı spring)
HIT  (≈0–0,5 s):  nə "vurulur"
HOLD (15–20 kadr): oxuma fasiləsi, yalnız idle hərəkət
BUILD (1,0–3,0 s): sübut necə açılır
Pivot (1,8–2,2 s): rəng/işıq dəyişikliyi (varsa)
```

## 4. Arxetip seç (biri əsas)

| Arxetip | Necə | Vocabox-da harada |
|---|---|---|
| **Paradoks + işıq dönüşü** | 10 sözdən qısa paradoks, boşluqsuz eskalasiya, 1,8–2,2 s-də palitra/işıq dəyişir. | E seriyası (aykırı): "Söz öyrənmək problem deyil." Problem tonu → brend tonu. |
| **Beat-grid morph** | 0–2 s başlıq sözləri musiqinin vuruşlarına düşür (`dl/beats.json`), 2–3,5 s-də vurğulanan söz fasiləsiz real tətbiq ekranına çevrilir. | F1/F3 hook-ları: "hazır kartlar" sözü → real dəst seçimi; "mətnindən" → "Mətn → lüğət" ekranı. |
| **SAY / WRITE / SHOW ayrılması** | Səs, qısa fakt başlığı və vizual metafor bir-birini tamamlayır; ekran səsi sözbəsöz təkrarlamır. | **Bütün seriyalarda baza qayda** (bölmə 5). |
| **Qapalı qayda (physics tension)** | 0-cı kadrda aydın vizual qayda yazılır, hər toqquşma/hadisə kəskin səslə cütləşir. | C seriyası, Leitner: "Bildin → irəli. Səhv → geri." Fon brendin öz tünd tonu (`--tx`/`--pd`), neon yox. |
| **Terminal / öz-özünə çəkilən sübut** | Real əmr/ekran və ya `stroke-dashoffset` ilə çəkilən SVG sxem, sayğaclar `tabular-nums`. | "Mətn → lüğət" (real prompt, real önbaxış); Leitner qutularının xətlə çəkilməsi; söz sayğacı (yalnız yuvarlaq, real rəqəm — REKLAM_QAYDALARI). |
| **Maraq boşluğu → transform** | 0-cı kadrda konkret vizual sual, kəsik yox, həndəsi davamlılıqla "aha" kadrına çevrilir. | A seriyası: "Bu söz nə demək idi?" → altyazıdakı söz real karta çevrilir. |

## 5. SAY / WRITE / SHOW

- **SAY** — səsdəki ilk cümlə (skript).
- **WRITE** — 0-cı kadrdakı hook başlığı, **≤10 söz** (ideal 3–7). Səsi **sözbəsöz təkrarlamır**: ya qısaldır, ya faktı göstərir, ya sualı cavablandırmadan saxlayır.
  Nümunə: SAY "Söz öyrənəndə bu üç səhvi edirsən?" → WRITE "Siyahı. Təkrar. Cümlə. — üçü də səhv?"
- **SHOW** — vizual metafor və ya real ekran; nə SAY-i, nə WRITE-ı illüstrasiya kimi təkrar etmir, onları sübut edir.
- **Altyazı** (yaşıl vurğulu söz) ayrıca qatdır — səsin transkriptidir, WRITE sayılmır və qalır.
- `MEZMUN_PLANI`-dəki H1/H2/H3 mətnləri **WRITE** başlığıdır; ilk cümlə (SAY) onunla eyni mənanı fərqli sözlərlə deyir.

## 6. Kadr 0 və temp

- **Kadr 0 = üz qabığı.** Hook başlığı 0-cı kadrda artıq tam oxunur və səssiz də mənalıdır. Başlıq "girmir" — 0-cı kadrda hazırdır.
  `uz-qabigi.png` = 0-cı kadr (ayrıca "ən güclü kadr" seçilmir; 0-cı kadr zəifdirsə, hook düzəldilir).
- **15-ci kadrdan (0,5 s) əvvəl görünən hərəkət.** Tövsiyə: ilk hərəkət 3–12-ci kadrda (səs 0,4 s-də = 12-ci kadrda başlayır).
- **HIT → HOLD → BUILD:** vizual zərbə düşür → 15–20 kadr saxlanılır (oxunsun) → 1,0–3,0 s arasında sübut açılır.
- **Hər 2–4 saniyədə sıfırlama** (yeni kadr, yazı, kamera hərəkəti). **Heç bir kadr 2 s-dən çox tam sabit qalmır.**
  Səhnələr həmişə canlıdır: yavaş Ken Burns `scale 1 → 1.08`, yüngül "nəfəs" (±1–2%), parallaks.
- **Çıxışlar girişlərdən 30–50% sürətli:** giriş ~20 kadr (0,6–0,7 s), çıxış ~10–12 kadr (0,33–0,4 s).
- Ardıcıl elementlər arasında **3–6 kadr** (0,1–0,2 s) fasilə.

## 7. Hərəkət fizikası və 5 qat

**Yalnız mürəkkəb giriş:** eyni anda 2–3 xassə — `opacity` + `translateY` + `scale`, istəyə görə `blur 8px → 0`.
Tək opacity fade-in **qadağandır**. Girişlərdə xətti interpolyasiya **qadağandır** — spring işlədilir:

| Preset | damping / stiffness / mass | Harada |
|---|---|---|
| **crisp** (overshoot yox) | 200 / 300 / 1 | real tətbiq ekranları, kartlar, izah elementləri, kamera |
| **energetic** (sosial sıçrayış) | 14 / 200 / 0,8 | hook başlığı, nəticə pill-ləri, CTA balonu |
| **playful** (elastik pop) | 6 / 180 / 0,4 | ✕/✓ möhürləri, "toxunma", oynaq vurğular |

Kod: şablondakı `spring(frame, preset)` və `enter()/exit()` (bax `reel.src.sablon.html`). Köhnə `back`/`bk` easing işlədilmir.

**5 vizual qat (aşağıdan yuxarı):**
1. Sürüşən qradiyent fon (düz rəng deyil): brendin `--pl` → ağ radial qradiyenti, mərkəzi yavaş hərəkət edir.
2. Struktur: real ekranlar, kartlar, sxemlər — yüngül dərinlik/hərəkətlə.
3. Əsas kinetik hook tipoqrafiyası və fokus sübutu.
4. Rəng tonu / işıq sürüşməsi səhnələr arasında (pivot: problem tonu → brend tonu).
5. Çox zəif gren (3–5% opacity, toxumu kadr nömrəsi) və yumşaq vinyet.

## 8. Kod qaydaları (deterministik, audio-first)

- **Əvvəl səs, sonra animasiya.** Kəsiklər və zərbələr söz vaxtlarına (`soz-vaxtlari.json`) və ya ölçülmüş beat grid-ə
  (`dl/beats.json`, `python3 -I ../video-sablon/beats.py dl/music.mp3 dl/beats.json`) bağlanır.
- **Zamanın saf funksiyası:** hər şey `render(t)` / kadr nömrəsindən. CSS transition, `setTimeout`, `Date.now()`,
  toxumsuz `Math.random()` yoxdur; təsadüf üçün `mulberry32(seed)`.
- **Səhnələr ayrıdır:** hər səhnə öz funksiyası və dəqiq kadr aralığı ilə (`SCENES` cədvəli). Hook `hook_H1(t)`, `hook_H2(t)`, `hook_H3(t)`
  kimi ayrıca funksiyadır; `build.py DIR H2` H2 versiyasını `work/reel_H2.html` kimi yığır. 1-ci saniyəni dəyişmək 15-ci saniyəni sındırmır.
- Səs `−14 LUFS` (inteqral), pik ≤ −1 dBTP; musiqi danışıqdan ≥10 dB aşağı (`mix.py` avtomatik normallaşdırır).

## 9. 9:16 təhlükəsiz zona və tipoqrafiya (1080×1920)

| Kənar | İstisna zonası |
|---|---|
| Yuxarı | **288 px** (axtarış çubuğu, tablar) |
| Aşağı | **672 px** (caption, ad, səs çubuğu) → məzmun **y ≤ 1248** |
| Sol | **96 px** |
| Sağ | **192 px** (Like/Comment/Share/Profil) |
| Mərkəzlənmiş mətn | hər iki tərəfdən **192 px** → x 192–888 (eni 696 px) |

- Hook başlığı, **altyazı** və bütün vacib vizuallar `x 96–888, y 288–1248` qutusundadır.
  Altyazı: `top 1150px`, x 192–888, 56 px 800, sətirdə ≤ 16 simvol, 1–3 söz.
  Aşağıdakı irəliləyiş xətti dekorativdir, zonadan kənarda qala bilər.
- Minimum ölçülər: **başlıq ≥ 56 px**, alt yazı/altyazı ≥ 36 px, ikinci dərəcəli etiket ≥ 28 px.
- Boşluqlar və flex gap-lər açıq `px` ilə (em yox).

## 10. Render-dən əvvəl vizual QA

1. Hookun 4–6 əsas kadrından (0, HIT, HOLD sonu, BUILD, pivot, 3 s) kontakt vərəqi: `python3 -I ../video-sablon/sheet.py ...`
   (xətlər yeni zonaya görədir). Sonra bütün video üçün ~40 kadrlıq vərəq.
2. Avtomatik yoxlama tam render-dən sonra: `python3 -I ../video-sablon/hookqa.py work/frames` —
   15-ci kadrdan əvvəl hərəkət var? 2 s-dən uzun sabit kəsik var?
3. Yoxlama siyahısı:
   - [ ] Kadr 0 səssiz izləyicini tutur? Başlıq ≤10 sözdür və oxunur?
   - [ ] Ekran texniki yazılardan (BPM, FPS, Kadr, Hook, Səhnə, Engine) 100% təmizdir?
   - [ ] Bütün mətn yeni təhlükəsiz zonada və yüksək kontrastdadır? Şrift ölçüləri minimumdan böyükdür?
   - [ ] WRITE səsi sözbəsöz təkrarlamır?
   - [ ] Tək opacity fade və xətti giriş yoxdur? Çıxışlar girişlərdən sürətlidir?
   - [ ] Bölmə 12-dəki "AI slop" elementləri yoxdur?
   - [ ] Səs −14 LUFS, pik ≤ −1 dBTP?
4. Ən böyük **3 vizual qüsuru** düzəlt, sonra yekun MP4.

## 11. Ziddiyyətlərdə verilmiş qərarlar (yeni sənədin xeyrinə)

| Mövzu | Köhnə qayda | Yeni qayda |
|---|---|---|
| Boşda hərəkət | Ken Burns və "nəfəs alan" fon klişe; hər səhnədə 1 s heç nə tərpənməsin | Ken Burns 1→1,08, nəfəs, parallaks **icazəlidir və tövsiyə olunur**; heç bir kadr 2 s-dən çox sabit qalmır; HIT-dən sonra 15–20 kadr HOLD (idle hərəkət davam edir) |
| Pop/elastik | back.out pop/bounce klişe; pill `back` easing | Spring presetləri (crisp / energetic / playful); `back` easing ləğv |
| Altyazının yeri | y=1418, 66 px, ≤24 simvol | y 1150 (≤1248), 56 px, ≤16 simvol, x 192–888 |
| Təhlükəsiz zona | y 250–1536, sağ-aşağı 140 px | yuxarı 288, aşağı 672, sol 96, sağ 192 |
| H1 yazı + səs | "H1 həm yazı, həm səs kimi görünür" (eyni mətn) | WRITE ≤10 söz, səsi sözbəsöz təkrarlamır; məna eyni, sözlər fərqli |
| İlk kadr | "İlk kadr qısa müddət sabit qalsın", "0-cı kadrda hərəkət başlamasın" | Başlıq 0-cı kadrda hazırdır; görünən hərəkət 15-ci kadrdan əvvəl |
| Açılış | "Açılışda zoom-in", "ilk 2 saniyədə problem" | Kadr 0-da problem/fayda başlığı + HIT-HOLD-BUILD; zoom yalnız idle Ken Burns kimi |
| Giriş/çıxış | giriş 0,35–0,45 s, çıxış 0,25–0,35 s (ease-out) | giriş ~20 kadr spring, çıxış ~10–12 kadr |
| Fon/qatlar | 3 qat; "kağız teksturası işlətmə" | 5 qat, 3–5% gren + vinyet |
| Səs səviyyəsi | ~−24 LUFS | −14 LUFS |
| Başlıq ölçüsü | 54–76 px | ≥ 56 px |
| Toxunma göstəricisi | basanda `--y` rəngli dalğa yayılır | dalğa (shockwave) yoxdur: yalnız 0,82 sıxılma + yumşaq dolğu |
| Üz qabığı | "ən güclü sabit kadr" | 0-cı kadr |
| Kod quruluşu | bütün səhnələr bir `render(t)`-də | səhnə funksiyaları + `SCENES` kadr aralıqları; hook ayrıca |

## 12. Qadağalar ("AI slop" siyahısı)

- "Bu gün sizə…", "In today's world…" tipli girişlər; ilk 3 saniyədə yavaş loqo intro və ya boş başlıq kartı. Loqo yalnız sonda (CTA).
- Defolt tünd-bənövşəyi qradiyent, interfeysdə neon parıltı, shockwave halqaları, lens flare, RGB split, ümumi hissəcik partlayışı, sci-fi şəbəkə döşəməsi.
- Kadrda debug, vaxt və ya prompt terminologiyası.
- Tək monolit səhnə faylı (1-ci saniyəni dəyişmək 15-ci saniyəni sındırır).

## 13. Remotion sistemində qarşılıqlar (bu repo)

Yuxarıdakı mətndə adı çəkilən bəzi fayllar başqa (HTML əsaslı) iş axınındandır. Bu repoda eyni qayda bunlarla işləyir
(bütün əmrlər `reklam/remotion/` qovluğunda):

| Sənəddə | Bu repoda |
|---|---|
| `reel.src.sablon.html`, `spring(frame, preset)`, `enter()/exit()` | `src/ortak/hook.ts`: `SPRING`, `yay(f, f0, preset)`, `gir()`, `cix()`, `gorun()`, `ZONA`, `ALTYAZI`, `kenBurns()`, `nefes()`, `mulberry32()` |
| 5 qat (fon, ton, gren+vinyet), altyazı | `src/ortak/Qatlar.tsx`: `Fon`, `Ton` (pivot), `GrenVinyet`, `Altyazi`, `ZonaXetleri` (yalnız QA kadrlarında) |
| `SCENES` cədvəli, `hook_H1(t)`… | `src/sablon/Video.tsx`: `SAHNELER` + `sahneSec()`, `hookH1/hookH2/hookH3(f)` |
| `build.py DIR H2` → `work/reel_H2.html` | `node render.mjs skriptN --hook H2` → `cikti/skriptN_H2.mp4` (H1: `cikti/skriptN.mp4`) |
| `sheet.py` (hook kontakt vərəqi) | `node kadr.mjs skriptN [--hook H2] --hookpano` → `cikti/skriptN[_H2]_hook.jpg` (kadr 0, 6, 12, 20, 35, 45, 60, 75, 90; zona xətləri ilə) |
| ~40 kadrlıq vərəq | `node kadr.mjs skriptN --say 40 --zona` |
| `uz-qabigi.png` | `node kadr.mjs skriptN [--hook H2] --uzqabigi` → `cikti/skriptN[_H2]_uz-qabigi.png` |
| `hookqa.py work/frames` | `node hookqa.mjs cikti/skriptN.mp4` — `render.mjs` sonda **özü işlədir** (hərəkət < 15 kadr, sabit > 2 s, LUFS/pik) |
| `mix.py` (−14 LUFS) | `render.mjs`: iki keçidli `loudnorm` → −14 LUFS, pik ≤ −1,5 dBTP |
| `soz-vaxtlari.json` | `public/skriptN/kelimeler.json` (`ses.mjs` yaradır), anlar `an(sətir, söz)` |
| `dl/beats.json`, `beats.py` | Hələ yoxdur: videolarda musiqi işlədilmir. Beat-grid arxetipində zərbələr söz vaxtlarına bağlanır. Musiqi əlavə olunanda musiqi danışıqdan ≥10 dB aşağı olmalıdır. |
| `stil-karti.md` / `sahne_plani.md` | `reklam/skriptN/sahne_plani.md` — "Hook 0–3 s" bloku (bölmə 3) stil kartından sonra, səhnə planından əvvəl |
| `MEZMUN_PLANI`, strategiya bölmə 6.1, `LAYIHE_VIDEO_TELIMATI.md` | Bu repoda yoxdur. H1/H2/H3 mətnləri `sahne_plani.md`-də yazılır; iş axını `reklam/AGENT_VIDEO_PROMPT.md`-dədir. |

**Bulud mühiti:** `kadr.mjs` və `render.mjs` `/opt/pw-browsers`-dakı hazır Chrome Headless Shell-i özü tapır
(və ya `REMOTION_BROWSER` dəyişəni). Remotion öz brauzerini yükləyə bilmirsə də işləyir.

**Köhnə sənədlərlə ziddiyyət:** `Claude Animasyon Sistemi.md` və `ozansihay-motion/` (klişe siyahısı daxil) hook,
Ken Burns/nəfəs, pop/elastik, altyazı yeri, təhlükəsiz zona, giriş/çıxış, LUFS barədə fərqli yazırsa — bölmə 11 keçərlidir.
