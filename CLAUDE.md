# Vocabox — Claude üçün davam təlimatı

> Bu fayl hər yeni sessiyada avtomatik oxunur. İstifadəçi Azərbaycan dilində yazır — **Azərbaycan dilində cavab ver.**
> Son yenilənmə: 2026-12-31. İş branch-ı: `claude/vocabox-sales-marketing-strategy-jwhgpk`.

## 1. Rolun
Vocabox-un **marketinq və satış şöbəsi** kimi işləyirsən: strategiya, məzmun planı, qısa şaquli reklam/kontent videoları (Reels/TikTok/Shorts).

## 2. Əvvəlcə oxu (bu sırayla)
1. `REKLAM_QAYDALARI.md` — **məcburi**, hər şeydən üstündür (Q1–Q6 qadağalar, CTA qaydası).
2. `SATIS_MARKETINQ_STRATEGIYASI.md` — strategiya, seqmentlər, satış skripti (DM).
3. `MEZMUN_PLANI.md` — 26 günlük məzmun planı (✅ = hazır video).
4. `reklam/video-sablon/HOOK_SISTEMI.md` — **hook (0–3 s) üçün üstün qayda** (istifadəçinin verdiyi "viral-animation-hooks" sənədi əsasında, orijinal: `reklam/sistem/viral-animation-hooks/SKILL.md`). Hook, təhlükəsiz zona, giriş/çıxış, qatlar, LUFS barədə ziddiyyətdə bu keçərlidir.
5. `reklam/video-sablon/LAYIHE_VIDEO_TELIMATI.md` — video istehsal təlimatı (istifadəçinin verdiyi "layihe-video" skill-i).
6. `reklam/hook-demo/` — yeni hook sisteminin canlı nümunəsi (10 köhnə videonun hook-u yenidən qurulub: `site/index.html` + `build_audio.py`). video01–06-nı şablon kimi götürmə, nümunə budur.

## 3. Sabit qərarlar (istifadəçi təsdiqləyib)
- **CTA həmişə mesaja (DM) yönləndirir** (Instagram DM / TikTok mesajları). Videoda platforma adı/loqosu yoxdur; "Mesaj yaz" balonu (kağız təyyarə ikonu).
- İstifadəçi hazır səsləndirmə göndəribsə, həmin faylla işlə. Səs yaratma mərhələsini keç.
- **ElevenLabs ödəniş xətası verərsə**, dərhal tam peşəkar transkript ver. Rejissor təlimatını və bütün cümlələr üçün [emosiya, ton, sürət, vurğu, fasilə] qeydləri olan oxunuş mətnini ayrı bloklarda təqdim et. `reklam/video-sablon/LAYIHE_VIDEO_TELIMATI.md` sənədindəki «Ödəniş problemi» bölməsinə əməl et.
- **ElevenLabs: əvvəl TƏK səs variantı** (`generations_count: 1`). Fasilələr 0,2–0,45 s-dirsə və problem yoxdursa ikinci yaratma.
- Səs: "Abbas - Engaging Delivery", `voice_id IVMbfLv3KqUc4qDj6Yif`, model `eleven_v4`. Flow: `6hkKJJWx8s3hvNRtbnqr` (yenisini də yaratmaq olar).
- Effektləri və mühit səslərini yalnız Codex Sound ilə yarat. Epidemic Sound yalnız fon musiqisi üçündür. Musiqi danışıqdan ≥10 dB aşağı. Hər videoda **fərqli trek** və fərqli vizual üslub (3+ oxda əvvəlkilərdən fərqlən).
- Tətbiq ekranları **yalnız real** (lokal veb versiya: `npx vite --port 5173`, Playwright 390×844 @3x). Tətbiqdə ispan dili seçimdə görünür — açıq dil siyahısını kadra salma (Q5). Alman dəstinin adı "Əsas — Goethe A1–B1"dir — kadra salma (Q6).
- **Rus dili videoları (5, 12-ci günlər) gözləmədədir** — istifadəçi əvvəl rus auditoriyasının əsas problemini anlamaq istəyir (təklif: story sorğusu, DM-lərdən qeyd, rəqib şərhləri).
- **Alman dili auditoriyası = imtahana hazırlaşanlar** (video05 bunun üçündür; 18-ci günün yerini tutur).
- Elm seriyası (Həftə 4, 21–26-cı günlər): rəqəmsiz, mənbəli, "beyin" iddiası yox.
- **Hook sistemi (2026-12-04):** bütün hook qaydaları yeni sənədə görə dəyişdirilib, ziddiyyətlərdə yeni sənəd əsas götürülüb (`HOOK_SISTEMI.md` §11). Qısaca: kadr 0 = üz qabığı (başlıq ≤10 söz hazır), hərəkət 15-ci kadrdan əvvəl, HIT-HOLD-BUILD, ≤2 s sabit kadr, spring + mürəkkəb giriş, 5 qat (gren/vinyet), zona x 96–888 / y 288–1248 (altyazı y 1150), WRITE səsi sözbəsöz təkrarlamır, −14 LUFS, kadrda texniki yazı yoxdur. video01–06 köhnə sistemlədir.

## 4. Hazır videolar (`reklam/videoNN-*/`, hər birində mp4, üz qabığı, skript, stil kartı, vurğu qeydi, lisenziyalar)
| # | Qovluq | Mövzu | Plan günü |
|---|---|---|---|
| 1 | video01-mense | Niyə daha bir dil tətbiqi? (CTA sonradan DM-ə dəyişdirilib, səs calanıb) | 1 |
| 2 | video02-serial | Bu sözü yenə görürəm (serial, F3+F2) | 2 |
| 3 | video03-is-ifadeleri | İşdə 5 ingilis ifadəsi | 3 |
| 4 | video04-leitner | Leitner qutuları (6 qutu, +1/−1) | 4 |
| 5 | video05-alman-imtahan | Alman dili, imtahana hazırlaşanlar | 18 əvəzinə |
| 6 | video06-sehvler | Söz öyrənəndə 3 səhv | 6 |

## 5. Açıq məsələlər / növbəti addımlar
- **Növbəti video:** 7-ci gün (serialdan lüğət) video02 ilə üst-üstə düşür → istifadəçiyə 8-ci günə (Almaniyada ilk həftə 5 söz) keçmək təklif olunub, **cavab gözlənilir**.
- **video03:** ingiliscə ifadələri Azərbaycan səsi oxuyur — aksent riski. Təklif: ingiliscə hissələri ingilisdilli səslə yaradıb calamaq. Cavab gözlənilir.
- video02: pleyer saatı saniyədə ~10 s irəliləyir (kiçik qüsur, istəsə düzəldilə bilər, səs krediti tələb etmir).
- Rus dili üçün story sorğusu mətni hazırlamaq təklif olunub.
- Strategiya bölmə 12-dəki sahib qərarları (qiymət, zəmanət, ödəniş yolu və s.) hələ təsdiqlənməyib → reklamlarda qiymət/pulsuz yoxdur.

## 6. Video istehsal axını (qısa)
Şablon: `reklam/video-sablon/` (HOOK_SISTEMI.md, reel.src.sablon.html, build.py, frames.cjs, sheet.py, mix.py, beats.py, hookqa.py; reel.src.ornek.html = köhnə video06 nümunəsi).
1. `reklam/videoNN-ad/{dl,img,work}` yarat; `brend.md`, `img/logo.svg`, `.gitignore`-u əvvəlki videodan; `build.py`, `frames.cjs`, `sheet.py`, `reel.src.sablon.html` (→ `work/reel.src.html`) isə **`reklam/video-sablon/`-dan** kopyala (video01–06-dakı köhnə skriptlər yeni zonaya/hook-a uyğun deyil).
2. `skript.txt` yaz (REKLAM_QAYDALARI yoxlaması, CTA = mesaj). ~45–65 söz, 20–30 s. Hook storyboard-u (H1/H2/H3: arxetip, SAY/WRITE/SHOW, kadr 0, HIT-HOLD-BUILD) — `HOOK_SISTEMI.md` §3; mətnlə birlikdə təsdiqə ver.
3. Hazır yazı varsa onu, yoxdursa uğurlu səsləndirməni istifadə et. `ffmpeg silencedetect` ilə fasilələri yoxla.
4. Hazır yazının söz vaxtlarını birbaşa çıxar. ElevenLabs-də yaradılan səs üçün transkripsiya axını belədir. `creative_transcribe_audio` (connect_from = TTS node id) → `dl/words.json` → `soz-vaxtlari.json` (skriptlə söz-söz assert).
5. Real ekranları Playwright ilə çək → `img/`.
6. Codex Sound effektlərini və varsa fon musiqisini ayrı saxla. Beat-grid arxetipi üçün `python3 -I ../video-sablon/beats.py dl/music.mp3 dl/beats.json`.
7. `work/reel.src.html` = `../video-sablon/reel.src.sablon.html`-dən (hər kadr `render(t)`; hadisələr sözlərə bağlı `W('söz')`; səhnələr `SCENES`-də ayrıca funksiya, hook `hook_H1/H2/H3`; `spring`/`pose` ilə mürəkkəb giriş; altyazı y=1150, təhlükəsiz zona x 96–888 / y 288–1248). `build.py`-ni şablondan kopyala (yer tutucuları özü doldurur: `__WORDS__`, `__HOOK__`, `__LOGO__`, `__IMG_ad__`).
8. `python3 -I work/build.py "$PWD" [H2]` → əvvəl hook kadrları `--at 0,0.2,0.5,1,2,3`, sonra bütün video → `python3 -I work/sheet.py work/checkN work/sheetN.png 8` → `HOOK_SISTEMI.md` §10 siyahısı, ən böyük 3 qüsuru düzəlt. (`rm` ilə glob silmə bloklanır — yeni checkN qovluğu yarat.)
9. Tam render: 3 paralel `frames.cjs` (0–a, a–b, b–TT) → `work/frames`.
10. `python3 -I ../video-sablon/hookqa.py work/frames` (hərəkət <15-ci kadr, ≤2 s sabit) → `python3 -I ../video-sablon/mix.py N MUS sfx.json videoNN.mp4` → yoxla: kadr sayı = T×30, 30/1, musiqi ≥10 dB aşağı, yekun −14 LUFS, pik ≤ −1 dBTP; final kadrlara bax.
11. Sənədlər: `vurgu-yoxlama.md`, `stil-karti.md` (hook storyboard-u ilə), `lisenziyalar.txt`, `uz-qabigi.png` (= 0-cı kadr); `MEZMUN_PLANI.md`-də günü ✅ et; commit + push; `SendUserFile` ilə mp4 + üz qabığını göndər.
12. Son montajı dinlə. Yalnız yoxladığın nəticəni bildir.
