# Vocabox — Claude üçün davam təlimatı

> Bu fayl hər yeni sessiyada avtomatik oxunur. İstifadəçi Azərbaycan dilində yazır — **Azərbaycan dilində cavab ver.**
> Son yenilənmə: 2026-11-29 (Gün 18–26, seriya tamamlandı). İş branch-ı: `ccr-af0c972d-epacv7`.

**Dəyər seriyası (DEYER_SERIYASI.md, 26 video) tamamlanıb — yeni iş üçün istifadəçidən tapşırıq gözlə.** Məzmun/skript həmin sənəddən, texniki və vizual istehsal bu fayldan (bölmə 6) və `reklam/video-sablon/LAYIHE_VIDEO_TELIMATI.md`-dən. Qovluq: `reklam/gunNN/`, mp4: `reklam/gunNN/vocabox_gunNN.mp4`.

## 1. Rolun
Vocabox-un **marketinq və satış şöbəsi** kimi işləyirsən: strategiya, məzmun planı, qısa şaquli reklam/kontent videoları (Reels/TikTok/Shorts).

## 2. Əvvəlcə oxu (bu sırayla)
000. `AGENT_PROMPT_GUN18_26.md` — **Gün 18–26 üçün hazır prompt** (2026-11-29).
00. `DEYER_DAVAM_TELIMATI.md` — **yeni agent buradan başlayır:** hazır prompt, dəyişməz qaydalar, addım-addım istehsal, yoxlama siyahısı (etalon video: `reklam/gun07/`).
0. `DEYER_SERIYASI.md` — **cari iş:** 26 günlük dəyər seriyası (mövzu, skript, status).
0a. `AUDITORIYA_PROBLEMLERI.md` — auditoriyanın 4 real problemi (kurs nəticəsizliyi, üsul çoxluğu, internet texnikaları, danışanda söz tapmamaq) + hook tipləri (müşahidə / kontrast / səhvin adı, nəqli cümlə). **Skriptlər buradan başlayır, fləşkartdan yox.**
1. `REKLAM_QAYDALARI.md` — **məcburi**, hər şeydən üstündür (Q1–Q6 qadağalar, CTA qaydası).
2. `SATIS_MARKETINQ_STRATEGIYASI.md` — strategiya, seqmentlər, satış skripti (DM).
3. `MEZMUN_PLANI.md` — 26 günlük məzmun planı (✅ = hazır video).
4. `reklam/video-sablon/LAYIHE_VIDEO_TELIMATI.md` — video istehsal təlimatı (istifadəçinin verdiyi "layihe-video" skill-i).

## 3. Sabit qərarlar (istifadəçi təsdiqləyib)
- **Dəyər seriyasında (DEYER_SERIYASI.md) CTA:** "Ətraflı məlumat üçün rəyə "Vocabox" yazın." (2026-11-28 qərarı; DM qaydasına istisna). Seriyada məhsul hissəsində 1 funksiya kifayətdir; musiqi + effektlər var.
- **Köhnə videolarda CTA həmişə mesaja (DM) yönləndirirdi** (Instagram DM / TikTok mesajları). Videoda platforma adı/loqosu yoxdur; "Mesaj yaz" balonu (kağız təyyarə ikonu).
- **ElevenLabs: əvvəl TƏK səs variantı** (`generations_count: 1`). Fasilələr 0,2–0,45 s-dirsə və problem yoxdursa ikinci yaratma.
- Səs: "Abbas - Engaging Delivery", `voice_id IVMbfLv3KqUc4qDj6Yif`, model `eleven_v4`. Flow: `6hkKJJWx8s3hvNRtbnqr` (yenisini də yaratmaq olar).
- **Səs mətni formatı (video01–06-da işləyən, Gün 01-dən sonra məcburi):** bütün mətn **tək abzas** (sətir sonu yox); başda iki ayrı tək-sözlük teq `[curious] [engaging]` (və ya mövzuya uyğun `[concerned] [engaging]`); məhsul cümləsinin önündə `[confident]`; CTA-nın önündə `[warmly]`. Başqa teq yox: `[pause]`, vergüllü çox-sözlü teq (`[warm, conversational, unhurried]`), `[friendly]`/`[warm]` işlətmə. Mətndə "..." (ellipsis) və dırnaq işlətmə — dayanma üçün nöqtə/vergül. Gün 01 bu qaydaya uymurdu (DEYER skript bloku olduğu kimi göndərilmişdi).
- **Dəyər seriyasında ekranda "Gün N / 26" və "Sabah: ..." yoxdur** (2026-11-28 qərarı, Gün 02-dən).
- **Hook 3 kanalda** (Gün 03-dən): mətn hook-u (ilk kadrdan ekranda) + səs hook-u (ilk cümlə, aydın) + vizual hook (ilk saniyədə hərəkət). Ətraflı: DEYER_SERIYASI.md başlığı.
- **CTA rəy balonunda "Vocabox" ortalanır.**
- **Gün 15-dən: uzunluq 55–65 s (~130–140 söz) və praktik, konkret dil** ("gündə 15 dəqiqə ayır", "3 addım", "bu gün başla") — **nəticə vədi yox** (Q3 qüvvədədir; istifadəçi 2026-11-29-da "praktik, nəticəsiz" variantını seçib). Səs 65 s-dən uzun çıxsa, `ffmpeg atempo` ilə ≤1,05× sürətləndirilir və söz vaxtları eyni əmsalla bölünür (Gün 17).
- **Hook dil öyrənmə kontekstini ilk saniyədə verir** (Gün 04-dən): mətn hook-unda hədəf dil adı və ya "söz öyrən…" + real xarici söz (tərcüməsi ilə); səs hook-unun ilk cümləsində dil/söz öyrənmək; vizualda xarici söz kartı. Ayrıca "İNGİLİS DİLİ" nişanı/etiketi **qoyulmur** (2026-11-28 qərarı) — kontekst mətn hook-unun özündə və kartdakı sözdə verilir. **Hook sual cümləsi deyil, nəqli cümlədir** (2026-11-28 qərarı, Gün 07-dən) — həm mətn, həm səs hook-u; hook tipi istifadəçinin seçiminə görə.
- **Rəng palitrası = layihənin brend rəngləri** (`reklam/video-sablon/brend.css`, mənbə `src/styles/app.css`). `reel.src.html`-də `/*__BREND__*/` yer tutucusu olmalıdır, rənglər yalnız `var(--...)` ilə; `build.py` (`brend_check.py`) brenddən kənar rəngi tapsa dayanır. Fərqlənmə oxları rəng deyil: metafora/material, kompozisiya, hərəkət, imza öğə, şrift, musiqi. (Gün 01–03 bu qaydadan əvvəl hazırlanıb və brenddən kənardır.)
- Musiqi/effekt: Epidemic Sound MCP. Musiqi danışıqdan ≥10 dB aşağı. Hər videoda **fərqli trek** və fərqli vizual üslub (3+ oxda əvvəlkilərdən fərqlən — **rəng ox deyil**, rəng həmişə brenddir).
- Tətbiq ekranları **yalnız real** (lokal veb versiya: `npx vite --port 5173`, Playwright 390×844 @3x). Tətbiqdə ispan dili seçimdə görünür — açıq dil siyahısını kadra salma (Q5). Alman dəstinin adı "Əsas — Goethe A1–B1"dir — kadra salma (Q6).
- **Rus dili videoları (5, 12-ci günlər) gözləmədədir** — istifadəçi əvvəl rus auditoriyasının əsas problemini anlamaq istəyir (təklif: story sorğusu, DM-lərdən qeyd, rəqib şərhləri).
- **Alman dili auditoriyası = imtahana hazırlaşanlar** (video05 bunun üçündür; 18-ci günün yerini tutur).
- Elm seriyası (Həftə 4, 21–26-cı günlər): rəqəmsiz, mənbəli, "beyin" iddiası yox.

## 4. Hazır videolar (`reklam/videoNN-*/`, hər birində mp4, üz qabığı, skript, stil kartı, vurğu qeydi, lisenziyalar)
| # | Qovluq | Mövzu | Plan günü |
|---|---|---|---|
| 1 | video01-mense | Niyə daha bir dil tətbiqi? (CTA sonradan DM-ə dəyişdirilib, səs calanıb) | 1 |
| 2 | video02-serial | Bu sözü yenə görürəm (serial, F3+F2) | 2 |
| 3 | video03-is-ifadeleri | İşdə 5 ingilis ifadəsi | 3 |
| 4 | video04-leitner | Leitner qutuları (6 qutu, +1/−1) | 4 |
| 5 | video05-alman-imtahan | Alman dili, imtahana hazırlaşanlar | 18 əvəzinə |
| 6 | video06-sehvler | Söz öyrənəndə 3 səhv | 6 |

### 4.1 Dəyər seriyası (DEYER_SERIYASI.md)
| Gün | Qovluq | Mövzu | Stil xülasəsi |
|---|---|---|---|
| 01 | gun01 | Söz əzbərləyirsən, bir həftə sonra unudursan? (F2) | divar təqvimi + qrafit qövslər; Fraunces/Plex; soyuq kağız + təqvim qırmızısı; "Gentle Steps" |
| 02 | gun02 | Leitner qutuları nədir? (F2, ~1 dəq.) | kraft masa + 5 karton qutu + indeks kartları, "journey" kartı; Barlow Condensed + Newsreader italik; "Tilling Soil" |
| 03 | gun03 | Bir gündə 100 söz niyə işləmir (F2) | gecə-mavi fon, huni + banka, sarı söz çipləri, 3 kanallı hook; Space Grotesk + Caveat; "Walk Around" |
| 04 | gun04 | Tanımaq və xatırlamaq fərqlidir (F2 yazaraq xatırla) | **ilk brend-palitralı video**; tətbiqin UI dili (kart + yazı xanası), "suitable/uyğun"; Inter; "sockervadd"; real ekranlar lokal vebdən |
| 05 | gun05 | "Bilirəm" hissi aldada bilər (F2 fləşkart) | brend palitrası; kart + laym "əvvəl de!" qeydi + 1 s taymer, "circumstance/şərait"; Inter; "Mystery by the Night"; "İngilis dili" nişanı yoxdur |
| 06 | gun06 | Bildiyin sözü təkrarlamaq vaxt itkisidir (F2 yaddaş səviyyəsi) | brend palitrası; vaxt zolağı + "1′" jetonlar + ÇƏTİNLƏR/TANIŞLAR səbətləri; Inter; "Key to the City" |
| 07 | gun07 | Çətin sözlərə daha çox vaxt ayır (F2 Zəiflər) — **ilk problem-yönümlü video** (P4 danışanda ilişmək + P1/P3) | brend palitrası; danışıq balonlarında boşluqlar + "İlişdiyim sözlər" dəftəri; nəqli hook (müşahidə) + kontrast; Inter; "Matter of Time" |
| 08 | gun08 | Səhv etmək niyə faydalıdır (F2 bir qutu geri) — P1 ("bacarmıram") + P4 | brend palitrası; real "quiet/quite" səhvi + SİQNAL kartı + diaqonal 6 pilləli pilləkən (−1 pillə, sonra tullanaraq yuxarı); nəqli kontrast hook; Inter; "Backwards Walk" |
| 09 | gun09 | Söz dəftəri niyə yarımçıq qalır (F1 hazır kartlar) — P2/P3 | brend palitrası; spiral dəftər + qırmızı əlfəcin + fırlanan təkrar halqası, "arxiv → məşq"; Inter; "Heart & Soul" (akustik gitara) |
| 10 | gun10 | Söz siyahısı yığmağa vaxt itirmə (F1 A1 filtri) — P2/P3 | sonsuz sürüşən siyahı + vərəqlər + 5 laym kafeldən cümlə; Inter; "Last Minute Study" (lo-fi) |
| 11 | gun11 | A1–C2 nə deməkdir? (F1 dil səviyyəsi) — P2 | 6 xanalı səviyyə xətkeşi + sürgü + tanış/yeni zolaqları; Inter; "Observatory" (elektron) |
| 12 | gun12 | Sözü cümlə içində öyrən (F1 kartın nümunə cümlə xanası) — P4 | cümlə relsi + boşluğa oturan "afford" kafeli; Inter; "Luxe" (solo piano) |
| 13 | gun13 | Kartın ön/arxa tərəfi (F1 kart: tərcümə + ingiliscə izah) — P4/P1 | böyük 3D çevrilən kart "reliable/etibarlı"; Inter; "Up to Us" (funk) |
| 14 | gun14 | "Gündə neçə söz?" sualı səhvdir (F2 "Bu gün məşq edilən") — P3 | odometr sayğacları yeni ↔ təkrar + həftə dairələri; Inter; "Happy 4 U" (şən akustik) |
| 15 | gun15 | Variant seçmək, yoxsa yazmaq? (F2 3 rejim) — P3; 58,9 s | iki panel (variant ↔ yaz) + sözün yaşı + 15 dəqiqəlik halqa (5+10); Inter; "Forgotten" (synthwave) |
| 16 | gun16 | Oxuduğun məqalədən lüğət (F3 mətn → lüğət) — P2/P3; 57,7 s | məqalə vərəqi + laym marker + cümləli mini kartlar + 10′ saat; Inter; "Kind Particles" (ambient) |
| 17 | gun17 | AI köməkçindən lüğəti necə istəmək (F3 hazır prompt) — P3; 64,2 s | çat + yuxarıdan düşən 4 sorğu bloku + səliqəli cavab; Inter; "Thousand Arrows" (alt hip-hop) |
| 18 | gun18 | Hobbin üçün lüğət düzəlt (F3 ayrıca hobbi dəsti) — P3/P2; 61,7 s | resept kartı + ədviyyat rəfi (düşən söz bankaları), "simmer/zəif odda qaynatmaq"; Inter; "To Sebastian" (klassik caz) |
| 19 | gun19 | Sahənə aid lüğət: IT, tibb, hüquq (F3 təkrar sözləri yenilə) — P4/P1; 59,9 s | kartoteka şkafı (IT/Tibb/Hüquq siyirmələri) + "case" iki məna; Inter; "Be Mine" (sakit pop) |
| 20 | gun20 | Tələbələr üçün: dərslikdəki mətn kartlara (F3 dərs-dərs dəstlər) — P1; 57,1 s | lövhə + dərslik səhifəsi + bölmə ayırıcıları, "evidence/sübut"; Inter; "The King of Thieves" (orkestr pizzikato) |
| 21 | gun21 | Metroda 5 dəqiqə (F2 Zəiflər + fləşkart; oflayn 1 cümlə) — P1/P3; 58,1 s | metro xətti + sürüşən laym qatar + telefonda "although/baxmayaraq"; Inter; "Table For Two" (elektron bit) |
| 22 | gun22 | Yatmazdan əvvəl 5 dəqiqəlik rutin (F2 yazaraq xatırla + Yeni kartlar; bir qutu geri) — P1; 59,7 s | gündüz səması → gecə paneli + qalxan ay, 1′/3′/1′ pillələri, "receipt/qəbz"; Inter; "Längtan" (solo piano) |
| 23 | gun23 | Motivasiyanı itirməmək üçün 3 kiçik vərdiş (F2 qutular paneli: ara versən də kart qutusunda qalır) — P1/P3; 57,9 s | motivasiya dalğası ↔ pilləkən xətti + həftə zənciri, "habit/vərdiş"; Inter; "Tick Tick Tok" (indie folk) |
| 24 | gun24 | Valideynlər üçün: sözləri birlikdə təkrarlayın (F1 A1 filtri + Azərbaycanca ön üz) — P1; 56,5 s | məktəb ↔ ev + masa arxasında SƏN/UŞAQ (real uşaq görüntüsü yox), uçan "apple/alma" kartı; Inter; "It Really Makes Me Wonder" (sakit akustik) |
| 25 | gun25 | Müəllimlər üçün: dərs mətnindən söz dəsti (F3 "və ya fayl seç" CSV) — P1; 58,1 s | il-il vərəqlər + dolan söz cədvəli + CSV faylı + 3 şagird kafeli, "environment/ətraf mühit"; Inter; "Glimpse of a Bird" (simli ansambl) |
| 26 | gun26 | Dil öyrənməyə 5-ci dəfə başlayırsan? (F1 A2 filtri + F2 Qutu 3→4 / 3→2) — P1/P2/P3; 57,5 s | üstündən xətt çəkilən 4 "başla" bileti + 3 dayanacaqlı yol, "start over/yenidən başlamaq"; Inter; "Special about You" (indie pop) |

## 5. Açıq məsələlər / növbəti addımlar
- **Dəyər seriyası (26 video) tamamlandı** (2026-11-29). Növbəti iş istifadəçinin qərarı ilə: rus dili videoları (gözləmədə), Gün 01–03-ün brend rənglərinə keçirilməsi və ya yeni seriya. Gün 18-dən ElevenLabs flow: `KussYhanRtD6aMMYctzY` (köhnə flow bu hesabda əlçatan deyil); real ekran skripti `reklam/video-sablon/deyer/cap/gun18_26.cjs`, sənəd generatoru `reklam/video-sablon/deyer/sened.py`. 55–65 s, praktik dil (nəticə vədi yox). Skript AUDITORIYA_PROBLEMLERI.md-dən başlayır, hook nəqli (tip 1/2/5), 3 kanal + dil konteksti (nişansız); rənglər brend.css. Gün 09-dan istehsal aləti: `reklam/video-sablon/deyer/ortaq.py` (parts.html → reel.src.html → reel.html) + `render.sh` (kadrlar + effekt siyahısı + qarışıq + yoxlama). Qeyd: ingilis dəstində nümunə cümlə yoxdur (0/2970), izah isə hamısında var; tezlik sırası yalnız rus dəstindədir.
- **Gün 01–03 brend palitrasından kənardır** — istifadəçi istəsə səs krediti xərcləmədən yenidən rənglənə bilər. (Köhnə plandakı 7/8-ci gün sualı artıq aktual deyil.)
- **video03:** ingiliscə ifadələri Azərbaycan səsi oxuyur — aksent riski. Təklif: ingiliscə hissələri ingilisdilli səslə yaradıb calamaq. Cavab gözlənilir.
- video02: pleyer saatı saniyədə ~10 s irəliləyir (kiçik qüsur, istəsə düzəldilə bilər, səs krediti tələb etmir).
- Rus dili üçün story sorğusu mətni hazırlamaq təklif olunub.
- Strategiya bölmə 12-dəki sahib qərarları (qiymət, zəmanət, ödəniş yolu və s.) hələ təsdiqlənməyib → reklamlarda qiymət/pulsuz yoxdur.

## 6. Video istehsal axını
Dəyər seriyası üçün **aktual axın `DEYER_DAVAM_TELIMATI.md` bölmə 3-dədir** (şablon fayllar: `reklam/video-sablon/deyer/`, real ekran skriptləri: `reklam/video-sablon/deyer/cap/`, söz vaxtları: `reklam/video-sablon/deyer/soz_vaxtlari.py`, brend rəngləri: `reklam/video-sablon/brend.css`). Köhnə videoNN axını (DM CTA, 20–30 s) artıq işlədilmir.
