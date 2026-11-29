# Dəyər seriyası — yeni AI agent üçün davam təlimatı

> Məqsəd: Gün 08-dən etibarən videolar Gün 07 ilə **eyni tipdə** davam etsin. Bu sənəd + `CLAUDE.md` + `AUDITORIYA_PROBLEMLERI.md` kifayətdir.
> **Nümunə (etalon) video:** `reklam/gun07/` — skript, stil kartı, kod, sənədlər. Hər yeni video ondan başlayır.

---

## 1. Yeni agentə veriləcək prompt (olduğu kimi kopyala)

> **Gün 18–26 üçün yenilənmiş prompt:** `AGENT_PROMPT_GUN18_26.md` (55–65 s, praktik dil, ortaq.py/render.sh axını). Aşağıdakı qısa prompt köhnədir.

```text
Vocabox repo-sunda işləyirsən. Branch: ccr-af0c972d-epacv7 (yoxdursa ondan yeni branch aç).
Əvvəlcə bunları tam oxu: CLAUDE.md, DEYER_DAVAM_TELIMATI.md, AUDITORIYA_PROBLEMLERI.md,
DEYER_SERIYASI.md, REKLAM_QAYDALARI.md. Etalon video: reklam/gun07/ (stil-karti.md, skript.txt,
work/reel.src.html). DEYER_SERIYASI.md cədvəlində statusu "hazırdır" olmayan ilk gündən davam et.
Hər video üçün DEYER_DAVAM_TELIMATI.md bölmə 3-dəki addımları sırası ilə et, bölmə 4-dəki
yoxlama siyahısından keç, sonra commit + push et və mp4 + üz qabığını mənə göndər.
Azərbaycan dilində cavab ver. Səsi qulaqla yoxlaya bilmədiyini mənə de.
```

Agentin bu alətlərə çıxışı olmalıdır: **ElevenLabs** (səs, transkripsiya) və **Epidemic Sound** (musiqi, effekt) konnektorları, **Playwright + Chromium** (kadr render, real ekranlar), `ffmpeg`, `node`, `python3`. Bulud sessiyasında bunlar hazırdır; başqa mühitdə əvvəl bunları yoxla.

---

## 2. Dəyişməz qaydalar (qısa)

| Mövzu | Qayda |
|---|---|
| Məzmun mənbəyi | `AUDITORIYA_PROBLEMLERI.md` (P1 kurs nəticəsizliyi, P2 üsul çoxluğu, P3 internet texnikaları, P4 danışanda söz tapmamaq). Skript real problemdən başlayır, fləşkartdan/tətbiqdən yox. Mövzu `DEYER_SERIYASI.md` cədvəlindən. |
| Hook | **Nəqli cümlə** (sual yox). Tip 1 müşahidə / tip 2 kontrast / tip 5 səhvin adı. 3 kanal eyni anda: ekran mətni (ilk kadrdan), səs (ilk cümlə), vizual hərəkət (ilk kadrdan). İlk saniyədə dil öyrənmə konteksti ("ingiliscə" + real ingiliscə söz/cümlə). "İNGİLİS DİLİ" nişanı yoxdur. |
| Quruluş | Hook → dəyər (tətbiqsiz də işləyən konkret üsul) → məhsul 5–10 s (1 funksiya, real ekran) → bağlanış (hook-a qayıdır) → CTA. 40–50 s, ~85–100 söz. |
| CTA | Səs: "Ətraflı məlumat üçün rəyə Vocabox yazın." Ekran: loqo + "Vocabox" + rəy balonunda **ortalanmış** "Vocabox" yazılır. |
| Ekranda yoxdur | "Gün N / 26", "Sabah: …", qiymət/pulsuz, faiz/statistika, nəticə/sürət vədi, tətbiqin təkrarı planladığı iddiası, ispan dili, Goethe/Oxford/rəqib adları. |
| Səs | ElevenLabs, voice_id `IVMbfLv3KqUc4qDj6Yif` (Abbas), `eleven_v4`, `generations_count: 1`, flow `6hkKJJWx8s3hvNRtbnqr`. Mətn **tək abzas**: `[curious] [engaging]` … `[confident]` (məhsul cümləsi önündə) … `[warmly]` (CTA önündə). Başqa teq, "...", dırnaq yoxdur. Səsdə ingiliscə söz demə (aksent) — ingiliscə yalnız ekranda. |
| Rəng | Yalnız `reklam/video-sablon/brend.css` dəyişənləri (`var(--p)` və s.). `build.py` brenddən kənar rəngi tapsa dayanır. |
| Fərqlənmə | Hər video əvvəlkindən ≥3 oxda fərqlənir: metafora/material, kompozisiya, imza öğə, hərəkət, musiqi (hər dəfə **yeni trek**). Rəng ox deyil. |
| Real ekran | Yalnız tətbiqin lokal veb versiyasından (`npx vite --port 5173`), Playwright 390×844 @3x. Ümumi kart sayı və dil siyahısı kadra düşmür (kəs). |
| Dürüstlük | Uydurma rəqəm, rəy, hekayə yox. Sxematik şeyləri stil kartında "sxematik" kimi qeyd et. |

---

## 3. Bir videonun istehsalı (addım-addım)

Qovluq: `reklam/gunNN/` (NN = iki rəqəm). Fayl adları Gün 07 ilə eynidir.

1. **Hazırlıq**
   ```bash
   mkdir -p reklam/gunNN/{dl,img,work}
   cp reklam/gun07/{.gitignore,brend.md} reklam/gunNN/ && cp reklam/gun07/img/logo.svg reklam/gunNN/img/
   cp reklam/video-sablon/deyer/{build.py,mix.py,frames.cjs,sheet.py} reklam/gunNN/work/
   ```
2. **Skript** → `skript.txt` (ekran üçün tək abzas, teqsiz). Bölmə 4 yoxlamasından keç.
3. **Real ekranlar** → `img/`. Tətbiqi işə sal (`npx vite --port 5173 &`), `reklam/video-sablon/deyer/cap/` skriptlərindən uyğununu götür:
   - `kart_axtar_seed.cjs` — `Math.random` toxumu ilə kart tapmaq (hansı toxumda hansı söz),
   - `flashkart_on_arxa.cjs` — fləşkartın ön/arxa üzü,
   - `yaddas_seviyyesi.cjs` — "Yaddaş səviyyəsi" seçimləri,
   - `zeif_kartlar_sessiya.cjs` — tətbiqdə real zəif kartlar yaradıb "Zəiflər" sessiyası,
   - `sehv_bir_qutu_geri.cjs` — yazaraq xatırla rejimində səhv cavab yazıb "Səhv cavab · Qutu 3 → 2" rəyini çəkmək (Gün 08).
   - `gun09_14.cjs` — Sözlər siyahısı, A1 filtri, Dil səviyyəsi B1, öz dəstində nümunə cümləli kart, fləşkart ön/arxa, 10 kartlıq məşq → "Bu gün məşq edilən" (Gün 09–14); `b1_kart.cjs` — yalnız B1 olan kartı tapmaq. `gun15_17.cjs` — məşq rejimi seçimi, variant/yazı kartları, "Mətn → lüğət" (prompt paneli, JSON yapışdırma, önbaxış, ayrıca dəstə əlavə, nümunə cümləli kart).

   **Gün 09-dan qısa yol:** səhnələri `work/parts.html`-ə yaz (`<!--CSS-->…<!--HTML-->…<!--JS-->`, JS-də `E={...}`, `function scenes(t){...}`, `const SFX=()=>[[t,'dl/x.mp3',v],...]`), sonra `python3 -I ../video-sablon/deyer/ortaq.py gen .` və `... build .` (altyazı, CTA, brend yoxlaması, `__IMG:ad__` şəkilləri avtomatik). Tam render + effekt siyahısı + qarışıq + yoxlama kadrları: `bash ../video-sablon/deyer/render.sh gunNN` (reklam/ qovluğundan). Diqqət: CSS id-lərində hex kimi oxunan adlar (`#feed`, `#fadeB`) brend yoxlamasını dayandırır.
   İstifadə: `node <skript> reklam/gunNN/img`. `build.py`-də `[('__X__','fayl_adı'), ...]` siyahısını yeni şəkillərə uyğunlaşdır.
4. **Səs**: ElevenLabs `creative_generate_speech` (yuxarıdakı parametrlər) → `dl/vo.mp3`. Fasilələr:
   `ffmpeg -i dl/vo.mp3 -af silencedetect=noise=-38dB:d=0.18 -f null - 2>&1 | grep -o "silence_\(start\|end\): [0-9.]*" > dl/sil.txt` (0,2–0,5 s normaldır, ikinci variant yaratma).
5. **Söz vaxtları**: `creative_transcribe_audio` (`eleven_scribe_v1`, `connect_from` = TTS node id) → `words_download_url`-dən `dl/words.json` → `python3 -I ../video-sablon/deyer/soz_vaxtlari.py` (gunNN qovluğunda) → `soz-vaxtlari.json`.
6. **Musiqi və effektlər**: Epidemic `SearchRecordings` (vokalsız, əvvəlkilərdən fərqli trek) + `SearchSoundEffects` → `DownloadRecording`/`DownloadSoundEffect` → `dl/` (linklər ~15 dəq-yə köhnəlir, dərhal yüklə).
7. **Kompozisiya**: `work/reel.src.html` — `reklam/gun07/work/reel.src.html`-i əsas götür (`/*__BREND__*/`, `W('söz',n)` hadisələri, altyazı, CTA balonu, `render(t)`). Diqqət: `İ` ilə başlayan sözlər `W()` ilə tapılmır (JS `toLowerCase` problemi) — başqa sözə bağla.
8. **Yoxlama kadrları**: `python3 -I work/build.py "$PWD"` → `node work/frames.cjs work/reel.html work/check1 --at 0,1,3,…` → `python3 -I work/sheet.py work/check1 work/sheet1.png 8` → şəkilə bax (ilk kadrda hook mətni + vizual görünürmü, mətn üst-üstə düşürmü, y 250–1536 zonası, sağ-aşağı 140 px boş). Düzəlt, yeni `checkN`.
9. **Tam render**: `N = ceil((son_söz_end + 0.4 + 2) * 30)`; 3 paralel `node work/frames.cjs work/reel.html work/frames a b`.
10. **Qarışıq**: `work/sfx.json` (`[[saniyə,"dl/x.mp3",səviyyə],…]`, səviyyə 0,14–0,3); musiqinin LUFS-u `ffmpeg -i dl/music.mp3 -t 60 -af ebur128 -f null -` → `MUS = 0.06*10**((-17 - LUFS)/20)` → `python3 -I work/mix.py N MUS work/sfx.json vocabox_gunNN.mp4`. Yoxla: kadr sayı = N, 30/1, musiqi danışıqdan ≥10 dB aşağı, pik ≤ −1 dBFS.
11. **Final**: mp4-dən kadrlar çıxar və bax; `uz-qabigi.png` (ən güclü kadr). Sənədlər: `stil-karti.md`, `vurgu-yoxlama.md`, `lisenziyalar.txt` (Gün 07 formatında). `DEYER_SERIYASI.md` cədvəlində ✅, `CLAUDE.md` §4.1 cədvəlinə sətir, `reklam/AGENT_VIDEO_PROMPT.md` "Videolar" cədvəlinə sətir, `CLAUDE.md` §5 "Növbəti video".
12. **Commit + push** (branch-a), mp4 + üz qabığını istifadəçiyə göndər, səsi dinləməsini xahiş et.

---

## 4. Göndərməzdən əvvəl yoxlama

- [ ] Hook nəqli cümlədir, ilk kadrda ekran mətni + vizual var, ilk cümlə dil öyrənmə kontekstini verir.
- [ ] Skript `AUDITORIYA_PROBLEMLERI.md`-dəki bir problemdən başlayır; məhsul hissəsi silinsə də video faydalıdır.
- [ ] Məhsul 5–10 s, 1 funksiya, **real** ekran; kart sayı/dil siyahısı görünmür.
- [ ] Q1 (səhv → bir qutu geri), Q2 (qiymət yox), Q3 (rəqəm/vəd yox), Q4 (AI = istifadəçinin öz köməkçisi), Q5, Q6.
- [ ] Səs formatı (tək abzas, 4 teq), tək variant; səsdə ingiliscə söz yox.
- [ ] Build brend yoxlamasından keçib; yeni musiqi; ≥3 oxda fərq.
- [ ] CTA balonunda "Vocabox" ortadadır; "Gün N / 26", "Sabah" yoxdur.
- [ ] Kadr sayı, FPS, səs səviyyələri yoxlanıb; final kadrlara baxılıb.

---

## 5. Hazır videolar (istinad)
Bax: `CLAUDE.md` §4.1. Gün 04–07 brend palitrasındadır; Gün 01–03 köhnə qaydalarla (brenddən kənar). Etalon: **Gün 07**.
