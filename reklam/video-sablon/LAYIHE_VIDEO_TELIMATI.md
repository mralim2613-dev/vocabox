---
name: layihe-video
description: İstənilən layihə üçün hazır skriptdən Reels, Shorts, TikTok və tanıtım/lansman videoları hazırla — brend rəngləri, loqo, şrift və məhsul görüntüləri aktiv layihənin fayllarından avtomatik götürülür; ElevenLabs səsləndirmə, Codex Sound effektləri və ayrıca fon musiqisi, sözə bağlı yaşıl altyazı, irəliləyiş xətti, 30 FPS kadr-kadr render. İstifadəçi “reels düzəlt”, “video hazırla”, “tanıtım animasiyası”, “bu skripti videoya çevir”, “promo”, “lansman videosu”, “sosial media üçün video” deyəndə və ya skript/hook şəkli göndərəndə, hətta “video” sözünü işlətməsə belə animasiyalı sosial paylaşım istəyəndə bu təlimatı tətbiq et.
---

# Layihə videosu (universal)

Məqsəd: hər layihədə **eyni texnika və keyfiyyət**, amma **həmin layihənin öz brendi** ilə video. Brendi (loqo, rənglər, şrift, ad, məhsul görüntüsü) aktiv layihənin fayllarından tap; heç vaxt başqa layihənin brendini işlətmə.

> **Hook (0–3 s), təhlükəsiz zona, giriş/çıxış, qatlar, LUFS və QA üçün üstün qayda: `HOOK_SISTEMI.md`** (2026-12-04). Bu fayldakı rəqəmlər ona uyğunlaşdırılıb; fərq görsən, `HOOK_SISTEMI.md` keçərlidir.

İstifadəçi developer olmaya bilər: hər addımdan sonra sadə dildə nəyin dəyişdiyini və necə yoxlayacağını qısa izah et. İstifadəçi başqa dildə yazırsa, həmin dildə cavab ver.

---

## 1. Dəyişməz qaydalar

Bu qaydalar layihədən asılı deyil. Yalnız istifadəçi açıq şəkildə istəsə dəyiş.

**Skript.** İstifadəçinin verdiyi skriptlə işlə: sözləri, sırasını və mənasını dəyişmə, yeni skript yazma. Skript yoxdursa, istifadəçidən istə.

**Səs.**
- İstifadəçinin verdiyi səs yazısı varsa onu olduğu kimi istifadə et. Hazır səs yoxdursa səsləndirməni ElevenLabs MCP ilə, `eleven_v4` modelində et.
- Xüsusi göstəriş yoxdursa, səs **“Abbas - Engaging Delivery”**dir (`creative_list_voices(search="Abbas")`). Skript başqa dildədirsə, həmin dildə danışan səs seç və bunu istifadəçiyə de.
- **Səs effektlərini və mühit səslərini Codex Sound vasitəsilə yarat.** Hərəkətin vaxtını, mənbəyini, məsafəsini, müddətini və sönməsini təsvir et. Danışıq və musiqidən ayrı yarat. Effekti ekrandakı hadisəyə bağla, nitqi örtmədiyini yoxla. Bu seçim fon musiqisi qaydasını dəyişmir. Epidemic Sound yalnız fon musiqisi üçündür.
- Musiqinin və hər effektin montaj üçün seçilmiş səviyyəsini bir dəfə **×1,5** et (təxminən +3,5 dB). Danışıq səsinə bu artımı tətbiq etmə.
- Yekun qarışıq **−14 LUFS** (inteqral), pik ≤ −1 dBTP — `mix.py` iki keçidli loudnorm ilə avtomatik edir. Musiqi danışıqdan ≥10 dB aşağı qalır.

**Format.**
- Kadr tezliyi 30 FPS-dir. Reels/Shorts/TikTok üçün ölçü 1080×1920-dir. Tanıtım videosunda format deyilməyibsə, yenə şaquli et.
- Bütün video boyu aşağıda tək, kənardan kənara bir irəliləyiş xətti olsun. Qalınlığı 10 px-dir, səhnə keçidlərində sıfırlanmır.
- Xəttin doluluq düsturu: `u = clamp(t/T,0,1)`, `fill = (1 − 4^(−u)) / (1 − 1/4)`. Başlanğıc sürəti son sürətdən 4 dəfə yüksəkdir.

**Altyazı.**
- Ekranda eyni anda 1–3 sözlük bir sətir göstər, ən çox **16 simvol**. Sətir durğu işarəsində bitsin.
- Yer: `top 1150px`, x 192–888 (təhlükəsiz zonanın içində), 56 px 800.
- Deyilən sözün arxasında **yaşıl** fon (#16A34A, ağ mətn) olsun, yalnız həmin sözün səsdəki intervalında.
- Böyük altyazı paneli olmasın, sözlər yerində oynamasın.

**Vaxtlama.**
- Hər səhnə hadisəsini skriptin sözünə bağla. Söz vaxtları ayrıca `soz-vaxtlari.json` faylında saxlanır.
- Hərəkət sözdən 0–3 kadr qabaq başlaya bilər (ən çox 0,10 s). Altyazının yaşıl vurğusu isə sözün öz intervalındadır.
- Kamera hərəkəti ən azı 0,7 s çəksin, yumşaq başlayıb yumşaq dayansın.
- **Kadr 0 = üz qabığı:** hook başlığı (≤10 söz) 0-cı kadrda tam oxunur. Görünən hərəkət **15-ci kadrdan əvvəl** (tövsiyə 3–12) başlayır.
- HIT → 15–20 kadr HOLD → BUILD (1,0–3,0 s). Hər 2–4 s-də sıfırlama. **Heç bir kadr 2 s-dən çox tam sabit qalmır** (idle: Ken Burns 1→1,08, nəfəs, parallaks).
- Musiqi vuruşlarına bağlanan hadisələr üçün `beats.py` → `dl/beats.json`.

**Təhlükəsiz zona.** Bütün mətn, altyazı və vacib vizual **x 96–888, y 288–1248** qutusunda olsun (yuxarı 288, aşağı 672, sol 96, sağ 192 px istisna). Mərkəzlənmiş mətn hər iki tərəfdən 192 px (x 192–888). Boşluqlar açıq `px` ilə.

**Texniki yazı yoxdur.** Kadrda BPM, FPS, kadr nömrəsi, "HOOK", "SƏHNƏ 01", spring/damping, mühərrik adı kimi istehsal məlumatı heç vaxt görünmür — yalnız kod şərhində. İstisna: real tətbiq ekranındakı real məlumat sübutdursa.

### Ödəniş problemi

**ElevenLabs ödəniş xətası verərsə** (məsələn, `charging_failed`, ödənilməmiş hesab və ya ödənişə bağlı kredit çatışmazlığı), təkrar ödəniş cəhdi etmə və başqa səs seçmə. İstifadəçidən əlavə təsdiq gözləmədən eyni cavabda birbaşa köçürülə bilən peşəkar səsləndirmə təlimatını və tam transkripti ver.

1. Səs adı, model, dil, hədəf müddət, danışıq tempi, səsin xarakteri və fasilələri göstər. Başqa alətdə əvvəlki söhbətə ehtiyac qalmasın. Azərbaycan dilində Vocabox üçün bir nəfərlə danışan gənc, səmimi, inamlı və dinamik ton seç. Süni reklam intonasiyasından qaç. Xüsusi adların, rəqəmlərin və alınma sözlərin oxunuşunu ayrıca göstər.
2. Rejissor təlimatını və oxunacaq tam mətni iki ayrı köçürülə bilən blokda ver. Skriptin bütün cümlələrini və ardıcıllığını saxla. Hər cümlənin və mühüm məna keçidinin önündə kvadrat mötərizədə həmin cümləyə uyğun emosiya, ton, sürət, məna vurğusu və lazım olan fasiləni qeyd et. Məsələn, [Maraqla, “qırx saniyə” sözlərini vurğula, sualın sonunda tonu qaldır], [Qısa fasilə, 0,3 saniyə], [Həyəcanla, gülümsəyərək]. Bu qeydlərin səsləndirilməməsini, yalnız təmiz danışıq ixrac edilməsini yaz. Qısa nümunə ilə kifayətlənmə.
3. İstifadəçiyə səsi WAV və ya MP3 kimi göndərməyi de. Hazır səs gələndə onu birbaşa istifadə et. TTS-i yenidən çağırma. Söz vaxtlarını həmin yazıdan çıxar, səhnələri, yaşıl altyazı vurğularını və effektləri yenidən vaxtla. Son qarışığı dinlə və yoxla.

### Oxunuş

**Vurğu.** Skriptin dilində hər sözün vurğulu hecasını ayrıca yoxlama qeydində göstər. Azərbaycan dili üçün orfoepiya normalarının 6-cı bölməsinə əsaslan. ElevenLabs-ə gedən mətndə vurğu üçün apostrof, kəskin vurğu və ya əlavə simvol işlətmə, mətni adi orfoqrafiyada saxla. Hər cümlənin əsas fikir sözünü və tonun istiqamətini qeyd et.

**Dürüstlük.** Yalnız yoxladığın render və səs barədə nəticə bildir. Yoxlaya bilmədiyini (məs. tələffüzü qulaqla) açıq de. Sxematik məlumatı ("Sol 3 / Sağ 7" kimi) sxematik kimi qeyd et. Uydurma rəqəm, rəy və ya iddia əlavə etmə.

---

## 2. Brendi layihədən çıxar (ən vacib yeni addım)

Hər şeydən əvvəl aktiv layihəni oxu və `brend.md` faylına yaz. Aşağıdakı yerlərə ardıcıl bax; birinci tapılan etibarlı mənbəni götür və mənbəni qeyd et.

| Nə | Harada axtar |
|---|---|
| **Ad, şüar** | `app.json`/`app.config.*` (`name`), `package.json` (`name`, `description`), `README*`, `<title>` və `<meta name="description">`, `manifest.json`, landing səhifənin hero mətni |
| **Loqo** | Adında `logo`/`brand`/`icon` olan SVG/React komponentləri (`components/*Logo*`, `BrandFullLogo`, `LogoIcon`), `assets/`, `public/`, `static/`, `src/assets/` qovluqlarındakı `logo.svg/png`, `favicon.svg`, `app.json` → `icon`, `adaptive-icon`, `apple-touch-icon` |
| **Rənglər** | Tema faylları: `theme.ts/js`, `colors.ts`, `tailwind.config.*` (`theme.extend.colors`), CSS `:root{--...}` dəyişənləri, `styles/variables.scss`, MUI/Chakra tema obyektləri, `app.json` → `splash.backgroundColor`/`primaryColor` |
| **Şrift** | `@font-face`, Google Fonts linkləri, `expo-font`/`useFonts`, `tailwind fontFamily`, `next/font`, `package.json`-dakı `@fontsource/*`, `assets/fonts/` |
| **Məhsul görüntüsü** | Əsas ekranlar (`app/`, `pages/`, `src/screens/`), mövcud ekran şəkilləri (`screenshots/`, `playstore_assets/`, `docs/`), demo videolar, layihənin veb versiyası (lokal işə sal və Playwright ilə çək) |

**React/TSX loqosu:** `<Path d="...">` və `fill` dəyərlərini çıxarıb adi inline SVG-yə çevir. `fill={colors.primary}` kimi istinadları tema faylından həll et.

**Tema faylı yoxdursa, rəngləri loqodan çıxar:**
```bash
python3 - <<'PY'
from PIL import Image
im=Image.open('logo.png').convert('RGBA');im.thumbnail((256,256))
px=[p[:3] for p in im.getdata() if p[3]>200 and not (p[0]>240 and p[1]>240 and p[2]>240)]
q=Image.new('RGB',(len(px),1));q.putdata(px);q=q.quantize(5)
pal=q.getpalette()[:15];cnt=sorted(q.getcolors(),reverse=True)
print(['#%02x%02x%02x'%tuple(pal[i*3:i*3+3]) for _,i in cnt])
PY
```
(SVG-dirsə `fill`/`stroke` dəyərlərini sayıb ən çox işlənəni götür.)

**Rolları təyin et** (`brend.md`-də cədvəl):
- `--p`: əsas rəng, ən doymuş brend rəngi.
- `--pd`: əsas rəngin tünd variantı, kölgə və basılmış düymə üçün.
- `--pl`: əsas rəngin ~92% açıq variantı, açıq fon üçün.
- `--y`: vurğu rəngi, ikinci brend rəngi. Yoxdursa, əsas rəngə uyğun isti tamamlayıcı rəng seç və bunu qeyd et.
- `--yd`: vurğunun tünd variantı.
- `--tx`: mətn rəngi, əsas rəngin çox tünd variantı (məs. L≈12%).
- `--mu`: ikinci dərəcəli mətn rəngi.

Kontrast yoxla: mətn ağ fonda ≥ 4.5:1, ağ mətn `--p` üstündə ≥ 4.5:1 olmalıdır. Çatmırsa, tonu tündləşdir və qeyd et.

**Dayan və soruş**, əgər:
- loqo tapılmırsa;
- bir neçə loqo var və hansının əsas olduğu aydın deyilsə;
- tapılan rənglər bir-birinə zidd gəlirsə (məs. tema ilə loqo fərqlidirsə).

Bu halda bir mesajda tapdıqlarını göstər və istifadəçidən seçmək istə.

`brend.md` nümunəsi:
```
Ad: X · Şüar: "..." (mənbə: README.md:3)
Loqo: components/BrandLogo.tsx → assets/logo.svg (inline SVG-yə çevrildi)
Rənglər: --p #1E6FFF (theme.ts:12) · --pd #0B47B8 · --pl #EAF1FF · --y #FFB020 (theme.ts:20) · --tx #0C1A33 · --mu #5B6B85
Şrift: Poppins (app/_layout.tsx useFonts) — yoxdursa Inter
Məhsul görüntüləri: playstore_assets/screenshots/*.jpg, lokal veb: npm run web → http://localhost:8081
```

---

## 3. Vizual üslub (sabit qalır, rənglər brenddən gəlir)

Üslub təmiz və qatlı olsun: yumşaq kölgələr, yuvarlaq kartlar. Neon qradiyent işlətmə; kağız teksturası yox, amma 3–5% gren + vinyet (5-ci qat) məcburidir.
- **Fon:** `#fff`, üstündə `radial-gradient(ellipse 950px 760px at X% Y%, var(--pl), #fff 72%)`; mərkəz yavaş sürüşür (X=50±3, Y=42±2,5). Brendin fonu tünddürsə, eyni quruluşu tünd tonlarla qur.
- **Kart:** ağ fon, radius 36 px, kölgə `0 18px 50px rgba(<--p RGB>,.13), 0 0 0 2px <--pl>`.
- **Pill (nəticə nişanı):** radius 999, 48 px 800 qalınlıq. Fonu `--p` və ya `--y` olur, energetic spring ilə açılır.
- **Çip:** ağ fon, 2 px açıq haşiyə. Aktiv halda `--p`, seçilmiş halda `--y`.
- **Toxunma göstəricisi:** ağ dairə və `--p` rəngli halqa. Basanda 0,82 ölçüyə enir (playful spring), içi yumşaq `--y` ilə dolur. Yayılan dalğa/halqa (shockwave) yoxdur.
- **Telefon çərçivəsi:** rəng `--tx`-ə yaxın tünd ton, radius 60, ekran radiusu 46.
- **5 qat (aşağıdan yuxarı):** 1) sürüşən qradiyent fon (mərkəzi yavaş hərəkət edir) → 2) struktur: real ekranlar, kartlar, sxemlər → 3) kinetik hook tipoqrafiyası və fokus sübutu → 4) rəng tonu / işıq sürüşməsi (pivot: problem tonu → brend tonu) → 5) 3–5% gren (toxumu kadr nömrəsi) + yumşaq vinyet.
- **Şrift:** brend şrifti. Tapılmasa və ya lazımi hərfləri (məs. Ə ğ ı İ ö ş ü ç) dəstəkləməsə, Inter işlət. Ölçülər: başlıq **≥ 56 px** (hook başlığı 76–96 px) 800 qalınlıq, altyazı 56 px 800, ikinci dərəcəli etiket ≥ 28 px.
- **Hərəkət:**
  - **yalnız mürəkkəb giriş:** opacity + translateY + scale (istəyə görə blur 8→0); tək opacity fade və xətti giriş yoxdur;
  - **spring presetləri:** crisp 200/300/1 (real ekran, kart, kamera), energetic 14/200/0,8 (hook başlığı, pill, CTA), playful 6/180/0,4 (möhür, toxunma); `back` easing işlədilmir;
  - giriş ~20 kadr, çıxış ~10–12 kadr (30–50% sürətli);
  - sıçrayış parabolası `−4·h·u·(1−u)`, üstəlik kiçik ikinci sıçrayış (izlənən obyekt üçün);
  - ardıcıl elementlər arasında 3–6 kadr (0,1–0,2 s) fasilə.
- **İzlənən obyekt:** hər video üçün bir əsas obyekt seç (top, kart, sənəd, məhsul) və səhnələri onunla bağla. Hook-dakı obyekt sonda geri qayıda bilər.
- **Real məhsul:** ən azı bir səhnədə layihənin real UI-ı, sayt və ya məhsul görüntüsü görünsün. İctimai videoda şəxsi məlumatı uydurma nümunə ilə əvəz et.

---

## 4. İş axını

1. **Brend** — 2-ci bölmə → `brend.md`.
2. **Material** — skript (`skript.txt`), hook/CTA şəkilləri, yayım yeri, çağırış. Çatışmayanları bir mesajda soruş; əldə olanı təkrar istəmə.
3. **Vurğu qeydi** — `vurgu-yoxlama.md`.
4. **Hazır səs yoxdursa səsləndirmə** — `creative_generate_speech(model_id="eleven_v4", voice_id=<Abbas>)`.
   - Mətnin başına bir ümumi oxunuş teqi qoy (məs. `[curious] [engaging]`).
   - Əlavə teq yalnız vacib məna keçidlərinə: tanıtım hissəsinə `[excited]`, CTA-ya `[warmly]`.
   - Standart olaraq 2 variant gəlir. Təkrar çağırma, çünki hər çağırış kredit xərcləyir.
5. **Söz vaxtları**
   - İstifadəçi WAV və ya MP3 göndərəndə faktiki səsi skriptlə tutuşdur, söz vaxtlarını həmin fayldan çıxar. Aşağıdakı node addımlarını yalnız ElevenLabs daxilində yaradılmış audio üçün icra et.
   - `creative_add_flow_asset_node(modality="audio", generation_id=…)` ilə node yarat.
   - Sonra `creative_transcribe_audio(model_id="eleven_scribe_v1", connect_from=[node])` çağır.
   - Nəticəni `creative_get_flow_run_status` ilə gözlə və `words` siyahısını götür.
   - Fasilələri ölç: `ffmpeg -i vo.mp3 -af silencedetect=noise=-38dB:d=0.18 -f null -`. Fikirlər arası fasiləsi 0,2–0,45 s olan variantı seç.
   - Diqqət: transkripsiya skriptin mətnini olduğu kimi qaytarır. Bu, səsin skriptə uyğunlaşdırılmasıdır, tələffüzün yoxlanması deyil. Tələffüzü istifadəçinin dinləməsini xahiş et.
6. **Effektlər** üçün Codex Sound `generate_audio` ilə ayrıca səs yarat. Səhnəyə uyğunlaşdır, vaxtı və səviyyəni yoxla. Fon musiqisini ayrıca idarə et.
7. **Stil kartı** — `stil-karti.md`:
   1. əsas fikir və onu göstərən vizual üsul;
   2. material, səhnələrin düzülüşü və ritm;
   3. şrift və seçim səbəbi;
   4. brenddən götürülən fon, mətn və vurğu rəngləri;
   5. yadda qalan bir detal;
   6. səs: səsləndirmə, fon musiqisi və səssiz hissələr;
   7. istifadə edilməyəcək üç element.

   Üç istiqamət düşün, birini seç və bir cümlə ilə əsaslandır.
7a. **Hook storyboard-u (0–3 s)** — H1/H2/H3 üçün `HOOK_SISTEMI.md` §3 blokunu doldur: arxetip, SAY / WRITE (≤10 söz, səsi sözbəsöz təkrarlamır) / SHOW, kadr 0, ilk hərəkət kadrı, HIT-HOLD-BUILD, pivot. Kodu yazmazdan əvvəl istifadəçiyə göstər.
8. **Kompozisiya** — `reel.src.sablon.html` skeleti ilə (5-ci bölmə): hər səhnə ayrıca funksiya + `SCENES` aralığı, hook `hook_H1/H2/H3`.
9. **Səssiz yoxlama** — əvvəl hookun 4–6 əsas kadrı (0, HIT, HOLD sonu, BUILD, pivot, 3 s), sonra ~40 yoxlama kadrı: bütün səhnələr, keçidlərin ortası, 0/1/3/6/10/son saniyə. Kontakt vərəqində (`sheet.py`) yeni təhlükəsiz zona çəkilir. `HOOK_SISTEMI.md` §10 siyahısını keç, ən böyük 3 qüsuru düzəlt, sonra tam render et. Tam render-dən sonra `hookqa.py`.
10. **Render → qarışıq → kodlaşdırma → yoxlama** (5-ci bölmə).
11. **Şablon testi** — şablon təəssüratı yaradan seçimləri say: kadrda texniki yazı (BPM, FPS, Kadr, Hook, Səhnə), shockwave/lens flare/RGB split/hissəcik partlayışı, ilk 3 saniyədə loqo intro, neon qradiyent, hər şeyin mərkəzlənməsi, eyni kart şəbəkəsi, təkrarlanan altdan-sürüşmə, sözbəsöz sıçrayan altyazı, səbəbsiz effekt, hər səhnədə eyni keçid.
    - 0–1 seçim: davam et.
    - 2–3 seçim: səbəblərini yoxla.
    - 4 və daha çox: ən çox nəzərə çarpan ikisini düzəlt və yenidən bax.

    Loqonu örtüb bax: video başqa layihə ilə qarışmırmı? Səsi bağlayıb bax: 0-cı kadr və ilk 3 saniyə aydındırmı?
12. **Təhvil:**
    - fayllar: video, ayrıca üz qabığı (**0-cı kadr**; zəifdirsə hook düzəldilir), `brend.md`, stil kartı, vurğu qeydi, lisenziyalar;
    - yoxlamanın nəticəsi: kadr sayı, FPS, səs səviyyələri;
    - yoxlanmayanlar, dürüst şəkildə.

---

## 5. Texniki boru xətti (kod)

### Qovluq
```
<video>/ skript.txt brend.md vurgu-yoxlama.md stil-karti.md soz-vaxtlari.json lisenziyalar.txt
        dl/ (yüklənmiş fayllar — yalnız data; beats.json)  work/ (reel.src.html, reel.html, reel_H2.html, reel_H3.html, frames/, mix.wav, mix14.wav)  <ad>.mp4  uz-qabigi.png
```
Şəbəkə bloklayırsa (`CONNECT tunnel failed 403`), `elevenlabsusercontent.com` və `audiocdn.epidemicsound.com` hostlarını mühit ayarları ilə istə.

### Söz vaxtları
```python
import json
ws=json.load(open('dl/words.json'));ws=ws['words'] if isinstance(ws,dict) else ws
ws=[w for w in ws if w.get('type','word')=='word' and not w['text'].startswith('[')]
out=[{'i':i,'text':w['text'],'start':round(w['start'],3),'end':round(w['end'],3)} for i,w in enumerate(ws)]
json.dump(out,open('soz-vaxtlari.json','w'),ensure_ascii=False,indent=1)
assert [w['text'] for w in out]==open('skript.txt').read().split(), 'səs skriptdən fərqlənir'
```

### Kompozisiya skeleti (`work/reel.src.html`, 1080×1920)
Başlanğıc nöqtəsi: **`reklam/video-sablon/reel.src.sablon.html`** → `work/reel.src.html` kimi kopyala. (`reel.src.ornek.html` = video06, hook sistemindən əvvəlki nümunə — yalnız istinad.)
Skeletdə hazır olanlar:
- `render(t)` saf funksiyası; CSS animasiyası, `setTimeout`, `Date.now()`, toxumsuz `Math.random` yoxdur; təsadüf üçün `mulberry32(seed)`.
- `W('söz',n)` / `IX()` — hadisələr yalnız söz vaxtlarından (`E={...}`); `OFF=0.4` (səsin videoda başladığı an), `LEAD=2/30`.
- `spring(san, 'crisp'|'energetic'|'playful')`, `pose(t,a,b,{preset,y,s,blur,from0})` + `put(el,pose)` — mürəkkəb giriş (~20 kadr) və sürətli çıxış (~11 kadr). `from0:true` = 0-cı kadrda hazır olan hook başlığı.
- `kb()` Ken Burns 1→1,08 və `breathe()` — idle hərəkət.
- `SCENES=[[id,başla,bitir,funksiya],...]` — hər səhnə ayrıca funksiya; hook `hook_H1/H2/H3`, variant `__HOOK__` ilə seçilir.
- 5 qat: `#bg` (sürüşən qradiyent), `#world` (səhnələr), `#tone`+`#sweep` (pivot), `#grain` (4%, toxum = kadr) + `#vig`.
- Altyazı `top:1150px`, x 192–888, 56 px, ≤16 simvol; irəliləyiş xətti.
Yığmaq: `python3 -I work/build.py "$PWD" [H1|H2|H3]` → `work/reel.html` / `work/reel_H2.html`. `build.py` `__WORDS__`, `__HOOK__`, `__LOGO__` və `__IMG_ad__` (img/ad.png|jpg|svg) yer tutucularını avtomatik doldurur.
İzlənən obyektin dünya koordinatını kamera transformu ilə ekran koordinatına çevir: `x'=(x−cx)·s+cx`.

### Yoxlama kadrları və tam render (Playwright)
```js
// node frames.js reel.html out <başla_s> <bitir_s>     — 3 prosesi paralel işə sal
const {chromium}=require('playwright');const [,,html,out,a,b]=process.argv;
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+require('path').resolve(html));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 for(let f=Math.round(a*30);f<Math.round(b*30);f++){await p.evaluate(t=>render(t),f/30);
  await p.screenshot({path:`${out}/f${String(f).padStart(4,'0')}.png`})}await br.close()})();
```
Yoxlama kadrları üçün eyni kodu seçilmiş anlarla işlət. Kontakt vərəqi: `python3 -I ../video-sablon/sheet.py <kadrlar> <png> 8` — qırmızı düzbucaqlı [96,288,888,1248], narıncı x=192.
Tam render-dən sonra: `python3 -I ../video-sablon/hookqa.py work/frames` (15-ci kadrdan əvvəl hərəkət, ≤2 s sabit kəsik).

### Səs qarışığı (ffmpeg)
```python
# S=[(vaxt_s,'dl/kick.wav',seçilmiş_səviyyə,'fade'?)...]; MUS=0.06 (başlanğıc); BOOST=1.5; T=müddət; OFF=0.4
fl=[f'[0:a]aresample=48000,aformat=channel_layouts=stereo,adelay={int(OFF*1000)}|{int(OFF*1000)},apad,atrim=0:{T}[v]',
    f'[1:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{T},asetpts=PTS-STARTPTS,volume={MUS*BOOST},afade=t=in:d=0.6,afade=t=out:st={T-2.2}:d=2.2[m]']
for i,(t,f,v,*o) in enumerate(S,2):
    fd=',afade=t=out:st=1.6:d=0.9' if o else ''
    fl.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo{fd},volume={v*BOOST},adelay={int(t*1000)}|{int(t*1000)}[s{i}]')
fl+=['[m]'+''.join(f'[s{i}]' for i in range(2,len(S)+2))+f'amix=inputs={len(S)+1}:normalize=0:duration=first[bed]',
     '[v][bed]amix=inputs=2:normalize=0:duration=first[a]']
# ffmpeg -i vo.mp3 -t T -i music.mp3 -i sfx1 ... -filter_complex ';'.join(fl) -map [a] -c:a pcm_s16le mix.wav
```
Yoxla:
- `ffmpeg -i X -af ebur128=peak=true -f null -`;
- musiqi danışıqdan ≥ 10 dB aşağı olsun (başlanğıc kimi 0,06 seçimi ~11 dB verdi);
- ən yüksək nöqtə ≤ −1 dBFS olsun. Keçirsə, zərbə kimi kəskin effektləri ~0,45-ə endir.

Qarışıq özü ~−24 LUFS çıxır; `mix.py` onu iki keçidli `loudnorm=I=-14:TP=-1` ilə **−14 LUFS**-ə qaldırır (`work/mix14.wav`) və videoya onu yazır. Nisbətlər dəyişmir. Baş boşluğu çatmayanda ffmpeg dinamik rejimə keçir — nəticəni `ebur128` ilə yoxla.

### Kodlaşdırma və son yoxlama
```bash
ffmpeg -y -framerate 30 -i work/frames/f%04d.png -i work/mix14.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 \
  -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -t $T -movflags +faststart video.mp4     # -shortest İŞLƏTMƏ (kadr kəsir)
ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames,r_frame_rate -show_entries format=duration -of compact video.mp4
```
Kadr sayı `T×30`, `r_frame_rate` isə `30/1` olmalıdır. Sonra 0/1/3/6/10/son saniyələrdən kadr çıxarıb bax.

### Bilinən tələlər
- **SVG id toqquşması.** Eyni SVG səhifədə bir neçə dəfə olanda və ya `<defs>` `display:none` səhnədə qalanda, `url(#id)` boş çıxır və element solğun görünür. Hər nüsxəyə unikal id ver, hər səhnəyə öz `<defs>` qoy.
- **Kamera yaxınlaşanda izlənən obyekt altyazı zonasına düşə bilər.** Həmin müddətdə onu gizlət.
- **Kiçik şəkil.** Hook şəkli 600 px-dən kiçikdirsə, Lanczos ilə ×3 böyüt və yüngül unsharp ver. İstifadəçidən böyük versiya istə.
- **Gizli səhnə.** Görünməyən səhnəni `display:none` et, `visibility:hidden` yox.
- **Uzun render.** ~2000 kadr təxminən 10 dəqiqə çəkir. Fonda işlət və bitməsini gözlə.
- **Yeniləmə.** Səs yenilənəndə söz vaxtlarını yenidən çıxar. Hadisələr `W()` ilə bağlı olduğu üçün avtomatik köçür.

---

## 6. Lisenziyalar
`lisenziyalar.txt`-yə aşağıdakıları yaz:
- səsləndirmənin faktiki mənbəyi və məlumdursa səsin adı
- Epidemic Sound treklərinin adları və müəllifləri;
- Codex Sound ilə yaradılmış effektlər və onların səhnələri
- istifadə olunan açıq lisenziyalı şəkillər və onların lisenziyası;
- istifadəçinin verdiyi materiallar.

Epidemic Sound musiqisi işlənibsə, istifadəçiyə paylaşmadan əvvəl həmin musiqinin lisenziyasını yoxlamağı xatırlat.
